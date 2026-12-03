import NumberFlowLite, { define, formatToData, renderInnerHTML } from "number-flow/lite";
import "clsx";
import { w as writable, d as derived, r as readable } from "./index.js";
import "number-flow/plugins";
import { a6 as getContext, $ as setContext, an as sanitize_props, ao as rest_props, ap as fallback, aq as store_set, a9 as attributes, ae as bind_props } from "./index2.js";
import { h as html } from "./html.js";
let groupKey = /* @__PURE__ */ Symbol("group");
function setGroupContext(ctx) {
  setContext(groupKey, ctx);
}
function getGroupContext() {
  return getContext(groupKey);
}
class NumberFlowElement extends NumberFlowLite {
  set __svelte_batched(batched) {
    this.batched = batched;
  }
  set data(data) {
    super.data = data;
  }
}
Object.keys(NumberFlowElement.defaultProps).forEach((key) => {
  Object.defineProperty(NumberFlowElement.prototype, `__svelte_${key.toLowerCase()}`, {
    set(value) {
      this[key] = value;
    },
    enumerable: true,
    configurable: true
  });
});
define("number-flow-svelte", NumberFlowElement);
function NumberFlow($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const $$restProps = rest_props($$sanitized_props, [
    "locales",
    "format",
    "value",
    "prefix",
    "suffix",
    "willChange",
    "transformTiming",
    "spinTiming",
    "opacityTiming",
    "animated",
    "respectMotionPreference",
    "trend",
    "plugins",
    "digits",
    "el"
  ]);
  $$renderer.component(($$renderer2) => {
    let formatter, data;
    let locales = fallback($$props["locales"], () => void 0, true);
    let format = fallback($$props["format"], () => void 0, true);
    let value = $$props["value"];
    let prefix = fallback($$props["prefix"], () => void 0, true);
    let suffix = fallback($$props["suffix"], () => void 0, true);
    let willChange = fallback($$props["willChange"], false);
    let transformTiming = fallback($$props["transformTiming"], () => NumberFlowElement.defaultProps.transformTiming, true);
    let spinTiming = fallback($$props["spinTiming"], () => NumberFlowElement.defaultProps.spinTiming, true);
    let opacityTiming = fallback($$props["opacityTiming"], () => NumberFlowElement.defaultProps.opacityTiming, true);
    let animated = fallback($$props["animated"], () => NumberFlowElement.defaultProps.animated, true);
    let respectMotionPreference = fallback($$props["respectMotionPreference"], () => NumberFlowElement.defaultProps.respectMotionPreference, true);
    let trend = fallback($$props["trend"], () => NumberFlowElement.defaultProps.trend, true);
    let plugins = fallback($$props["plugins"], () => NumberFlowElement.defaultProps.plugins, true);
    let digits = fallback($$props["digits"], () => NumberFlowElement.defaultProps.digits, true);
    let el = fallback($$props["el"], () => void 0, true);
    const elStore = writable(el);
    const group = getGroupContext();
    group?.register?.(elStore);
    store_set(elStore, el);
    formatter = new Intl.NumberFormat(locales, format);
    data = formatToData(value, formatter, prefix, suffix);
    $$renderer2.push(`<number-flow-svelte${attributes(
      {
        ...$$restProps,
        "data-will-change": willChange ? "" : void 0,
        __svelte_batched: Boolean(group),
        __svelte_transformtiming: transformTiming,
        __svelte_spintiming: spinTiming,
        __svelte_opacitytiming: opacityTiming,
        __svelte_animated: animated,
        __svelte_respectmotionpreference: respectMotionPreference,
        __svelte_trend: trend,
        __svelte_plugins: plugins,
        __svelte_digits: digits,
        data
      },
      void 0,
      void 0,
      void 0,
      2
    )}>${html(renderInnerHTML(data))}</number-flow-svelte>`);
    bind_props($$props, {
      locales,
      format,
      value,
      prefix,
      suffix,
      willChange,
      transformTiming,
      spinTiming,
      opacityTiming,
      animated,
      respectMotionPreference,
      trend,
      plugins,
      digits,
      el
    });
  });
}
const canAnimate = readable(false, (set) => {
});
const prefersReducedMotion = readable(false, (set) => {
});
derived([canAnimate, prefersReducedMotion], ([canAnimate2, prefersReducedMotion2]) => canAnimate2 && !prefersReducedMotion2);
export {
  NumberFlow as N,
  setGroupContext as s
};
