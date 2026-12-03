import { ac as head, a1 as attr_class, a2 as attr, a4 as ensure_array_like, a8 as escape_html } from "../../../../chunks/index2.js";
import { l as loadRecord, L as LocalStorageKey, a as acc, i as isValidDate, f as fullDateFormatter } from "../../../../chunks/index5.js";
import { b as brand } from "../../../../chunks/brand.js";
import { L as LoadingBanner, R as RecordLoadError } from "../../../../chunks/RecordLoadError.js";
import { R as RefreshIndicator } from "../../../../chunks/item-content.js";
import "clsx";
const attendanceEventStatuses = [
  "Excused",
  "Unexcused",
  "Tardy",
  "Activity",
  "Unknown"
];
function classifyAttendanceStatus(values) {
  const text = values.filter(Boolean).join(" ").toLowerCase();
  if (!text) return "Unknown";
  if (/not\s+scheduled|non-instructional/.test(text)) return "Not Scheduled";
  if (/unexcused|non\s*ada|icon[_-]?unexcused/.test(text)) return "Unexcused";
  if (/tardy|\blate\b|icon[_-]?tardy/.test(text)) return "Tardy";
  if (/activity|field trip|icon[_-]?activity|data-type[^a-z]*act\b/.test(text)) return "Activity";
  if (/excused|medical|dent|illness|sickness|school pass|court|relig|icon[_-]?excused/.test(text))
    return "Excused";
  if (/present|icon[_-]?present/.test(text)) return "Present";
  if (/absent|absence/.test(text)) return "Unexcused";
  return "Unknown";
}
function attendancePeriodStatus(period) {
  return classifyAttendanceStatus([period._Name, period._Reason, period._IconName]);
}
function attendanceDayStatus(absence, periods) {
  const values = [
    absence._Reason,
    absence._Note,
    absence._DailyIconName,
    absence._CodeAllDayReasonType,
    absence._CodeAllDayDescription,
    ...periods.filter((period) => attendancePeriodStatus(period) !== "Not Scheduled").flatMap((period) => [period._Name, period._Reason, period._IconName])
  ];
  const status = classifyAttendanceStatus(values);
  if (status !== "Unknown") return status;
  if (periods.length > 0 && periods.every((period) => attendancePeriodStatus(period) === "Not Scheduled"))
    return "Not Scheduled";
  return "Unknown";
}
const attendanceState = { loaded: false };
const loadAttendance = async (forceRefresh = false) => {
  const { studentAccount } = acc;
  if (!studentAccount) return;
  await loadRecord(attendanceState, () => studentAccount.attendance(), LocalStorageKey.attendance, 1e3 * 60 * 60, forceRefresh);
};
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    loadAttendance();
    function parseAttendanceDate(value) {
      const usDate = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (usDate) return new Date(Number(usDate[3]), Number(usDate[1]) - 1, Number(usDate[2]));
      const isoDate = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (isoDate) return new Date(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]));
      return new Date(value);
    }
    function dateKey(date) {
      return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    }
    function statusLabel(status) {
      return status === "Unknown" ? "Unclassified event" : status;
    }
    function statusMarker(status) {
      switch (status) {
        case "Present":
          return "P";
        case "Excused":
          return "E";
        case "Unexcused":
          return "A";
        case "Tardy":
          return "T";
        case "Activity":
          return "A";
        default:
          return "";
      }
    }
    const statusClasses = {
      Present: "bg-green-600 text-white",
      Excused: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200",
      Unexcused: "bg-red-100 text-red-900 dark:bg-red-900/50 dark:text-red-200",
      Tardy: "bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200",
      Activity: "bg-blue-100 text-blue-900 dark:bg-blue-900/50 dark:text-blue-200",
      "Not Scheduled": "bg-muted text-muted-foreground",
      Unknown: "bg-muted text-muted-foreground"
    };
    const days = (() => {
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      return (attendanceState.data?.Absences.Absence ?? []).map((record) => {
        const periods = record.Periods.Period ?? [];
        return {
          record,
          periods,
          status: attendanceDayStatus(record, periods)
        };
      }).filter((day) => {
        const date = parseAttendanceDate(day.record._AbsenceDate);
        return isValidDate(date) && date <= today;
      }).sort((a, b) => parseAttendanceDate(b.record._AbsenceDate).getTime() - parseAttendanceDate(a.record._AbsenceDate).getTime());
    })();
    [
      ...new Set(days.flatMap((day) => day.periods.map((period) => period._Number).filter(Boolean)))
    ].sort((a, b) => a.localeCompare(b, void 0, { numeric: true }));
    const calendarMonths = (() => {
      const byDate = new Map(days.map((day) => {
        const date = parseAttendanceDate(day.record._AbsenceDate);
        return [dateKey(date), day];
      }));
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      const earliest = days.length > 0 ? days.reduce(
        (min, day) => {
          const date = parseAttendanceDate(day.record._AbsenceDate);
          return date < min ? date : min;
        },
        parseAttendanceDate(days[0].record._AbsenceDate)
      ) : today;
      const month = new Date(earliest.getFullYear(), earliest.getMonth(), 1);
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const months = [];
      while (month <= lastMonth) {
        const cells = Array.from({ length: month.getDay() }, () => null);
        const lastDay = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth() ? today.getDate() : new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        for (let day = 1; day <= lastDay; day++) {
          const date = new Date(month.getFullYear(), month.getMonth(), day);
          cells.push({ date, record: byDate.get(dateKey(date)) });
        }
        months.push({
          key: `${month.getFullYear()}-${month.getMonth()}`,
          label: month.toLocaleDateString(void 0, { month: "long", year: "numeric" }),
          cells
        });
        month.setMonth(month.getMonth() + 1);
      }
      return months;
    })();
    let viewMode = "calendar";
    let selectedDateKey = "";
    days.find((day) => dateKey(parseAttendanceDate(day.record._AbsenceDate)) === selectedDateKey);
    head("12o6947", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Attendance - ${escape_html(brand)}</title>`);
      });
    });
    if (!attendanceState.loaded) {
      $$renderer2.push("<!--[-->");
      LoadingBanner($$renderer2, {
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Loading attendance...`);
        }
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (attendanceState.lastRefresh !== void 0) {
      $$renderer2.push("<!--[-->");
      RefreshIndicator($$renderer2, {
        canRefresh: attendanceState.loaded,
        lastRefresh: attendanceState.lastRefresh,
        refresh: () => loadAttendance(true)
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    RecordLoadError($$renderer2, { state: attendanceState, what: "attendance" });
    $$renderer2.push(`<!----> `);
    if (attendanceState.data) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="mx-2 mt-6 space-y-5 md:mx-4"><header class="space-y-3"><div><h1 class="text-2xl font-semibold">Days of Attendance</h1> <p class="text-sm text-muted-foreground">Attendance events shown here are returned by StudentVUE. Dates without
          an event are not assumed to be present.</p></div> <div class="flex flex-wrap items-center justify-between gap-3"><div class="inline-flex rounded-md border p-1" aria-label="Attendance view"><button type="button"${attr_class(`rounded px-3 py-1.5 text-sm font-medium ${"bg-primary text-primary-foreground"}`)}${attr("aria-pressed", viewMode === "calendar")}>Calendar</button> <button type="button"${attr_class(`rounded px-3 py-1.5 text-sm font-medium ${"hover:bg-accent"}`)}${attr("aria-pressed", viewMode === "list")}>List</button></div> `);
      {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div></header> `);
      {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<section class="space-y-4" aria-label="Attendance calendar"><div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><!--[-->`);
        const each_array = ensure_array_like(calendarMonths);
        for (let $$index_2 = 0, $$length = each_array.length; $$index_2 < $$length; $$index_2++) {
          let month = each_array[$$index_2];
          $$renderer2.push(`<div class="rounded-lg border bg-card p-4"><h2 class="mb-3 font-medium">${escape_html(month.label)}</h2> <div class="grid grid-cols-7 gap-1 text-center text-xs"><!--[-->`);
          const each_array_1 = ensure_array_like(["S", "M", "T", "W", "T", "F", "S"]);
          for (let index = 0, $$length2 = each_array_1.length; index < $$length2; index++) {
            let weekday = each_array_1[index];
            $$renderer2.push(`<span class="pb-1 font-medium text-muted-foreground">${escape_html(weekday)}</span>`);
          }
          $$renderer2.push(`<!--]--> <!--[-->`);
          const each_array_2 = ensure_array_like(month.cells);
          for (let index = 0, $$length2 = each_array_2.length; index < $$length2; index++) {
            let cell = each_array_2[index];
            if (cell) {
              $$renderer2.push("<!--[-->");
              const dateLabel = fullDateFormatter.format(cell.date);
              const status = cell.record?.status ?? "Unknown";
              $$renderer2.push(`<button type="button"${attr_class(`relative flex aspect-square items-center justify-center rounded-md text-xs hover:ring-2 hover:ring-primary ${cell.date.getDay() === 0 || cell.date.getDay() === 6 ? "bg-muted/70" : "bg-muted/30"} ${selectedDateKey === dateKey(cell.date) ? "ring-2 ring-primary" : ""}`)}${attr("aria-label", `${dateLabel}${cell.record ? `: ${statusLabel(status)}` : ""}. Open attendance details.`)}${attr("title", `${dateLabel}${cell.record ? `: ${statusLabel(status)}` : ""}`)}>${escape_html(cell.date.getDate())} `);
              if (cell.record) {
                $$renderer2.push("<!--[-->");
                $$renderer2.push(`<span${attr_class(`absolute bottom-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-0.5 text-[9px] font-semibold ${statusClasses[status]}`)}>${escape_html(statusMarker(status) || "?")}</span>`);
              } else {
                $$renderer2.push("<!--[!-->");
              }
              $$renderer2.push(`<!--]--></button>`);
            } else {
              $$renderer2.push("<!--[!-->");
              $$renderer2.push(`<span aria-hidden="true"></span>`);
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]--></div></div>`);
        }
        $$renderer2.push(`<!--]--></div> <div class="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground" aria-label="Legend"><!--[-->`);
        const each_array_3 = ensure_array_like(attendanceEventStatuses);
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let status = each_array_3[$$index_3];
          $$renderer2.push(`<span class="inline-flex items-center gap-2"><span${attr_class(`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${statusClasses[status]}`)}>${escape_html(statusMarker(status) || "?")}</span> ${escape_html(statusLabel(status))}</span>`);
        }
        $$renderer2.push(`<!--]--> <span class="inline-flex items-center gap-2"><span class="h-4 w-4 rounded-sm bg-muted/50"></span> No event reported</span></div></section> `);
        {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _page as default
};
