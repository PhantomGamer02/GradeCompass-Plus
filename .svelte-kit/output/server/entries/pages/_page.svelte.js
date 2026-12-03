import { a0 as spread_props, ac as head, a2 as attr, a8 as escape_html, a4 as ensure_array_like, a1 as attr_class, ab as stringify, a3 as clsx } from "../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/state.svelte.js";
import "buffer";
import { b as brand, d as disclaimer } from "../../chunks/brand.js";
import { B as Button } from "../../chunks/button.js";
import { C as Card } from "../../chunks/card.js";
import { C as Card_header, a as Card_title, b as Card_content } from "../../chunks/card-title.js";
import "clsx";
import { C as Card_footer } from "../../chunks/card-footer.js";
import { o as openDemo } from "../../chunks/demo.svelte.js";
import { L as Log_in } from "../../chunks/log-in.js";
import { I as Icon } from "../../chunks/Icon.js";
function Bell_dot($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      ["path", { "d": "M10.268 21a2 2 0 0 0 3.464 0" }],
      [
        "path",
        {
          "d": "M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673 9 9 0 0 1-.585-.665"
        }
      ],
      ["circle", { "cx": "18", "cy": "8", "r": "3" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "bell-dot" },
      /**
       * @component @name BellDot
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAuMjY4IDIxYTIgMiAwIDAgMCAzLjQ2NCAwIiAvPgogIDxwYXRoIGQ9Ik0xMy45MTYgMi4zMTRBNiA2IDAgMCAwIDYgOGMwIDQuNDk5LTEuNDExIDUuOTU2LTIuNzQgNy4zMjdBMSAxIDAgMCAwIDQgMTdoMTZhMSAxIDAgMCAwIC43NC0xLjY3MyA5IDkgMCAwIDEtLjU4NS0uNjY1IiAvPgogIDxjaXJjbGUgY3g9IjE4IiBjeT0iOCIgcj0iMyIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/bell-dot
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
function Calculator($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "rect",
        { "width": "16", "height": "20", "x": "4", "y": "2", "rx": "2" }
      ],
      ["line", { "x1": "8", "x2": "16", "y1": "6", "y2": "6" }],
      ["line", { "x1": "16", "x2": "16", "y1": "14", "y2": "18" }],
      ["path", { "d": "M16 10h.01" }],
      ["path", { "d": "M12 10h.01" }],
      ["path", { "d": "M8 10h.01" }],
      ["path", { "d": "M12 14h.01" }],
      ["path", { "d": "M8 14h.01" }],
      ["path", { "d": "M12 18h.01" }],
      ["path", { "d": "M8 18h.01" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "calculator" },
      /**
       * @component @name Calculator
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTYiIGhlaWdodD0iMjAiIHg9IjQiIHk9IjIiIHJ4PSIyIiAvPgogIDxsaW5lIHgxPSI4IiB4Mj0iMTYiIHkxPSI2IiB5Mj0iNiIgLz4KICA8bGluZSB4MT0iMTYiIHgyPSIxNiIgeTE9IjE0IiB5Mj0iMTgiIC8+CiAgPHBhdGggZD0iTTE2IDEwaC4wMSIgLz4KICA8cGF0aCBkPSJNMTIgMTBoLjAxIiAvPgogIDxwYXRoIGQ9Ik04IDEwaC4wMSIgLz4KICA8cGF0aCBkPSJNMTIgMTRoLjAxIiAvPgogIDxwYXRoIGQ9Ik04IDE0aC4wMSIgLz4KICA8cGF0aCBkPSJNMTIgMThoLjAxIiAvPgogIDxwYXRoIGQ9Ik04IDE4aC4wMSIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/calculator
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
function Chart_line($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      ["path", { "d": "M3 3v16a2 2 0 0 0 2 2h16" }],
      ["path", { "d": "m19 9-5 5-4-4-3 3" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "chart-line" },
      /**
       * @component @name ChartLine
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyAzdjE2YTIgMiAwIDAgMCAyIDJoMTYiIC8+CiAgPHBhdGggZD0ibTE5IDktNSA1LTQtNC0zIDMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/chart-line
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
function Folder_lock($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "rect",
        { "width": "8", "height": "5", "x": "14", "y": "17", "rx": "1" }
      ],
      [
        "path",
        {
          "d": "M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"
        }
      ],
      ["path", { "d": "M20 17v-2a2 2 0 1 0-4 0v2" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "folder-lock" },
      /**
       * @component @name FolderLock
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI1IiB4PSIxNCIgeT0iMTciIHJ4PSIxIiAvPgogIDxwYXRoIGQ9Ik0xMCAyMEg0YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yaDMuOWEyIDIgMCAwIDEgMS42OS45bC44MSAxLjJhMiAyIDAgMCAwIDEuNjcuOUgyMGEyIDIgMCAwIDEgMiAydjIuNSIgLz4KICA8cGF0aCBkPSJNMjAgMTd2LTJhMiAyIDAgMSAwLTQgMHYyIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/folder-lock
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
function Play($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
        }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "play" },
      /**
       * @component @name Play
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNSA1YTIgMiAwIDAgMSAzLjAwOC0xLjcyOGwxMS45OTcgNi45OThhMiAyIDAgMCAxIC4wMDMgMy40NThsLTEyIDdBMiAyIDAgMCAxIDUgMTl6IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/play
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
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const features = [
      {
        icon: Chart_line,
        title: "Grade Chart",
        description: "Visually see how your grade changes over time, how each assignment affects your grade, how categories are broken down, and which new assignments were put in."
      },
      {
        icon: Calculator,
        title: "Grade Calculator",
        description: `${brand}'s powerful Hypothetical Mode lets you calculate what your grade would be if you got a score on an assignment, what you need to get on your final, and much more.`
      },
      {
        icon: Bell_dot,
        title: "Attendance and more",
        description: `${brand} breaks down your attendance by day and shows what periods you missed. It also shows your report cards, documents, and mail.`
      },
      {
        icon: Folder_lock,
        title: "No Accounts, No Storage",
        description: `This site has no accounts and no database. Your credentials are relayed to your district's portal to fetch your grades and are never stored. Your grades stay on your device.`,
        link: { href: "/privacy", text: "Learn more" }
      }
    ];
    function demoImage($$renderer3, dark) {
      $$renderer3.push(`<img${attr("src", `/demo_${stringify(dark ? "dark" : "light")}.webp`)}${attr_class(clsx(dark ? "hidden dark:block" : "dark:hidden"))} width="2268" height="1620" alt="GradeCompass class page demonstrating hypothetical mode"/>`);
    }
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(brand)} - An advanced grade calculator</title>`);
      });
    });
    $$renderer2.push(`<div class="flex min-h-screen flex-col items-center justify-center"><div class="m-4 flex grow flex-col items-center gap-4"><div class="xs:gap-0 flex flex-col-reverse items-center gap-4 perspective-normal xl:m-8 xl:my-16 xl:flex-row xl:gap-4"><main class="xs:relative xs:-top-16 xs:-mb-16 z-10 flex flex-col items-center gap-4 xl:static xl:top-0 xl:z-0 xl:mb-0">`);
    Card($$renderer2, {
      class: "xs:shadow-lg max-w-sm xl:shadow-sm",
      children: ($$renderer3) => {
        Card_header($$renderer3, {
          children: ($$renderer4) => {
            Card_title($$renderer4, {
              class: "mx-auto flex items-center gap-2 text-2xl font-bold tracking-tight",
              children: ($$renderer5) => {
                $$renderer5.push(`<img src="/favicon.svg" class="h-8 w-8"${attr("alt", `${stringify(brand)} icon`)}/> ${escape_html(brand)}`);
              },
              $$slots: { default: true }
            });
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        Card_content($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<p>An advanced grade calculator designed to interface with StudentVUE®.</p>`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----> `);
        Card_footer($$renderer3, {
          class: "flex gap-2",
          children: ($$renderer4) => {
            Button($$renderer4, {
              size: "lg",
              href: "/login",
              class: "flex-1",
              children: ($$renderer5) => {
                Log_in($$renderer5, {});
                $$renderer5.push(`<!----> Log in`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----> `);
            Button($$renderer4, {
              size: "lg",
              variant: "card",
              class: "flex-1",
              onclick: openDemo,
              children: ($$renderer5) => {
                Play($$renderer5, {});
                $$renderer5.push(`<!----> Try demo`);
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
    $$renderer2.push(`<!----> `);
    {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<p class="text-muted-foreground text-xs">Source code will be published later.</p>`);
    }
    $$renderer2.push(`<!--]--></main> <div class="border-primary-foreground xs:rotate-x-1 max-w-4xl flex-1 overflow-hidden rounded-xl border-2 shadow-sm xl:max-w-4xl xl:-translate-x-6 xl:scale-90 xl:rotate-x-1 xl:-rotate-y-5 xl:shadow-lg">`);
    demoImage($$renderer2, false);
    $$renderer2.push(`<!----> `);
    demoImage($$renderer2, true);
    $$renderer2.push(`<!----></div></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4"><!--[-->`);
    const each_array = ensure_array_like(features);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let { icon: Icon2, title, description, link } = each_array[$$index];
      Card($$renderer2, {
        class: "max-w-sm",
        children: ($$renderer3) => {
          Card_header($$renderer3, {
            children: ($$renderer4) => {
              Card_title($$renderer4, {
                class: "flex items-center gap-2 text-xl",
                children: ($$renderer5) => {
                  Icon2($$renderer5, { class: "h-5 w-5" });
                  $$renderer5.push(`<!----> ${escape_html(title)}`);
                },
                $$slots: { default: true }
              });
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> `);
          Card_content($$renderer3, {
            class: "text-tertiary-foreground",
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->${escape_html(description)} `);
              if (link) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<a${attr("href", link.href)} class="text-foreground underline">${escape_html(link.text)}</a>`);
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
    }
    $$renderer2.push(`<!--]--></div> <footer class="text-muted-foreground max-w-2xl px-4 pb-4 text-center text-xs text-balance">${escape_html(disclaimer)} <a href="/privacy" class="underline">Who runs this site</a>.</footer></div></div>`);
  });
}
export {
  _page as default
};
