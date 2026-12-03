import { a8 as escape_html } from "../../../../chunks/index2.js";
import "clsx";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/state.svelte.js";
import "../../../../chunks/client.js";
import { p as public_env } from "../../../../chunks/shared-server.js";
import "buffer";
import "../../../../chunks/button.js";
import { C as Card } from "../../../../chunks/card.js";
import { C as Card_header, a as Card_title, b as Card_content } from "../../../../chunks/card-title.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let sourceOrigin = void 0;
    let hasExistingData = false;
    $$renderer2.push(`<div class="flex min-h-screen min-w-screen items-center justify-center"><!---->`);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->`);
        Card_header($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->`);
            Card_title($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Migrate User Data`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!---->`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> <!---->`);
        Card_content($$renderer3, {
          class: "space-y-4",
          children: ($$renderer4) => {
            $$renderer4.push(`<p>`);
            if (public_env.PUBLIC_ALLOWED_MIGRATION_ORIGINS !== void 0) {
              $$renderer4.push("<!--[-->");
              {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`Migrating user data from ${escape_html(sourceOrigin)}...`);
              }
              $$renderer4.push(`<!--]-->`);
            } else {
              $$renderer4.push("<!--[!-->");
              $$renderer4.push(`Cannot migrate user data: no migration origins allowed`);
            }
            $$renderer4.push(`<!--]--></p> `);
            if (public_env.PUBLIC_ALLOWED_MIGRATION_ORIGINS !== void 0 && sourceOrigin !== null && hasExistingData) ;
            else {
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
  });
}
export {
  _page as default
};
