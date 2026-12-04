<script lang="ts">
	import { fullDateFormatter, isValidDate, removeCourseType } from '$lib';
	import {
		attendanceDayStatus,
		attendanceEventStatuses,
		attendancePeriodStatus,
		type AttendanceStatus,
	} from '$lib/attendance';
	import { brand } from '$lib/brand';
	import LoadingStatusBanner from '$lib/components/LoadingStatusBanner.svelte';
	import RecordLoadError from '$lib/components/RecordLoadError.svelte';
	import RefreshIndicator from '$lib/components/RefreshIndicator.svelte';
	import type { Absence, Period } from '$lib/types/Attendance';
	import CalendarDaysIcon from '@lucide/svelte/icons/calendar-days';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import CircleAlertIcon from '@lucide/svelte/icons/circle-alert';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import CircleXIcon from '@lucide/svelte/icons/circle-x';
	import ClockIcon from '@lucide/svelte/icons/clock';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import { attendanceState, loadAttendance } from './attendance.svelte';

	loadAttendance();

	type AttendanceDay = {
		record: Absence;
		periods: Period[];
		status: AttendanceStatus;
	};

	type CalendarCell = {
		date: Date;
		record?: AttendanceDay;
	} | null;

	type CalendarMonth = {
		key: string;
		label: string;
		cells: CalendarCell[];
	};

	function parseAttendanceDate(value: string) {
		const usDate = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
		if (usDate)
			return new Date(
				Number(usDate[3]),
				Number(usDate[1]) - 1,
				Number(usDate[2])
				);

		const isoDate = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
		if (isoDate)
			return new Date(
				Number(isoDate[1]),
				Number(isoDate[2]) - 1,
				Number(isoDate[3])
			);

		return new Date(value);
	}

	function dateKey(date: Date) {
		return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
	}

	function formatDate(value: string) {
		const date = parseAttendanceDate(value);
		return isValidDate(date) ? fullDateFormatter.format(date) : value;
	}

	function statusLabel(status: AttendanceStatus) {
		return status === 'Unknown' ? 'Unclassified Event' : status;
	}

	function cleanReason(value: string | undefined) {
		if (!value?.trim()) return '';
		const title = value.match(/['"]title['"]\s*:\s*['"]([^'"]*)['"]/i)?.[1];
		return (title ?? value).trim();
	}

	const statusClasses: Record<AttendanceStatus, string> = {
		Present: 'bg-green-600 text-white',
		Excused:
			'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200',
		Unexcused: 'bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-red-200',
		Tardy:
			'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200',
		Activity:
			'bg-blue-100 text-blue-900 dark:bg-blue-900/50 dark:text-blue-200',
		'Not Scheduled': 'bg-muted text-muted-foreground',
		Unknown: 'bg-muted text-muted-foreground',
	};

	const days = $derived.by(() => {
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		return (attendanceState.data?.Absences.Absence ?? [])
			.map((record) => {
				const periods = record.Periods.Period ?? [];
				return {
					record,
					periods,
					status: attendanceDayStatus(record, periods),
				};
			})
			.filter((day) => {
				const date = parseAttendanceDate(day.record._AbsenceDate);
				return isValidDate(date) && date <= today;
			})
			.sort(
				(a, b) =>
					parseAttendanceDate(b.record._AbsenceDate).getTime() -
					parseAttendanceDate(a.record._AbsenceDate).getTime()
				);
	});

	const listDays = $derived.by(() => {
		const seenDates = new Set<string>();

		return days.filter((day) => {
			if (day.status === 'Present' || day.status === 'Not Scheduled') return false;
			if (
				!cleanReason(day.record._Reason || day.record._CodeAllDayDescription) &&
				!day.periods.some((period) => Boolean(cleanReason(period._Reason)))
			)
				return false;

			const date = parseAttendanceDate(day.record._AbsenceDate);
			const key = isValidDate(date) ? dateKey(date) : day.record._AbsenceDate;
			if (seenDates.has(key)) return false;
			seenDates.add(key);
			return true;
		});
	});

	const periodNumbers = $derived(
		[
			...new Set(
				days.flatMap((day) =>
					day.periods.map((period) => period._Number).filter(Boolean)
				)
			),
		].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
	);

	const calendarMonths = $derived.by((): CalendarMonth[] => {
		const byDate = new Map(
			days.map((day) => {
				const date = parseAttendanceDate(day.record._AbsenceDate);
				return [dateKey(date), day] as const;
			})
		);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const schoolDays = (attendanceState.data?._SchoolDays ?? [])
			.map(parseAttendanceDate)
			.filter(isValidDate)
			.sort((a, b) => a.getTime() - b.getTime());
		// Use the imported school calendar when available. If the portal did not
		// provide school-day dates, use September as a safe default.
		const fallbackStartYear =
			today.getMonth() >= 6 ? today.getFullYear() : today.getFullYear() - 1;
		const firstSchoolDay = schoolDays[0];
		const month = firstSchoolDay
			? new Date(firstSchoolDay.getFullYear(), firstSchoolDay.getMonth(), 1)
			: new Date(fallbackStartYear, 8, 1);
		const schoolYearEndYear =
			month.getMonth() >= 6 ? month.getFullYear() + 1 : month.getFullYear();
		const lastMonth = new Date(schoolYearEndYear, 5, 1);
		const months: CalendarMonth[] = [];

		while (month <= lastMonth) {
			const cells: CalendarCell[] = Array.from(
				{ length: month.getDay() },
				() => null
			);
			const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

			for (let day = 1; day <= lastDay; day++) {
				const date = new Date(month.getFullYear(), month.getMonth(), day);
				cells.push({
					date,
					record: byDate.get(dateKey(date)),
				});
			}

			months.push({
				key: `${month.getFullYear()}-${month.getMonth()}`,
				label: month.toLocaleDateString(undefined, {
					month: 'long',
					year: 'numeric',
				}),
				cells,
			});
			month.setMonth(month.getMonth() + 1);
		}

		return months;
	});

	let viewMode = $state<'calendar' | 'list'>('calendar');
	let showDetailedView = $state(true);
	let carouselStartIndex = $state<number | undefined>(undefined);
	const visibleStartIndex = $derived.by(() => {
		const maxStart = Math.max(calendarMonths.length - 3, 0);
		if (carouselStartIndex !== undefined) return Math.min(carouselStartIndex, maxStart);

		const today = new Date();
		const currentKey = `${today.getFullYear()}-${today.getMonth()}`;
		const currentIndex = calendarMonths.findIndex((month) => month.key === currentKey);
		const desiredStart = currentIndex >= 0 ? currentIndex - 1 : maxStart;
		return Math.min(Math.max(desiredStart, 0), maxStart);
	});
	const visibleMonths = $derived(calendarMonths.slice(visibleStartIndex, visibleStartIndex + 3));
	let selectedDate = $state('');
	let selectedDateKey = $state('');
	const selectedDay = $derived(
		days.find(
			(day) =>
				dateKey(parseAttendanceDate(day.record._AbsenceDate)) ===
				selectedDateKey
		)
	);
	const selectedDetails = $derived(selectedDay?.record.Details);
	const selectedPeriodRows = $derived.by(() => {
		if (selectedDetails?.Periods?.length)
			return selectedDetails.Periods.filter((period) => period._Number.trim());
		if (selectedDay) {
			return selectedDay.periods
				.filter(
					(period) =>
						period._Number.trim() && attendancePeriodStatus(period) !== 'Not Scheduled'
				)
				.map((period) => ({
					_Number: period._Number,
					_Time: '',
					_Course: period._Course,
					_Room: '',
					_Teacher: period._Staff,
					_Reason: cleanReason(period._Reason),
					_Note: '',
				}));
		}
		return periodNumbers.map((number) => ({
			_Number: number,
			_Time: '',
			_Course: '',
			_Room: '',
			_Teacher: '',
			_Reason: '',
			_Note: '',
		}));
	});

	function selectCalendarDate(date: Date) {
		selectedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
		selectedDateKey = dateKey(date);
	}

	function closeCalendarDetails() {
		selectedDate = '';
		selectedDateKey = '';
	}

	function moveMonth(offset: number) {
		const maxStart = Math.max(calendarMonths.length - 3, 0);
		carouselStartIndex = Math.min(Math.max(visibleStartIndex + offset, 0), maxStart);
	}
</script>

{#snippet statusIcon(status: AttendanceStatus)}
	{#if status === 'Excused'}
		<CircleCheckIcon class="size-3.5" aria-hidden="true" />
	{:else if status === 'Unexcused'}
		<CircleXIcon class="size-3.5" aria-hidden="true" />
	{:else if status === 'Tardy'}
		<ClockIcon class="size-3.5" aria-hidden="true" />
	{:else if status === 'Activity'}
		<CalendarDaysIcon class="size-3.5" aria-hidden="true" />
	{:else if status === 'Not Scheduled'}
		<MinusIcon class="size-3.5" aria-hidden="true" />
	{:else}
		<CircleAlertIcon class="size-3.5" aria-hidden="true" />
	{/if}
{/snippet}

<svelte:head>
	<title>Attendance - {brand}</title>
</svelte:head>

{#if attendanceState.refreshing}
	<LoadingStatusBanner title="Loading attendance..." />
{/if}

{#if attendanceState.lastRefresh !== undefined}
	<RefreshIndicator
		canRefresh={attendanceState.loaded && !attendanceState.refreshing}
		lastRefresh={attendanceState.lastRefresh}
		refresh={() => loadAttendance(true)}
	/>
{/if}

<RecordLoadError state={attendanceState} what="attendance" />

{#if attendanceState.data}
	<div class="mx-2 mt-6 space-y-5 md:mx-4">
		<header class="space-y-3">
			<div class="flex flex-col items-center gap-4 py-4">
				<div
					class="inline-flex rounded-full border bg-muted/40 p-1 shadow-sm"
					aria-label="Attendance view"
				>
					<button
						type="button"
						class={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${viewMode === 'calendar' ? 'bg-primary text-primary-foreground shadow-sm' : 'hover:bg-accent'}`}
						aria-pressed={viewMode === 'calendar'}
						onclick={() => (viewMode = 'calendar')}
					>
						Calendar
					</button>
					<button
						type="button"
						class={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-primary text-primary-foreground shadow-sm' : 'hover:bg-accent'}`}
						aria-pressed={viewMode === 'list'}
						onclick={() => (viewMode = 'list')}
					>
						List
					</button>
				</div>

				{#if viewMode === 'list'}
					<button
						type="button"
						class="rounded-md border px-3 py-2 text-sm font-medium hover:bg-accent"
						aria-pressed={showDetailedView}
						onclick={() => (showDetailedView = !showDetailedView)}
					>
						{showDetailedView ? 'Hide Detailed View' : 'Show Detailed View'}
					</button>
				{/if}
			</div>
		</header>

		{#if attendanceState.data._HistoryWarning}
			<p class="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-sm">
				Past attendance could not be loaded:
				{attendanceState.data._HistoryWarning}
			</p>
		{/if}

		{#if viewMode === 'calendar'}
			<section class="space-y-4" aria-label="Attendance calendar">
				<div class="relative px-7 sm:px-9">
					<button
						type="button"
						class="absolute left-0 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background shadow-md transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
						disabled={visibleStartIndex === 0}
						aria-label="Show previous month"
						onclick={() => moveMonth(-1)}
					>
						<ChevronLeftIcon class="size-5" />
					</button>
						<div class={`grid gap-4 ${visibleMonths.length === 1 ? 'md:grid-cols-1' : visibleMonths.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
							{#each visibleMonths as month (`${month.key}`)}
								<div class="min-w-0">
									<div class="rounded-lg border bg-card p-4">
										<h2 class="mb-3 font-medium">{month.label}</h2>
										<div class="grid grid-cols-7 gap-1 text-center text-xs">
											{#each ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as weekday, index (`${index}:${weekday}`)}
												<span class="pb-1 font-medium text-muted-foreground">{weekday}</span>
											{/each}
											{#each month.cells as cell, index (`${month.key}:${index}`)}
												{#if cell}
													{@const dateLabel = fullDateFormatter.format(cell.date)}
															{@const isWeekend = cell.date.getDay() === 0 || cell.date.getDay() === 6}
															{@const status = cell.record?.status ?? (isWeekend ? 'Not Scheduled' : 'Present')}
															{@const isNonScheduled = status === 'Not Scheduled'}
													<button
														type="button"
																class={`relative flex aspect-square items-center justify-center rounded-md text-xs ${isNonScheduled ? 'cursor-not-allowed bg-muted/70 opacity-60' : 'bg-muted/30 hover:ring-2 hover:ring-primary'} ${selectedDateKey === dateKey(cell.date) ? 'ring-2 ring-primary' : ''}`}
																disabled={isNonScheduled}
																aria-label={`${dateLabel}${status !== 'Present' ? `: ${statusLabel(status)}` : ''}${isNonScheduled ? '' : '. Open attendance details.'}`}
																title={`${dateLabel}${status !== 'Present' ? `: ${statusLabel(status)}` : ''}`}
																onclick={() => !isNonScheduled && selectCalendarDate(cell.date)}
													>
														{cell.date.getDate()}
																{#if status !== 'Present'}
															<span class={`absolute bottom-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-md px-1 ${statusClasses[status]}`}>
																{@render statusIcon(status)}
															</span>
														{/if}
													</button>
												{:else}
													<span aria-hidden="true"></span>
												{/if}
											{/each}
										</div>
									</div>
							</div>
						{/each}
					</div>
					<button
						type="button"
						class="absolute right-0 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background shadow-md transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
						disabled={visibleStartIndex >= Math.max(calendarMonths.length - 3, 0)}
						aria-label="Show next month"
						onclick={() => moveMonth(1)}
					>
						<ChevronRightIcon class="size-5" />
					</button>
				</div>

				<div
					class="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"
					aria-label="Legend"
				>
					{#each attendanceEventStatuses as status (status)}
						<span class="inline-flex items-center gap-2">
							<span
														class={`inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 ${statusClasses[status]}`}
							>
																		{@render statusIcon(status)}
							</span>
							{statusLabel(status)}
						</span>
					{/each}
					<span class="inline-flex items-center gap-2">
						<span
							class={`inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 ${statusClasses['Not Scheduled']}`}
						>{@render statusIcon('Not Scheduled')}</span
						>
						Not Scheduled
					</span>
					<span class="inline-flex items-center gap-2">
						<span class="h-4 w-4 rounded-sm bg-muted/50"></span>
						No Event Reported
					</span>
				</div>
			</section>

			{#if selectedDate}
				<section
					class="space-y-4 rounded-lg border bg-card p-4"
					aria-label="Selected day attendance details"
				>
					<div class="flex flex-wrap items-start justify-between gap-2">
						<div>
							<h2 class="text-lg font-semibold">
								{formatDate(selectedDetails?._Date || selectedDate)}
							</h2>
							<p class="text-sm text-muted-foreground">
								{selectedDetails?._SchoolName ||
									attendanceState.data._SchoolName}
								{#if selectedDetails?._TermName}
									· {selectedDetails._TermName}
								{/if}
							</p>
						</div>
						<button
							type="button"
							class="rounded-md border px-3 py-1.5 text-sm hover:bg-accent"
							onclick={closeCalendarDetails}
						>
							Close
						</button>
					</div>

					<dl class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
						{#each [['Date', selectedDetails?._Date || selectedDate], ['Reason', cleanReason(selectedDetails?._Reason || selectedDay?.record._Reason)], ['Arrival time', selectedDetails?._ArrivalTime], ['Departure time', selectedDetails?._DepartureTime], ['Rotation Day', selectedDetails?._RotationDay], ['Note', selectedDetails?._Note || selectedDay?.record._Note]] as [label, value] (label)}
							{#if value}
								<div class="rounded-md bg-muted/40 p-3">
									<dt class="text-xs font-medium text-muted-foreground">
										{label}
									</dt>
									<dd class="mt-1 text-sm">{value}</dd>
								</div>
							{/if}
						{/each}
					</dl>

					{#if !selectedDay}
						<p class="text-sm text-muted-foreground">
							StudentVUE reported no attendance event for this date.
						</p>
					{:else}
						<div class="overflow-x-auto rounded-md border">
							<table class="w-full min-w-[860px] border-collapse text-sm">
								<thead class="bg-muted/60 text-left">
									<tr>
										<th class="border-b px-3 py-2">Period</th>
										<th class="border-b px-3 py-2">Time</th>
										<th class="border-b px-3 py-2">Course</th>
										<th class="border-b px-3 py-2">Room</th>
										<th class="border-b px-3 py-2">Teacher</th>
										<th class="border-b px-3 py-2">Reason</th>
									</tr>
								</thead>
								<tbody>
											{#each selectedPeriodRows as period, index (`${period._Number}:${index}`)}
										<tr class="odd:bg-card even:bg-muted/30">
											<td class="border-b px-3 py-2">{period._Number}</td>
											<td class="whitespace-nowrap border-b px-3 py-2">
												{period._Time}
											</td>
											<td class="border-b px-3 py-2">{period._Course}</td>
											<td class="border-b px-3 py-2">{period._Room}</td>
											<td class="border-b px-3 py-2">{period._Teacher}</td>
																		<td class="border-b px-3 py-2">{cleanReason(period._Reason)}</td>
										</tr>
									{:else}
										<tr>
											<td
																												colspan="6"
												class="px-3 py-4 text-center text-muted-foreground"
											>
												StudentVUE returned no period details for this event.
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					{/if}
				</section>
			{/if}
		{:else if listDays.length === 0}
			<p class="rounded-md border p-4 text-sm text-muted-foreground">
				StudentVUE returned no attendance events for this date range.
			</p>
		{:else}
			<section class="space-y-3" aria-label="Attendance event list">
				<div class="overflow-x-auto rounded-lg border">
					<table class="w-full min-w-max border-collapse text-sm">
						<thead class="bg-muted/60 text-left">
							<tr>
								<th class="border-b px-3 py-2">Date</th>
								<th class="border-b px-3 py-2">Day</th>
								<th class="border-b px-3 py-2">Reason</th>
								<th class="border-b px-3 py-2">Note</th>
								{#if showDetailedView}
									<th class="border-b px-3 py-2">Periods</th>
								{/if}
							</tr>
						</thead>
						<tbody>
							{#each listDays as day, index (`${index}:${day.record._AbsenceDate}`)}
								<tr class="odd:bg-card even:bg-muted/30">
									<td class="whitespace-nowrap border-b px-3 py-2">
										{formatDate(day.record._AbsenceDate)}
									</td>
									<td class="border-b px-3 py-2">
										<span
											class={`inline-flex whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium ${statusClasses[day.status]}`}
										>
											{statusLabel(day.status)}
										</span>
									</td>
									<td class="border-b px-3 py-2">
										{cleanReason(day.record._Reason || day.record._CodeAllDayDescription)}
									</td>
									<td class="border-b px-3 py-2">
										{cleanReason(day.record._Note)}
									</td>
									{#if showDetailedView}
										<td class="border-b px-3 py-2">
											<div class="flex flex-wrap gap-2">
								{#each day.periods.filter((period) => period._Number.trim() && attendancePeriodStatus(period) !== 'Not Scheduled') as period, periodIndex (`${period._Number}:${periodIndex}`)}
													{@const periodStatus = attendancePeriodStatus(period)}
													{@const periodReason = cleanReason(period._Reason)}
													{@const periodLabel = periodReason || periodStatus}
													{#if periodLabel !== 'Unknown'}
														<span
															class={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${statusClasses[periodStatus]}`}
															title={period._Course ? removeCourseType(period._Course) : undefined}
														>
															{period._Number}: {periodLabel}
														</span>
													{/if}
												{/each}
											</div>
										</td>
									{/if}
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<div
					class="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"
					aria-label="Legend"
				>
					{#each attendanceEventStatuses as status (status)}
						<span class="inline-flex items-center gap-2">
							<span class={`h-3 w-3 rounded-sm ${statusClasses[status]}`}
							></span>
							{statusLabel(status)}
						</span>
					{/each}
				</div>
			</section>
		{/if}
	</div>
{/if}
