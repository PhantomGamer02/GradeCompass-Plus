import { a0 as spread_props } from "./index2.js";
import { c as cn } from "./utils2.js";
import { L as Loader_circle } from "./loader-circle.js";
function Spinner($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { class: className, $$slots, $$events, ...restProps } = $$props;
    Loader_circle($$renderer2, spread_props([
      {
        role: "status",
        "aria-label": "Loading",
        class: cn("size-4 animate-spin", className)
      },
      restProps
    ]));
  });
}
export {
  Spinner as S
};
