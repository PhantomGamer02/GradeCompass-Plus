import { ac as head, a4 as ensure_array_like, a1 as attr_class, a8 as escape_html, a3 as clsx, ab as stringify } from "../../../../chunks/index2.js";
import { l as loadRecord, L as LocalStorageKey, a as acc, t as tailwindColors, b as bgColorVariants } from "../../../../chunks/index5.js";
import { b as brand } from "../../../../chunks/brand.js";
import { D as DateBadge } from "../../../../chunks/DateBadge.js";
import { L as LoadingBanner, R as RecordLoadError } from "../../../../chunks/RecordLoadError.js";
import { R as RefreshIndicator } from "../../../../chunks/item-content.js";
import { B as Badge } from "../../../../chunks/badge.js";
import { B as Button } from "../../../../chunks/button.js";
import { T as Tabs, a as Tabs_list, b as Tabs_trigger, c as Tabs_content } from "../../../../chunks/tabs-trigger.js";
import "clsx";
const documentsState = { loaded: false };
const loadDocuments = async (forceRefresh = false) => {
  const { studentAccount } = acc;
  if (!studentAccount) return;
  await loadRecord(documentsState, () => studentAccount.documents(), LocalStorageKey.documents, 1e3 * 60 * 60 * 24, forceRefresh);
};
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    loadDocuments();
    let documentDatas = documentsState.data?.StudentDocumentDatas?.StudentDocumentData ?? [];
    const sortPriority = ["Transcript", "Report Card"];
    let documentCategories = new Set(documentDatas.map((documentData) => documentData._DocumentType).toSorted((a, b) => {
      const aPriority = sortPriority.indexOf(a);
      const bPriority = sortPriority.indexOf(b);
      if (aPriority === -1 && bPriority === -1) return a.localeCompare(b);
      if (aPriority === -1) return 1;
      if (bPriority === -1) return -1;
      return aPriority - bPriority;
    }));
    const documentCategoryColors = new Map([...documentCategories].map((name, i) => [name, tailwindColors[i * 4 % tailwindColors.length]]));
    function documentsList($$renderer3, documents, showCategory = true) {
      $$renderer3.push(`<ol class="flex flex-col items-center gap-4"><!--[-->`);
      const each_array = ensure_array_like(documents);
      for (let index = 0, $$length = each_array.length; index < $$length; index++) {
        let documentData = each_array[index];
        $$renderer3.push(`<li class="w-full max-w-3xl">`);
        Button($$renderer3, {
          href: `/documents/document?documentGU=${stringify(encodeURIComponent(documentData._DocumentGU))}`,
          target: "_blank",
          variant: "card",
          size: "lg",
          class: "flex h-auto flex-col items-start gap-2 rounded-xl p-4",
          children: ($$renderer4) => {
            $$renderer4.push(`<h2 class="text-lg">${escape_html(documentData._DocumentComment)}</h2> <div class="flex flex-wrap gap-1">`);
            if (showCategory) {
              $$renderer4.push("<!--[-->");
              Badge($$renderer4, {
                color: documentCategoryColors.get(documentData._DocumentType),
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->${escape_html(documentData._DocumentType)}`);
                },
                $$slots: { default: true }
              });
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]--> `);
            DateBadge($$renderer4, {
              date: new Date(documentData._DocumentDate),
              fallback: documentData._DocumentDate
            });
            $$renderer4.push(`<!----></div>`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----></li>`);
      }
      $$renderer3.push(`<!--]--></ol>`);
    }
    head("1ca6cao", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Documents - ${escape_html(brand)}</title>`);
      });
    });
    if (!documentsState.loaded) {
      $$renderer2.push("<!--[-->");
      LoadingBanner($$renderer2, {
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Loading documents...`);
        }
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (documentsState.lastRefresh !== void 0) {
      $$renderer2.push("<!--[-->");
      RefreshIndicator($$renderer2, {
        canRefresh: documentsState.loaded,
        lastRefresh: documentsState.lastRefresh,
        refresh: () => loadDocuments(true)
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    RecordLoadError($$renderer2, { state: documentsState, what: "documents" });
    $$renderer2.push(`<!----> `);
    if (documentsState.data) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!---->`);
      Tabs($$renderer2, {
        value: "all",
        class: "mx-4 gap-4",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->`);
          Tabs_list($$renderer3, {
            class: "mx-auto h-12 max-w-full justify-start overflow-x-auto",
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->`);
              Tabs_trigger($$renderer4, {
                value: "all",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->All`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----> <!--[-->`);
              const each_array_1 = ensure_array_like(documentCategories);
              for (let $$index = 0, $$length = each_array_1.length; $$index < $$length; $$index++) {
                let category = each_array_1[$$index];
                $$renderer4.push(`<!---->`);
                Tabs_trigger($$renderer4, {
                  value: category,
                  children: ($$renderer5) => {
                    $$renderer5.push(`<div${attr_class(clsx([
                      bgColorVariants[documentCategoryColors.get(category)],
                      "h-2 w-2 rounded-full"
                    ]))}></div> ${escape_html(category)}`);
                  },
                  $$slots: { default: true }
                });
                $$renderer4.push(`<!---->`);
              }
              $$renderer4.push(`<!--]-->`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Tabs_content($$renderer3, {
            value: "all",
            children: ($$renderer4) => {
              documentsList($$renderer4, documentDatas);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!--[-->`);
          const each_array_2 = ensure_array_like(documentCategories);
          for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
            let category = each_array_2[$$index_1];
            $$renderer3.push(`<!---->`);
            Tabs_content($$renderer3, {
              value: category,
              children: ($$renderer4) => {
                documentsList($$renderer4, documentDatas.filter((documentData) => documentData._DocumentType === category), false);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!---->`);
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
  });
}
export {
  _page as default
};
