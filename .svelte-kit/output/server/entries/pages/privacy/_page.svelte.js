import { a0 as spread_props, ac as head, a2 as attr, a8 as escape_html } from "../../../chunks/index2.js";
import { u as upstreamLink, b as brand } from "../../../chunks/brand.js";
import { B as Button } from "../../../chunks/button.js";
import { C as Card } from "../../../chunks/card.js";
import { C as Card_header, a as Card_title, b as Card_content } from "../../../chunks/card-title.js";
import "clsx";
import { C as Card_footer } from "../../../chunks/card-footer.js";
import { I as Icon } from "../../../chunks/Icon.js";
function Arrow_right($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      ["path", { "d": "M5 12h14" }],
      ["path", { "d": "m12 5 7 7-7 7" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "arrow-right" },
      /**
       * @component @name ArrowRight
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNSAxMmgxNCIgLz4KICA8cGF0aCBkPSJtMTIgNSA3IDctNyA3IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/arrow-right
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
function _page($$renderer) {
  head("7ke6fz", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Privacy - ${escape_html(brand)}</title>`);
    });
  });
  $$renderer.push(`<div class="flex min-h-screen flex-col items-center"><main class="flex grow items-center">`);
  Card($$renderer, {
    class: "m-4 max-w-xl",
    children: ($$renderer2) => {
      Card_header($$renderer2, {
        children: ($$renderer3) => {
          Card_title($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->Privacy, and who runs this site`);
            },
            $$slots: { default: true }
          });
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> `);
      Card_content($$renderer2, {
        class: "text-tertiary-foreground space-y-4",
        children: ($$renderer3) => {
          $$renderer3.push(`<p class="text-secondary-foreground">Who runs this</p> <p>This site is an independently operated build of <a${attr("href", upstreamLink)} target="_blank" rel="noreferrer" class="underline">the open-source ${escape_html(brand)} project</a>. It is run by an individual, not by that project's developers, not by your school
					district, and not by Edupoint. Nothing here is official, and no one involved with
					StudentVUE has reviewed or approved it.</p> <p>That matters for this page specifically: the assurances below describe how the code
					running on this server behaves. They are worth exactly as much as your trust in the person
					running it.</p> <p class="text-secondary-foreground">Why there is a server at all</p> <p>The original ${escape_html(brand)} sent your username and password from your own device straight to your district's
					student portal, and no request touched an intermediate server. In July 2026 Edupoint retired
					the mobile service that made this possible. The replacement that still works, your district's
					web portal, authenticates with session cookies and does not permit browsers to call it from
					another website. A browser physically cannot make those requests, so this build relays them
					through its own server.</p> <p class="text-secondary-foreground">What that means</p> <p>When this site loads your grades, your username, password, and district domain are sent to
					this site's server, which signs in to your district's portal on your behalf and passes the
					result back to your device.</p> <p>This is a real reduction in privacy compared to how ${escape_html(brand)} originally worked, and it is not
					something that can be engineered around. It is stated plainly here so you can decide whether
					you are comfortable with it.</p> <p class="text-secondary-foreground">What this site does not do</p> <p>There are no accounts and no database. Your credentials are held in memory only for as
					long as a request takes, and are never written to disk, never logged, and never sent
					anywhere other than your own district's portal.</p> <p>To avoid signing in again on every page, the server keeps your portal session cookie in
					memory for up to half an hour, filed under an irreversible fingerprint of your login
					rather than the login itself. It is discarded after that, and whenever the server
					restarts.</p> <p>Your grades themselves are stored only in your own browser, and the grade calculations run
					entirely on your device.</p> <p class="text-secondary-foreground">If you would rather not trust this server</p> `);
          {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push(`<p>This build's source has not been released yet, so for now you cannot check any of the
						above for yourself or host your own copy. The original project it is based on is open
						source and can be <a${attr("href", upstreamLink)} target="_blank" rel="noreferrer" class="underline">read and self-hosted</a>, but that code is not what is running here.</p> <p>If handing your portal login to a server you cannot inspect is not acceptable to you — a
						reasonable position — use your district's portal directly instead.</p>`);
          }
          $$renderer3.push(`<!--]--> <p class="text-secondary-foreground">The longer version</p> <p>Everything above is the summary. If you want to see exactly where your username and
					password travel, what your browser stores and for how long, who else is technically on the
					path, and where this arrangement is weakest, it is all written out.</p> <p class="text-secondary-foreground">Reporting a problem</p> <p>There is no public issue tracker or support address yet; one will follow when the source
					is released. Until then, report problems to whoever gave you the link to this site.</p>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> `);
      Card_footer($$renderer2, {
        children: ($$renderer3) => {
          Button($$renderer3, {
            href: "/privacy/data",
            variant: "outline",
            class: "h-auto w-full py-3 whitespace-normal",
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->See exactly how your data moves `);
              Arrow_right($$renderer4, {});
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!---->`);
    },
    $$slots: { default: true }
  });
  $$renderer.push(`<!----></main></div>`);
}
export {
  _page as default
};
