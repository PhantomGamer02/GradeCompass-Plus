import "clsx";
import { T as Textarea } from "../../../../../chunks/textarea.js";
import { g as gradebookState, s as switchReportPeriod } from "../../../../../chunks/catalog.svelte.js";
import { d as getActiveGradebook } from "../../../../../chunks/gradebook.js";
import { R as ReportPeriodSwitcher } from "../../../../../chunks/ReportPeriodSwitcher.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const gradebookCatalog = gradebookState.gradebookCatalog;
    const gradebook = getActiveGradebook();
    const gradebookRecord = gradebookCatalog ? gradebookCatalog.recordCache[gradebookCatalog.overrideIndex ?? gradebookCatalog.defaultIndex] : void 0;
    $$renderer2.push(`<div class="m-4 flex h-full flex-col items-center gap-4">`);
    if (gradebookCatalog && gradebook) {
      $$renderer2.push("<!--[-->");
      ReportPeriodSwitcher($$renderer2, {
        activeName: gradebook?.ReportingPeriod._GradePeriod,
        activeIndex: gradebookCatalog.overrideIndex ?? gradebookCatalog.defaultIndex,
        reportPeriods: gradebookCatalog?.canonicalReportPeriodEntries ?? gradebook.ReportingPeriods.ReportPeriod,
        switchReportPeriod: (index) => switchReportPeriod({ overrideIndex: index }),
        hasReportPeriodCached: (index) => gradebookCatalog?.recordCache[index] !== void 0,
        disabled: gradebookCatalog?.loadingIndex !== void 0,
        defaultIndex: gradebookCatalog?.defaultIndex
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (gradebookRecord) {
      $$renderer2.push("<!--[-->");
      Textarea($$renderer2, {
        value: JSON.stringify(gradebookRecord.gradebook, null, 2),
        class: "h-full"
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
export {
  _page as default
};
