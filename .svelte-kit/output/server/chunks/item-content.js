import { a0 as spread_props, a8 as escape_html, a1 as attr_class, a2 as attr, a3 as clsx, a9 as attributes, ae as bind_props } from "./index2.js";
import { g as getRelativeTime } from "./index5.js";
import { B as Badge } from "./badge.js";
import { I as Icon } from "./Icon.js";
import { c as cn } from "./utils2.js";
function Clock($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      ["path", { "d": "M12 6v6l4 2" }],
      ["circle", { "cx": "12", "cy": "12", "r": "10" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "clock" },
      /**
       * @component @name Clock
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgNnY2bDQgMiIgLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/clock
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
function RefreshIndicator($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { lastRefresh, canRefresh, refresh } = $$props;
    Badge($$renderer2, {
      variant: "secondary",
      class: "text-tertiary-foreground mx-auto my-2 p-1 px-3 text-sm",
      children: ($$renderer3) => {
        Clock($$renderer3, { class: "h-4 w-4" });
        $$renderer3.push(`<!----> Last updated ${escape_html(getRelativeTime(new Date(lastRefresh)))} <button${attr_class(clsx(canRefresh ? "cursor-pointer underline" : "cursor-not-allowed"))}${attr("disabled", !canRefresh, true)}>Refresh</button>`);
      },
      $$slots: { default: true }
    });
  });
}
function Item_content($$renderer, $$props) {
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
      "data-slot": "item-content",
      class: clsx(cn("flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none", className)),
      ...restProps
    })}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref });
  });
}
export {
  Item_content as I,
  RefreshIndicator as R
};
