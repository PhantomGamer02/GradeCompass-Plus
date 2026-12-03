import { a0 as spread_props, ab as stringify, a8 as escape_html, ac as head, a4 as ensure_array_like } from "../../../../chunks/index2.js";
import { b as bgColorVariants, r as removeCourseType } from "../../../../chunks/index5.js";
import { b as brand } from "../../../../chunks/brand.js";
import { A as Alert } from "../../../../chunks/alert.js";
import { A as Alert_description } from "../../../../chunks/alert-description.js";
import { A as Alert_title } from "../../../../chunks/alert-title.js";
import { B as Button } from "../../../../chunks/button.js";
import { g as gradebookState, s as switchReportPeriod, a as getReportPeriodName } from "../../../../chunks/catalog.svelte.js";
import { P as Progress, g as getCourseUnseenAssignmentsCount, a as getCourseGrade, c as clearCourseUnseenAssignments } from "../../../../chunks/progress.js";
import { d as getActiveGradebook } from "../../../../chunks/gradebook.js";
import { B as Badge } from "../../../../chunks/badge.js";
import { N as NumberFlow } from "../../../../chunks/index4.js";
import { I as Icon } from "../../../../chunks/Icon.js";
import { U as User } from "../../../../chunks/user.js";
import { R as ReportPeriodSwitcher } from "../../../../chunks/ReportPeriodSwitcher.js";
import { C as Circle_x } from "../../../../chunks/circle-x.js";
function Calendar_off($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18"
        }
      ],
      ["path", { "d": "M21 15.5V6a2 2 0 0 0-2-2H9.5" }],
      ["path", { "d": "M16 2v4" }],
      ["path", { "d": "M3 10h7" }],
      ["path", { "d": "M21 10h-5.5" }],
      ["path", { "d": "m2 2 20 20" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "calendar-off" },
      /**
       * @component @name CalendarOff
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNC4yIDQuMkEyIDIgMCAwIDAgMyA2djE0YTIgMiAwIDAgMCAyIDJoMTRhMiAyIDAgMCAwIDEuODItMS4xOCIgLz4KICA8cGF0aCBkPSJNMjEgMTUuNVY2YTIgMiAwIDAgMC0yLTJIOS41IiAvPgogIDxwYXRoIGQ9Ik0xNiAydjQiIC8+CiAgPHBhdGggZD0iTTMgMTBoNyIgLz4KICA8cGF0aCBkPSJNMjEgMTBoLTUuNSIgLz4KICA8cGF0aCBkPSJtMiAyIDIwIDIwIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/calendar-off
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      props,
      {
        iconNode,
        children: ($$renderer3) => {
          props.children?.($$renderer3);
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      }
    ]));
  });
}
function Map_pin_house($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z"
        }
      ],
      [
        "path",
        {
          "d": "M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2"
        }
      ],
      ["path", { "d": "M18 22v-3" }],
      ["circle", { "cx": "10", "cy": "10", "r": "3" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "map-pin-house" },
      /**
       * @component @name MapPinHouse
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTUgMjJhMSAxIDAgMCAxLTEtMXYtNGExIDEgMCAwIDEgLjQ0NS0uODMybDMtMmExIDEgMCAwIDEgMS4xMSAwbDMgMkExIDEgMCAwIDEgMjIgMTd2NGExIDEgMCAwIDEtMSAxeiIgLz4KICA8cGF0aCBkPSJNMTggMTBhOCA4IDAgMCAwLTE2IDBjMCA0Ljk5MyA1LjUzOSAxMC4xOTMgNy4zOTkgMTEuNzk5YTEgMSAwIDAgMCAuNjAxLjIiIC8+CiAgPHBhdGggZD0iTTE4IDIydi0zIiAvPgogIDxjaXJjbGUgY3g9IjEwIiBjeT0iMTAiIHI9IjMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/map-pin-house
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      props,
      {
        iconNode,
        children: ($$renderer3) => {
          props.children?.($$renderer3);
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      }
    ]));
  });
}
function Bell_electric($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      ["path", { "d": "M18.518 17.347A7 7 0 0 1 14 19" }],
      ["path", { "d": "M18.8 4A11 11 0 0 1 20 9" }],
      ["path", { "d": "M9 9h.01" }],
      ["circle", { "cx": "20", "cy": "16", "r": "2" }],
      ["circle", { "cx": "9", "cy": "9", "r": "7" }],
      [
        "rect",
        { "x": "4", "y": "16", "width": "10", "height": "6", "rx": "2" }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "bell-electric" },
      /**
       * @component @name BellElectric
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTguNTE4IDE3LjM0N0E3IDcgMCAwIDEgMTQgMTkiIC8+CiAgPHBhdGggZD0iTTE4LjggNEExMSAxMSAwIDAgMSAyMCA5IiAvPgogIDxwYXRoIGQ9Ik05IDloLjAxIiAvPgogIDxjaXJjbGUgY3g9IjIwIiBjeT0iMTYiIHI9IjIiIC8+CiAgPGNpcmNsZSBjeD0iOSIgY3k9IjkiIHI9IjciIC8+CiAgPHJlY3QgeD0iNCIgeT0iMTYiIHdpZHRoPSIxMCIgaGVpZ2h0PSI2IiByeD0iMiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/bell-electric
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      props,
      {
        iconNode,
        children: ($$renderer3) => {
          props.children?.($$renderer3);
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      }
    ]));
  });
}
function CourseButton($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const {
      index,
      name,
      period,
      room,
      teacher,
      unseenAssignmentsCount,
      grade
    } = $$props;
    function getColorForGrade(grade2) {
      if (typeof grade2 === "number") {
        if (grade2 > 100) return "blue";
        if (grade2 >= 90) return "green";
        else if (grade2 >= 80) return "yellow";
        else return "red";
      }
      if (grade2.match(/^A\+?-?$/)) return "green";
      else if (grade2.match(/^B\+?-?$/)) return "yellow";
      else if (grade2.match(/^[CDEF]\+?-?$/)) return "red";
      return void 0;
    }
    const indicatorClass = (() => {
      if (!grade) return void 0;
      const color = getColorForGrade(grade.letter);
      if (color === void 0) return void 0;
      return bgColorVariants[color];
    })();
    Button($$renderer2, {
      href: `/grades/${stringify(index.toString())}`,
      variant: "card",
      size: "lg",
      class: "flex h-auto flex-col items-stretch gap-3 rounded-xl p-4 text-xl whitespace-normal sm:flex-row sm:justify-between",
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="flex flex-1 flex-col gap-2 self-start"><span class="line-clamp-1">${escape_html(name)}</span> <div class="flex flex-wrap gap-1">`);
        Badge($$renderer3, {
          variant: "secondary",
          children: ($$renderer4) => {
            Bell_electric($$renderer4, {});
            $$renderer4.push(`<!----> Period ${escape_html(period)}`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        Badge($$renderer3, {
          variant: "secondary",
          title: "Room",
          children: ($$renderer4) => {
            Map_pin_house($$renderer4, {});
            $$renderer4.push(`<!----> ${escape_html(room)}`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        Badge($$renderer3, {
          variant: "secondary",
          title: "Teacher",
          children: ($$renderer4) => {
            User($$renderer4, {});
            $$renderer4.push(`<!----> ${escape_html(teacher)}`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        if (unseenAssignmentsCount > 0) {
          $$renderer3.push("<!--[-->");
          Badge($$renderer3, {
            color: "green",
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->${escape_html(unseenAssignmentsCount)} new`);
            },
            $$slots: { default: true }
          });
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--></div></div> `);
        if (grade) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="flex flex-col items-center gap-2 self-end sm:flex-row sm:self-auto">`);
          NumberFlow($$renderer3, {
            prefix: grade.letter + " ",
            value: grade.percentage / 100,
            format: { style: "percent", maximumFractionDigits: 3 },
            class: "self-end sm:self-auto"
          });
          $$renderer3.push(`<!----> `);
          Progress($$renderer3, {
            value: Math.min(isNaN(grade.percentage) ? 0 : grade.percentage, 100),
            class: "w-48 transition-all lg:w-64",
            indicatorClass
          });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]-->`);
      },
      $$slots: { default: true }
    });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const gradebookCatalog = gradebookState.gradebookCatalog;
    const gradebook = getActiveGradebook();
    const activeReportPeriod = gradebook?.ReportingPeriod;
    const activeReportPeriodIndex = gradebookCatalog ? gradebookCatalog.overrideIndex ?? gradebookCatalog.defaultIndex : void 0;
    const courses = gradebook?.Courses.Course;
    const reportPeriods = gradebookCatalog?.canonicalReportPeriodEntries ?? gradebook?.ReportingPeriods.ReportPeriod ?? [];
    const noReportPeriods = reportPeriods.length === 0;
    const hasNoGrades = courses?.map((course) => course.Marks?.Mark[0]?._CalculatedScoreString ?? "N/A").every((score) => score === "N/A") ?? false;
    const totalUnseenAssignments = courses?.reduce((total, course) => total + getCourseUnseenAssignmentsCount(course), 0) ?? 0;
    head("1geyr64", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Grades - ${escape_html(brand)}</title>`);
      });
    });
    if (activeReportPeriod && activeReportPeriodIndex !== void 0 && gradebook) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="m-4 space-y-4">`);
      if (!noReportPeriods) {
        $$renderer2.push("<!--[-->");
        ReportPeriodSwitcher($$renderer2, {
          activeName: activeReportPeriod._GradePeriod,
          activeIndex: activeReportPeriodIndex,
          reportPeriods,
          switchReportPeriod: (index) => switchReportPeriod({ overrideIndex: index }),
          hasReportPeriodCached: (index) => gradebookCatalog?.recordCache[index] !== void 0,
          disabled: gradebookCatalog?.loadingIndex !== void 0,
          defaultIndex: gradebookCatalog?.defaultIndex
        });
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (noReportPeriods) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<!---->`);
        Alert($$renderer2, {
          class: "mx-auto flex w-fit items-center",
          children: ($$renderer3) => {
            Calendar_off($$renderer3, { class: "shrink-0" });
            $$renderer3.push(`<!----> <!---->`);
            Alert_title($$renderer3, {
              class: "tracking-normal",
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->No grades published yet`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!----> <!---->`);
            Alert_description($$renderer3, {
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->Your school hasn't opened a grading period. Grades will appear here once the term starts.`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!---->`);
          },
          $$slots: { default: true }
        });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (hasNoGrades) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<!---->`);
          Alert($$renderer2, {
            class: "mx-auto flex w-fit items-center",
            children: ($$renderer3) => {
              Circle_x($$renderer3, { class: "shrink-0" });
              $$renderer3.push(`<!----> It looks like you don't have any grades yet in ${escape_html(activeReportPeriod._GradePeriod)}. `);
              if (activeReportPeriodIndex > 0) {
                $$renderer3.push("<!--[-->");
                Button($$renderer3, {
                  onclick: () => switchReportPeriod({ overrideIndex: activeReportPeriodIndex - 1 }),
                  variant: "outline",
                  children: ($$renderer4) => {
                    $$renderer4.push(`<!---->View ${escape_html(getReportPeriodName(activeReportPeriodIndex - 1))}`);
                  },
                  $$slots: { default: true }
                });
              } else {
                $$renderer3.push("<!--[!-->");
              }
              $$renderer3.push(`<!--]-->`);
            },
            $$slots: { default: true }
          });
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--> <ol class="flex flex-col items-center gap-4"><!--[-->`);
      const each_array = ensure_array_like(courses);
      for (let index = 0, $$length = each_array.length; index < $$length; index++) {
        let course = each_array[index];
        $$renderer2.push(`<li class="w-full max-w-3xl">`);
        CourseButton($$renderer2, {
          index,
          name: removeCourseType(course._CourseName),
          period: course._Period,
          room: course._Room,
          teacher: course._Staff,
          teacherEmail: course._StaffEMail,
          unseenAssignmentsCount: getCourseUnseenAssignmentsCount(course),
          grade: getCourseGrade(course)
        });
        $$renderer2.push(`<!----></li>`);
      }
      $$renderer2.push(`<!--]--></ol> `);
      if (courses && totalUnseenAssignments > 0) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<!---->`);
        Alert($$renderer2, {
          class: "mx-auto flex w-fit items-center gap-4 shadow-lg/30",
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->`);
            Alert_title($$renderer3, {
              class: "tracking-normal",
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->${escape_html(totalUnseenAssignments)} new assignment${escape_html(totalUnseenAssignments === 1 ? "" : "s")}`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!----> `);
            Button($$renderer3, {
              variant: "outline",
              onclick: () => courses.forEach(clearCourseUnseenAssignments),
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->Mark as seen`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!---->`);
          },
          $$slots: { default: true }
        });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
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
