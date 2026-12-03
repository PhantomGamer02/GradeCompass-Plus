import { a8 as escape_html } from "../../../../chunks/index2.js";
import "clsx";
import "buffer";
import { A as Alert } from "../../../../chunks/alert.js";
import { A as Alert_description } from "../../../../chunks/alert-description.js";
import { A as Alert_title } from "../../../../chunks/alert-title.js";
import { I as Item_content, R as RefreshIndicator } from "../../../../chunks/item-content.js";
import { B as Button } from "../../../../chunks/button.js";
import { I as Item, a as Item_media } from "../../../../chunks/item-media.js";
import { I as Item_title, C as Circle_alert } from "../../../../chunks/circle-alert.js";
import { I as Item_description, a as Item_actions } from "../../../../chunks/item-actions.js";
import { g as gradebookState, a as getReportPeriodName, s as switchReportPeriod } from "../../../../chunks/catalog.svelte.js";
import { S as Spinner } from "../../../../chunks/spinner.js";
import { N as NumberFlow } from "../../../../chunks/index4.js";
import { H as History } from "../../../../chunks/history.js";
function GradebookLoadingBanner($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { loadingReportPeriodName, status } = $$props;
    let stopwatch = 0;
    $$renderer2.push(`<!---->`);
    Item($$renderer2, {
      variant: "muted",
      size: "sm",
      class: "bg-muted/90 fixed top-6 z-30",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->`);
        Item_media($$renderer3, {
          children: ($$renderer4) => {
            Spinner($$renderer4, {});
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> <!---->`);
        Item_content($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->`);
            Item_title($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Loading ${escape_html(loadingReportPeriodName)} grades...`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----> <!---->`);
            Item_description($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(status)} `);
                NumberFlow($$renderer5, { value: stopwatch, suffix: "s" });
                $$renderer5.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!---->`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!---->`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!---->`);
  });
}
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    const loadingError = gradebookState.loadingError;
    const gradebookCatalog = gradebookState.gradebookCatalog;
    const loadingIndex = gradebookCatalog?.loadingIndex;
    const gradebookRecord = gradebookCatalog ? gradebookCatalog.recordCache[gradebookCatalog.overrideIndex ?? gradebookCatalog.defaultIndex] : void 0;
    const defaultReportPeriodName = gradebookCatalog ? getReportPeriodName(gradebookCatalog.defaultIndex) : void 0;
    const loadingReportPeriodName = loadingIndex !== void 0 ? getReportPeriodName(loadingIndex) : void 0;
    function resetReportPeriodOverride() {
      switchReportPeriod();
    }
    function refreshGradebook() {
      switchReportPeriod({
        overrideIndex: gradebookCatalog?.overrideIndex,
        forceRefresh: true
      });
    }
    if ((!gradebookCatalog || loadingIndex !== void 0) && loadingError === void 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="flex justify-center"><!---->`);
      {
        GradebookLoadingBanner($$renderer2, {
          loadingReportPeriodName,
          status: gradebookCatalog?.receivingData ? "Receiving" : "Pending"
        });
      }
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (gradebookRecord?.lastRefresh !== void 0) {
      $$renderer2.push("<!--[-->");
      RefreshIndicator($$renderer2, {
        canRefresh: loadingIndex === void 0,
        lastRefresh: gradebookRecord.lastRefresh,
        refresh: refreshGradebook
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (loadingError !== void 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!---->`);
      Alert($$renderer2, {
        variant: "destructive",
        class: "mx-auto w-fit min-w-sm",
        children: ($$renderer3) => {
          Circle_alert($$renderer3, {});
          $$renderer3.push(`<!----> <!---->`);
          Alert_title($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->An error occurred while loading grades.`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Alert_description($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->${escape_html(loadingError instanceof Error ? loadingError.message : String(loadingError))}`);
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
    $$renderer2.push(`<!--]--> `);
    if (gradebookCatalog?.overrideIndex !== void 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="m-4 flex justify-center"><!---->`);
      Item($$renderer2, {
        variant: "outline",
        size: "sm",
        class: "w-full max-w-3xl",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->`);
          Item_media($$renderer3, {
            children: ($$renderer4) => {
              History($$renderer4, { class: "size-5" });
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Item_content($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->`);
              Item_title($$renderer4, {
                class: "whitespace-nowrap",
                children: ($$renderer5) => {
                  $$renderer5.push(`<span>Viewing grades from <span class="font-bold">${escape_html(getReportPeriodName(gradebookCatalog.overrideIndex ?? gradebookCatalog.defaultIndex))}</span></span>`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Item_actions($$renderer3, {
            children: ($$renderer4) => {
              Button($$renderer4, {
                onclick: resetReportPeriodOverride,
                variant: "outline",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Return to ${escape_html(defaultReportPeriodName)}`);
                },
                $$slots: { default: true }
              });
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <!--[-->`);
    {
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _layout as default
};
