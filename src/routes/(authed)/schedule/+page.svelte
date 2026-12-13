<script lang="ts">
	import { fullDateFormatter, isValidDate } from '$lib';
	import { attendancePeriodStatus } from '$lib/attendance';
	import { acc } from '$lib/account.svelte';
	import { brand } from '$lib/brand';
	import LoadingStatusBanner from '$lib/components/LoadingStatusBanner.svelte';
	import RecordLoadError from '$lib/components/RecordLoadError.svelte';
	import type { ScheduleDay } from '$lib/synergy';
	import CalendarDaysIcon from '@lucide/svelte/icons/calendar-days';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import Clock3Icon from '@lucide/svelte/icons/clock-3';
	import MailIcon from '@lucide/svelte/icons/mail';
	import { attendanceState, loadAttendance } from '../attendance/attendance.svelte';

	loadAttendance();

	type SchedulePeriod = {
		number: string;
		time: string;
		course: string;
		room: string;
		teacher: string;
		email: string;
	};

	type CalendarCell = { key: string; day: number } | null;

	function parseDate(value: string): Date {
		const us = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
		if (us) return new Date(Number(us[3]), Number(us[1]) - 1, Number(us[2]));

		const iso = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
		if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));

		return new Date(value);
	}

	function dateKey(date: Date): string {
		return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
			date.getDate()
		).padStart(2, '0')}`;
	}

	function dateInputKey(value: string): string {
		const date = parseDate(value);
		return isValidDate(date) ? dateKey(date) : '';
	}

	function dateFromInput(value: string): Date {
		const [year, month, day] = value.split('-').map(Number);
		return new Date(year, month - 1, day);
	}

	function displayDate(value: string): string {
		const date = dateFromInput(value);
		return isValidDate(date) ? fullDateFormatter.format(date) : value;
	}

	function portalDate(value: string): string {
		const date = dateFromInput(value);
		return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
	}

	function addDays(value: string, amount: number): string {
		const date = dateFromInput(value);
		date.setDate(date.getDate() + amount);
		return dateKey(date);
	}

	function periodsFromRecord(record: NonNullable<ReturnType<typeof recordForDate>>): SchedulePeriod[] {
		const detailPeriods = record.Details?.Periods ?? [];
		if (detailPeriods.length > 0) {
			return detailPeriods
				.filter((period) => period._Number.trim() && period._Course.trim())
				.map((period) => ({
					number: period._Number,
					time: period._Time,
					course: period._Course,
					room: period._Room,
					teacher: period._Teacher,
					email: ''
				}));
		}

		return (record.Periods.Period ?? [])
			.filter((period) => period._Number.trim() && attendancePeriodStatus(period) !== 'Not Scheduled')
			.map((period) => ({
				number: period._Number,
				time: '',
				course: period._Course,
				room: '',
				teacher: period._Staff,
				email: period._StaffEMail
			}));
	}

	function periodsFromApi(schedule: ScheduleDay): SchedulePeriod[] {
		return schedule.periods
			.filter((period) => period._Number.trim() && period._Course.trim())
			.map((period) => ({
				number: period._Number,
				time: period._Time,
				course: period._Course,
				room: period._Room,
				teacher: period._Teacher,
				email: ''
			}));
	}

	const schoolDayKeys = $derived(
		(attendanceState.data?._SchoolDays ?? [])
			.map(dateInputKey)
			.filter(Boolean)
			.sort()
	);
	const firstSchoolDay = $derived(schoolDayKeys[0] ?? '');
	const schoolYearStart = $derived(
		firstSchoolDay ? new Date(dateFromInput(firstSchoolDay).getFullYear(), dateFromInput(firstSchoolDay).getMonth(), 1) : undefined
	);
	const schoolYearEnd = $derived(
		schoolYearStart
			? new Date(schoolYearStart.getMonth() >= 6 ? schoolYearStart.getFullYear() + 1 : schoolYearStart.getFullYear(), 5, 30)
			: undefined
	);
	const lastSchoolDay = $derived(schoolYearEnd ? dateKey(schoolYearEnd) : '');

	const schoolYearKeys = $derived.by(() => {
		if (!schoolYearStart || !schoolYearEnd) return [];
		const dates: string[] = [];
		for (const date = new Date(schoolYearStart); date <= schoolYearEnd; date.setDate(date.getDate() + 1)) {
			dates.push(dateKey(date));
		}
		return dates;
	});

	let selectedDate = $state('');
	let initialized = $state(false);
	let calendarOpen = $state(false);
	let calendarMonth = $state('');
	let fetchedSchedules = $state<Record<string, ScheduleDay>>({});
	let scheduleLoading = $state(false);
	let scheduleError = $state<unknown>();
	let prefetchStarted = false;
	const scheduleRequests = new Map<string, Promise<void>>();

	function recordForDate(date: string) {
		return (attendanceState.data?.Absences.Absence ?? []).find(
			(record) => dateInputKey(record._AbsenceDate) === date
		);
	}

	function hasCachedSchedule(date: string): boolean {
		const record = recordForDate(date);
		return Boolean(record && periodsFromRecord(record).length > 0);
	}

	const todayKey = $derived(dateKey(new Date()));
	const cachedAvailablePastDates = $derived(
		schoolYearKeys.filter((date) => date < todayKey && hasCachedSchedule(date))
	);

	function isDateDisabled(date: string): boolean {
		if (date < todayKey) return !hasCachedSchedule(date);
		const dayOfWeek = dateFromInput(date).getDay();
		if (date === todayKey && (dayOfWeek === 0 || dayOfWeek === 6)) {
			return true;
		}

		const loaded = fetchedSchedules[date];
		return Boolean(loaded && (loaded.notScheduled || periodsFromApi(loaded).length === 0));
	}

	const selectableDates = $derived(schoolYearKeys.filter((date) => !isDateDisabled(date)));
	const navigationDates = $derived(
		selectableDates.filter(
			(date) => date < todayKey || Object.prototype.hasOwnProperty.call(fetchedSchedules, date)
		)
	);

	$effect(() => {
		if (initialized || !attendanceState.data || !firstSchoolDay) return;

		const today = dateKey(new Date());
		const cachedToday = today >= firstSchoolDay && today <= lastSchoolDay && hasCachedSchedule(today);
		selectedDate = cachedToday
			? today
			: cachedAvailablePastDates.at(-1) ?? selectableDates.find((date) => date >= today) ?? firstSchoolDay;
		calendarMonth = selectedDate.slice(0, 7);
		initialized = true;
	});

	function requestSchedule(date: string): Promise<void> {
		const existing = scheduleRequests.get(date);
		if (existing) return existing;

		const account = acc.studentAccount;
		if (!account) return Promise.resolve();

		const request = account
			.schedule(portalDate(date))
			.then((schedule) => {
				fetchedSchedules[date] = schedule;
			})
			.finally(() => scheduleRequests.delete(date));
		scheduleRequests.set(date, request);
		return request;
	}

	async function loadSelectedSchedule(date: string) {
		scheduleLoading = true;
		scheduleError = undefined;
		try {
			await requestSchedule(date);
		} catch (error) {
			scheduleError = error;
		} finally {
			scheduleLoading = false;
		}
	}

	async function prefetchFutureSchedules() {
		if (prefetchStarted || !attendanceState.data || !acc.studentAccount) return;
		prefetchStarted = true;

		const futureDates = schoolYearKeys.filter((value) => value >= todayKey);
		for (let start = 0; start < futureDates.length; start += 6) {
			const batch = futureDates.slice(start, start + 6);
			await Promise.all(
				batch.map(async (date) => {
					if (Object.prototype.hasOwnProperty.call(fetchedSchedules, date)) return;
					// Weekend dates cannot have a normal class schedule and do not need a
					// portal round trip just to be marked unavailable.
					if (dateFromInput(date).getDay() === 0 || dateFromInput(date).getDay() === 6) {
						fetchedSchedules[date] = {
							date: portalDate(date),
							schoolName: attendanceState.data._SchoolName,
							notScheduled: true,
							periods: []
						};
						return;
					}
					try {
						await requestSchedule(date);
					} catch (error) {
						console.error(`Could not preload schedule for ${date}:`, error);
					}
				})
			);
		}
	}

	$effect(() => {
		if (attendanceState.data && schoolYearKeys.length > 0) void prefetchFutureSchedules();
	});

	$effect(() => {
		if (!selectedDate || !isDateDisabled(selectedDate)) return;
		const fallback = selectableDates.filter((date) => date < selectedDate).at(-1) ?? selectableDates.find((date) => date > selectedDate);
		if (fallback) {
			selectedDate = fallback;
			calendarMonth = fallback.slice(0, 7);
		}
	});

	const selectedRecord = $derived(recordForDate(selectedDate));
	const selectedApiSchedule = $derived(fetchedSchedules[selectedDate]);

	$effect(() => {
		const date = selectedDate;
		if (!date || !attendanceState.data || date < todayKey) return;
		if (Object.prototype.hasOwnProperty.call(fetchedSchedules, date)) return;
		void loadSelectedSchedule(date);
	});

	const periods = $derived.by((): SchedulePeriod[] => {
		if (selectedApiSchedule) return periodsFromApi(selectedApiSchedule);
		if (selectedRecord) return periodsFromRecord(selectedRecord);
		return [];
	});

	const selectedIsSchoolDay = $derived(
		selectedApiSchedule ? !selectedApiSchedule.notScheduled : hasCachedSchedule(selectedDate)
	);

	const calendarMonthDate = $derived(calendarMonth ? dateFromInput(`${calendarMonth}-01`) : schoolYearStart);
	const calendarCells = $derived.by((): CalendarCell[] => {
		if (!calendarMonthDate) return [];
		const cells: CalendarCell[] = Array.from({ length: calendarMonthDate.getDay() }, () => null);
		const lastDay = new Date(calendarMonthDate.getFullYear(), calendarMonthDate.getMonth() + 1, 0).getDate();
		for (let day = 1; day <= lastDay; day++) {
			const date = new Date(calendarMonthDate.getFullYear(), calendarMonthDate.getMonth(), day);
			cells.push({ key: dateKey(date), day });
		}
		return cells;
	});

	function changeCalendarMonth(amount: number) {
		if (!calendarMonthDate || !schoolYearStart || !schoolYearEnd) return;
		const next = new Date(calendarMonthDate.getFullYear(), calendarMonthDate.getMonth() + amount, 1);
		if (next < schoolYearStart || next > schoolYearEnd) return;
		calendarMonth = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`;
	}

	function selectDate(date: string) {
		if (isDateDisabled(date)) return;
		selectedDate = date;
		calendarMonth = date.slice(0, 7);
		calendarOpen = false;
		scheduleError = undefined;
	}

	function moveDate(offset: number) {
		const next = offset > 0
			? navigationDates.find((date) => date > selectedDate)
			: navigationDates.filter((date) => date < selectedDate).at(-1);
		if (next) selectDate(next);
	}

	const hasPreviousDate = $derived(navigationDates.some((date) => date < selectedDate));
	const hasNextDate = $derived(navigationDates.some((date) => date > selectedDate));
