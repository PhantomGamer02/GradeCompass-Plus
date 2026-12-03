<script lang="ts">
	import { fullDateFormatter, isValidDate, removeCourseType } from '$lib';
	import {
		attendanceDayStatus,
		attendanceEventStatuses,
		attendancePeriodStatus,
		type AttendanceStatus,
	} from '$lib/attendance';
	import { brand } from '$lib/brand';
	import LoadingBanner from '$lib/components/LoadingBanner.svelte';
	import RecordLoadError from '$lib/components/RecordLoadError.svelte';
	import RefreshIndicator from '$lib/components/RefreshIndicator.svelte';
	import type { Absence, Period } from '$lib/types/Attendance';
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
		return status === 'Unknown' ? 'Unclassified event' : status;
	}

	function statusMarker(status: AttendanceStatus) {
		switch (status) {
			case 'Present':
				return 'P';
			case 'Excused':
				return 'E';
			case 'Unexcused':
				return 'A';
			case 'Tardy':
				return 'T';
			case 'Activity':
				return 'A';
			default:
				return '';
		}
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

	const periodNumbers = $derived(
		[
			...new Set(
				days.flatMap((day) =>
					day.periods.map((period) => period._Number).filter(Boolean)
				)
			),
		].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
	);

	const calendarMonths = $derived.by(() => {
		const byDate = new Map(
			days.map((day) => {
				const date = parseAttendanceDate(day.record._AbsenceDate);
				return [dateKey(date), day] as const;
			})
		);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const earliest =
			days.length > 0
				? days.reduce((min, day) => {
						const date = parseAttendanceDate(day.record._AbsenceDate);
						return date < min ? date : min;
					}, parseAttendanceDate(days[0]!.record._AbsenceDate))
				: today;
		const month = new Date(earliest.getFullYear(), earliest.getMonth(), 1);
		const lastMonth = new Date(today.getFullYear(), today.getMonth(), 1);
		const months: { key: string; label: string; cells: CalendarCell[] }[] = [];

		while (month <= lastMonth) {
			const cells: CalendarCell[] = Array.from(
				{ length: month.getDay() },
				() => null
			);
			const lastDay =
				month.getFullYear() === today.getFullYear() &&
				month.getMonth() === today.getMonth()
					? today.getDate()
					: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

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

	function selectCalendarDate(date: Date) {
		selectedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
		selectedDateKey = dateKey(date);
	}

	function closeCalendarDetails() {
		selectedDate = '';
		selectedDateKey = '';
	}
</script>

<svelte:head>
	<title>Attendance - {brand}</title>
</svelte:head>

{#if !attendanceState.loaded}
	<LoadingBanner>Loading attendance...</LoadingBanner>
{/if}

{#if attendanceState.lastRefresh !== undefined}
	<RefreshIndicator
		canRefresh={attendanceState.loaded}
		lastRefresh={attendanceState.lastRefresh}
		refresh={() => loadAttendance(true)}
	/>
{/if}

<RecordLoadError state={attendanceState} what="attendance" />

{#if attendanceState.data}
	<div class="mx-2 mt-6 space-y-5 md:mx-4">
		<header class="space-y-3">
			<div>
				<h1 class="text-2xl font-semibold">Days of Attendance</h1>
				<p class="text-sm text-muted-foreground">
					Attendance events shown here are returned by StudentVUE. Dates without
					an event are not assumed to be present.
				</p>
			</div>
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div
					class="inline-flex rounded-md border p-1"
					aria-label="Attendance view"
				>
					<button
						type="button"
						class={`rounded px-3 py-1.5 text-sm font-medium ${viewMode === 'calendar' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
						aria-pressed={viewMode === 'calendar'}
						onclick={() => (viewMode = 'calendar')}
					>
						Calendar
					</button>
					<button
						type="button"
						class={`rounded px-3 py-1.5 text-sm font-medium ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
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
						{showDetailedView ? 'Hide detailed view' : 'Show detailed view'}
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
				<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					{#each calendarMonths as month (month.key)}
						<div class="rounded-lg border bg-card p-4">
							<h2 class="mb-3 font-medium">{month.label}</h2>
							<div class="grid grid-cols-7 gap-1 text-center text-xs">
								{#each ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as weekday, index (`${index}:${weekday}`)}
									<span class="pb-1 font-medium text-muted-foreground"
										>{weekday}</span
									>
								{/each}
								{#each month.cells as cell, index (`${month.key}:${index}`)}
									{#if cell}
										{@const dateLabel = fullDateFormatter.format(cell.date)}
										{@const status = cell.record?.status ?? 'Unknown'}
										<button
											type="button"
											class={`relative flex aspect-square items-center justify-center rounded-md text-xs hover:ring-2 hover:ring-primary ${cell.date.getDay() === 0 || cell.date.getDay() === 6 ? 'bg-muted/70' : 'bg-muted/30'} ${selectedDateKey === dateKey(cell.date) ? 'ring-2 ring-primary' : ''}`}
											aria-label={`${dateLabel}${cell.record ? `: ${statusLabel(status)}` : ''}. Open attendance details.`}
											title={`${dateLabel}${cell.record ? `: ${statusLabel(status)}` : ''}`}
											onclick={() => selectCalendarDate(cell.date)}
										>
											{cell.date.getDate()}
											{#if cell.record}
												<span
													class={`absolute bottom-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-0.5 text-[9px] font-semibold ${statusClasses[status]}`}
												>
													{statusMarker(status) || '?'}
												</span>
											{/if}
										</button>
									{:else}
										<span aria-hidden="true"></span>
									{/if}
								{/each}
							</div>
						</div>
					{/each}
				</div>

				<div
					class="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"
					aria-label="Legend"
				>
					{#each attendanceEventStatuses as status (status)}
						<span class="inline-flex items-center gap-2">
							<span
								class={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${statusClasses[status]}`}
							>
								{statusMarker(status) || '?'}
							</span>
							{statusLabel(status)}
						</span>
					{/each}
					<span class="inline-flex items-center gap-2">
						<span class="h-4 w-4 rounded-sm bg-muted/50"></span>
						No event reported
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
						{#each [['Date', selectedDetails?._Date || selectedDate], ['Reason', selectedDetails?._Reason || selectedDay?.record._Reason], ['Arrival time', selectedDetails?._ArrivalTime], ['Departure time', selectedDetails?._DepartureTime], ['Rotation day', selectedDetails?._RotationDay], ['Note', selectedDetails?._Note || selectedDay?.record._Note]] as [label, value] (label)}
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
										<th class="border-b px-3 py-2">Note</th>
									</tr>
								</thead>
								<tbody>
									{#each selectedDetails?.Periods ?? [] as period, index (`${period._Number}:${index}`)}
										<tr class="odd:bg-card even:bg-muted/30">
											<td class="border-b px-3 py-2">{period._Number}</td>
											<td class="whitespace-nowrap border-b px-3 py-2">
												{period._Time}
											</td>
											<td class="border-b px-3 py-2">{period._Course}</td>
											<td class="border-b px-3 py-2">{period._Room}</td>
											<td class="border-b px-3 py-2">{period._Teacher}</td>
											<td class="border-b px-3 py-2">{period._Reason}</td>
											<td class="border-b px-3 py-2">{period._Note}</td>
										</tr>
									{:else}
										<tr>
											<td
												colspan="7"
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
		{:else if days.length === 0}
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
								<th class="border-b px-3 py-2">All day</th>
								{#if showDetailedView}
									{#each periodNumbers as number (number)}
										<th class="border-b px-3 py-2 text-center"
											>Period {number}</th
										>
									{/each}
								{/if}
							</tr>
						</thead>
						<tbody>
							{#each days as day, index (`${index}:${day.record._AbsenceDate}`)}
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
										{day.record._Reason || day.record._CodeAllDayDescription}
									</td>
									{#if showDetailedView}
										{#each periodNumbers as number (number)}
											{@const period = day.periods.find(
												(item) => item._Number === number
											)}
											<td class="border-b px-3 py-2 text-center">
												{#if period}
													<span
														class={`inline-flex whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium ${statusClasses[attendancePeriodStatus(period)]}`}
														title={period._Course
															? removeCourseType(period._Course)
															: undefined}
													>
														{attendancePeriodStatus(period)}
													</span>
												{:else}
													<span class="text-muted-foreground">—</span>
												{/if}
											</td>
										{/each}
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
