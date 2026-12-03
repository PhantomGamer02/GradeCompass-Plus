import { ac as head, a4 as ensure_array_like, a8 as escape_html } from "../../../../chunks/index2.js";
import { b as brand } from "../../../../chunks/brand.js";
import { L as LoadingBanner, R as RecordLoadError } from "../../../../chunks/RecordLoadError.js";
import { R as RefreshIndicator, I as Item_content } from "../../../../chunks/item-content.js";
import { A as Alert } from "../../../../chunks/alert.js";
import { A as Alert_description } from "../../../../chunks/alert-description.js";
import "clsx";
import { B as Badge } from "../../../../chunks/badge.js";
import { C as Card } from "../../../../chunks/card.js";
import { C as Card_header, a as Card_title, b as Card_content } from "../../../../chunks/card-title.js";
import { I as Item } from "../../../../chunks/item-media.js";
import { I as Item_title } from "../../../../chunks/circle-alert.js";
import { I as Item_description, a as Item_actions } from "../../../../chunks/item-actions.js";
import { l as loadRecord, L as LocalStorageKey, a as acc } from "../../../../chunks/index5.js";
import { C as Circle_x } from "../../../../chunks/circle-x.js";
const courseHistoryState = { loaded: false };
const loadCourseHistory = async (forceRefresh = false) => {
  const { studentAccount } = acc;
  if (!studentAccount) return;
  await loadRecord(
    courseHistoryState,
    () => studentAccount.courseHistory(),
    LocalStorageKey.courseHistory,
    // Past years do not change.
    1e3 * 60 * 60 * 24 * 7,
    forceRefresh
  );
};
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    loadCourseHistory();
    const terms = courseHistoryState.data?.terms ?? [];
    head("1ozbjov", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Course History - ${escape_html(brand)}</title>`);
      });
    });
    if (!courseHistoryState.loaded) {
      $$renderer2.push("<!--[-->");
      LoadingBanner($$renderer2, {
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Loading course history...`);
        }
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (courseHistoryState.lastRefresh !== void 0) {
      $$renderer2.push("<!--[-->");
      RefreshIndicator($$renderer2, {
        canRefresh: courseHistoryState.loaded,
        lastRefresh: courseHistoryState.lastRefresh,
        refresh: () => loadCourseHistory(true)
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    RecordLoadError($$renderer2, { state: courseHistoryState, what: "course history" });
    $$renderer2.push(`<!----> `);
    if (courseHistoryState.data) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="m-4 space-y-4"><!---->`);
      Alert($$renderer2, {
        class: "mx-auto w-fit",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->`);
          Alert_description($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->Final marks from past terms. Your district's portal does not publish the assignments behind
				them, so these cannot be opened or recalculated.`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> `);
      if (terms.length === 0) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<!---->`);
        Alert($$renderer2, {
          class: "mx-auto flex w-fit items-center",
          children: ($$renderer3) => {
            Circle_x($$renderer3, { class: "shrink-0" });
            $$renderer3.push(`<!----> No past courses were found on your district's portal.`);
          },
          $$slots: { default: true }
        });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(terms);
      for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
        let term = each_array[$$index_1];
        $$renderer2.push(`<!---->`);
        Card($$renderer2, {
          class: "mx-auto w-full max-w-3xl",
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->`);
            Card_header($$renderer3, {
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->`);
                Card_title($$renderer4, {
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->${escape_html(term.name)}`);
                  },
                  $$slots: { default: true }
                });
                $$renderer4.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!----> <!---->`);
            Card_content($$renderer3, {
              class: "space-y-2",
              children: ($$renderer4) => {
                $$renderer4.push(`<!--[-->`);
                const each_array_1 = ensure_array_like(term.courses);
                for (let index = 0, $$length2 = each_array_1.length; index < $$length2; index++) {
                  let course = each_array_1[index];
                  $$renderer4.push(`<!---->`);
                  Item($$renderer4, {
                    variant: "outline",
                    size: "sm",
                    children: ($$renderer5) => {
                      $$renderer5.push(`<!---->`);
                      Item_content($$renderer5, {
                        children: ($$renderer6) => {
                          $$renderer6.push(`<!---->`);
                          Item_title($$renderer6, {
                            class: "text-base",
                            children: ($$renderer7) => {
                              $$renderer7.push(`<!---->${escape_html(course.name)}`);
                            },
                            $$slots: { default: true }
                          });
                          $$renderer6.push(`<!----> `);
                          if (course.period || course.credit || course.school) {
                            $$renderer6.push("<!--[-->");
                            $$renderer6.push(`<!---->`);
                            Item_description($$renderer6, {
                              class: "flex flex-wrap gap-x-3",
                              children: ($$renderer7) => {
                                if (course.period) {
                                  $$renderer7.push("<!--[-->");
                                  $$renderer7.push(`<span>Period ${escape_html(course.period)}</span>`);
                                } else {
                                  $$renderer7.push("<!--[!-->");
                                }
                                $$renderer7.push(`<!--]--> `);
                                if (course.credit) {
                                  $$renderer7.push("<!--[-->");
                                  $$renderer7.push(`<span>${escape_html(course.credit)} credits</span>`);
                                } else {
                                  $$renderer7.push("<!--[!-->");
                                }
                                $$renderer7.push(`<!--]--> `);
                                if (course.school) {
                                  $$renderer7.push("<!--[-->");
                                  $$renderer7.push(`<span>${escape_html(course.school)}</span>`);
                                } else {
                                  $$renderer7.push("<!--[!-->");
                                }
                                $$renderer7.push(`<!--]-->`);
                              },
                              $$slots: { default: true }
                            });
                            $$renderer6.push(`<!---->`);
                          } else {
                            $$renderer6.push("<!--[!-->");
                          }
                          $$renderer6.push(`<!--]-->`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer5.push(`<!----> <!---->`);
                      Item_actions($$renderer5, {
                        children: ($$renderer6) => {
                          if (course.percent) {
                            $$renderer6.push("<!--[-->");
                            $$renderer6.push(`<span class="text-muted-foreground text-sm">${escape_html(course.percent)}%</span>`);
                          } else {
                            $$renderer6.push("<!--[!-->");
                          }
                          $$renderer6.push(`<!--]--> `);
                          if (course.mark) {
                            $$renderer6.push("<!--[-->");
                            Badge($$renderer6, {
                              variant: "secondary",
                              class: "text-base",
                              children: ($$renderer7) => {
                                $$renderer7.push(`<!---->${escape_html(course.mark)}`);
                              },
                              $$slots: { default: true }
                            });
                          } else {
                            $$renderer6.push("<!--[!-->");
                          }
                          $$renderer6.push(`<!--]-->`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer5.push(`<!---->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer4.push(`<!---->`);
                }
                $$renderer4.push(`<!--]-->`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!---->`);
          },
          $$slots: { default: true }
        });
        $$renderer2.push(`<!---->`);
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