</script>

<svelte:head>
	<title>Schedule - {brand}</title>
</svelte:head>

{#if attendanceState.refreshing || scheduleLoading}
	<LoadingStatusBanner title="Loading Schedule..." />
{/if}

<RecordLoadError state={attendanceState} what="schedule" />

{#if scheduleError}
	<p class="mx-4 mt-4 rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-sm">
		The schedule for this day could not be loaded. Please try selecting the date again.
	</p>
{/if}

{#if attendanceState.data}
	<div class="m-4 space-y-4">
		<div class="flex flex-wrap items-center justify-center gap-2 py-2">
			<button
				type="button"
				class="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-red-950/30"
				disabled={isDateDisabled(todayKey)}
				onclick={() => selectDate(todayKey <= lastSchoolDay ? todayKey : cachedAvailablePastDates.at(-1) ?? lastSchoolDay)}
			>
				Today <CalendarDaysIcon class="size-4" />
			</button>
			<div class="relative">
				<button
					type="button"
					class="rounded-md border bg-background px-3 py-2 text-sm font-medium shadow-sm hover:bg-accent"
					onclick={() => (calendarOpen = !calendarOpen)}
					aria-expanded={calendarOpen}
				>
					{selectedDate ? displayDate(selectedDate) : 'Choose a date'}
				</button>

				{#if calendarOpen}
					<div class="absolute left-1/2 z-20 mt-2 w-72 -translate-x-1/2 rounded-lg border bg-popover p-3 text-popover-foreground shadow-lg">
						<div class="mb-3 flex items-center justify-between">
							<button type="button" class="rounded-md p-1 hover:bg-accent disabled:opacity-40" disabled={calendarMonth === firstSchoolDay.slice(0, 7)} aria-label="Previous month" onclick={() => changeCalendarMonth(-1)}>
								<ChevronLeftIcon class="size-4" />
							</button>
							<p class="text-sm font-semibold">{calendarMonthDate?.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
							<button type="button" class="rounded-md p-1 hover:bg-accent disabled:opacity-40" disabled={calendarMonth === lastSchoolDay.slice(0, 7)} aria-label="Next month" onclick={() => changeCalendarMonth(1)}>
								<ChevronRightIcon class="size-4" />
							</button>
						</div>
						<div class="grid grid-cols-7 gap-1 text-center text-xs">
							{#each ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as weekday, index (`${weekday}:${index}`)}
								<span class="pb-1 font-medium text-muted-foreground">{weekday}</span>
							{/each}
							{#each calendarCells as cell, index (`${calendarMonth}:${index}`)}
								{#if cell}
									<button
										type="button"
										disabled={isDateDisabled(cell.key)}
										class={`aspect-square rounded-md text-xs ${selectedDate === cell.key ? 'bg-primary text-primary-foreground' : isDateDisabled(cell.key) ? 'cursor-not-allowed bg-muted/60 text-muted-foreground opacity-50' : 'hover:bg-accent'}`}
										onclick={() => selectDate(cell.key)}
										aria-label={displayDate(cell.key)}
									>
										{cell.day}
									</button>
								{:else}
									<span></span>
								{/if}
							{/each}
						</div>
					</div>
				{/if}
			</div>
		</div>

		{#if selectedDate}
			<section class="space-y-4" aria-label="Daily schedule">
				<div class="flex items-center justify-between gap-3">
					<button type="button" class="inline-flex size-9 items-center justify-center rounded-full border hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40" disabled={!hasPreviousDate} aria-label="Previous available day" onclick={() => moveDate(-1)}>
						<ChevronLeftIcon class="size-5" />
					</button>
					<h2 class="text-lg font-semibold">{displayDate(selectedDate)}</h2>
					<button type="button" class="inline-flex size-9 items-center justify-center rounded-full border hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40" disabled={!hasNextDate} aria-label="Next loaded day" onclick={() => moveDate(1)}>
						<ChevronRightIcon class="size-5" />
					</button>
				</div>

				{#if !selectedIsSchoolDay || periods.length === 0}
					<div class="rounded-lg border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
						{scheduleLoading ? 'Loading Schedule…' : 'No schedule for this day.'}
					</div>
				{:else}
					<div class="overflow-hidden rounded-lg border">
						{#each periods as period, index (`${period.number}:${index}`)}
							<div class="grid gap-2 border-b p-4 last:border-b-0 md:grid-cols-[minmax(0,1fr)_minmax(220px,0.45fr)] md:items-center">
								<div class="min-w-0">
									<p class="font-semibold">{period.number.padStart(2, '0')}: {period.course || 'Scheduled period'}</p>
									{#if period.time}<p class="mt-1 inline-flex items-center gap-1 text-sm italic text-muted-foreground"><Clock3Icon class="size-3.5" />{period.time}</p>{/if}
								</div>
								<div class="text-sm">
									{#if period.teacher}<p class="font-medium text-blue-800 dark:text-blue-300">{period.teacher}</p>{/if}
									{#if period.email}<a class="ml-2 inline-flex align-middle text-blue-800 hover:underline dark:text-blue-300" href={`mailto:${period.email}`} aria-label={`Email ${period.teacher}`}><MailIcon class="size-4" /></a>{/if}
									{#if period.room}<p>Room: {period.room}</p>{/if}
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</section>
		{/if}
	</div>
{/if}
