import { a9 as attributes, a3 as clsx, ae as bind_props, ac as head, a8 as escape_html, a2 as attr } from "../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/state.svelte.js";
import "buffer";
import { b as brand } from "../../../chunks/brand.js";
import "../../../chunks/item-media.js";
import "clsx";
import { A as Alert } from "../../../chunks/alert.js";
import { A as Alert_title } from "../../../chunks/alert-title.js";
import { B as Button } from "../../../chunks/button.js";
import { F as Field, a as Field_label, I as Input, L as Label, C as Checkbox } from "../../../chunks/field-label.js";
import { D as Dialog, a as Dialog_content } from "../../../chunks/dialog-content.js";
import { c as cn } from "../../../chunks/utils2.js";
import "../../../chunks/handlers.js";
import { I as Info } from "../../../chunks/info.js";
import { L as Log_in } from "../../../chunks/log-in.js";
function Field_group($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes({
      "data-slot": "field-group",
      class: clsx(cn("group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4", className)),
      ...restProps
    })}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref });
  });
}
function Field_description($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<p${attributes({
      "data-slot": "field-description",
      class: clsx(cn("text-muted-foreground text-sm leading-normal font-normal group-has-[[data-orientation=horizontal]]/field:text-balance", "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5", "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4", className)),
      ...restProps
    })}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></p>`);
    bind_props($$props, { ref });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let username = "";
    let password = "";
    let domain = "";
    let pastedUrl = "";
    const convertedDomain = (() => {
      try {
        const url = new URL(pastedUrl);
        return url.host;
      } catch {
        return void 0;
      }
    })();
    let domainDialogOpen = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1x05zx6", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Log In - ${escape_html(brand)}</title>`);
        });
      });
      {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> `);
      {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> <div class="flex min-h-screen flex-col"><main class="flex grow items-center justify-center"><form class="m-4 flex w-full max-w-md flex-col gap-4"><div class="mb-4 flex flex-col items-center gap-2"><img src="/favicon.svg" class="h-8 w-8"${attr("alt", brand)}/> <h1 class="text-xl font-bold">Log in to ${escape_html(brand)}</h1> <!---->`);
      Field_description($$renderer3, {
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->Just looking around? <button class="cursor-pointer underline">Open the demo</button>`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----></div> <div class="relative"><!---->`);
      Field_group($$renderer3, {
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->`);
          Field($$renderer4, {
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->`);
              Field_label($$renderer5, {
                for: "username",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->StudentVUE Username`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!----> `);
              Input($$renderer5, {
                id: "username",
                type: "text",
                placeholder: "student@school.net",
                autocomplete: "username",
                required: true,
                get value() {
                  return username;
                },
                set value($$value) {
                  username = $$value;
                  $$settled = false;
                }
              });
              $$renderer5.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Field($$renderer4, {
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->`);
              Field_label($$renderer5, {
                for: "password",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->StudentVUE Password`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!----> `);
              Input($$renderer5, {
                type: "password",
                id: "password",
                autocomplete: "current-password",
                required: true,
                get value() {
                  return password;
                },
                set value($$value) {
                  password = $$value;
                  $$settled = false;
                }
              });
              $$renderer5.push(`<!----> <!---->`);
              Field_description($$renderer5, {
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->This site signs in to your district's portal on your behalf. Your credentials are
							relayed to your district and are not stored on its server. <a href="/privacy" class="underline">Details</a>`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Field($$renderer4, {
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->`);
              Field_label($$renderer5, {
                for: "domain",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->StudentVUE Domain`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!----> <!---->`);
              Alert($$renderer5, {
                children: ($$renderer6) => {
                  Info($$renderer6, {});
                  $$renderer6.push(`<!----> <!---->`);
                  Alert_title($$renderer6, {
                    class: "line-clamp-none",
                    children: ($$renderer7) => {
                      $$renderer7.push(`<!---->${escape_html(brand)} can <button class="underline">find your domain for you</button>.`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer6.push(`<!---->`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!----> `);
              Input($$renderer5, {
                type: "text",
                id: "domain",
                placeholder: "[your-district]-psv.edupoint.com",
                autocomplete: "on",
                autocorrect: "off",
                required: true,
                get value() {
                  return domain;
                },
                set value($$value) {
                  domain = $$value;
                  $$settled = false;
                }
              });
              $$renderer5.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Dialog($$renderer4, {
            get open() {
              return domainDialogOpen;
            },
            set open($$value) {
              domainDialogOpen = $$value;
              $$settled = false;
            },
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->`);
              Dialog_content($$renderer5, {
                children: ($$renderer6) => {
                  $$renderer6.push(`<form class="space-y-4">`);
                  Label($$renderer6, {
                    for: "pastedUrl",
                    children: ($$renderer7) => {
                      $$renderer7.push(`<!---->Paste any link to your district's web portal`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer6.push(`<!----> <div class="flex gap-2">`);
                  Input($$renderer6, {
                    id: "pastedUrl",
                    type: "url",
                    placeholder: "https://[your-district]-psv.edupoint.com/Home_PXP2.aspx",
                    required: true,
                    get value() {
                      return pastedUrl;
                    },
                    set value($$value) {
                      pastedUrl = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer6.push(`<!----> `);
                  Button($$renderer6, {
                    type: "submit",
                    disabled: convertedDomain === void 0,
                    children: ($$renderer7) => {
                      $$renderer7.push(`<!---->Submit`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer6.push(`<!----></div></form>`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Field($$renderer4, {
            orientation: "horizontal",
            class: "items-center",
            children: ($$renderer5) => {
              Checkbox($$renderer5, { name: "disclaimer", id: "disclaimer", required: true });
              $$renderer5.push(`<!----> <!---->`);
              Field_label($$renderer5, {
                for: "disclaimer",
                class: "text-tertiary-foreground text-xs",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->I understand that this is an independent, unofficial site, run by an individual and
							not affiliated with or endorsed by my school district, by Edupoint Educational Systems
							LLC, or by the developers of the ${escape_html(brand)} project it is built from. I understand my login
							is relayed through this site's server, as described on the <a href="/privacy" class="underline">privacy page</a>. Use of StudentVUE is subject to
							Edupoint Educational Systems LLC's terms of service, and I am responsible for ensuring
							my use complies with those terms.`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Field($$renderer4, {
            children: ($$renderer5) => {
              Button($$renderer5, {
                type: "submit",
                class: "w-full",
                children: ($$renderer6) => {
                  Log_in($$renderer6, { class: "h-4 w-4" });
                  $$renderer6.push(`<!----> Log in`);
                },
                $$slots: { default: true }
              });
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!---->`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----></div></form></main></div>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
