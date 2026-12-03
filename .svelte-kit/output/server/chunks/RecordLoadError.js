import "clsx";
import { I as Item, a as Item_media } from "./item-media.js";
import { I as Item_content } from "./item-content.js";
import { I as Item_title, C as Circle_alert } from "./circle-alert.js";
import { S as Spinner } from "./spinner.js";
import { a8 as escape_html } from "./index2.js";
import { A as Alert } from "./alert.js";
import { A as Alert_description } from "./alert-description.js";
import { A as Alert_title } from "./alert-title.js";
function LoadingBanner($$renderer, $$props) {
  let { children = null } = $$props;
  $$renderer.push(`<div class="flex justify-center"><!---->`);
  Item($$renderer, {
    variant: "muted",
    size: "sm",
    class: "bg-muted/90 fixed top-6 z-30",
    children: ($$renderer2) => {
      $$renderer2.push(`<!---->`);
      Item_media($$renderer2, {
        children: ($$renderer3) => {
          Spinner($$renderer3, {});
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> <!---->`);
      Item_content($$renderer2, {
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->`);
          Item_title($$renderer3, {
            children: ($$renderer4) => {
              if (children) {
                $$renderer4.push("<!--[-->");
                children($$renderer4);
                $$renderer4.push(`<!---->`);
              } else {
                $$renderer4.push("<!--[!-->");
                $$renderer4.push(`Loading...`);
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
    },
    $$slots: { default: true }
  });
  $$renderer.push(`<!----></div>`);
}
function RecordLoadError($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { state, what } = $$props;
    const message = state.error instanceof Error ? state.error.message : String(state.error ?? "");
    const showingStale = state.data !== void 0;
    if (state.error !== void 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="m-4 flex justify-center"><!---->`);
      Alert($$renderer2, {
        variant: "destructive",
        class: "w-full max-w-3xl",
        children: ($$renderer3) => {
          Circle_alert($$renderer3, {});
          $$renderer3.push(`<!----> <!---->`);
          Alert_title($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->Couldn't load ${escape_html(what)}.`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Alert_description($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->${escape_html(message)} `);
              if (showingStale) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<p>What's shown below was loaded earlier and may be out of date.</p>`);
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]-->`);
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
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  LoadingBanner as L,
  RecordLoadError as R
};
