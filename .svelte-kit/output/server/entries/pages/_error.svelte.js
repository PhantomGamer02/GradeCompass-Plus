import { ac as head, a8 as escape_html } from "../../chunks/index2.js";
import { p as page } from "../../chunks/index3.js";
import { b as brand } from "../../chunks/brand.js";
import { A as Alert } from "../../chunks/alert.js";
import { A as Alert_description } from "../../chunks/alert-description.js";
import { A as Alert_title } from "../../chunks/alert-title.js";
import { B as Button } from "../../chunks/button.js";
function _error($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    head("1j96wlh", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(page.status)} ${escape_html(page.error?.message)} - ${escape_html(brand)}</title>`);
      });
    });
    $$renderer2.push(`<div class="flex min-h-screen items-center justify-center">`);
    Alert($$renderer2, {
      variant: "destructive",
      class: "w-fit max-w-full min-w-sm gap-y-2",
      children: ($$renderer3) => {
        Alert_title($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->${escape_html(page.status)} ${escape_html(page.error?.message)}`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        Alert_description($$renderer3, {
          children: ($$renderer4) => {
            Button($$renderer4, {
              href: "/",
              variant: "outline",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Go home`);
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
  });
}
export {
  _error as default
};
