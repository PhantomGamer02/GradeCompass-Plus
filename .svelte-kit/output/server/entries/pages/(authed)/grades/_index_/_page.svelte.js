import { ai as noop, a9 as attributes, a3 as clsx, ae as bind_props, af as props_id, ad as derived, a0 as spread_props, aj as slot, a1 as attr_class, a8 as escape_html, a4 as ensure_array_like, ab as stringify, $ as setContext, a6 as getContext, ak as element, al as state, r as render_effect, V as set, am as deferred, d as get$1, a5 as hasContext, a2 as attr, a7 as attr_style, ac as head } from "../../../../../chunks/index2.js";
import { p as page } from "../../../../../chunks/index3.js";
import { L as LocalStorageKey, b as bgColorVariants, n as numberFlowDefaultEasing, r as removeCourseType, t as tailwindColors } from "../../../../../chunks/index5.js";
import { b as brand } from "../../../../../chunks/brand.js";
import { A as Alert } from "../../../../../chunks/alert.js";
import "clsx";
import { A as Alert_title } from "../../../../../chunks/alert-title.js";
import { b as buttonVariants, B as Button } from "../../../../../chunks/button.js";
import { I as Input, C as Checkbox, L as Label, s as snapshot, F as Field, a as Field_label } from "../../../../../chunks/field-label.js";
import { d as demoState } from "../../../../../chunks/demo.svelte.js";
import { P as Progress, b as getSynergyCourseAssignmentCategories, s as seenAssignmentIDs } from "../../../../../chunks/progress.js";
import { P as Popper_layer_force_mount, b as Popper_layer, g as getFloatingContentCSSVars, c as Floating_layer_anchor, a as Floating_layer, d as getActiveGradebook } from "../../../../../chunks/gradebook.js";
import { s as setGroupContext, N as NumberFlow } from "../../../../../chunks/index4.js";
import { T as Tabs, a as Tabs_list, b as Tabs_trigger, c as Tabs_content } from "../../../../../chunks/tabs-trigger.js";
import { D as DateBadge } from "../../../../../chunks/DateBadge.js";
import { B as Badge } from "../../../../../chunks/badge.js";
import { C as Card } from "../../../../../chunks/card.js";
import { c as cn } from "../../../../../chunks/utils2.js";
import { c as createId$1, b as boxWith, m as mergeProps, C as Context$1, w as watch$1, a as attachRef, g as isTouch, E as ENTER, S as SPACE, d as isElement, e as createBitsAttrs, h as getDataOpenClosed, j as boolToStr, n as noop$1, R as RovingFocusGroup, f as boolToEmptyStrOrUndef, k as getAriaChecked } from "../../../../../chunks/create-id.js";
import { P as PresenceManager, o as onDestroy } from "../../../../../chunks/presence-manager.svelte.js";
import { S as SafePolygon } from "../../../../../chunks/safe-polygon.svelte.js";
import { isTabbable } from "tabbable";
import { d as DOMContext, P as Portal } from "../../../../../chunks/scroll-lock.js";
import { S as Select, a as Select_trigger, b as Select_content, c as Select_group, d as Select_label, e as Select_item } from "../../../../../chunks/select-trigger.js";
import { I as Icon } from "../../../../../chunks/Icon.js";
import { A as Alert_description } from "../../../../../chunks/alert-description.js";
import { C as Circle_alert, I as Item_title } from "../../../../../chunks/circle-alert.js";
import { I as Item } from "../../../../../chunks/item-media.js";
import { T as Table, b as Table_row, a as Table_body, c as Table_cell } from "../../../../../chunks/table-row.js";
import { Logger, format, localPoint, sortFunc, unique, isLiteralObject, Duration, DateToken, PeriodType, greatestAbs, notNull } from "@layerstack/utils";
import { cls } from "@layerstack/tailwind";
import memoize from "memoize";
import { c as createSubscriber, M as MediaQuery, S as SvelteSet, a as SvelteMap } from "../../../../../chunks/index-server.js";
import { InternSet, max, min, bisector, extent, range, quantile, sum } from "d3-array";
import { quadtree } from "d3-quadtree";
import { scaleTime, scaleLinear, scaleBand, scaleSqrt, scaleOrdinal } from "d3-scale";
import { get } from "lodash-es";
import { rgb } from "d3-color";
import { geoPath, geoTransform } from "d3-geo";
import { path } from "d3-path";
import { curveLinearClosed, lineRadial, line, pointRadial, arc, areaRadial, area, stack, stackOffsetExpand, stackOffsetDiverging, stackOffsetNone } from "d3-shape";
import { interpolatePath } from "d3-interpolate-path";
import { objectId } from "@layerstack/utils/object";
import { Delaunay } from "d3-delaunay";
import { geoVoronoi } from "d3-geo-voronoi";
import "@dagrejs/dagre";
import "d3-tile";
import "d3-sankey";
import { timeTicks, timeYear, timeDay, timeHour, timeMinute, timeSecond, timeMillisecond } from "d3-time";
import { quantize, interpolate, interpolateRound } from "d3-interpolate";
import { D as Dialog, a as Dialog_content } from "../../../../../chunks/dialog-content.js";
import { D as Dialog_header, a as Dialog_title, b as Dialog_description } from "../../../../../chunks/dialog-description2.js";
import { d as DialogTriggerState, X } from "../../../../../chunks/x.js";
import { H as Hidden_input } from "../../../../../chunks/check.js";
import { C as Circle_x } from "../../../../../chunks/circle-x.js";
const now = () => Date.now();
const raf = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (_) => noop()
  ),
  now: () => now(),
  tasks: /* @__PURE__ */ new Set()
};
function loop(callback) {
  let task;
  if (raf.tasks.size === 0) ;
  return {
    promise: new Promise((fulfill) => {
      raf.tasks.add(task = { c: callback, f: fulfill });
    }),
    abort() {
      raf.tasks.delete(task);
    }
  };
}
function Number_input($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      value = void 0,
      type = "number",
      class: className,
      "data-slot": dataSlot = "input",
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const getValue = () => value ?? null;
    $$renderer2.push(`<input${attributes(
      {
        "data-slot": dataSlot,
        class: clsx(cn("border-input bg-background selection:bg-primary dark:bg-input/30 selection:text-primary-foreground ring-offset-background placeholder:text-muted-foreground flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", className)),
        type,
        value: getValue(),
        ...restProps
      },
      void 0,
      void 0,
      void 0,
      4
    )}/>`);
    bind_props($$props, { ref, value });
  });
}
function Dialog_trigger$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId$1(uid),
      ref = null,
      children,
      child,
      disabled = false,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const triggerState = DialogTriggerState.create({
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v),
      disabled: boxWith(() => Boolean(disabled))
    });
    const mergedProps = mergeProps(restProps, triggerState.props);
    if (child) {
      $$renderer2.push("<!--[-->");
      child($$renderer2, { props: mergedProps });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<button${attributes({ ...mergedProps })}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></button>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
const popoverAttrs = createBitsAttrs({
  component: "popover",
  parts: ["root", "trigger", "content", "close", "overlay"]
});
const PopoverRootContext = new Context$1("Popover.Root");
class PopoverRootState {
  static create(opts) {
    return PopoverRootContext.set(new PopoverRootState(opts));
  }
  opts;
  contentNode = null;
  contentPresence;
  triggerNode = null;
  overlayNode = null;
  overlayPresence;
  // hover tracking state
  openedViaHover = false;
  hasInteractedWithContent = false;
  hoverCooldown = false;
  closeDelay = 0;
  #closeTimeout = null;
  #domContext = null;
  constructor(opts) {
    this.opts = opts;
    this.contentPresence = new PresenceManager({
      ref: boxWith(() => this.contentNode),
      open: this.opts.open,
      onComplete: () => {
        this.opts.onOpenChangeComplete.current(this.opts.open.current);
      }
    });
    this.overlayPresence = new PresenceManager({ ref: boxWith(() => this.overlayNode), open: this.opts.open });
    watch$1(() => this.opts.open.current, (isOpen) => {
      if (!isOpen) {
        this.openedViaHover = false;
        this.hasInteractedWithContent = false;
        this.#clearCloseTimeout();
      }
    });
  }
  setDomContext(ctx) {
    this.#domContext = ctx;
  }
  #clearCloseTimeout() {
    if (this.#closeTimeout !== null && this.#domContext) {
      this.#domContext.clearTimeout(this.#closeTimeout);
      this.#closeTimeout = null;
    }
  }
  toggleOpen() {
    this.#clearCloseTimeout();
    this.opts.open.current = !this.opts.open.current;
  }
  handleClose() {
    this.#clearCloseTimeout();
    if (!this.opts.open.current) return;
    this.opts.open.current = false;
  }
  handleHoverOpen() {
    this.#clearCloseTimeout();
    if (this.opts.open.current) return;
    this.openedViaHover = true;
    this.opts.open.current = true;
  }
  handleHoverClose() {
    if (!this.opts.open.current) return;
    if (this.openedViaHover && !this.hasInteractedWithContent) {
      this.opts.open.current = false;
    }
  }
  handleDelayedHoverClose() {
    if (!this.opts.open.current) return;
    if (!this.openedViaHover || this.hasInteractedWithContent) return;
    this.#clearCloseTimeout();
    if (this.closeDelay <= 0) {
      this.opts.open.current = false;
    } else if (this.#domContext) {
      this.#closeTimeout = this.#domContext.setTimeout(
        () => {
          if (this.openedViaHover && !this.hasInteractedWithContent) {
            this.opts.open.current = false;
          }
          this.#closeTimeout = null;
        },
        this.closeDelay
      );
    }
  }
  cancelDelayedClose() {
    this.#clearCloseTimeout();
  }
  markInteraction() {
    this.hasInteractedWithContent = true;
    this.#clearCloseTimeout();
  }
}
class PopoverTriggerState {
  static create(opts) {
    return new PopoverTriggerState(opts, PopoverRootContext.get());
  }
  opts;
  root;
  attachment;
  domContext;
  #openTimeout = null;
  #closeTimeout = null;
  #isHovering = false;
  constructor(opts, root) {
    this.opts = opts;
    this.root = root;
    this.attachment = attachRef(this.opts.ref, (v) => this.root.triggerNode = v);
    this.domContext = new DOMContext(opts.ref);
    this.root.setDomContext(this.domContext);
    this.onclick = this.onclick.bind(this);
    this.onkeydown = this.onkeydown.bind(this);
    this.onpointerenter = this.onpointerenter.bind(this);
    this.onpointerleave = this.onpointerleave.bind(this);
    watch$1(() => this.opts.closeDelay.current, (delay) => {
      this.root.closeDelay = delay;
    });
  }
  #clearOpenTimeout() {
    if (this.#openTimeout !== null) {
      this.domContext.clearTimeout(this.#openTimeout);
      this.#openTimeout = null;
    }
  }
  #clearCloseTimeout() {
    if (this.#closeTimeout !== null) {
      this.domContext.clearTimeout(this.#closeTimeout);
      this.#closeTimeout = null;
    }
  }
  #clearAllTimeouts() {
    this.#clearOpenTimeout();
    this.#clearCloseTimeout();
  }
  onpointerenter(e) {
    if (this.opts.disabled.current) return;
    if (!this.opts.openOnHover.current) return;
    if (isTouch(e)) return;
    this.#isHovering = true;
    this.#clearCloseTimeout();
    this.root.cancelDelayedClose();
    if (this.root.opts.open.current || this.root.hoverCooldown) return;
    const delay = this.opts.openDelay.current;
    if (delay <= 0) {
      this.root.handleHoverOpen();
    } else {
      this.#openTimeout = this.domContext.setTimeout(
        () => {
          this.root.handleHoverOpen();
          this.#openTimeout = null;
        },
        delay
      );
    }
  }
  onpointerleave(e) {
    if (this.opts.disabled.current) return;
    if (!this.opts.openOnHover.current) return;
    if (isTouch(e)) return;
    this.#isHovering = false;
    this.#clearOpenTimeout();
    this.root.hoverCooldown = false;
  }
  onclick(e) {
    if (this.opts.disabled.current) return;
    if (e.button !== 0) return;
    this.#clearAllTimeouts();
    if (this.#isHovering && this.root.opts.open.current && this.root.openedViaHover) {
      this.root.openedViaHover = false;
      this.root.hasInteractedWithContent = true;
      return;
    }
    if (this.#isHovering && this.opts.openOnHover.current && this.root.opts.open.current) {
      this.root.hoverCooldown = true;
    }
    if (this.root.hoverCooldown && !this.root.opts.open.current) {
      this.root.hoverCooldown = false;
    }
    this.root.toggleOpen();
  }
  onkeydown(e) {
    if (this.opts.disabled.current) return;
    if (!(e.key === ENTER || e.key === SPACE)) return;
    e.preventDefault();
    this.#clearAllTimeouts();
    this.root.toggleOpen();
  }
  #getAriaControls() {
    if (this.root.opts.open.current && this.root.contentNode?.id) {
      return this.root.contentNode?.id;
    }
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    "aria-haspopup": "dialog",
    "aria-expanded": boolToStr(this.root.opts.open.current),
    "data-state": getDataOpenClosed(this.root.opts.open.current),
    "aria-controls": this.#getAriaControls(),
    [popoverAttrs.trigger]: "",
    disabled: this.opts.disabled.current,
    //
    onkeydown: this.onkeydown,
    onclick: this.onclick,
    onpointerenter: this.onpointerenter,
    onpointerleave: this.onpointerleave,
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class PopoverContentState {
  static create(opts) {
    return new PopoverContentState(opts, PopoverRootContext.get());
  }
  opts;
  root;
  attachment;
  constructor(opts, root) {
    this.opts = opts;
    this.root = root;
    this.attachment = attachRef(this.opts.ref, (v) => this.root.contentNode = v);
    this.onpointerdown = this.onpointerdown.bind(this);
    this.onfocusin = this.onfocusin.bind(this);
    this.onpointerenter = this.onpointerenter.bind(this);
    this.onpointerleave = this.onpointerleave.bind(this);
    new SafePolygon({
      triggerNode: () => this.root.triggerNode,
      contentNode: () => this.root.contentNode,
      enabled: () => this.root.opts.open.current && this.root.openedViaHover && !this.root.hasInteractedWithContent,
      onPointerExit: () => {
        this.root.handleDelayedHoverClose();
      }
    });
  }
  onpointerdown(_) {
    this.root.markInteraction();
  }
  onfocusin(e) {
    const target = e.target;
    if (isElement(target) && isTabbable(target)) {
      this.root.markInteraction();
    }
  }
  onpointerenter(e) {
    if (isTouch(e)) return;
    this.root.cancelDelayedClose();
  }
  onpointerleave(e) {
    if (isTouch(e)) return;
  }
  onInteractOutside = (e) => {
    this.opts.onInteractOutside.current(e);
    if (e.defaultPrevented) return;
    if (!isElement(e.target)) return;
    const closestTrigger = e.target.closest(popoverAttrs.selector("trigger"));
    if (closestTrigger && closestTrigger === this.root.triggerNode) return;
    if (this.opts.customAnchor.current) {
      if (isElement(this.opts.customAnchor.current)) {
        if (this.opts.customAnchor.current.contains(e.target)) return;
      } else if (typeof this.opts.customAnchor.current === "string") {
        const el = document.querySelector(this.opts.customAnchor.current);
        if (el && el.contains(e.target)) return;
      }
    }
    this.root.handleClose();
  };
  onEscapeKeydown = (e) => {
    this.opts.onEscapeKeydown.current(e);
    if (e.defaultPrevented) return;
    this.root.handleClose();
  };
  get shouldRender() {
    return this.root.contentPresence.shouldRender;
  }
  get shouldTrapFocus() {
    if (this.root.openedViaHover && !this.root.hasInteractedWithContent) return false;
    return true;
  }
  #snippetProps = derived(() => ({ open: this.root.opts.open.current }));
  get snippetProps() {
    return this.#snippetProps();
  }
  set snippetProps($$value) {
    return this.#snippetProps($$value);
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    tabindex: -1,
    "data-state": getDataOpenClosed(this.root.opts.open.current),
    [popoverAttrs.content]: "",
    style: { pointerEvents: "auto" },
    onpointerdown: this.onpointerdown,
    onfocusin: this.onfocusin,
    onpointerenter: this.onpointerenter,
    onpointerleave: this.onpointerleave,
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
  popperProps = {
    onInteractOutside: this.onInteractOutside,
    onEscapeKeydown: this.onEscapeKeydown
  };
}
function Popover_content$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      child,
      children,
      ref = null,
      id = createId$1(uid),
      forceMount = false,
      onOpenAutoFocus = noop$1,
      onCloseAutoFocus = noop$1,
      onEscapeKeydown = noop$1,
      onInteractOutside = noop$1,
      trapFocus = true,
      preventScroll = false,
      customAnchor = null,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const contentState = PopoverContentState.create({
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v),
      onInteractOutside: boxWith(() => onInteractOutside),
      onEscapeKeydown: boxWith(() => onEscapeKeydown),
      customAnchor: boxWith(() => customAnchor)
    });
    const mergedProps = mergeProps(restProps, contentState.props);
    const effectiveTrapFocus = trapFocus && contentState.shouldTrapFocus;
    function handleOpenAutoFocus(e) {
      if (!contentState.shouldTrapFocus) {
        e.preventDefault();
      }
      onOpenAutoFocus(e);
    }
    if (forceMount) {
      $$renderer2.push("<!--[-->");
      {
        let popper = function($$renderer3, { props, wrapperProps }) {
          const finalProps = mergeProps(props, { style: getFloatingContentCSSVars("popover") });
          if (child) {
            $$renderer3.push("<!--[-->");
            child($$renderer3, {
              props: finalProps,
              wrapperProps,
              ...contentState.snippetProps
            });
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push(`<div${attributes({ ...wrapperProps })}><div${attributes({ ...finalProps })}>`);
            children?.($$renderer3);
            $$renderer3.push(`<!----></div></div>`);
          }
          $$renderer3.push(`<!--]-->`);
        };
        Popper_layer_force_mount($$renderer2, spread_props([
          mergedProps,
          contentState.popperProps,
          {
            ref: contentState.opts.ref,
            enabled: contentState.root.opts.open.current,
            id,
            trapFocus: effectiveTrapFocus,
            preventScroll,
            loop: true,
            forceMount: true,
            customAnchor,
            onOpenAutoFocus: handleOpenAutoFocus,
            onCloseAutoFocus,
            shouldRender: contentState.shouldRender,
            popper,
            $$slots: { popper: true }
          }
        ]));
      }
    } else {
      $$renderer2.push("<!--[!-->");
      if (!forceMount) {
        $$renderer2.push("<!--[-->");
        {
          let popper = function($$renderer3, { props, wrapperProps }) {
            const finalProps = mergeProps(props, { style: getFloatingContentCSSVars("popover") });
            if (child) {
              $$renderer3.push("<!--[-->");
              child($$renderer3, {
                props: finalProps,
                wrapperProps,
                ...contentState.snippetProps
              });
              $$renderer3.push(`<!---->`);
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push(`<div${attributes({ ...wrapperProps })}><div${attributes({ ...finalProps })}>`);
              children?.($$renderer3);
              $$renderer3.push(`<!----></div></div>`);
            }
            $$renderer3.push(`<!--]-->`);
          };
          Popper_layer($$renderer2, spread_props([
            mergedProps,
            contentState.popperProps,
            {
              ref: contentState.opts.ref,
              open: contentState.root.opts.open.current,
              id,
              trapFocus: effectiveTrapFocus,
              preventScroll,
              loop: true,
              forceMount: false,
              customAnchor,
              onOpenAutoFocus: handleOpenAutoFocus,
              onCloseAutoFocus,
              shouldRender: contentState.shouldRender,
              popper,
              $$slots: { popper: true }
            }
          ]));
        }
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
function Popover_trigger$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      children,
      child,
      id = createId$1(uid),
      ref = null,
      type = "button",
      disabled = false,
      openOnHover = false,
      openDelay = 700,
      closeDelay = 300,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const triggerState = PopoverTriggerState.create({
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v),
      disabled: boxWith(() => Boolean(disabled)),
      openOnHover: boxWith(() => openOnHover),
      openDelay: boxWith(() => openDelay),
      closeDelay: boxWith(() => closeDelay)
    });
    const mergedProps = mergeProps(restProps, triggerState.props, { type });
    Floating_layer_anchor($$renderer2, {
      id,
      ref: triggerState.opts.ref,
      children: ($$renderer3) => {
        if (child) {
          $$renderer3.push("<!--[-->");
          child($$renderer3, { props: mergedProps });
          $$renderer3.push(`<!---->`);
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`<button${attributes({ ...mergedProps })}>`);
          children?.($$renderer3);
          $$renderer3.push(`<!----></button>`);
        }
        $$renderer3.push(`<!--]-->`);
      }
    });
    bind_props($$props, { ref });
  });
}
function Popover$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      open = false,
      onOpenChange = noop$1,
      onOpenChangeComplete = noop$1,
      children
    } = $$props;
    PopoverRootState.create({
      open: boxWith(() => open, (v) => {
        open = v;
        onOpenChange(v);
      }),
      onOpenChangeComplete: boxWith(() => onOpenChangeComplete)
    });
    Floating_layer($$renderer2, {
      children: ($$renderer3) => {
        children?.($$renderer3);
        $$renderer3.push(`<!---->`);
      }
    });
    bind_props($$props, { open });
  });
}
const radioGroupAttrs = createBitsAttrs({ component: "radio-group", parts: ["root", "item"] });
const RadioGroupRootContext = new Context$1("RadioGroup.Root");
class RadioGroupRootState {
  static create(opts) {
    return RadioGroupRootContext.set(new RadioGroupRootState(opts));
  }
  opts;
  #hasValue = derived(() => this.opts.value.current !== "");
  get hasValue() {
    return this.#hasValue();
  }
  set hasValue($$value) {
    return this.#hasValue($$value);
  }
  rovingFocusGroup;
  attachment;
  constructor(opts) {
    this.opts = opts;
    this.attachment = attachRef(this.opts.ref);
    this.rovingFocusGroup = new RovingFocusGroup({
      rootNode: this.opts.ref,
      candidateAttr: radioGroupAttrs.item,
      loop: this.opts.loop,
      orientation: this.opts.orientation
    });
  }
  isChecked(value) {
    return this.opts.value.current === value;
  }
  setValue(value) {
    this.opts.value.current = value;
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    role: "radiogroup",
    "aria-required": boolToStr(this.opts.required.current),
    "aria-disabled": boolToStr(this.opts.disabled.current),
    "aria-readonly": this.opts.readonly.current ? "true" : void 0,
    "data-disabled": boolToEmptyStrOrUndef(this.opts.disabled.current),
    "data-readonly": boolToEmptyStrOrUndef(this.opts.readonly.current),
    "data-orientation": this.opts.orientation.current,
    [radioGroupAttrs.root]: "",
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class RadioGroupItemState {
  static create(opts) {
    return new RadioGroupItemState(opts, RadioGroupRootContext.get());
  }
  opts;
  root;
  attachment;
  #checked = derived(() => this.root.opts.value.current === this.opts.value.current);
  get checked() {
    return this.#checked();
  }
  set checked($$value) {
    return this.#checked($$value);
  }
  #isDisabled = derived(() => this.opts.disabled.current || this.root.opts.disabled.current);
  #isReadonly = derived(() => this.root.opts.readonly.current);
  #isChecked = derived(() => this.root.isChecked(this.opts.value.current));
  #tabIndex = -1;
  constructor(opts, root) {
    this.opts = opts;
    this.root = root;
    this.attachment = attachRef(this.opts.ref);
    if (this.opts.value.current === this.root.opts.value.current) {
      this.root.rovingFocusGroup.setCurrentTabStopId(this.opts.id.current);
      this.#tabIndex = 0;
    } else if (!this.root.opts.value.current) {
      this.#tabIndex = 0;
    }
    watch$1(
      [
        () => this.opts.value.current,
        () => this.root.opts.value.current
      ],
      () => {
        if (this.opts.value.current === this.root.opts.value.current) {
          this.root.rovingFocusGroup.setCurrentTabStopId(this.opts.id.current);
          this.#tabIndex = 0;
        }
      }
    );
    this.onclick = this.onclick.bind(this);
    this.onkeydown = this.onkeydown.bind(this);
    this.onfocus = this.onfocus.bind(this);
  }
  onclick(_) {
    if (this.opts.disabled.current || this.#isReadonly()) return;
    this.root.setValue(this.opts.value.current);
  }
  onfocus(_) {
    if (!this.root.hasValue || this.#isReadonly()) return;
    this.root.setValue(this.opts.value.current);
  }
  onkeydown(e) {
    if (this.#isDisabled()) return;
    if (e.key === SPACE) {
      e.preventDefault();
      if (!this.#isReadonly()) {
        this.root.setValue(this.opts.value.current);
      }
      return;
    }
    this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e, true);
  }
  #snippetProps = derived(() => ({ checked: this.#isChecked() }));
  get snippetProps() {
    return this.#snippetProps();
  }
  set snippetProps($$value) {
    return this.#snippetProps($$value);
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    disabled: this.#isDisabled() ? true : void 0,
    "data-value": this.opts.value.current,
    "data-orientation": this.root.opts.orientation.current,
    "data-disabled": boolToEmptyStrOrUndef(this.#isDisabled()),
    "data-readonly": boolToEmptyStrOrUndef(this.#isReadonly()),
    "data-state": this.#isChecked() ? "checked" : "unchecked",
    "aria-checked": getAriaChecked(this.#isChecked(), false),
    [radioGroupAttrs.item]: "",
    type: "button",
    role: "radio",
    tabindex: this.#tabIndex,
    onkeydown: this.onkeydown,
    onfocus: this.onfocus,
    onclick: this.onclick,
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class RadioGroupInputState {
  static create() {
    return new RadioGroupInputState(RadioGroupRootContext.get());
  }
  root;
  #shouldRender = derived(() => this.root.opts.name.current !== void 0);
  get shouldRender() {
    return this.#shouldRender();
  }
  set shouldRender($$value) {
    return this.#shouldRender($$value);
  }
  constructor(root) {
    this.root = root;
    this.onfocus = this.onfocus.bind(this);
  }
  onfocus(_) {
    this.root.rovingFocusGroup.focusCurrentTabStop();
  }
  #props = derived(() => ({
    name: this.root.opts.name.current,
    value: this.root.opts.value.current,
    required: this.root.opts.required.current,
    disabled: this.root.opts.disabled.current,
    onfocus: this.onfocus
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
function Radio_group_input($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const inputState = RadioGroupInputState.create();
    if (inputState.shouldRender) {
      $$renderer2.push("<!--[-->");
      Hidden_input($$renderer2, spread_props([inputState.props]));
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Radio_group$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      disabled = false,
      children,
      child,
      value = "",
      ref = null,
      orientation = "vertical",
      loop: loop2 = true,
      name = void 0,
      required = false,
      readonly = false,
      id = createId$1(uid),
      onValueChange = noop$1,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const rootState = RadioGroupRootState.create({
      orientation: boxWith(() => orientation),
      disabled: boxWith(() => disabled),
      loop: boxWith(() => loop2),
      name: boxWith(() => name),
      required: boxWith(() => required),
      readonly: boxWith(() => readonly),
      id: boxWith(() => id),
      value: boxWith(() => value, (v) => {
        if (v === value) return;
        value = v;
        onValueChange?.(v);
      }),
      ref: boxWith(() => ref, (v) => ref = v)
    });
    const mergedProps = mergeProps(restProps, rootState.props);
    if (child) {
      $$renderer2.push("<!--[-->");
      child($$renderer2, { props: mergedProps });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div${attributes({ ...mergedProps })}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]--> `);
    Radio_group_input($$renderer2);
    $$renderer2.push(`<!---->`);
    bind_props($$props, { value, ref });
  });
}
function Radio_group_item$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId$1(uid),
      children,
      child,
      value,
      disabled = false,
      ref = null,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const itemState = RadioGroupItemState.create({
      value: boxWith(() => value),
      disabled: boxWith(() => disabled ?? false),
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v)
    });
    const mergedProps = mergeProps(restProps, itemState.props);
    if (child) {
      $$renderer2.push("<!--[-->");
      child($$renderer2, { props: mergedProps, ...itemState.snippetProps });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<button${attributes({ ...mergedProps })}>`);
      children?.($$renderer2, itemState.snippetProps);
      $$renderer2.push(`<!----></button>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
function Circle$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [["circle", { "cx": "12", "cy": "12", "r": "10" }]];
    Icon($$renderer2, spread_props([
      { name: "circle" },
      /**
       * @component @name Circle
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/circle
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
const saveSeenAssignmentsToLocalStorage = (seenAssignmentIDs2) => localStorage.setItem(LocalStorageKey.seenAssignmentIDs, JSON.stringify([...seenAssignmentIDs2]));
const linear$1 = (x) => x;
function fade(node, { delay = 0, duration = 400, easing = linear$1 } = {}) {
  const o = +getComputedStyle(node).opacity;
  return {
    delay,
    duration,
    easing,
    css: (t) => `opacity: ${t * o}`
  };
}
function NumberFlowGroup($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const flows = /* @__PURE__ */ new Set();
    const registerWithGroup = (el) => {
      flows.add(el);
      onDestroy(() => {
        flows.delete(el);
      });
    };
    setGroupContext({ register: registerWithGroup });
    $$renderer2.push(`<!--[-->`);
    slot($$renderer2, $$props, "default", {});
    $$renderer2.push(`<!--]-->`);
  });
}
function Table_head($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<th${attributes({
      "data-slot": "table-head",
      class: clsx(cn("text-foreground h-10 bg-clip-padding px-2 text-start align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pe-0", className)),
      ...restProps
    })}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></th>`);
    bind_props($$props, { ref });
  });
}
function Table_header($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<thead${attributes({
      "data-slot": "table-header",
      class: clsx(cn("[&_tr]:border-b", className)),
      ...restProps
    })}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></thead>`);
    bind_props($$props, { ref });
  });
}
function calculateGradePercentage(pointsEarned, pointsPossible) {
  let gradePercentage = pointsEarned / pointsPossible * 100;
  if (isNaN(gradePercentage)) gradePercentage = 0;
  return gradePercentage;
}
function calculateCourseGradePercentageFromCategories(pointsByCategory, gradeCategories) {
  let gradePercentage = 0;
  if (Object.entries(pointsByCategory).length === 0) return 0;
  let totalWeight = 0;
  Object.entries(pointsByCategory).forEach(([categoryName, categoryPoints]) => {
    const category = gradeCategories.find((category2) => category2.name === categoryName);
    if (!category) return;
    gradePercentage += categoryPoints.pointsEarned / categoryPoints.pointsPossible * category.weightPercentage;
    totalWeight += category.weightPercentage;
  });
  gradePercentage = gradePercentage / totalWeight * 100;
  if (isNaN(gradePercentage)) {
    console.error("Grade percentage is NaN");
    return 0;
  }
  return gradePercentage;
}
function calculateCourseGradePercentageFromTotals(assignments) {
  const { pointsEarned, pointsPossible } = getAssignmentPointTotals(assignments);
  return calculateGradePercentage(pointsEarned, pointsPossible);
}
function flowAssignmentFromTotals(assignment, totalPointsEarned, totalPointsPossible) {
  const { pointsEarned, pointsPossible, extraCredit } = assignment;
  const priorGrade = calculateGradePercentage(totalPointsEarned, totalPointsPossible);
  totalPointsEarned += pointsEarned;
  totalPointsPossible += extraCredit ? 0 : pointsPossible;
  const afterGrade = calculateGradePercentage(totalPointsEarned, totalPointsPossible);
  const gradePercentageChange = afterGrade - priorGrade;
  const calculable = { ...assignment, gradePercentageChange };
  return { assignment: calculable, totalPointsEarned, totalPointsPossible };
}
function flowAssignmentFromCategories(assignment, pointsByCategory, gradeCategories) {
  const { pointsEarned, pointsPossible, category, extraCredit } = assignment;
  const priorGrade = calculateCourseGradePercentageFromCategories(
    pointsByCategory,
    gradeCategories
  );
  const categoryPoints = pointsByCategory[category] ?? { pointsEarned: 0, pointsPossible: 0 };
  pointsByCategory[category] = {
    pointsEarned: categoryPoints.pointsEarned + pointsEarned,
    pointsPossible: categoryPoints.pointsPossible + (extraCredit ? 0 : pointsPossible)
  };
  const afterGrade = calculateCourseGradePercentageFromCategories(
    pointsByCategory,
    gradeCategories
  );
  const gradePercentageChange = afterGrade - priorGrade;
  const calculable = { ...assignment, gradePercentageChange };
  return { assignment: calculable, pointsByCategory };
}
function calculateAssignmentGPCsFromCategories(assignments, gradeCategories) {
  let pointsByCategory = {};
  const flowedAssignments = assignments.toReversed().map((assignment) => {
    const { pointsEarned, pointsPossible, notForGrade, category } = assignment;
    if (pointsEarned === void 0 || pointsPossible === void 0 || notForGrade || category === void 0)
      return assignment;
    const calculable = {
      ...assignment,
      pointsEarned,
      pointsPossible,
      notForGrade,
      category
    };
    const flowed = flowAssignmentFromCategories(calculable, pointsByCategory, gradeCategories);
    pointsByCategory = flowed.pointsByCategory;
    return flowed.assignment;
  }).toReversed();
  return flowedAssignments;
}
function calculateAssignmentGPCsFromTotals(assignments) {
  let totalPointsEarned = 0;
  let totalPointsPossible = 0;
  const flowedAssignments = assignments.toReversed().map((assignment) => {
    const { pointsEarned, pointsPossible, notForGrade } = assignment;
    if (pointsEarned === void 0 || pointsPossible === void 0 || notForGrade)
      return assignment;
    const calculable = {
      ...assignment,
      pointsEarned,
      pointsPossible,
      notForGrade
    };
    const flowed = flowAssignmentFromTotals(calculable, totalPointsEarned, totalPointsPossible);
    totalPointsEarned = flowed.totalPointsEarned;
    totalPointsPossible = flowed.totalPointsPossible;
    return flowed.assignment;
  }).toReversed();
  return flowedAssignments;
}
function calculateAssignmentGPCs(assignments, gradeCategories) {
  if (gradeCategories === void 0) {
    return calculateAssignmentGPCsFromTotals(assignments);
  }
  return calculateAssignmentGPCsFromCategories(assignments, gradeCategories);
}
function getHiddenAssignmentsFromCategories(categories, pointsByCategory) {
  return categories.filter((category) => {
    const categoryPoints = pointsByCategory[category.name];
    if (categoryPoints === void 0) return false;
    return category.pointsEarned !== categoryPoints.pointsEarned || category.pointsPossible !== categoryPoints.pointsPossible;
  }).map((category) => {
    const categoryPoints = pointsByCategory[category.name];
    if (categoryPoints === void 0) return null;
    const { pointsEarned, pointsPossible } = categoryPoints;
    const hiddenPointsEarned = category.pointsEarned - pointsEarned;
    const hiddenPointsPossible = category.pointsPossible - pointsPossible;
    const priorGrade = calculateCourseGradePercentageFromCategories(pointsByCategory, categories);
    pointsByCategory[category.name] = {
      pointsEarned: pointsEarned + hiddenPointsEarned,
      pointsPossible: pointsPossible + hiddenPointsPossible
    };
    const afterGrade = calculateCourseGradePercentageFromCategories(pointsByCategory, categories);
    const gradePercentageChange = afterGrade - priorGrade;
    if (Math.abs(gradePercentageChange) < 1e-4) return null;
    const hiddenAssignment = {
      name: `Point Discrepancy in ${category.name}`,
      id: randomAssignmentID(),
      pointsEarned: hiddenPointsEarned,
      pointsPossible: hiddenPointsPossible,
      unscaledPoints: void 0,
      extraCredit: false,
      gradePercentageChange,
      notForGrade: false,
      hidden: true,
      category: category.name,
      date: /* @__PURE__ */ new Date(),
      newHypothetical: false
    };
    return hiddenAssignment;
  }).filter((x) => x !== null);
}
const randomAssignmentID = () => Math.random().toString(36).substring(2, 15);
function getPointsByCategory(assignments) {
  const pointsByCategory = {};
  assignments.forEach((assignment) => {
    const { category, pointsEarned, pointsPossible, extraCredit } = assignment;
    const categoryPoints = pointsByCategory[category] ?? { pointsEarned: 0, pointsPossible: 0 };
    pointsByCategory[category] = {
      pointsEarned: categoryPoints.pointsEarned + pointsEarned,
      pointsPossible: categoryPoints.pointsPossible + (extraCredit ? 0 : pointsPossible)
    };
  });
  return pointsByCategory;
}
function getPointsByCategoryMap(assignments) {
  const pointsByCategory = /* @__PURE__ */ new Map();
  assignments.forEach((assignment) => {
    const { category, pointsEarned, pointsPossible, extraCredit } = assignment;
    const categoryPoints = pointsByCategory.get(category) ?? { pointsEarned: 0, pointsPossible: 0 };
    pointsByCategory.set(category, {
      pointsEarned: categoryPoints.pointsEarned + pointsEarned,
      pointsPossible: categoryPoints.pointsPossible + (extraCredit ? 0 : pointsPossible)
    });
  });
  return pointsByCategory;
}
function countDecimalPlaces(num) {
  const numStr = num.toString();
  const decimalIndex = numStr.indexOf(".");
  if (decimalIndex === -1) return 0;
  return numStr.length - decimalIndex - 1;
}
function roundToPrecision(num, precision) {
  const factor = Math.pow(10, precision);
  return Math.round(num * factor) / factor;
}
function floorToPrecision(num, precision) {
  const factor = Math.pow(10, precision);
  return Math.floor(num * factor) / factor;
}
function gradesMatch(rawGrade, expectedGrade) {
  const leastPrecision = Math.min(countDecimalPlaces(rawGrade), countDecimalPlaces(expectedGrade));
  const roundedMatches = roundToPrecision(rawGrade, leastPrecision) === roundToPrecision(expectedGrade, leastPrecision);
  const flooredMatches = floorToPrecision(rawGrade, leastPrecision) === floorToPrecision(expectedGrade, leastPrecision);
  return roundedMatches || flooredMatches;
}
function getAssignmentPointTotals(assignments) {
  let pointsEarned = 0;
  let pointsPossible = 0;
  assignments.forEach((assignment) => {
    const { pointsEarned: earned, pointsPossible: possible, extraCredit } = assignment;
    pointsEarned += earned;
    if (!extraCredit) pointsPossible += possible;
  });
  return { pointsEarned, pointsPossible };
}
function getCalculableAssignments(assignments) {
  return assignments.map((assignment) => {
    const { pointsEarned, pointsPossible, notForGrade } = assignment;
    if (pointsEarned === void 0 || pointsPossible === void 0 || notForGrade) return null;
    const calculable = {
      ...assignment,
      pointsEarned,
      pointsPossible,
      notForGrade
    };
    return calculable;
  }).filter((assignments2) => assignments2 !== null);
}
function getCalculableAssignmentsWithCategories(assignments) {
  return assignments.map((assignment) => {
    const { pointsEarned, pointsPossible, notForGrade, category } = assignment;
    if (pointsEarned === void 0 || pointsPossible === void 0 || notForGrade || category === void 0)
      return null;
    const calculable = {
      ...assignment,
      pointsEarned,
      pointsPossible,
      notForGrade,
      category
    };
    return calculable;
  }).filter((assignments2) => assignments2 !== null);
}
function parseSynergyAssignment(synergyAssignment) {
  const {
    _Date,
    _Measure,
    _MeasureDescription,
    _Notes,
    _Point,
    _PointPossible,
    _Points,
    _ScoreCalValue,
    _ScoreMaxValue,
    _Type
  } = synergyAssignment;
  const pointsEarned = _Point !== void 0 ? _Point === "" ? 0 : parseFloat(_Point) : void 0;
  const pointsPossible = _PointPossible !== void 0 && _PointPossible !== "" ? parseFloat(_PointPossible) : _ScoreMaxValue !== void 0 ? parseFloat(_ScoreMaxValue) : _Points === "Points Possible" ? void 0 : parseFloat(_Points.split(" Points Possible")[0]);
  const pointsEarnedIsScaled = _Point !== void 0 && _Point !== "" && _ScoreCalValue !== void 0 && _Point !== _ScoreCalValue;
  const pointsPossibleIsScaled = _PointPossible !== void 0 && _PointPossible !== "" && _ScoreMaxValue !== void 0 && _PointPossible !== _ScoreMaxValue;
  let unscaledPoints = void 0;
  if ((pointsEarnedIsScaled || pointsPossibleIsScaled) && _ScoreCalValue !== void 0 && _ScoreMaxValue !== void 0) {
    unscaledPoints = {
      pointsEarned: parseFloat(_ScoreCalValue),
      pointsPossible: parseFloat(_ScoreMaxValue)
    };
  }
  const notesFormatted = _Notes.replace("(Not For Grading)", "").trim();
  const assignment = {
    name: _Measure,
    id: synergyAssignment._GradebookID,
    pointsEarned,
    pointsPossible,
    unscaledPoints,
    extraCredit: _PointPossible === "",
    gradePercentageChange: void 0,
    notForGrade: _Notes.startsWith("(Not For Grading)"),
    hidden: false,
    category: _Type,
    date: new Date(_Date),
    newHypothetical: false,
    description: _MeasureDescription.length > 0 ? _MeasureDescription : void 0,
    comments: notesFormatted.length > 0 ? notesFormatted : void 0
  };
  return assignment;
}
function calculatePointsNeededForTargetGrade({
  targetGradePercentage,
  assignmentPointsPossible,
  ...categoryDependentParams
}) {
  const targetGradeProportion = targetGradePercentage / 100;
  if (categoryDependentParams.hasCategories) {
    const { otherAssignments, gradeCategoryWeightProportions, assignmentCategoryName } = categoryDependentParams;
    const targetCategoryWeightProportion = gradeCategoryWeightProportions.get(assignmentCategoryName);
    if (!targetCategoryWeightProportion) {
      console.error(
        `Cannot calculate points needed for target grade: gradeCategories does not contain ${assignmentCategoryName}`
      );
      return NaN;
    }
    const otherPointsByCategory = getPointsByCategoryMap(otherAssignments);
    const categoryData = /* @__PURE__ */ new Map();
    gradeCategoryWeightProportions.forEach((weightProportion, categoryName) => {
      const otherPoints = otherPointsByCategory.get(categoryName) ?? {
        pointsEarned: 0,
        pointsPossible: 0
      };
      categoryData.set(categoryName, {
        weightProportion,
        otherPointsEarned: otherPoints.pointsEarned,
        otherPointsPossible: otherPoints.pointsPossible
      });
    });
    if (categoryData.size === 0) {
      console.error("Cannot calculate points needed for target grade: no categories found");
      return NaN;
    }
    const otherCountableCategories = new Map(
      categoryData.entries().filter(
        ([categoryName, { otherPointsPossible }]) => categoryName !== assignmentCategoryName && otherPointsPossible !== 0
      ).map(([name, { otherPointsEarned, otherPointsPossible, ...rest }]) => [
        name,
        {
          pointsEarned: otherPointsEarned,
          // since the target assignment's category is excluded, these ARE all the points in this category
          pointsPossible: otherPointsPossible,
          ...rest
        }
      ])
    );
    const totalCountedWeightProportion = otherCountableCategories.values().reduce((sum2, { weightProportion }) => sum2 + weightProportion, 0) + targetCategoryWeightProportion;
    const otherCountedCategoriesWeightedGradeProportion = otherCountableCategories.values().reduce((sum2, { weightProportion, pointsEarned, pointsPossible }) => {
      const gradeProportion = pointsEarned / pointsPossible;
      const weightedGradeProportion = gradeProportion * weightProportion;
      return sum2 + weightedGradeProportion;
    }, 0);
    const targetCategoryWeightedGradeProportion = targetGradeProportion * totalCountedWeightProportion - otherCountedCategoriesWeightedGradeProportion;
    const targetCategoryGradeProportion = targetCategoryWeightedGradeProportion / targetCategoryWeightProportion;
    const { pointsEarned: categoryOtherPointsEarned, pointsPossible: categoryOtherPointsPossible } = getAssignmentPointTotals(
      otherAssignments.filter((assignment) => assignment.category === assignmentCategoryName)
    );
    const categoryTotalPointsPossible = categoryOtherPointsPossible + assignmentPointsPossible;
    const assignmentPointsNeeded = targetCategoryGradeProportion * categoryTotalPointsPossible - categoryOtherPointsEarned;
    return assignmentPointsNeeded;
  } else {
    const { otherAssignments } = categoryDependentParams;
    const { pointsEarned: otherPointsEarned, pointsPossible: otherPointsPossible } = getAssignmentPointTotals(otherAssignments);
    const pointsPossible = assignmentPointsPossible + otherPointsPossible;
    const assignmentPointsNeeded = targetGradeProportion * pointsPossible - otherPointsEarned;
    return assignmentPointsNeeded;
  }
}
function Columns_3_cog($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M10.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.5"
        }
      ],
      ["path", { "d": "m14.3 19.6 1-.4" }],
      ["path", { "d": "M15 3v7.5" }],
      ["path", { "d": "m15.2 16.9-.9-.3" }],
      ["path", { "d": "m16.6 21.7.3-.9" }],
      ["path", { "d": "m16.8 15.3-.4-1" }],
      ["path", { "d": "m19.1 15.2.3-.9" }],
      ["path", { "d": "m19.6 21.7-.4-1" }],
      ["path", { "d": "m20.7 16.8 1-.4" }],
      ["path", { "d": "m21.7 19.4-.9-.3" }],
      ["path", { "d": "M9 3v18" }],
      ["circle", { "cx": "18", "cy": "18", "r": "3" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "columns-3-cog" },
      /**
       * @component @name Columns3Cog
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAuNSAyMUg1YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yaDE0YTIgMiAwIDAgMSAyIDJ2NS41IiAvPgogIDxwYXRoIGQ9Im0xNC4zIDE5LjYgMS0uNCIgLz4KICA8cGF0aCBkPSJNMTUgM3Y3LjUiIC8+CiAgPHBhdGggZD0ibTE1LjIgMTYuOS0uOS0uMyIgLz4KICA8cGF0aCBkPSJtMTYuNiAyMS43LjMtLjkiIC8+CiAgPHBhdGggZD0ibTE2LjggMTUuMy0uNC0xIiAvPgogIDxwYXRoIGQ9Im0xOS4xIDE1LjIuMy0uOSIgLz4KICA8cGF0aCBkPSJtMTkuNiAyMS43LS40LTEiIC8+CiAgPHBhdGggZD0ibTIwLjcgMTYuOCAxLS40IiAvPgogIDxwYXRoIGQ9Im0yMS43IDE5LjQtLjktLjMiIC8+CiAgPHBhdGggZD0iTTkgM3YxOCIgLz4KICA8Y2lyY2xlIGN4PSIxOCIgY3k9IjE4IiByPSIzIiAvPgo8L3N2Zz4=) - https://lucide.dev/icons/columns-3-cog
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
function Grid_2x2_plus($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3"
        }
      ],
      ["path", { "d": "M16 19h6" }],
      ["path", { "d": "M19 22v-6" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "grid-2x2-plus" },
      /**
       * @component @name Grid2x2Plus
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgM3YxN2ExIDEgMCAwIDEtMSAxSDVhMiAyIDAgMCAxLTItMlY1YTIgMiAwIDAgMSAyLTJoMTRhMiAyIDAgMCAxIDIgMnY2YTEgMSAwIDAgMS0xIDFIMyIgLz4KICA8cGF0aCBkPSJNMTYgMTloNiIgLz4KICA8cGF0aCBkPSJNMTkgMjJ2LTYiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/grid-2x2-plus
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
function Rotate_ccw($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        { "d": "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }
      ],
      ["path", { "d": "M3 3v5h5" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "rotate-ccw" },
      /**
       * @component @name RotateCcw
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyAxMmE5IDkgMCAxIDAgOS05IDkuNzUgOS43NSAwIDAgMC02Ljc0IDIuNzRMMyA4IiAvPgogIDxwYXRoIGQ9Ik0zIDN2NWg1IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/rotate-ccw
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
function Popover($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { open = false, $$slots, $$events, ...restProps } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Popover$1($$renderer3, spread_props([
        restProps,
        {
          get open() {
            return open;
          },
          set open($$value) {
            open = $$value;
            $$settled = false;
          }
        }
      ]));
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { open });
  });
}
function Popover_portal($$renderer, $$props) {
  let { $$slots, $$events, ...restProps } = $$props;
  $$renderer.push(`<!---->`);
  Portal($$renderer, spread_props([restProps]));
  $$renderer.push(`<!---->`);
}
function Popover_content($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      sideOffset = 4,
      align = "center",
      portalProps,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Popover_portal($$renderer3, spread_props([
        portalProps,
        {
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->`);
            Popover_content$1($$renderer4, spread_props([
              {
                "data-slot": "popover-content",
                sideOffset,
                align,
                class: cn("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-end-2 data-[side=right]:slide-in-from-start-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--bits-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden", className)
              },
              restProps,
              {
                get ref() {
                  return ref;
                },
                set ref($$value) {
                  ref = $$value;
                  $$settled = false;
                }
              }
            ]));
            $$renderer4.push(`<!---->`);
          },
          $$slots: { default: true }
        }
      ]));
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref });
  });
}
function Popover_trigger($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Popover_trigger$1($$renderer3, spread_props([
        { "data-slot": "popover-trigger", class: cn("", className) },
        restProps,
        {
          get ref() {
            return ref;
          },
          set ref($$value) {
            ref = $$value;
            $$settled = false;
          }
        }
      ]));
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref });
  });
}
function Message_circle($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
        }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "message-circle" },
      /**
       * @component @name MessageCircle
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMi45OTIgMTYuMzQyYTIgMiAwIDAgMSAuMDk0IDEuMTY3bC0xLjA2NSAzLjI5YTEgMSAwIDAgMCAxLjIzNiAxLjE2OGwzLjQxMy0uOTk4YTIgMiAwIDAgMSAxLjA5OS4wOTIgMTAgMTAgMCAxIDAtNC43NzctNC43MTkiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/message-circle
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
function Text_align_start($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      ["path", { "d": "M21 5H3" }],
      ["path", { "d": "M15 12H3" }],
      ["path", { "d": "M17 19H3" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "text-align-start" },
      /**
       * @component @name TextAlignStart
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjEgNUgzIiAvPgogIDxwYXRoIGQ9Ik0xNSAxMkgzIiAvPgogIDxwYXRoIGQ9Ik0xNyAxOUgzIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/text-align-start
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
function AssignmentCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      name = void 0,
      id,
      description,
      pointsEarned = void 0,
      pointsPossible = void 0,
      unscaledPoints = void 0,
      extraCredit = false,
      gradePercentageChange,
      notForGrade = false,
      hidden = false,
      showHypotheticalLabel = false,
      categoryBadge,
      categoryDropdownSelected = void 0,
      categoryDropdown,
      date = void 0,
      editable = false,
      unseen = false,
      comments = void 0,
      recalculateGradePercentage = () => {
      }
    } = $$props;
    const percentage = pointsEarned !== void 0 && pointsPossible !== void 0 ? calculateGradePercentage(pointsEarned, pointsPossible) : 0;
    const progressValue = (() => {
      if (pointsEarned === 0 && pointsPossible !== void 0 && pointsPossible > 0) return 100;
      if (percentage > 100 && pointsPossible && pointsEarned && !extraCredit) return calculateGradePercentage(pointsPossible, pointsEarned);
      return Math.min(percentage, 100);
    })();
    const progressIndicatorColor = (() => {
      if (extraCredit) return "indigo";
      if (percentage >= 90) return "green";
      if (percentage >= 80) return "yellow";
      return "red";
    })();
    const gradePercentageChangeRounded = Math.round((gradePercentageChange ?? 0) * 100) / 100;
    const getCategory = () => categoryDropdownSelected ?? "";
    function setCategory(newCategory) {
      categoryDropdownSelected = newCategory === "" ? void 0 : newCategory;
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Card($$renderer3, {
        class: [
          "max-w-full items-center gap-2 p-4 transition duration-500 sm:flex-row",
          unseen && "border-l-4 border-l-green-400 dark:border-l-green-600"
        ],
        children: ($$renderer4) => {
          $$renderer4.push(`<div class="flex flex-1 flex-col gap-1 self-start sm:self-auto"><div class="flex flex-wrap items-center gap-1">`);
          if (editable) {
            $$renderer4.push("<!--[-->");
            Input($$renderer4, {
              class: "inline w-32 sm:w-48",
              get value() {
                return name;
              },
              set value($$value) {
                name = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            if (categoryDropdown) {
              $$renderer4.push("<!--[-->");
              var bind_get = getCategory;
              var bind_set = setCategory;
              $$renderer4.push(`<!---->`);
              Select($$renderer4, {
                type: "single",
                get value() {
                  return bind_get();
                },
                set value($$value) {
                  bind_set($$value);
                },
                onValueChange: recalculateGradePercentage,
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->`);
                  Select_trigger($$renderer5, {
                    children: ($$renderer6) => {
                      if (categoryDropdownSelected !== void 0 && categoryDropdown.colors?.has(categoryDropdownSelected)) {
                        $$renderer6.push("<!--[-->");
                        $$renderer6.push(`<div${attr_class(clsx([
                          bgColorVariants[categoryDropdown.colors.get(categoryDropdownSelected)],
                          "h-2 w-2 rounded-full"
                        ]))}></div>`);
                      } else {
                        $$renderer6.push("<!--[!-->");
                      }
                      $$renderer6.push(`<!--]--> ${escape_html(categoryDropdownSelected ?? "Select category")}`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!----> <!---->`);
                  Select_content($$renderer5, {
                    children: ($$renderer6) => {
                      $$renderer6.push(`<!---->`);
                      Select_group($$renderer6, {
                        children: ($$renderer7) => {
                          $$renderer7.push(`<!---->`);
                          Select_label($$renderer7, {
                            children: ($$renderer8) => {
                              $$renderer8.push(`<!---->Category`);
                            },
                            $$slots: { default: true }
                          });
                          $$renderer7.push(`<!----> <!--[-->`);
                          const each_array = ensure_array_like(categoryDropdown.names);
                          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                            let dropdownCategory = each_array[$$index];
                            $$renderer7.push(`<!---->`);
                            Select_item($$renderer7, {
                              value: dropdownCategory,
                              children: ($$renderer8) => {
                                if (categoryDropdown.colors) {
                                  $$renderer8.push("<!--[-->");
                                  $$renderer8.push(`<div${attr_class(clsx([
                                    bgColorVariants[categoryDropdown.colors.get(dropdownCategory)],
                                    "h-2 w-2 rounded-full"
                                  ]))}></div>`);
                                } else {
                                  $$renderer8.push("<!--[!-->");
                                }
                                $$renderer8.push(`<!--]--> ${escape_html(dropdownCategory)}`);
                              },
                              $$slots: { default: true }
                            });
                            $$renderer7.push(`<!---->`);
                          }
                          $$renderer7.push(`<!--]-->`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer6.push(`<!---->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!---->`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!---->`);
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]-->`);
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push(`${escape_html(name)}`);
          }
          $$renderer4.push(`<!--]--> `);
          if (description && !editable) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<!---->`);
            Popover($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->`);
                Popover_trigger($$renderer5, {
                  class: ["ml-1", buttonVariants({ variant: "outline", size: "icon" })],
                  title: "Assignment description",
                  children: ($$renderer6) => {
                    Text_align_start($$renderer6, {});
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!----> <!---->`);
                Popover_content($$renderer5, {
                  children: ($$renderer6) => {
                    $$renderer6.push(`<!---->${escape_html(description)}`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!---->`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div> <div class="flex flex-wrap gap-1">`);
          if (categoryBadge) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              color: categoryBadge.color,
              outline: false,
              title: "Category",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(categoryBadge.name)}`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (pointsEarned === void 0) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              color: "purple",
              outline: true,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Not Graded`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (notForGrade) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              color: "pink",
              outline: true,
              title: "Not calculated in grade",
              children: ($$renderer5) => {
                if (editable) {
                  $$renderer5.push("<!--[-->");
                  Checkbox($$renderer5, {
                    onchange: recalculateGradePercentage,
                    id: `${stringify(id)}-not-for-grade`,
                    get checked() {
                      return notForGrade;
                    },
                    set checked($$value) {
                      notForGrade = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer5.push(`<!----> `);
                  Label($$renderer5, {
                    for: `${stringify(id)}-not-for-grade`,
                    class: "text-xs",
                    children: ($$renderer6) => {
                      $$renderer6.push(`<!---->Not For Grade`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!---->`);
                } else {
                  $$renderer5.push("<!--[!-->");
                  $$renderer5.push(`Not For Grade`);
                }
                $$renderer5.push(`<!--]-->`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (extraCredit) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              color: "indigo",
              outline: true,
              class: "inline-flex",
              title: "Calculated as if zero points were possible",
              children: ($$renderer5) => {
                if (editable) {
                  $$renderer5.push("<!--[-->");
                  Checkbox($$renderer5, {
                    onchange: recalculateGradePercentage,
                    id: `${stringify(id)}-extra-credit`,
                    get checked() {
                      return extraCredit;
                    },
                    set checked($$value) {
                      extraCredit = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer5.push(`<!----> `);
                  Label($$renderer5, {
                    for: `${stringify(id)}-extra-credit`,
                    class: "text-xs",
                    children: ($$renderer6) => {
                      $$renderer6.push(`<!---->Extra Credit`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!---->`);
                } else {
                  $$renderer5.push("<!--[!-->");
                  $$renderer5.push(`Extra Credit`);
                }
                $$renderer5.push(`<!--]-->`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (hidden) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "secondary",
              outline: true,
              title: "There is a discrepancy between the points listed in the category and the sum of the points of the assignments in the category. This assignment has been generated to account for that discrepancy.",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Point Discrepancy`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (unscaledPoints) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "secondary",
              outline: true,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Scaled`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (showHypotheticalLabel) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              variant: "outline",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Hypothetical`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (date) {
            $$renderer4.push("<!--[-->");
            DateBadge($$renderer4, { date });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (unseen) {
            $$renderer4.push("<!--[-->");
            Badge($$renderer4, {
              color: "green",
              outline: true,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->New`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div></div> <div class="flex w-full flex-col items-end gap-2 sm:w-auto"><div class="flex items-center gap-2">`);
          if (comments !== void 0 && !editable) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<!---->`);
            Popover($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->`);
                Popover_trigger($$renderer5, {
                  class: buttonVariants({ variant: "outline", size: "icon" }),
                  title: "Teacher comments",
                  children: ($$renderer6) => {
                    Message_circle($$renderer6, {});
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!----> <!---->`);
                Popover_content($$renderer5, {
                  children: ($$renderer6) => {
                    $$renderer6.push(`<!---->${escape_html(comments)}`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!---->`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (gradePercentageChange !== void 0) {
            $$renderer4.push("<!--[-->");
            if (gradePercentageChangeRounded < 0) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<span class="text-red-500" title="Overall grade percentage change">${escape_html(gradePercentageChangeRounded)}%</span>`);
            } else {
              $$renderer4.push("<!--[!-->");
              if (gradePercentageChangeRounded > 0) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<span class="text-green-500" title="Overall grade percentage change">+${escape_html(gradePercentageChangeRounded)}%</span>`);
              } else {
                $$renderer4.push("<!--[!-->");
                if (!notForGrade && pointsEarned !== void 0 && !isNaN(pointsEarned)) {
                  $$renderer4.push("<!--[-->");
                  $$renderer4.push(`<span class="text-slate-500" title="Overall grade percentage change">+0%</span>`);
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]-->`);
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]-->`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (unscaledPoints) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<span class="text-gray-400" title="Points before scaling">(${escape_html(unscaledPoints.pointsEarned)}/${escape_html(unscaledPoints.pointsPossible)})</span>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (editable) {
            $$renderer4.push("<!--[-->");
            if (percentage && percentage !== Infinity) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<span title="Assignment grade percentage">${escape_html(Math.round(percentage * 100) / 100)}%</span>`);
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]--> <div class="flex w-40 items-center gap-1">`);
            Number_input($$renderer4, {
              title: "Points earned",
              oninput: recalculateGradePercentage,
              get value() {
                return pointsEarned;
              },
              set value($$value) {
                pointsEarned = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> / `);
            Number_input($$renderer4, {
              title: "Points possible",
              oninput: recalculateGradePercentage,
              get value() {
                return pointsPossible;
              },
              set value($$value) {
                pointsPossible = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----></div>`);
          } else {
            $$renderer4.push("<!--[!-->");
            if (pointsEarned === void 0) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<span title="Points possible">${escape_html(pointsPossible)}</span>`);
            } else {
              $$renderer4.push("<!--[!-->");
              $$renderer4.push(`<span title="Points earned/Points possible">${escape_html(pointsEarned)}/`);
              if (extraCredit) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<span class="text-indigo-800 dark:text-indigo-400">${escape_html(pointsPossible)}</span>`);
              } else {
                $$renderer4.push("<!--[!-->");
                $$renderer4.push(`${escape_html(pointsPossible)}`);
              }
              $$renderer4.push(`<!--]--></span> `);
              if (percentage && percentage !== Infinity) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<span title="Assignment grade percentage">${escape_html(Math.round(percentage * 100) / 100)}%</span>`);
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]-->`);
          }
          $$renderer4.push(`<!--]--></div> `);
          if (pointsEarned !== void 0 || editable) {
            $$renderer4.push("<!--[-->");
            Progress($$renderer4, {
              value: progressValue,
              class: [
                percentage > 100 ? "bg-indigo-700" : "",
                "w-48 transition-all lg:w-64"
              ],
              indicatorClass: bgColorVariants[progressIndicatorColor]
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div>`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, {
      name,
      pointsEarned,
      pointsPossible,
      unscaledPoints,
      extraCredit,
      notForGrade,
      categoryDropdownSelected
    });
  });
}
function AssignmentTabs($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      hypotheticalMode,
      assignments,
      reactiveAssignments,
      gradeCategories,
      assignmentCategoryNames,
      assignmentCategoryColors,
      rawGradeCalcMatches,
      recalculateGradePercentage,
      seenAssignmentIDs: seenAssignmentIDs2
    } = $$props;
    const categoryDropdownOptions = gradeCategories ? new Set(gradeCategories.map((category) => category.name)) : void 0;
    function assignmentSnippet($$renderer3, {
      name,
      id,
      pointsEarned,
      pointsPossible,
      unscaledPoints,
      extraCredit,
      gradePercentageChange,
      notForGrade,
      hidden,
      category,
      date,
      newHypothetical,
      description,
      comments
    }, showCategory = true) {
      $$renderer3.push(`<li class="w-full max-w-3xl">`);
      AssignmentCard($$renderer3, {
        name,
        id,
        description,
        pointsEarned,
        pointsPossible,
        unscaledPoints,
        extraCredit,
        gradePercentageChange: rawGradeCalcMatches ? gradePercentageChange : void 0,
        notForGrade,
        hidden,
        showHypotheticalLabel: newHypothetical,
        categoryBadge: showCategory ? {
          name: category,
          color: assignmentCategoryColors.get(category) ?? "default"
        } : void 0,
        date,
        comments,
        unseen: seenAssignmentIDs2 && !seenAssignmentIDs2.has(id) && !hidden
      });
      $$renderer3.push(`<!----></li>`);
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Tabs($$renderer3, {
        value: "all",
        class: "mx-4 gap-4",
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->`);
          Tabs_list($$renderer4, {
            class: "mx-auto h-12 max-w-full justify-start overflow-x-auto",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->`);
              Tabs_trigger($$renderer5, {
                value: "all",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->All`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!----> <!--[-->`);
              const each_array = ensure_array_like(assignmentCategoryNames);
              for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                let categoryName = each_array[$$index];
                $$renderer5.push(`<!---->`);
                Tabs_trigger($$renderer5, {
                  value: categoryName,
                  children: ($$renderer6) => {
                    if (assignmentCategoryColors.has(categoryName)) {
                      $$renderer6.push("<!--[-->");
                      $$renderer6.push(`<div${attr_class(clsx([
                        bgColorVariants[assignmentCategoryColors.get(categoryName)],
                        "h-2 w-2 rounded-full"
                      ]))}></div>`);
                    } else {
                      $$renderer6.push("<!--[!-->");
                    }
                    $$renderer6.push(`<!--]--> ${escape_html(categoryName)}`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!---->`);
              }
              $$renderer5.push(`<!--]-->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Tabs_content($$renderer4, {
            value: "all",
            children: ($$renderer5) => {
              $$renderer5.push(`<ol class="flex flex-col items-center gap-4">`);
              if (hypotheticalMode) {
                $$renderer5.push("<!--[-->");
                $$renderer5.push(`<!--[-->`);
                const each_array_1 = ensure_array_like(reactiveAssignments);
                for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
                  let {
                    id,
                    gradePercentageChange,
                    hidden,
                    newHypothetical,
                    date,
                    comments,
                    category
                  } = each_array_1[i];
                  if (reactiveAssignments[i]) {
                    $$renderer5.push("<!--[-->");
                    $$renderer5.push(`<li class="w-full max-w-4xl">`);
                    if (gradeCategories && categoryDropdownOptions) {
                      $$renderer5.push("<!--[-->");
                      AssignmentCard($$renderer5, {
                        id,
                        gradePercentageChange: rawGradeCalcMatches ? gradePercentageChange : void 0,
                        hidden,
                        showHypotheticalLabel: newHypothetical,
                        categoryDropdown: {
                          names: categoryDropdownOptions,
                          colors: assignmentCategoryColors
                        },
                        date,
                        comments,
                        editable: true,
                        recalculateGradePercentage,
                        get name() {
                          return reactiveAssignments[i].name;
                        },
                        set name($$value) {
                          reactiveAssignments[i].name = $$value;
                          $$settled = false;
                        },
                        get pointsEarned() {
                          return reactiveAssignments[i].pointsEarned;
                        },
                        set pointsEarned($$value) {
                          reactiveAssignments[i].pointsEarned = $$value;
                          $$settled = false;
                        },
                        get pointsPossible() {
                          return reactiveAssignments[i].pointsPossible;
                        },
                        set pointsPossible($$value) {
                          reactiveAssignments[i].pointsPossible = $$value;
                          $$settled = false;
                        },
                        get extraCredit() {
                          return reactiveAssignments[i].extraCredit;
                        },
                        set extraCredit($$value) {
                          reactiveAssignments[i].extraCredit = $$value;
                          $$settled = false;
                        },
                        get notForGrade() {
                          return reactiveAssignments[i].notForGrade;
                        },
                        set notForGrade($$value) {
                          reactiveAssignments[i].notForGrade = $$value;
                          $$settled = false;
                        },
                        get categoryDropdownSelected() {
                          return reactiveAssignments[i].category;
                        },
                        set categoryDropdownSelected($$value) {
                          reactiveAssignments[i].category = $$value;
                          $$settled = false;
                        }
                      });
                    } else {
                      $$renderer5.push("<!--[!-->");
                      AssignmentCard($$renderer5, {
                        id,
                        gradePercentageChange: rawGradeCalcMatches ? gradePercentageChange : void 0,
                        hidden,
                        showHypotheticalLabel: newHypothetical,
                        categoryBadge: category !== void 0 ? {
                          name: category,
                          color: assignmentCategoryColors.get(category) ?? "default"
                        } : void 0,
                        date,
                        comments,
                        editable: true,
                        recalculateGradePercentage,
                        get name() {
                          return reactiveAssignments[i].name;
                        },
                        set name($$value) {
                          reactiveAssignments[i].name = $$value;
                          $$settled = false;
                        },
                        get pointsEarned() {
                          return reactiveAssignments[i].pointsEarned;
                        },
                        set pointsEarned($$value) {
                          reactiveAssignments[i].pointsEarned = $$value;
                          $$settled = false;
                        },
                        get pointsPossible() {
                          return reactiveAssignments[i].pointsPossible;
                        },
                        set pointsPossible($$value) {
                          reactiveAssignments[i].pointsPossible = $$value;
                          $$settled = false;
                        },
                        get extraCredit() {
                          return reactiveAssignments[i].extraCredit;
                        },
                        set extraCredit($$value) {
                          reactiveAssignments[i].extraCredit = $$value;
                          $$settled = false;
                        },
                        get notForGrade() {
                          return reactiveAssignments[i].notForGrade;
                        },
                        set notForGrade($$value) {
                          reactiveAssignments[i].notForGrade = $$value;
                          $$settled = false;
                        }
                      });
                    }
                    $$renderer5.push(`<!--]--></li>`);
                  } else {
                    $$renderer5.push("<!--[!-->");
                  }
                  $$renderer5.push(`<!--]-->`);
                }
                $$renderer5.push(`<!--]-->`);
              } else {
                $$renderer5.push("<!--[!-->");
                $$renderer5.push(`<!--[-->`);
                const each_array_2 = ensure_array_like(assignments);
                for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
                  let assignment = each_array_2[$$index_2];
                  assignmentSnippet($$renderer5, assignment, true);
                }
                $$renderer5.push(`<!--]-->`);
              }
              $$renderer5.push(`<!--]--></ol>`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!--[-->`);
          const each_array_3 = ensure_array_like(assignmentCategoryNames);
          for (let $$index_5 = 0, $$length = each_array_3.length; $$index_5 < $$length; $$index_5++) {
            let categoryName = each_array_3[$$index_5];
            $$renderer4.push(`<!---->`);
            Tabs_content($$renderer4, {
              value: categoryName,
              children: ($$renderer5) => {
                $$renderer5.push(`<ol class="flex flex-col items-center gap-4">`);
                if (hypotheticalMode) {
                  $$renderer5.push("<!--[-->");
                  $$renderer5.push(`<!--[-->`);
                  const each_array_4 = ensure_array_like(reactiveAssignments);
                  for (let i = 0, $$length2 = each_array_4.length; i < $$length2; i++) {
                    let {
                      category,
                      id,
                      gradePercentageChange,
                      hidden,
                      newHypothetical,
                      date,
                      comments
                    } = each_array_4[i];
                    if (category === categoryName && reactiveAssignments[i]) {
                      $$renderer5.push("<!--[-->");
                      $$renderer5.push(`<li class="w-full max-w-4xl">`);
                      if (gradeCategories && categoryDropdownOptions && reactiveAssignments[i].category !== void 0) {
                        $$renderer5.push("<!--[-->");
                        AssignmentCard($$renderer5, {
                          id,
                          gradePercentageChange: rawGradeCalcMatches ? gradePercentageChange : void 0,
                          hidden,
                          showHypotheticalLabel: newHypothetical,
                          categoryDropdown: {
                            names: categoryDropdownOptions,
                            colors: assignmentCategoryColors
                          },
                          date,
                          comments,
                          editable: true,
                          recalculateGradePercentage,
                          get name() {
                            return reactiveAssignments[i].name;
                          },
                          set name($$value) {
                            reactiveAssignments[i].name = $$value;
                            $$settled = false;
                          },
                          get pointsEarned() {
                            return reactiveAssignments[i].pointsEarned;
                          },
                          set pointsEarned($$value) {
                            reactiveAssignments[i].pointsEarned = $$value;
                            $$settled = false;
                          },
                          get pointsPossible() {
                            return reactiveAssignments[i].pointsPossible;
                          },
                          set pointsPossible($$value) {
                            reactiveAssignments[i].pointsPossible = $$value;
                            $$settled = false;
                          },
                          get extraCredit() {
                            return reactiveAssignments[i].extraCredit;
                          },
                          set extraCredit($$value) {
                            reactiveAssignments[i].extraCredit = $$value;
                            $$settled = false;
                          },
                          get notForGrade() {
                            return reactiveAssignments[i].notForGrade;
                          },
                          set notForGrade($$value) {
                            reactiveAssignments[i].notForGrade = $$value;
                            $$settled = false;
                          },
                          get categoryDropdownSelected() {
                            return reactiveAssignments[i].category;
                          },
                          set categoryDropdownSelected($$value) {
                            reactiveAssignments[i].category = $$value;
                            $$settled = false;
                          }
                        });
                      } else {
                        $$renderer5.push("<!--[!-->");
                        AssignmentCard($$renderer5, {
                          id,
                          gradePercentageChange: rawGradeCalcMatches ? gradePercentageChange : void 0,
                          hidden,
                          showHypotheticalLabel: newHypothetical,
                          date,
                          comments,
                          editable: true,
                          recalculateGradePercentage,
                          get name() {
                            return reactiveAssignments[i].name;
                          },
                          set name($$value) {
                            reactiveAssignments[i].name = $$value;
                            $$settled = false;
                          },
                          get pointsEarned() {
                            return reactiveAssignments[i].pointsEarned;
                          },
                          set pointsEarned($$value) {
                            reactiveAssignments[i].pointsEarned = $$value;
                            $$settled = false;
                          },
                          get pointsPossible() {
                            return reactiveAssignments[i].pointsPossible;
                          },
                          set pointsPossible($$value) {
                            reactiveAssignments[i].pointsPossible = $$value;
                            $$settled = false;
                          },
                          get extraCredit() {
                            return reactiveAssignments[i].extraCredit;
                          },
                          set extraCredit($$value) {
                            reactiveAssignments[i].extraCredit = $$value;
                            $$settled = false;
                          },
                          get notForGrade() {
                            return reactiveAssignments[i].notForGrade;
                          },
                          set notForGrade($$value) {
                            reactiveAssignments[i].notForGrade = $$value;
                            $$settled = false;
                          }
                        });
                      }
                      $$renderer5.push(`<!--]--></li>`);
                    } else {
                      $$renderer5.push("<!--[!-->");
                    }
                    $$renderer5.push(`<!--]-->`);
                  }
                  $$renderer5.push(`<!--]-->`);
                } else {
                  $$renderer5.push("<!--[!-->");
                  $$renderer5.push(`<!--[-->`);
                  const each_array_5 = ensure_array_like(assignments);
                  for (let $$index_4 = 0, $$length2 = each_array_5.length; $$index_4 < $$length2; $$index_4++) {
                    let assignment = each_array_5[$$index_4];
                    if (assignment.category === categoryName) {
                      $$renderer5.push("<!--[-->");
                      assignmentSnippet($$renderer5, assignment, false);
                    } else {
                      $$renderer5.push("<!--[!-->");
                    }
                    $$renderer5.push(`<!--]-->`);
                  }
                  $$renderer5.push(`<!--]-->`);
                }
                $$renderer5.push(`<!--]--></ol>`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!---->`);
          }
          $$renderer4.push(`<!--]-->`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
function CalculationError($$renderer, $$props) {
  let { hypotheticalMode = false } = $$props;
  $$renderer.push(`<!---->`);
  Alert($$renderer, {
    variant: "destructive",
    class: "max-w-3xl",
    children: ($$renderer2) => {
      Circle_alert($$renderer2, {});
      $$renderer2.push(`<!----> <!---->`);
      Alert_title($$renderer2, {
        children: ($$renderer3) => {
          if (hypotheticalMode) {
            $$renderer3.push("<!--[-->");
            $$renderer3.push(`Grade calculations in Hypothetical Mode are inaccurate`);
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push(`Grade calculation error`);
          }
          $$renderer3.push(`<!--]-->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!----> <!---->`);
      Alert_description($$renderer2, {
        children: ($$renderer3) => {
          $$renderer3.push(`<p>${escape_html(brand)}'s calculations don't match your official grade percentage. This could mean that there
			are hidden assignments that ${escape_html(brand)} can't see, or that ${escape_html(brand)} isn't calculating your grade correctly.
			Your overall grade is still correct, but ${escape_html(brand)}'s calculations and charts might be off.</p> <p>When the two disagree, the percentage your district publishes is the real one.</p>`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!---->`);
    },
    $$slots: { default: true }
  });
  $$renderer.push(`<!---->`);
}
function GradeCategoryTable($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { gradeCategories, hypotheticalMode, pointsByCategory } = $$props;
    const categoryGradePercentages = new Map(pointsByCategory.entries().map(([categoryName, { pointsEarned, pointsPossible }]) => [
      categoryName,
      calculateGradePercentage(pointsEarned, pointsPossible)
    ]));
    const roundPercentage = (percentage) => Math.round(percentage * 1e3) / 1e3;
    const countableCategoryWeightProportions = new Map(gradeCategories.flatMap(({ name, weightPercentage }) => {
      const points = pointsByCategory.get(name);
      if (!points || points.pointsPossible === 0) return [];
      return [[name, weightPercentage / 100]];
    }));
    const totalCountedWeightProportion = countableCategoryWeightProportions.values().reduce((sum2, weightProportion) => sum2 + weightProportion, 0);
    $$renderer2.push(`<!---->`);
    Item($$renderer2, {
      variant: "outline",
      class: "mx-auto w-fit max-w-full",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->`);
        Table($$renderer3, {
          class: "overflow-x-scroll",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->`);
            Table_header($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->`);
                Table_row($$renderer5, {
                  children: ($$renderer6) => {
                    $$renderer6.push(`<!---->`);
                    Table_head($$renderer6, {
                      children: ($$renderer7) => {
                        $$renderer7.push(`<!---->Category`);
                      },
                      $$slots: { default: true }
                    });
                    $$renderer6.push(`<!----> <!---->`);
                    Table_head($$renderer6, {
                      children: ($$renderer7) => {
                        $$renderer7.push(`<!---->Weight`);
                      },
                      $$slots: { default: true }
                    });
                    $$renderer6.push(`<!----> `);
                    if (totalCountedWeightProportion !== 1) {
                      $$renderer6.push("<!--[-->");
                      $$renderer6.push(`<!---->`);
                      Table_head($$renderer6, {
                        children: ($$renderer7) => {
                          $$renderer7.push(`<!---->Effective Weight`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer6.push(`<!---->`);
                    } else {
                      $$renderer6.push("<!--[!-->");
                    }
                    $$renderer6.push(`<!--]--> <!---->`);
                    Table_head($$renderer6, {
                      class: "min-w-32",
                      children: ($$renderer7) => {
                        $$renderer7.push(`<!---->Points`);
                      },
                      $$slots: { default: true }
                    });
                    $$renderer6.push(`<!----> <!---->`);
                    Table_head($$renderer6, {
                      class: "min-w-32",
                      children: ($$renderer7) => {
                        $$renderer7.push(`<!---->Grade`);
                      },
                      $$slots: { default: true }
                    });
                    $$renderer6.push(`<!---->`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----> <!---->`);
            Table_body($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!--[-->`);
                const each_array = ensure_array_like(gradeCategories);
                for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                  let {
                    name,
                    pointsEarned,
                    pointsPossible,
                    gradeLetter,
                    weightPercentage
                  } = each_array[$$index];
                  $$renderer5.push(`<!---->`);
                  Table_row($$renderer5, {
                    children: ($$renderer6) => {
                      $$renderer6.push(`<!---->`);
                      Table_cell($$renderer6, {
                        children: ($$renderer7) => {
                          $$renderer7.push(`<!---->${escape_html(name)}`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer6.push(`<!----> <!---->`);
                      Table_cell($$renderer6, {
                        children: ($$renderer7) => {
                          $$renderer7.push(`<!---->${escape_html(weightPercentage)}%`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer6.push(`<!----> `);
                      if (totalCountedWeightProportion !== 1) {
                        $$renderer6.push("<!--[-->");
                        $$renderer6.push(`<!---->`);
                        Table_cell($$renderer6, {
                          children: ($$renderer7) => {
                            if (countableCategoryWeightProportions.has(name)) {
                              $$renderer7.push("<!--[-->");
                              $$renderer7.push(`${escape_html(roundPercentage(weightPercentage / totalCountedWeightProportion))}%`);
                            } else {
                              $$renderer7.push("<!--[!-->");
                            }
                            $$renderer7.push(`<!--]-->`);
                          },
                          $$slots: { default: true }
                        });
                        $$renderer6.push(`<!---->`);
                      } else {
                        $$renderer6.push("<!--[!-->");
                      }
                      $$renderer6.push(`<!--]--> <!---->`);
                      Table_cell($$renderer6, {
                        children: ($$renderer7) => {
                          if (hypotheticalMode) {
                            $$renderer7.push("<!--[-->");
                            if (pointsByCategory.has(name)) {
                              $$renderer7.push("<!--[-->");
                              $$renderer7.push(`${escape_html(pointsByCategory.get(name)?.pointsEarned)}
								/
								${escape_html(pointsByCategory.get(name)?.pointsPossible)}`);
                            } else {
                              $$renderer7.push("<!--[!-->");
                            }
                            $$renderer7.push(`<!--]-->`);
                          } else {
                            $$renderer7.push("<!--[!-->");
                            $$renderer7.push(`${escape_html(pointsEarned)} / ${escape_html(pointsPossible)}`);
                          }
                          $$renderer7.push(`<!--]-->`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer6.push(`<!----> <!---->`);
                      Table_cell($$renderer6, {
                        children: ($$renderer7) => {
                          if (pointsEarned !== 0 || pointsPossible !== 0) {
                            $$renderer7.push("<!--[-->");
                            if (!hypotheticalMode) {
                              $$renderer7.push("<!--[-->");
                              $$renderer7.push(`${escape_html(gradeLetter)}
								(${escape_html(roundPercentage(calculateGradePercentage(pointsEarned, pointsPossible)))}%)`);
                            } else {
                              $$renderer7.push("<!--[!-->");
                              if (categoryGradePercentages.has(name)) {
                                $$renderer7.push("<!--[-->");
                                $$renderer7.push(`${escape_html(roundPercentage(categoryGradePercentages.get(name)))}%`);
                              } else {
                                $$renderer7.push("<!--[!-->");
                              }
                              $$renderer7.push(`<!--]-->`);
                            }
                            $$renderer7.push(`<!--]-->`);
                          } else {
                            $$renderer7.push("<!--[!-->");
                          }
                          $$renderer7.push(`<!--]-->`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer6.push(`<!---->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!---->`);
                }
                $$renderer5.push(`<!--]-->`);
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
    $$renderer2.push(`<!---->`);
  });
}
const THEMES = { light: "", dark: ".dark" };
function getPayloadConfigFromPayload(config, payload, key) {
  if (typeof payload !== "object" || payload === null) return void 0;
  const payloadPayload = "payload" in payload && typeof payload.payload === "object" && payload.payload !== null ? payload.payload : void 0;
  let configLabelKey = key;
  if (payload.key === key) {
    configLabelKey = payload.key;
  } else if (payload.name === key) {
    configLabelKey = payload.name;
  } else if (key in payload && typeof payload[key] === "string") {
    configLabelKey = payload[key];
  } else if (payloadPayload !== void 0 && key in payloadPayload && typeof payloadPayload[key] === "string") {
    configLabelKey = payloadPayload[key];
  }
  return configLabelKey in config ? config[configLabelKey] : config[key];
}
const chartContextKey = /* @__PURE__ */ Symbol("chart-context");
function setChartContext$1(value) {
  return setContext(chartContextKey, value);
}
function useChart() {
  return getContext(chartContextKey);
}
function Chart_style($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { id, config } = $$props;
    const colorConfig = config ? Object.entries(config).filter(([, config2]) => config2.theme || config2.color) : null;
    const themeContents = (() => {
      if (!colorConfig || !colorConfig.length) return;
      const themeContents2 = [];
      for (let [_theme, prefix] of Object.entries(THEMES)) {
        let content = `${prefix} [data-chart=${id}] {
`;
        const color = colorConfig.map(([key, itemConfig]) => {
          const theme = _theme;
          const color2 = itemConfig.theme?.[theme] || itemConfig.color;
          return color2 ? `	--color-${key}: ${color2};` : null;
        });
        content += color.join("\n") + "\n}";
        themeContents2.push(content);
      }
      return themeContents2.join("\n");
    })();
    if (themeContents) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!---->`);
      {
        element($$renderer2, "style", void 0, () => {
          $$renderer2.push(`${escape_html(themeContents)}`);
        });
      }
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Chart_container($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      ref = null,
      id = uid,
      class: className,
      children,
      config,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const chartId = `chart-${id || uid.replace(/:/g, "")}`;
    setChartContext$1({
      get config() {
        return config;
      }
    });
    $$renderer2.push(`<div${attributes({
      "data-chart": chartId,
      "data-slot": "chart",
      class: clsx(cn(
        "flex aspect-video justify-center overflow-visible text-xs",
        // Overrides
        //
        // Stroke around dots/marks when hovering
        "[&_.lc-highlight-point]:stroke-transparent",
        // override the default stroke color of lines
        "[&_.lc-line]:stroke-border",
        // by default, layerchart shows a line intersecting the point when hovering, this hides that
        "[&_.lc-highlight-line]:stroke-0",
        // by default, when you hover a point on a stacked series chart, it will drop the opacity
        // of the other series, this overrides that
        "[&_.lc-area-path]:opacity-100 [&_.lc-highlight-line]:opacity-100 [&_.lc-highlight-point]:opacity-100 [&_.lc-spline-path]:opacity-100 [&_.lc-text]:text-xs [&_.lc-text-svg]:overflow-visible",
        // We don't want the little tick lines between the axis labels and the chart, so we remove
        // the stroke. The alternative is to manually disable `tickMarks` on the x/y axis of every
        // chart.
        "[&_.lc-axis-tick]:stroke-0",
        // We don't want to display the rule on the x/y axis, as there is already going to be
        // a grid line there and rule ends up overlapping the marks because it is rendered after
        // the marks
        "[&_.lc-rule-x-line:not(.lc-grid-x-rule)]:stroke-0 [&_.lc-rule-y-line:not(.lc-grid-y-rule)]:stroke-0",
        "[&_.lc-grid-x-radial-line]:stroke-border [&_.lc-grid-x-radial-circle]:stroke-border",
        "[&_.lc-grid-y-radial-line]:stroke-border [&_.lc-grid-y-radial-circle]:stroke-border",
        // Legend adjustments
        "[&_.lc-legend-swatch-button]:items-center [&_.lc-legend-swatch-button]:gap-1.5",
        "[&_.lc-legend-swatch-group]:items-center [&_.lc-legend-swatch-group]:gap-4",
        "[&_.lc-legend-swatch]:size-2.5 [&_.lc-legend-swatch]:rounded-[2px]",
        // Labels
        "[&_.lc-labels-text:not([fill])]:fill-foreground [&_text]:stroke-transparent",
        // Tick labels on th x/y axes
        "[&_.lc-axis-tick-label]:fill-muted-foreground [&_.lc-axis-tick-label]:font-normal",
        "[&_.lc-tooltip-rects-g]:fill-transparent",
        "[&_.lc-layout-svg-g]:fill-transparent",
        "[&_.lc-root-container]:w-full",
        className
      )),
      ...restProps
    })}>`);
    Chart_style($$renderer2, { id: chartId, config });
    $$renderer2.push(`<!----> `);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref });
  });
}
function degreesToRadians(degrees) {
  return degrees * Math.PI / 180;
}
function radiansToDegrees(radians) {
  return radians * (180 / Math.PI);
}
function cartesianToPolar(x, y) {
  let radians = Math.atan2(y, x);
  radians += Math.PI / 2;
  if (radians < 0) {
    radians += 2 * Math.PI;
  }
  return {
    radius: Math.sqrt(x ** 2 + y ** 2),
    radians
  };
}
function pointsToAngleAndLength(point1, point2) {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  const radians = Math.atan2(dy, dx);
  const length = Math.sqrt(dx * dx + dy * dy);
  return {
    radians,
    angle: radiansToDegrees(radians),
    length
  };
}
function accessor(prop) {
  if (Array.isArray(prop)) {
    return (d) => prop.map((p) => accessor(p)(d));
  } else if (typeof prop === "function") {
    return prop;
  } else if (typeof prop === "string" || typeof prop === "number") {
    return (d) => get(d, prop);
  } else {
    return (d) => d;
  }
}
function chartDataArray(data) {
  if (data == null) {
    return [];
  } else if (Array.isArray(data)) {
    return data;
  } else if ("nodes" in data) {
    return data.nodes;
  } else if ("descendants" in data) {
    return data.descendants();
  }
  return [];
}
function defaultChartPadding(axis = true, legend = false) {
  if (axis === false) {
    return void 0;
  } else {
    return {
      top: axis === true || axis === "y" ? 4 : 0,
      left: axis === true || axis === "y" ? 20 : 0,
      bottom: (axis === true || axis === "x" ? 20 : 0) + (legend ? 32 : 0),
      right: axis === true || axis === "x" ? 4 : 0
    };
  }
}
function findRelatedData(data, original, accessor2) {
  return data.find((d) => {
    return accessor2(d)?.valueOf() === accessor2(original)?.valueOf();
  });
}
function resolveMaybeFn(value, ...args) {
  return typeof value === "function" ? value(...args) : value;
}
const MEASUREMENT_ELEMENT_ID = "__text_measurement_id";
function _getStringWidth(str, style) {
  try {
    let textEl = document.getElementById(MEASUREMENT_ELEMENT_ID);
    if (!textEl) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.style.width = "0";
      svg.style.height = "0";
      svg.style.position = "absolute";
      svg.style.top = "-100%";
      svg.style.left = "-100%";
      textEl = document.createElementNS("http://www.w3.org/2000/svg", "text");
      textEl.setAttribute("id", MEASUREMENT_ELEMENT_ID);
      svg.appendChild(textEl);
      document.body.appendChild(svg);
    }
    Object.assign(textEl.style, style);
    textEl.textContent = str;
    return textEl.getComputedTextLength();
  } catch (e) {
    return null;
  }
}
const getStringWidth = memoize(_getStringWidth, {
  cacheKey: ([str, style]) => `${str}_${JSON.stringify(style)}`
});
function toTitleCase(str) {
  return str.replace(/^\w/, (d) => d.toUpperCase());
}
const DEFAULT_ELLIPSIS = "…";
function truncateText(text, { position = "end", ellipsis = DEFAULT_ELLIPSIS, maxWidth, style, maxChars }) {
  if (!text)
    return "";
  if (maxWidth === void 0 && maxChars === void 0)
    return text;
  let workingText = text;
  if (maxChars !== void 0 && text.length > maxChars) {
    if (position === "start") {
      workingText = ellipsis + text.slice(-maxChars);
    } else if (position === "middle") {
      const half = Math.floor(maxChars / 2);
      workingText = text.slice(0, half) + ellipsis + text.slice(-half);
    } else {
      workingText = text.slice(0, maxChars) + ellipsis;
    }
  }
  if (maxWidth !== void 0) {
    const fullWidth = getStringWidth(workingText, style);
    if (fullWidth === null || fullWidth <= maxWidth)
      return workingText;
    const ellipsisWidth = getStringWidth(ellipsis, style) ?? 0;
    let availableWidth = maxWidth - ellipsisWidth;
    if (position === "start") {
      let truncated = workingText.slice(ellipsis.length);
      let truncatedWidth = getStringWidth(truncated, style);
      while (truncatedWidth !== null && truncatedWidth > availableWidth && truncated.length > 0) {
        truncated = truncated.slice(1);
        truncatedWidth = getStringWidth(truncated, style);
      }
      return ellipsis + truncated;
    } else if (position === "middle") {
      const halfWidth = availableWidth / 2;
      let left = "";
      let right = "";
      let bestLeft = "";
      let bestRight = "";
      for (let i = 0, j = workingText.length - 1; i < workingText.length && j >= 0; i++, j--) {
        const leftTest = workingText.slice(0, i + 1);
        const rightTest = workingText.slice(j);
        const leftWidth = getStringWidth(leftTest, style);
        const rightWidth = getStringWidth(rightTest, style);
        if (leftWidth !== null && leftWidth <= halfWidth)
          left = leftTest;
        if (rightWidth !== null && rightWidth <= halfWidth)
          right = rightTest;
        const combinedWidth = getStringWidth(left + ellipsis + right, style);
        if (combinedWidth !== null && combinedWidth <= maxWidth) {
          bestLeft = left;
          bestRight = right;
        } else {
          break;
        }
      }
      return bestLeft + ellipsis + bestRight;
    } else {
      let truncated = workingText.slice(0, -ellipsis.length);
      let truncatedWidth = getStringWidth(truncated + ellipsis, style);
      while (truncatedWidth !== null && truncatedWidth > maxWidth && truncated.length > 0) {
        truncated = truncated.slice(0, -1);
        truncatedWidth = getStringWidth(truncated + ellipsis, style);
      }
      return truncated + ellipsis;
    }
  }
  return workingText;
}
function arraysEqual(arr1, arr2) {
  if (arr1.length !== arr2.length)
    return false;
  return arr1.every((k) => {
    return arr2.includes(k);
  });
}
function calcDomain(s, extents, domain) {
  return extents ? partialDomain(extents[s], domain) : domain;
}
function partialDomain(domain = [], directive) {
  if (Array.isArray(directive) === true) {
    return directive.map((d, i) => {
      if (d === null) {
        return domain[i];
      }
      return d;
    });
  }
  return domain;
}
function createChartScale(axis, { domain, scale, padding, nice, reverse, width, height, range: range2, percentRange }) {
  const defaultRange = getDefaultRange(axis, width, height, reverse, range2, percentRange);
  const trueScale = scale.copy();
  trueScale.domain(domain);
  if (!trueScale.interpolator || typeof trueScale.interpolator === "function" && trueScale.interpolator().name.startsWith("identity")) {
    trueScale.range(defaultRange);
  }
  if (padding) {
    trueScale.domain(padScale(trueScale, padding));
  }
  if (nice === true || typeof nice === "number") {
    if (typeof trueScale.nice === "function") {
      trueScale.nice(typeof nice === "number" ? nice : void 0);
    } else {
      console.error(`[Layer Chart] You set \`${axis}Nice: true\` but the ${axis}Scale does not have a \`.nice\` method. Ignoring...`);
    }
  }
  return trueScale;
}
const unpaddable = ["scaleThreshold", "scaleQuantile", "scaleQuantize", "scaleSequentialQuantile"];
function padScale(scale, padding) {
  if (typeof scale.range !== "function") {
    throw new Error("Scale method `range` must be a function");
  }
  if (typeof scale.domain !== "function") {
    throw new Error("Scale method `domain` must be a function");
  }
  if (!Array.isArray(padding) || unpaddable.includes(findScaleName(scale))) {
    return scale.domain();
  }
  if (isOrdinalDomain(scale) === true)
    return scale.domain();
  const { lift, ground } = getPadFunctions(scale);
  const d0 = scale.domain()[0];
  const isTime = Object.prototype.toString.call(d0) === "[object Date]";
  const [d1, d2] = scale.domain().map((d) => {
    return isTime ? lift(d.getTime()) : lift(d);
  });
  const [r1, r2] = scale.range();
  const paddingLeft = padding[0] || 0;
  const paddingRight = padding[1] || 0;
  const step = (d2 - d1) / (Math.abs(r2 - r1) - paddingLeft - paddingRight);
  return [d1 - paddingLeft * step, paddingRight * step + d2].map((d) => {
    return isTime ? ground(new Date(d).getTime()) : ground(d);
  });
}
function f(name, modifier = "") {
  return `scale${toTitleCase(modifier)}${toTitleCase(name)}`;
}
function findScaleName(scale) {
  if (typeof scale.bandwidth === "function") {
    if (typeof scale.paddingInner === "function") {
      return f("band");
    }
    return f("point");
  }
  if (arraysEqual(Object.keys(scale), ["domain", "range", "unknown", "copy"])) {
    return f("ordinal");
  }
  let modifier = "";
  if (scale.interpolator) {
    if (scale.domain().length === 3) {
      modifier = "diverging";
    } else {
      modifier = "sequential";
    }
  }
  if (scale.quantiles) {
    return f("quantile", modifier);
  }
  if (scale.thresholds) {
    return f("quantize", modifier);
  }
  if (scale.constant) {
    return f("symlog", modifier);
  }
  if (scale.base) {
    return f("log", modifier);
  }
  if (scale.exponent) {
    if (scale.exponent() === 0.5) {
      return f("sqrt", modifier);
    }
    return f("pow", modifier);
  }
  if (arraysEqual(Object.keys(scale), ["domain", "range", "invertExtent", "unknown", "copy"])) {
    return f("threshold");
  }
  if (arraysEqual(Object.keys(scale), [
    "invert",
    "range",
    "domain",
    "unknown",
    "copy",
    "ticks",
    "tickFormat",
    "nice"
  ])) {
    return f("identity");
  }
  if (arraysEqual(Object.keys(scale), [
    "invert",
    "domain",
    "range",
    "rangeRound",
    "round",
    "clamp",
    "unknown",
    "copy",
    "ticks",
    "tickFormat",
    "nice"
  ])) {
    return f("radial");
  }
  if (modifier) {
    return f(modifier);
  }
  if (scale.domain()[0] instanceof Date) {
    const d = /* @__PURE__ */ new Date();
    let s = "";
    d.getDay = () => s = "time";
    d.getUTCDay = () => s = "utc";
    scale.tickFormat(0, "%a")(d);
    return f(s);
  }
  return f("linear");
}
function isOrdinalDomain(scale) {
  if (typeof scale.bandwidth === "function")
    return true;
  if (arraysEqual(Object.keys(scale), ["domain", "range", "unknown", "copy"])) {
    return true;
  }
  return false;
}
function calcScaleExtents(flatData, getters, activeScales) {
  const scaleGroups = Object.entries(activeScales).reduce((groups, [key, scaleInfo]) => {
    const domainType = isOrdinalDomain(scaleInfo.scale) === true ? "ordinal" : "other";
    if (!groups[domainType]) {
      groups[domainType] = {};
    }
    groups[domainType][key] = getters[key];
    return groups;
  }, { ordinal: false, other: false });
  let extents = {};
  if (scaleGroups.ordinal) {
    const sortOptions = Object.fromEntries(Object.entries(activeScales).map(([key, scaleInfo]) => [key, scaleInfo.sort]));
    extents = calcUniques(flatData, scaleGroups.ordinal, sortOptions);
  }
  if (scaleGroups.other) {
    const otherExtents = calcExtents(flatData, scaleGroups.other);
    extents = { ...extents, ...otherExtents };
  }
  return extents;
}
function calcUniques(data, fields, sortOptions = {}) {
  if (!Array.isArray(data)) {
    throw new TypeError(`The first argument of calcUniques() must be an array. You passed in a ${typeof data}. If you got this error using the <Chart> component, consider passing a flat array to the \`flatData\` prop`);
  }
  if (Array.isArray(fields) || fields === void 0 || fields === null) {
    throw new TypeError("The second argument of calcUniques() must be an object with field names as keys and accessor functions as values.");
  }
  const uniques = {};
  const keys = Object.keys(fields);
  for (const key of keys) {
    const set2 = new InternSet();
    const accessor2 = fields[key];
    if (!accessor2)
      continue;
    for (const item of data) {
      const value = accessor2(item);
      if (Array.isArray(value)) {
        for (const val of value) {
          set2.add(val);
        }
      } else {
        set2.add(value);
      }
    }
    const results = Array.from(set2);
    if (sortOptions.sort === true || sortOptions[key] === true) {
      results.sort((a, b) => {
        if (typeof a === "number" && typeof b === "number") {
          return a - b;
        }
        return String(a).localeCompare(String(b));
      });
    }
    uniques[key] = results;
  }
  return uniques;
}
function calcBaseRange(s, width, height, reverse, percentRange) {
  let min2;
  let max2;
  if (percentRange === true) {
    min2 = 0;
    max2 = 100;
  } else {
    min2 = s === "r" ? 1 : 0;
    max2 = s === "y" ? height : s === "r" ? 25 : width;
  }
  return reverse === true ? [max2, min2] : [min2, max2];
}
function getDefaultRange(s, width, height, reverse, range2, percentRange = false) {
  return !range2 ? calcBaseRange(s, width, height, reverse, percentRange) : typeof range2 === "function" ? range2({ width, height }) : range2;
}
function identity(d) {
  return d;
}
function findScaleType(scale) {
  if (scale.constant) {
    return "symlog";
  }
  if (scale.base) {
    return "log";
  }
  if (typeof scale.exponent === "function") {
    const expValue = scale.exponent();
    if (expValue === 0.5) {
      return "sqrt";
    }
    return "pow";
  }
  return "other";
}
function log(sign) {
  return (x) => Math.log(sign * x);
}
function exp(sign) {
  return (x) => sign * Math.exp(x);
}
function symlog(c) {
  return (x) => Math.sign(x) * Math.log1p(Math.abs(x / c));
}
function symexp(c) {
  return (x) => Math.sign(x) * Math.expm1(Math.abs(x)) * c;
}
function pow(exponent) {
  return function powFn(x) {
    return x < 0 ? -Math.pow(-x, exponent) : Math.pow(x, exponent);
  };
}
function getPadFunctions(scale) {
  const scaleType = findScaleType(scale);
  switch (scaleType) {
    case "log": {
      const domain = scale.domain();
      const sign = Math.sign(domain[0]);
      return { lift: log(sign), ground: exp(sign), scaleType };
    }
    case "pow": {
      const exponent = 1;
      return {
        lift: pow(exponent),
        ground: pow(1 / exponent),
        scaleType
      };
    }
    case "sqrt": {
      const exponent = 0.5;
      return {
        lift: pow(exponent),
        ground: pow(1 / exponent),
        scaleType
      };
    }
    case "symlog": {
      const constant = 1;
      return {
        lift: symlog(constant),
        ground: symexp(constant),
        scaleType
      };
    }
    default:
      return {
        lift: identity,
        ground: identity,
        scaleType
      };
  }
}
function createGetter(accessor2, scale) {
  return (d) => {
    const val = accessor2(d);
    if (!scale)
      return void 0;
    if (Array.isArray(val)) {
      return val.map((v) => scale(v));
    }
    return scale(val);
  };
}
function calcExtents(data, fields) {
  if (!Array.isArray(data)) {
    throw new TypeError(`The first argument of calcExtents() must be an array. You passed in a ${typeof data}. If you got this error using the <Chart> component, consider passing a flat array to the \`flatData\` prop.`);
  }
  if (Array.isArray(fields) || fields === void 0 || fields === null) {
    throw new TypeError("The second argument of calcExtents() must be an object with field names as keys as accessor functions as values.");
  }
  const extents = {};
  const keys = Object.keys(fields);
  const kl = keys.length;
  let i;
  let j;
  let k;
  let s;
  let min2;
  let max2;
  let acc;
  let val;
  const dl = data.length;
  for (i = 0; i < kl; i += 1) {
    s = keys[i];
    acc = fields[s];
    min2 = null;
    max2 = null;
    if (!acc)
      continue;
    for (j = 0; j < dl; j += 1) {
      val = acc(data[j]);
      if (Array.isArray(val)) {
        const vl = val.length;
        for (k = 0; k < vl; k += 1) {
          if (val[k] !== void 0 && val[k] !== null && (typeof val[k] === "string" || Number.isNaN(val[k]) === false)) {
            if (min2 === null || val[k] < min2) {
              min2 = val[k];
            }
            if (max2 === null || val[k] > max2) {
              max2 = val[k];
            }
          }
        }
      } else if (val !== void 0 && val !== null && (typeof val === "string" || Number.isNaN(val) === false)) {
        if (min2 === null || val < min2) {
          min2 = val;
        }
        if (max2 === null || val > max2) {
          max2 = val;
        }
      }
    }
    extents[s] = [min2, max2];
  }
  return extents;
}
function raise(node) {
  if (node.nextSibling) {
    node.parentNode?.appendChild(node);
  }
}
const indent = "    ";
function printObject(obj) {
  Object.entries(obj).forEach(([key, value]) => {
    console.log(`${indent}${key}:`, value);
  });
}
function getRgb(clr) {
  const { r, g, b, opacity: o } = rgb(clr);
  if (![r, g, b].every((c) => c >= 0 && c <= 255)) {
    return false;
  }
  return { r, g, b, o };
}
function printValues(scale, method, extraSpace = "") {
  const values = scale[method]();
  const colorValues = colorizeArray(values);
  if (colorValues) {
    printColorArray(colorValues, method, values);
  } else {
    console.log(`${indent}${indent}${toTitleCase(method)}:${extraSpace}`, values);
  }
}
function printColorArray(colorValues, method, values) {
  console.log(`${indent}${indent}${toTitleCase(method)}:    %cArray%c(${values.length}) ` + colorValues[0] + "%c ]", "color: #1377e4", "color: #737373", "color: #1478e4", ...colorValues[1], "color: #1478e4");
}
function colorizeArray(arr) {
  const colors = [];
  const a = arr.map((d, i) => {
    const rgbo = getRgb(d);
    if (rgbo !== false) {
      colors.push(rgbo);
      const space = i === arr.length - 1 ? " " : "";
      return `%c ${d}${space}`;
    }
    return d;
  });
  if (colors.length) {
    return [
      `%c[ ${a.join(", ")}`,
      colors.map((d) => `background-color: rgba(${d.r}, ${d.g}, ${d.b}, ${d.o}); color:${contrast(d)};`)
    ];
  }
  return null;
}
function printScale(s, scale, acc) {
  const scaleName = findScaleName(scale);
  console.log(`${indent}${s}:`);
  console.log(`${indent}${indent}Accessor: "${acc.toString()}"`);
  console.log(`${indent}${indent}Type: ${scaleName}`);
  printValues(scale, "domain");
  printValues(scale, "range", " ");
}
function contrast({ r, g, b }) {
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.6 ? "black" : "white";
}
function printDebug(obj) {
  console.log("/********* LayerChart Debug ************/");
  console.log("Bounding box:");
  printObject(obj.boundingBox);
  console.log("Data:");
  console.log(indent, obj.data);
  if (obj.flatData) {
    console.log("flatData:");
    console.log(indent, obj.flatData);
  }
  console.log("Scales:");
  Object.keys(obj.activeGetters).forEach((g) => {
    printScale(g, obj[`${g}Scale`], obj[g]);
  });
  console.log("/************ End LayerChart Debug ***************/\n");
}
function filterObject(obj, comparisonObj = {}) {
  return Object.fromEntries(Object.entries(obj).filter(([key, value]) => {
    return value !== void 0 && comparisonObj[key] === void 0;
  }));
}
function is_date(obj) {
  return Object.prototype.toString.call(obj) === "[object Date]";
}
function tick_spring(ctx, last_value, current_value, target_value) {
  if (typeof current_value === "number" || is_date(current_value)) {
    const delta = target_value - current_value;
    const velocity = (current_value - last_value) / (ctx.dt || 1 / 60);
    const spring = ctx.opts.stiffness * delta;
    const damper = ctx.opts.damping * velocity;
    const acceleration = (spring - damper) * ctx.inv_mass;
    const d = (velocity + acceleration) * ctx.dt;
    if (Math.abs(d) < ctx.opts.precision && Math.abs(delta) < ctx.opts.precision) {
      return target_value;
    } else {
      ctx.settled = false;
      return is_date(current_value) ? new Date(current_value.getTime() + d) : current_value + d;
    }
  } else if (Array.isArray(current_value)) {
    return current_value.map(
      (_, i) => (
        // @ts-ignore
        tick_spring(ctx, last_value[i], current_value[i], target_value[i])
      )
    );
  } else if (typeof current_value === "object") {
    const next_value = {};
    for (const k in current_value) {
      next_value[k] = tick_spring(ctx, last_value[k], current_value[k], target_value[k]);
    }
    return next_value;
  } else {
    throw new Error(`Cannot spring ${typeof current_value} values`);
  }
}
class Spring {
  #stiffness = state(0.15);
  #damping = state(0.8);
  #precision = state(0.01);
  #current;
  #target;
  #last_value = (
    /** @type {T} */
    void 0
  );
  #last_time = 0;
  #inverse_mass = 1;
  #momentum = 0;
  /** @type {import('../internal/client/types').Task | null} */
  #task = null;
  /** @type {ReturnType<typeof deferred> | null} */
  #deferred = null;
  /**
   * @param {T} value
   * @param {SpringOpts} [options]
   */
  constructor(value, options = {}) {
    this.#current = state(value);
    this.#target = state(value);
    if (typeof options.stiffness === "number") this.#stiffness.v = clamp(options.stiffness, 0, 1);
    if (typeof options.damping === "number") this.#damping.v = clamp(options.damping, 0, 1);
    if (typeof options.precision === "number") this.#precision.v = options.precision;
  }
  /**
   * Create a spring whose value is bound to the return value of `fn`. This must be called
   * inside an effect root (for example, during component initialisation).
   *
   * ```svelte
   * <script>
   * 	import { Spring } from 'svelte/motion';
   *
   * 	let { number } = $props();
   *
   * 	const spring = Spring.of(() => number);
   * <\/script>
   * ```
   * @template U
   * @param {() => U} fn
   * @param {SpringOpts} [options]
   */
  static of(fn, options) {
    const spring = new Spring(fn(), options);
    render_effect(() => {
      spring.set(fn());
    });
    return spring;
  }
  /** @param {T} value */
  #update(value) {
    set(this.#target, value);
    this.#current.v ??= value;
    this.#last_value ??= this.#current.v;
    if (!this.#task) {
      this.#last_time = raf.now();
      var inv_mass_recovery_rate = 1e3 / (this.#momentum * 60);
      this.#task ??= loop((now2) => {
        this.#inverse_mass = Math.min(this.#inverse_mass + inv_mass_recovery_rate, 1);
        const elapsed = Math.min(now2 - this.#last_time, 1e3 / 30);
        const ctx = {
          inv_mass: this.#inverse_mass,
          opts: {
            stiffness: this.#stiffness.v,
            damping: this.#damping.v,
            precision: this.#precision.v
          },
          settled: true,
          dt: elapsed * 60 / 1e3
        };
        var next = tick_spring(ctx, this.#last_value, this.#current.v, this.#target.v);
        this.#last_value = this.#current.v;
        this.#last_time = now2;
        set(this.#current, next);
        if (ctx.settled) {
          this.#task = null;
        }
        return !ctx.settled;
      });
    }
    return this.#task.promise;
  }
  /**
   * Sets `spring.target` to `value` and returns a `Promise` that resolves if and when `spring.current` catches up to it.
   *
   * If `options.instant` is `true`, `spring.current` immediately matches `spring.target`.
   *
   * If `options.preserveMomentum` is provided, the spring will continue on its current trajectory for
   * the specified number of milliseconds. This is useful for things like 'fling' gestures.
   *
   * @param {T} value
   * @param {SpringUpdateOpts} [options]
   */
  set(value, options) {
    this.#deferred?.reject(new Error("Aborted"));
    if (options?.instant || this.#current.v === void 0) {
      this.#task?.abort();
      this.#task = null;
      set(this.#current, set(this.#target, value));
      this.#last_value = value;
      return Promise.resolve();
    }
    if (options?.preserveMomentum) {
      this.#inverse_mass = 0;
      this.#momentum = options.preserveMomentum;
    }
    var d = this.#deferred = deferred();
    d.promise.catch(noop);
    this.#update(value).then(() => {
      if (d !== this.#deferred) return;
      d.resolve(void 0);
    });
    return d.promise;
  }
  get current() {
    return get$1(this.#current);
  }
  get damping() {
    return get$1(this.#damping);
  }
  set damping(v) {
    set(this.#damping, clamp(v, 0, 1));
  }
  get precision() {
    return get$1(this.#precision);
  }
  set precision(v) {
    set(this.#precision, v);
  }
  get stiffness() {
    return get$1(this.#stiffness);
  }
  set stiffness(v) {
    set(this.#stiffness, clamp(v, 0, 1));
  }
  get target() {
    return get$1(this.#target);
  }
  set target(v) {
    this.set(v);
  }
}
function clamp(n, min2, max2) {
  return Math.max(min2, Math.min(max2, n));
}
function linear(t) {
  return t;
}
function cubicInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 0.5 * Math.pow(2 * t - 2, 3) + 1;
}
function cubicIn(t) {
  return t * t * t;
}
function get_interpolator(a, b) {
  if (a === b || a !== a) return () => a;
  const type = typeof a;
  if (type !== typeof b || Array.isArray(a) !== Array.isArray(b)) {
    throw new Error("Cannot interpolate values of different type");
  }
  if (Array.isArray(a)) {
    const arr = (
      /** @type {Array<any>} */
      b.map((bi, i) => {
        return get_interpolator(
          /** @type {Array<any>} */
          a[i],
          bi
        );
      })
    );
    return (t) => arr.map((fn) => fn(t));
  }
  if (type === "object") {
    if (!a || !b) {
      throw new Error("Object cannot be null");
    }
    if (is_date(a) && is_date(b)) {
      const an = a.getTime();
      const bn = b.getTime();
      const delta = bn - an;
      return (t) => new Date(an + t * delta);
    }
    const keys = Object.keys(b);
    const interpolators = {};
    keys.forEach((key) => {
      interpolators[key] = get_interpolator(a[key], b[key]);
    });
    return (t) => {
      const result = {};
      keys.forEach((key) => {
        result[key] = interpolators[key](t);
      });
      return result;
    };
  }
  if (type === "number") {
    const delta = (
      /** @type {number} */
      b - /** @type {number} */
      a
    );
    return (t) => a + t * delta;
  }
  return () => b;
}
class Tween {
  #current;
  #target;
  /** @type {TweenedOptions<T>} */
  #defaults;
  /** @type {import('../internal/client/types').Task | null} */
  #task = null;
  /**
   * @param {T} value
   * @param {TweenedOptions<T>} options
   */
  constructor(value, options = {}) {
    this.#current = state(value);
    this.#target = state(value);
    this.#defaults = options;
  }
  /**
   * Create a tween whose value is bound to the return value of `fn`. This must be called
   * inside an effect root (for example, during component initialisation).
   *
   * ```svelte
   * <script>
   * 	import { Tween } from 'svelte/motion';
   *
   * 	let { number } = $props();
   *
   * 	const tween = Tween.of(() => number);
   * <\/script>
   * ```
   * @template U
   * @param {() => U} fn
   * @param {TweenedOptions<U>} [options]
   */
  static of(fn, options) {
    const tween = new Tween(fn(), options);
    render_effect(() => {
      tween.set(fn());
    });
    return tween;
  }
  /**
   * Sets `tween.target` to `value` and returns a `Promise` that resolves if and when `tween.current` catches up to it.
   *
   * If `options` are provided, they will override the tween's defaults.
   * @param {T} value
   * @param {TweenedOptions<T>} [options]
   * @returns
   */
  set(value, options) {
    set(this.#target, value);
    let {
      delay = 0,
      duration = 400,
      easing = linear,
      interpolate: interpolate2 = get_interpolator
    } = { ...this.#defaults, ...options };
    if (duration === 0) {
      this.#task?.abort();
      set(this.#current, value);
      return Promise.resolve();
    }
    const start = raf.now() + delay;
    let fn;
    let started = false;
    let previous_task = this.#task;
    this.#task = loop((now2) => {
      if (now2 < start) {
        return true;
      }
      if (!started) {
        started = true;
        const prev = this.#current.v;
        fn = interpolate2(prev, value);
        if (typeof duration === "function") {
          duration = duration(prev, value);
        }
        previous_task?.abort();
      }
      const elapsed = now2 - start;
      if (elapsed > /** @type {number} */
      duration) {
        set(this.#current, value);
        return false;
      }
      set(this.#current, fn(easing(elapsed / /** @type {number} */
      duration)));
      return true;
    });
    return this.#task.promise;
  }
  get current() {
    return get$1(this.#current);
  }
  get target() {
    return get$1(this.#target);
  }
  set target(v) {
    this.set(v);
  }
}
class MotionSpring extends Spring {
  type = "spring";
  constructor(value, options) {
    super(value, options);
  }
}
class MotionTween extends Tween {
  type = "tween";
  constructor(value, options) {
    super(value, options);
  }
}
class MotionNone {
  type = "none";
  #current = null;
  #target = null;
  constructor(value, _options = {}) {
    this.#current = value;
    this.#target = value;
  }
  /**
   * Updates the value immediately and returns a resolved promise
   * to maintain API compatibility with animated motion classes
   */
  set(value, _options = {}) {
    this.#current = value;
    this.#target = value;
    return Promise.resolve();
  }
  get current() {
    return this.#current;
  }
  get target() {
    return this.#target;
  }
  set target(v) {
    this.set(v);
  }
}
function setupTracking(motion, getValue, options) {
  if (options.controlled) return;
}
function createMotion(initialValue, getValue, motionProp, options = {}) {
  const motion = parseMotionProp(motionProp);
  const motionState = motion.type === "spring" ? new MotionSpring(initialValue, motion.options) : motion.type === "tween" ? new MotionTween(initialValue, motion.options) : new MotionNone(initialValue);
  setupTracking(motionState, getValue, options);
  return motionState;
}
function createControlledMotion(initialValue, motionProp) {
  return createMotion(initialValue, () => initialValue, motionProp, { controlled: true });
}
function createMotionTracker() {
  let latestIndex = 0;
  let current = false;
  function handle(promise) {
    latestIndex += 1;
    if (!promise) {
      current = false;
      return;
    }
    let currIndex = latestIndex;
    current = true;
    promise.then(() => {
      if (currIndex === latestIndex) {
        current = false;
      }
    }).catch(() => {
    });
  }
  return {
    handle,
    get current() {
      return current;
    }
  };
}
function extractTweenConfig(prop) {
  const resolved = parseMotionProp(prop);
  if (resolved.type === "tween") return resolved;
}
function parseMotionProp(config, accessor2) {
  if (typeof config === "object" && "type" in config && "options" in config) {
    if (typeof config.options === "object") return config;
    return { type: config.type, options: {} };
  }
  if (config === void 0) return { type: "none", options: {} };
  if (typeof config === "string") {
    if (config === "spring") {
      return { type: "spring", options: {} };
    } else if (config === "tween") {
      return { type: "tween", options: {} };
    }
    return { type: "none", options: {} };
  }
  if (typeof config === "object" && "type" in config) {
    if (config.type === "spring") {
      const { type, ...options } = config;
      return { type: "spring", options };
    } else if (config.type === "tween") {
      const { type, ...options } = config;
      return { type: "tween", options };
    } else {
      return { type: "none", options: {} };
    }
  }
  if (accessor2) {
    const propConfig = config[accessor2];
    if (propConfig !== void 0) {
      return parseMotionProp(propConfig);
    }
  }
  return { type: "none", options: {} };
}
function isAnyScale(scale) {
  return typeof scale === "function" && typeof scale.range === "function";
}
function isScaleBand(scale) {
  return typeof scale.bandwidth === "function";
}
function isScaleTime(scale) {
  const domain = scale.domain();
  return domain[0] instanceof Date || domain[1] instanceof Date;
}
function isScaleNumeric(scale) {
  const domain = scale.domain();
  return typeof domain[0] === "number" || typeof domain[1] === "number";
}
function getRange(scale) {
  if (isAnyScale(scale)) {
    return scale.range();
  }
  console.error("[LayerChart] Your scale doesn't have a `.range` method?");
  return [];
}
function scaleBandInvert(scale) {
  const domain = scale.domain();
  const eachBand = scale.step();
  const paddingOuter = eachBand * (scale.paddingOuter?.() ?? scale.padding());
  return function(value) {
    const index = Math.floor((value - paddingOuter / 2) / eachBand);
    return domain[Math.max(0, Math.min(index, domain.length - 1))];
  };
}
function scaleInvert(scale, value) {
  if (isScaleBand(scale)) {
    return scaleBandInvert(scale)(value);
  } else {
    return scale.invert?.(value);
  }
}
function createScale(scale, domain, range2, context) {
  const scaleCopy = scale.copy();
  if (domain) {
    scaleCopy.domain(domain);
  }
  if (typeof range2 === "function") {
    scaleCopy.range(range2(context));
  } else {
    scaleCopy.range(range2);
  }
  return scaleCopy;
}
function autoScale(domain, data, propAccessor) {
  let values = null;
  if (domain && domain.length > 0 && domain.some((d) => d != null)) {
    values = domain.filter((d) => d != null);
  } else if (data && data.length > 0 && propAccessor) {
    const value = accessor(propAccessor)(data[0]);
    if (Array.isArray(value)) {
      values = value;
    } else {
      values = [value];
    }
  }
  if (values) {
    if (values.some((v) => v instanceof Date)) {
      return scaleTime();
    } else if (values.some((v) => typeof v === "number")) {
      return scaleLinear();
    } else if (values.some((v) => typeof v === "string")) {
      return scaleBand();
    }
  }
  return scaleLinear();
}
function canBeZero(val) {
  if (val === 0) return true;
  return val;
}
function makeAccessor(acc) {
  if (!canBeZero(acc)) return null;
  if (Array.isArray(acc)) {
    return (d) => acc.map((k) => {
      return typeof k !== "function" ? d[k] : k(d);
    });
  } else if (typeof acc !== "function") {
    return (d) => d[acc];
  }
  return acc;
}
const defaultWindow = void 0;
function getActiveElement(document2) {
  let activeElement = document2.activeElement;
  while (activeElement?.shadowRoot) {
    const node = activeElement.shadowRoot.activeElement;
    if (node === activeElement)
      break;
    else
      activeElement = node;
  }
  return activeElement;
}
class ActiveElement {
  #document;
  #subscribe;
  constructor(options = {}) {
    const { window: window2 = defaultWindow, document: document2 = window2?.document } = options;
    if (window2 === void 0) return;
    this.#document = document2;
    this.#subscribe = createSubscriber();
  }
  get current() {
    this.#subscribe?.();
    if (!this.#document) return null;
    return getActiveElement(this.#document);
  }
}
new ActiveElement();
function isFunction(value) {
  return typeof value === "function";
}
function extract(value, defaultValue) {
  if (isFunction(value)) {
    const getter = value;
    const gotten = getter();
    if (gotten === void 0) return defaultValue;
    return gotten;
  }
  if (value === void 0) return defaultValue;
  return value;
}
class Context {
  #name;
  #key;
  /**
   * @param name The name of the context.
   * This is used for generating the context key and error messages.
   */
  constructor(name) {
    this.#name = name;
    this.#key = Symbol(name);
  }
  /**
   * The key used to get and set the context.
   *
   * It is not recommended to use this value directly.
   * Instead, use the methods provided by this class.
   */
  get key() {
    return this.#key;
  }
  /**
   * Checks whether this has been set in the context of a parent component.
   *
   * Must be called during component initialisation.
   */
  exists() {
    return hasContext(this.#key);
  }
  /**
   * Retrieves the context that belongs to the closest parent component.
   *
   * Must be called during component initialisation.
   *
   * @throws An error if the context does not exist.
   */
  get() {
    const context = getContext(this.#key);
    if (context === void 0) {
      throw new Error(`Context "${this.#name}" not found`);
    }
    return context;
  }
  /**
   * Retrieves the context that belongs to the closest parent component,
   * or the given fallback value if the context does not exist.
   *
   * Must be called during component initialisation.
   */
  getOr(fallback) {
    const context = getContext(this.#key);
    if (context === void 0) {
      return fallback;
    }
    return context;
  }
  /**
   * Associates the given value with the current component and returns it.
   *
   * Must be called during component initialisation.
   */
  set(context) {
    return setContext(this.#key, context);
  }
}
function useDebounce(callback, wait) {
  let context = null;
  const wait$ = extract(wait, 250);
  function debounced(...args) {
    if (context) {
      if (context.timeout) {
        clearTimeout(context.timeout);
      }
    } else {
      let resolve;
      let reject;
      const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
      });
      context = { timeout: null, runner: null, promise, resolve, reject };
    }
    context.runner = async () => {
      if (!context) return;
      const ctx = context;
      context = null;
      try {
        ctx.resolve(await callback.apply(this, args));
      } catch (error) {
        ctx.reject(error);
      }
    };
    context.timeout = setTimeout(context.runner, wait$);
    return context.promise;
  }
  debounced.cancel = async () => {
    if (!context || context.timeout === null) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      if (!context || context.timeout === null) return;
    }
    clearTimeout(context.timeout);
    context.reject("Cancelled");
    context = null;
  };
  debounced.runScheduledNow = async () => {
    if (!context || !context.timeout) {
      await new Promise((resolve) => setTimeout(resolve, 0));
      if (!context || !context.timeout) return;
    }
    clearTimeout(context.timeout);
    context.timeout = null;
    await context.runner?.();
  };
  Object.defineProperty(debounced, "pending", {
    enumerable: true,
    get() {
      return !!context?.timeout;
    }
  });
  return debounced;
}
function runWatcher(sources, flush, effect, options = {}) {
  const { lazy = false } = options;
}
function watch(sources, effect, options) {
  runWatcher(sources, "post", effect, options);
}
function watchPre(sources, effect, options) {
  runWatcher(sources, "pre", effect, options);
}
watch.pre = watchPre;
function useMutationObserver(target, callback, options = {}) {
  const { window: window2 = defaultWindow } = options;
  let observer;
  (() => {
    const value = extract(target);
    return new Set(value ? Array.isArray(value) ? value : [value] : []);
  })();
  const stop = () => {
  };
  return {
    stop,
    takeRecords() {
      return observer?.takeRecords();
    }
  };
}
const DEFAULT_TRANSLATE = { x: 0, y: 0 };
const DEFAULT_SCALE = 1;
const _TransformContext = new Context("TransformContext");
function createDefaultTransformContext() {
  let defaultTranslate = DEFAULT_TRANSLATE;
  let defaultScale = DEFAULT_SCALE;
  const defaultContext = {
    mode: "none",
    get scale() {
      return defaultScale;
    },
    setScale: (value) => {
      defaultScale = value;
    },
    get translate() {
      return defaultTranslate;
    },
    setTranslate: (value) => {
      defaultTranslate = value;
    },
    moving: false,
    dragging: false,
    scrollMode: "none",
    setScrollMode: () => {
    },
    reset: () => {
    },
    zoomIn: () => {
    },
    zoomOut: () => {
    },
    translateCenter: () => {
    },
    zoomTo: () => {
    }
  };
  return defaultContext;
}
function getTransformContext() {
  return _TransformContext.getOr(createDefaultTransformContext());
}
function setTransformContext(transform) {
  return _TransformContext.set(transform);
}
function TransformContext($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      mode = "none",
      motion,
      processTranslate = (x, y, deltaX, deltaY) => ({ x: x + deltaX, y: y + deltaY }),
      disablePointer = false,
      initialScrollMode = "none",
      clickDistance = 10,
      ondragend = () => {
      },
      ondragstart = () => {
      },
      onTransform = () => {
      },
      initialTranslate,
      initialScale,
      onwheel = () => {
      },
      onpointerdown = () => {
      },
      onpointermove = () => {
      },
      ontouchmove = () => {
      },
      onpointerup = () => {
      },
      ondblclick = () => {
      },
      onclickcapture = () => {
      },
      ref: refProp = void 0,
      children,
      class: className,
      transformContext = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    transformContext = {
      get mode() {
        return mode;
      },
      get scale() {
        return scale.current;
      },
      setScale,
      get translate() {
        return translate.current;
      },
      setTranslate,
      get dragging() {
        return dragging;
      },
      get moving() {
        return moving;
      },
      reset,
      zoomIn,
      zoomOut,
      translateCenter,
      zoomTo,
      get scrollMode() {
        return scrollMode;
      },
      setScrollMode
    };
    const ctx = getChartContext();
    let dragging = false;
    let scrollMode = initialScrollMode;
    const resolvedMotion = parseMotionProp(motion);
    const translate = createControlledMotion(initialTranslate ?? DEFAULT_TRANSLATE, resolvedMotion);
    const scale = createControlledMotion(initialScale ?? DEFAULT_SCALE, resolvedMotion);
    function setScrollMode(mode2) {
      scrollMode = mode2;
    }
    function reset() {
      translate.target = initialTranslate ?? DEFAULT_TRANSLATE;
      scale.target = initialScale ?? DEFAULT_SCALE;
    }
    function zoomIn() {
      scaleTo(1.25, {
        x: (ctx.width + ctx.padding.left) / 2,
        y: (ctx.height + ctx.padding.top) / 2
      });
    }
    function zoomOut() {
      scaleTo(0.8, {
        x: (ctx.width + ctx.padding.left) / 2,
        y: (ctx.height + ctx.padding.top) / 2
      });
    }
    function translateCenter() {
      translate.target = { x: 0, y: 0 };
    }
    function zoomTo(center, rect) {
      const newScale = rect ? ctx.width < ctx.height ? ctx.width / rect.width : ctx.height / rect.height : 1;
      translate.target = {
        x: ctx.width / 2 - center.x * newScale,
        y: ctx.height / 2 - center.y * newScale
      };
      if (rect) {
        scale.target = newScale;
      }
    }
    function scaleTo(value, point, options = void 0) {
      const currentScale = scale.current;
      const newScale = scale.current * value;
      setScale(newScale, options);
      const invertTransformPoint = {
        x: (point.x - ctx.padding.left - translate.current.x) / currentScale,
        y: (point.y - ctx.padding.top - translate.current.y) / currentScale
      };
      const newTranslate = {
        x: point.x - ctx.padding.left - invertTransformPoint.x * newScale,
        y: point.y - ctx.padding.top - invertTransformPoint.y * newScale
      };
      setTranslate(newTranslate, options);
    }
    const translating = createMotionTracker();
    const scaling = createMotionTracker();
    const moving = dragging || translating.current || scaling.current;
    function setTranslate(point, options) {
      translating.handle(translate.set(point, options));
    }
    function setScale(value, options) {
      scaling.handle(scale.set(value, options));
    }
    watch([() => scale.current, () => translate.current], () => {
      onTransform({ scale: scale.current, translate: translate.current });
    });
    setTransformContext(transformContext);
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(
          // Touch events cause pointer events to be interrupted.
          // Typically `touch-action: none` works, but doesn't appear to with SVG, but `preventDefault()` works here
          // https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events#touch-action_css_property
          ["lc-transform-context", className]
        ),
        ...restProps
      },
      "svelte-kdqcuo"
    )}>`);
    children?.($$renderer2, { transformContext });
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, {
      ref: refProp,
      transformContext,
      setScrollMode,
      reset,
      zoomIn,
      zoomOut,
      translateCenter,
      zoomTo,
      setTranslate,
      setScale
    });
  });
}
const _GeoContext = new Context("GeoContext");
function getGeoContext() {
  return _GeoContext.getOr({ projection: void 0 });
}
function setGeoContext(geo) {
  return _GeoContext.set(geo);
}
function GeoContext($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      projection: projectionProp,
      fitGeojson,
      fixedAspectRatio,
      clipAngle,
      clipExtent,
      rotate,
      scale,
      translate,
      center,
      applyTransform = [],
      reflectX,
      reflectY,
      geoContext: geoContextProp = void 0,
      children
    } = $$props;
    const ctx = getChartContext();
    getTransformContext();
    let projection = void 0;
    const geoContext = {
      get projection() {
        return projection;
      },
      set projection(v) {
        projection = v;
      }
    };
    geoContextProp = geoContext;
    setGeoContext(geoContext);
    fixedAspectRatio ? [100, 100 / fixedAspectRatio] : [ctx.width, ctx.height];
    children($$renderer2, { geoContext });
    $$renderer2.push(`<!---->`);
    bind_props($$props, { geoContext: geoContextProp });
  });
}
function Svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      innerRef: innerRefProp = void 0,
      zIndex = 0,
      pointerEvents,
      viewBox,
      ignoreTransform = false,
      center = false,
      class: className,
      title,
      defs,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    const ctx = getChartContext();
    const transformCtx = getTransformContext();
    const transform = (() => {
      if (transformCtx.mode === "canvas" && !ignoreTransform) {
        return `translate(${transformCtx.translate.x},${transformCtx.translate.y}) scale(${transformCtx.scale})`;
      } else if (center) {
        return `translate(${center === "x" || center === true ? ctx.width / 2 : 0}, ${center === "y" || center === true ? ctx.height / 2 : 0})`;
      }
    })();
    setRenderContext("svg");
    $$renderer2.push(`<svg${attributes(
      {
        viewBox,
        width: ctx.containerWidth,
        height: ctx.containerHeight,
        class: clsx(["lc-layout-svg", className]),
        role: "figure",
        ...restProps
      },
      "svelte-4nbg10",
      { disablePointerEvents: pointerEvents === false },
      { "z-index": zIndex },
      3
    )}>`);
    if (typeof title === "function") {
      $$renderer2.push("<!--[-->");
      title($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (title) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<title class="lc-layout-svg-title">${escape_html(title)}</title>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--><defs>`);
    defs?.($$renderer2);
    $$renderer2.push(`<!----></defs><g class="lc-layout-svg-g"${attr("transform", `translate(${stringify(ctx.padding.left)}, ${stringify(ctx.padding.top)})`)}>`);
    if (transform) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<g${attr("transform", transform)} class="lc-layout-svg-g-transform">`);
      children?.($$renderer2, { ref });
      $$renderer2.push(`<!----></g>`);
    } else {
      $$renderer2.push("<!--[!-->");
      children?.($$renderer2, { ref });
      $$renderer2.push(`<!---->`);
    }
    $$renderer2.push(`<!--]--></g></svg>`);
    bind_props($$props, { ref: refProp, innerRef: innerRefProp });
  });
}
function createId(prefix, uid) {
  return `${prefix}-${uid}`;
}
function ClipPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("clipPath-", uid),
      useId,
      disabled = false,
      children,
      clip,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const url = `url(#${id})`;
    const renderContext = getRenderContext();
    if (renderContext === "svg") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<defs><clipPath${attributes({ id, ...restProps }, void 0, void 0, void 0, 3)}>`);
      clip?.($$renderer2, { id });
      $$renderer2.push(`<!---->`);
      if (useId) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<use${attr("href", `#${stringify(useId)}`)}></use>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></clipPath></defs>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    if (children) {
      $$renderer2.push("<!--[-->");
      if (disabled || renderContext !== "svg") {
        $$renderer2.push("<!--[-->");
        children($$renderer2, { id, url, useId });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<g class="lc-clip-path-g"${attr_style("", { "clip-path": url })}>`);
        children($$renderer2, { id, url, useId });
        $$renderer2.push(`<!----></g>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function isObjectWithClass(val) {
  return typeof val === "object" && val !== null && typeof val !== "function";
}
function extractLayerProps(props, className, ...extraClasses) {
  if (isObjectWithClass(props)) {
    return {
      ...props,
      class: cls(className, ...extraClasses, props.class)
    };
  }
  return {
    class: cls(className, ...extraClasses)
  };
}
class MediaQueryPresets {
  width(width) {
    return new MediaQuery(`(min-width: ${width}px)`);
  }
  height(height) {
    return new MediaQuery(`(min-height: ${height}px)`);
  }
  // Matches tailwind defaults (https://tailwindcss.com/docs/responsive-design)
  smScreen = this.width(640);
  mdScreen = this.width(768);
  lgScreen = this.width(1024);
  xlScreen = this.width(1280);
  xxlScreen = this.width(1536);
  screen = new MediaQuery("screen and (min-width: 0)");
  // workaround for https://github.com/sveltejs/svelte/issues/15930
  print = new MediaQuery("print and (min-width: 0)");
  // workaround for https://github.com/sveltejs/svelte/issues/15930
  dark = new MediaQuery("(prefers-color-scheme: dark)");
  light = new MediaQuery("(prefers-color-scheme: light)");
  motion = new MediaQuery("(prefers-reduced-motion: no-preference)");
  motionReduce = new MediaQuery("(prefers-reduced-motion: reduce)");
  landscape = new MediaQuery("(orientation: landscape)");
  portrait = new MediaQuery("(orientation: portrait)");
}
class UniqueState {
  #initial;
  current;
  constructor(initial) {
    this.#initial = initial ?? [];
    this.current = new SvelteSet(initial ?? []);
  }
  /** Clear all values */
  clear() {
    this.current.clear();
  }
  /** Reset to initial values */
  reset() {
    this.clear();
    this.addEach(this.#initial);
  }
  /** Add a value */
  add(value) {
    this.current.add(value);
  }
  /** Add multiple values */
  addEach(values) {
    for (const value of values) {
      this.current.add(value);
    }
  }
  /** Remove a value */
  delete(value) {
    this.current.delete(value);
  }
  /** Toggle a value */
  toggle(value) {
    if (this.current.has(value)) {
      this.current.delete(value);
    } else {
      this.current.add(value);
    }
  }
}
class SelectionState {
  #initial;
  #selected;
  all;
  single;
  max;
  constructor(options = {}) {
    this.#initial = options.initial ?? [];
    this.#selected = new UniqueState(this.#initial);
    this.all = options.all ?? [];
    this.single = options.single ?? false;
    this.max = options.max;
  }
  get current() {
    return this.single ? Array.from(this.#selected.current)[0] ?? null : Array.from(this.#selected.current);
  }
  set current(values) {
    if (Array.isArray(values)) {
      if (this.max == null || values.length < this.max) {
        this.#selected.clear();
        this.#selected.addEach(values);
      } else {
        throw new Error(`Too many values selected.  Current: ${values.length}, max: ${this.max}`);
      }
    } else if (values != null) {
      this.#selected.clear();
      this.#selected.add(values);
    } else {
      this.#selected.clear();
    }
  }
  /** Check if a value is selected */
  isSelected(value) {
    return this.#selected.current.has(value);
  }
  /** Check if the selection is empty */
  isEmpty() {
    return this.#selected.current.size === 0;
  }
  /** Check if all values in `all` are selected */
  isAllSelected() {
    return this.all.every((v) => this.#selected.current.has(v));
  }
  /** Check if any values in `all` are selected */
  isAnySelected() {
    return this.all.some((v) => this.#selected.current.has(v));
  }
  /** Check if the selection is at the maximum */
  isMaxSelected() {
    return this.max != null ? this.#selected.current.size >= this.max : false;
  }
  /** Check if a value is disabled (max reached) */
  isDisabled(value) {
    return !this.isSelected(value) && this.isMaxSelected();
  }
  /** Clear all selected values */
  clear() {
    this.#selected.clear();
  }
  /** Reset to initial values */
  reset() {
    this.#selected.reset();
  }
  /** Toggle a value */
  toggle(value) {
    if (this.#selected.current.has(value)) {
      const prevSelected = [...this.#selected.current];
      this.#selected.clear();
      this.#selected.addEach(prevSelected.filter((v) => v != value));
    } else if (this.single) {
      this.#selected.clear();
      this.#selected.add(value);
    } else {
      if (this.max == null || this.#selected.current.size < this.max) {
        return this.#selected.add(value);
      }
    }
  }
  /** Toggle all values */
  toggleAll() {
    let values;
    if (this.isAllSelected()) {
      values = [...this.#selected.current].filter((v) => !this.all.includes(v));
    } else {
      values = [...this.#selected.current, ...this.all];
    }
    this.#selected.clear();
    this.#selected.addEach(values);
  }
}
const DEFAULT_FILL = "rgb(0, 0, 0)";
const CANVAS_STYLES_ELEMENT_ID = "__layerchart_canvas_styles_id";
const supportedStyles = [
  "fill",
  "fillOpacity",
  "stroke",
  "strokeWidth",
  "opacity",
  "fontWeight",
  "fontSize",
  "fontFamily",
  "textAnchor",
  "textAlign",
  "paintOrder"
];
function _getComputedStyles(canvas, { styles, classes } = {}) {
  try {
    let svg = document.getElementById(CANVAS_STYLES_ELEMENT_ID);
    if (!svg) {
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("id", CANVAS_STYLES_ELEMENT_ID);
      svg.style.display = "none";
      canvas.after(svg);
    }
    svg = svg;
    svg.removeAttribute("style");
    svg.removeAttribute("class");
    if (styles) {
      Object.assign(svg.style, styles);
    }
    svg.style.display = "none";
    if (classes) {
      svg.setAttribute("class", cls(classes).split(" ").filter((s) => !s.startsWith("transition-")).join(" "));
    }
    const computedStyles = supportedStyles.reduce((acc, style) => {
      acc[style] = window.getComputedStyle(svg)[style];
      return acc;
    }, {});
    return computedStyles;
  } catch (e) {
    console.error("Unable to get computed styles", e);
    return {};
  }
}
function getComputedStylesKey(canvas, { styles, classes } = {}) {
  return JSON.stringify({ canvasId: canvas.id, styles, classes });
}
const getComputedStyles = memoize(_getComputedStyles, {
  cacheKey: ([canvas, styleOptions]) => {
    return getComputedStylesKey(canvas, styleOptions);
  }
});
function render(ctx, render2, styleOptions = {}, { applyText } = {}) {
  let resolvedStyles;
  if (styleOptions.classes == null && !Object.values(styleOptions.styles ?? {}).some((v) => typeof v === "string" && v.includes("var("))) {
    resolvedStyles = styleOptions.styles ?? {};
  } else {
    const { constantStyles, variableStyles } = Object.entries(styleOptions.styles ?? {}).reduce((acc, [key, value]) => {
      if (typeof value === "number" || typeof value === "string" && !value.includes("var(")) {
        acc.constantStyles[key] = value;
      } else if (typeof value === "string" && value.includes("var(")) {
        acc.variableStyles[key] = value;
      }
      return acc;
    }, { constantStyles: {}, variableStyles: {} });
    const computedStyles = getComputedStyles(ctx.canvas, {
      styles: variableStyles,
      classes: styleOptions.classes
    });
    resolvedStyles = { ...computedStyles, ...constantStyles };
  }
  const paintOrder = resolvedStyles?.paintOrder === "stroke" ? ["stroke", "fill"] : ["fill", "stroke"];
  if (resolvedStyles?.opacity) {
    ctx.globalAlpha = Number(resolvedStyles?.opacity);
  }
  if (applyText) {
    ctx.font = `${resolvedStyles.fontWeight} ${resolvedStyles.fontSize} ${resolvedStyles.fontFamily}`;
    if (resolvedStyles.textAnchor === "middle") {
      ctx.textAlign = "center";
    } else if (resolvedStyles.textAnchor === "end") {
      ctx.textAlign = "right";
    } else {
      ctx.textAlign = resolvedStyles.textAlign;
    }
  }
  if (resolvedStyles.strokeDasharray?.includes(",")) {
    const dashArray = resolvedStyles.strokeDasharray.split(",").map((s) => Number(s.replace("px", "")));
    ctx.setLineDash(dashArray);
  }
  for (const attr2 of paintOrder) {
    if (attr2 === "fill") {
      const fill = styleOptions.styles?.fill && (styleOptions.styles?.fill instanceof CanvasGradient || styleOptions.styles?.fill instanceof CanvasPattern || !styleOptions.styles?.fill?.includes("var")) ? styleOptions.styles.fill : resolvedStyles?.fill;
      if (fill && !["none", DEFAULT_FILL].includes(fill)) {
        const currentGlobalAlpha = ctx.globalAlpha;
        const fillOpacity = Number(resolvedStyles?.fillOpacity);
        const opacity = Number(resolvedStyles?.opacity);
        ctx.globalAlpha = fillOpacity * opacity;
        ctx.fillStyle = fill;
        render2.fill(ctx);
        ctx.globalAlpha = currentGlobalAlpha;
      }
    } else if (attr2 === "stroke") {
      const stroke = styleOptions.styles?.stroke && (styleOptions.styles?.stroke instanceof CanvasGradient || !styleOptions.styles?.stroke?.includes("var")) ? styleOptions.styles?.stroke : resolvedStyles?.stroke;
      if (stroke && !["none"].includes(stroke)) {
        ctx.lineWidth = typeof resolvedStyles?.strokeWidth === "string" ? Number(resolvedStyles?.strokeWidth?.replace("px", "")) : resolvedStyles?.strokeWidth ?? 1;
        ctx.strokeStyle = stroke;
        render2.stroke(ctx);
      }
    }
  }
}
function renderPathData(ctx, pathData, styleOptions = {}) {
  const path2 = new Path2D(pathData ?? "");
  render(ctx, {
    fill: (ctx2) => ctx2.fill(path2),
    stroke: (ctx2) => ctx2.stroke(path2)
  }, styleOptions);
}
function renderCircle(ctx, coords, styleOptions = {}) {
  ctx.beginPath();
  ctx.arc(coords.cx, coords.cy, coords.r, 0, 2 * Math.PI);
  render(ctx, {
    fill: (ctx2) => {
      ctx2.fill();
    },
    stroke: (ctx2) => {
      ctx2.stroke();
    }
  }, styleOptions);
  ctx.closePath();
}
function _createLinearGradient(ctx, x0, y0, x1, y1, stops) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const { offset, color } of stops) {
    gradient.addColorStop(offset, color);
  }
  return gradient;
}
memoize(_createLinearGradient, {
  cacheKey: (args) => JSON.stringify(args.slice(1))
  // Ignore `ctx` argument
});
function _createPattern(ctx, width, height, shapes, background) {
  const patternCanvas = document.createElement("canvas");
  const patternCtx = patternCanvas.getContext("2d");
  ctx.canvas.after(patternCanvas);
  patternCanvas.width = width;
  patternCanvas.height = height;
  if (background) {
    patternCtx.fillStyle = background;
    patternCtx.fillRect(0, 0, width, height);
  }
  for (const shape of shapes) {
    patternCtx.save();
    if (shape.type === "circle") {
      renderCircle(patternCtx, { cx: shape.cx, cy: shape.cy, r: shape.r }, { styles: { fill: shape.fill, opacity: shape.opacity } });
    } else if (shape.type === "line") {
      renderPathData(patternCtx, shape.path, {
        styles: { stroke: shape.stroke, strokeWidth: shape.strokeWidth, opacity: shape.opacity }
      });
    }
    patternCtx.restore();
  }
  const pattern = ctx.createPattern(patternCanvas, "repeat");
  ctx.canvas.parentElement?.removeChild(patternCanvas);
  return pattern;
}
memoize(_createPattern, {
  cacheKey: (args) => JSON.stringify(args.slice(1))
  // Ignore `ctx` argument
});
const CanvasContext = new Context("CanvasContext");
const defaultCanvasContext = {
  register: (_) => {
    return () => {
    };
  },
  invalidate: () => {
  }
};
function getCanvasContext() {
  return CanvasContext.getOr(defaultCanvasContext);
}
function setCanvasContext(context) {
  return CanvasContext.set(context);
}
function registerCanvasComponent(component) {
  getCanvasContext();
}
function Canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      canvasContext: canvasContextProp = void 0,
      willReadFrequently = false,
      debug = false,
      zIndex = 0,
      pointerEvents = true,
      fallback,
      center = false,
      ignoreTransform = false,
      disableHitCanvas = false,
      class: className,
      children,
      onclick,
      ondblclick,
      onpointerenter,
      onpointermove,
      onpointerleave: onpointerleave2,
      onpointerdown,
      ontouchmove,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    let context = void 0;
    getChartContext();
    getTransformContext();
    new Logger("Canvas");
    let components = /* @__PURE__ */ new Map();
    let pendingInvalidation = false;
    const { dark } = new MediaQueryPresets();
    watch(() => dark.current, () => {
      canvasContext.invalidate();
    });
    useMutationObserver(() => document.documentElement, () => canvasContext.invalidate(), {});
    function update() {
      return;
    }
    function createCanvasContext() {
      function register(component) {
        const key = /* @__PURE__ */ Symbol();
        components.set(key, component);
        invalidate();
        return () => {
          components.delete(key);
          invalidate();
        };
      }
      function invalidate() {
        if (pendingInvalidation) return;
        pendingInvalidation = true;
        requestAnimationFrame(update);
      }
      return { register, invalidate };
    }
    const canvasContext = createCanvasContext();
    setCanvasContext(canvasContext);
    setRenderContext("canvas");
    $$renderer2.push(`<canvas${attributes(
      {
        class: clsx(["lc-layout-canvas", className]),
        ...// Prevent touch from interfering with pointer if over data
        restProps
      },
      "svelte-1gl3tqu",
      { disablePointerEvents: pointerEvents === false },
      { "z-index": zIndex }
    )}>`);
    if (fallback) {
      $$renderer2.push("<!--[-->");
      if (typeof fallback === "function") {
        $$renderer2.push("<!--[-->");
        fallback($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`${escape_html(fallback)}`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></canvas> <canvas${attr_class("lc-hit-canvas svelte-1gl3tqu", void 0, { "debug": debug })}></canvas> `);
    children?.($$renderer2, { ref, canvasContext: context });
    $$renderer2.push(`<!---->`);
    bind_props($$props, { ref: refProp, canvasContext: canvasContextProp });
  });
}
function createKey(getValue) {
  const value = getValue();
  const key = value && typeof value === "object" ? objectId(value) : value;
  return {
    get current() {
      return key;
    }
  };
}
function Rect($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      height,
      width,
      x = 0,
      y = 0,
      initialX = x,
      initialY = y,
      fill,
      fillOpacity,
      stroke,
      initialHeight = height,
      initialWidth = width,
      strokeWidth,
      opacity,
      ref: refProp = void 0,
      motion,
      class: className,
      onclick,
      ondblclick,
      onpointerenter,
      onpointermove,
      onpointerleave: onpointerleave2,
      onpointerover,
      onpointerout,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const motionX = createMotion(initialX, () => x, parseMotionProp(motion, "x"));
    const motionY = createMotion(initialY, () => y, parseMotionProp(motion, "y"));
    const motionWidth = createMotion(initialWidth, () => width, parseMotionProp(motion, "width"));
    const motionHeight = createMotion(initialHeight, () => height, parseMotionProp(motion, "height"));
    const renderCtx = getRenderContext();
    createKey(() => fill);
    createKey(() => stroke);
    if (renderCtx === "canvas") {
      registerCanvasComponent();
    }
    if (renderCtx === "svg") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<rect${attributes(
        {
          x: motionX.current,
          y: motionY.current,
          width: motionWidth.current,
          height: motionHeight.current,
          fill,
          "fill-opacity": fillOpacity,
          stroke,
          "stroke-width": strokeWidth,
          opacity,
          class: clsx(cls("lc-rect", className)),
          ...restProps
        },
        void 0,
        void 0,
        void 0,
        3
      )}></rect>`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "html") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div${attributes({ class: clsx(cls("lc-rect", className)), ...restProps }, void 0, void 0, {
          position: "absolute",
          left: `${stringify(motionX.current)}px`,
          top: `${stringify(motionY.current)}px`,
          width: `${stringify(motionWidth.current)}px`,
          height: `${stringify(motionHeight.current)}px`,
          background: fill,
          "background-opacity": opacity,
          "border-width": `${stringify(strokeWidth)}px`,
          "border-style": "solid",
          "border-color": stroke,
          "border-radius": `${stringify(restProps.rx)}px`
        })}></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function RectClipPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("clipPath-", uid),
      x = 0,
      y = 0,
      disabled = false,
      children: childrenProp,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    {
      let clip = function($$renderer3) {
        Rect($$renderer3, spread_props([{ x, y }, extractLayerProps(restProps, "lc-clip-path-rect")]));
      }, children = function($$renderer3, { url }) {
        childrenProp?.($$renderer3, { id, url });
        $$renderer3.push(`<!---->`);
      };
      ClipPath($$renderer2, {
        id,
        disabled,
        clip,
        children,
        $$slots: { clip: true, default: true }
      });
    }
  });
}
function ChartClipPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      full = false,
      disabled = false,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    RectClipPath($$renderer2, spread_props([
      {
        x: full && ctx.padding.left ? -ctx.padding.left : 0,
        y: full && ctx.padding.top ? -ctx.padding.top : 0,
        disabled,
        height: ctx.height + (full ? (ctx.padding?.top ?? 0) + (ctx.padding?.bottom ?? 0) : 0),
        width: ctx.width + (full ? (ctx.padding?.left ?? 0) + (ctx.padding?.right ?? 0) : 0)
      },
      extractLayerProps(restProps, "lc-chart-clip-path")
    ]));
  });
}
function geoCurvePath(projection, curve, context) {
  const pathContext = path();
  const geoPath$1 = geoPath(projection, curveContext(curve(pathContext)));
  const fn = (object) => {
    geoPath$1(object);
    return pathContext + "";
  };
  Object.setPrototypeOf(fn, geoPath$1);
  return fn;
}
function curveContext(curve) {
  return {
    beginPath() {
    },
    moveTo(x, y) {
      curve.lineStart();
      curve.point(x, y);
    },
    arc(x, y, radius, startAngle, endAngle, anticlockwise) {
    },
    lineTo(x, y) {
      curve.point(x, y);
    },
    closePath() {
      curve.lineEnd();
    }
  };
}
function geoFitObjectTransform(projection, size, object) {
  const newProjection = projection.fitSize(size, object);
  const translate = newProjection.translate();
  return { translate: { x: translate[0], y: translate[1] }, scale: newProjection.scale() };
}
function GeoPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      fill,
      stroke,
      strokeWidth,
      opacity,
      geoTransform: geoTransform$1,
      geojson,
      tooltipContext,
      curve = curveLinearClosed,
      onclick,
      class: className,
      ref: refProp = void 0,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const geo = getGeoContext();
    const projection = geoTransform$1 && geo.projection ? geoTransform(geoTransform$1(geo.projection)) : geo.projection;
    const geoPath$1 = (() => {
      if (!projection) return;
      if (curve === curveLinearClosed) {
        return geoPath(projection);
      }
      return geoCurvePath(projection, curve);
    })();
    const renderCtx = getRenderContext();
    createKey(() => fill);
    createKey(() => stroke);
    const _onPointerEnter = (e) => {
      restProps.onpointerenter?.(e);
      tooltipContext?.show(e, geojson);
    };
    const _onPointerMove = (e) => {
      restProps.onpointermove?.(e);
      tooltipContext?.show(e, geojson);
    };
    const _onPointerLeave = (e) => {
      restProps.onpointerleave?.(e);
      tooltipContext?.hide();
    };
    if (renderCtx === "canvas") {
      registerCanvasComponent({
        events: {
          pointerenter: restProps.onpointerenter || tooltipContext ? _onPointerEnter : void 0,
          pointermove: restProps.onpointermove || tooltipContext ? _onPointerMove : void 0,
          pointerleave: restProps.onpointerleave || tooltipContext ? _onPointerLeave : void 0,
          pointerdown: restProps.onpointerdown,
          touchmove: restProps.ontouchmove
        }
      });
    }
    if (children) {
      $$renderer2.push("<!--[-->");
      children($$renderer2, { geoPath: geoPath$1 });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "svg") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<path${attributes(
          {
            ...restProps,
            d: geojson ? geoPath$1?.(geojson) : "",
            fill,
            stroke,
            "stroke-width": strokeWidth,
            opacity,
            class: clsx(["lc-geo-path", className])
          },
          void 0,
          void 0,
          void 0,
          3
        )}></path>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Group($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    let {
      x,
      initialX: initialXProp,
      y,
      initialY: initialYProp,
      center = false,
      preventTouchMove = false,
      opacity = void 0,
      motion,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      class: className,
      children,
      ref: refProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const initialX = initialXProp ?? x;
    const initialY = initialYProp ?? y;
    const trueX = x ?? (center === "x" || center === true ? ctx.width / 2 : 0);
    const trueY = y ?? (center === "y" || center === true ? ctx.height / 2 : 0);
    const motionX = createMotion(initialX, () => trueX, motion);
    const motionY = createMotion(initialY, () => trueY, motion);
    transitionInProp ? transitionInProp : extractTweenConfig(motion)?.options ? fade : () => {
    };
    const transform = (() => {
      if (center || x != null || y != null) {
        return `translate(${motionX.current}px, ${motionY.current}px)`;
      }
    })();
    const renderCtx = getRenderContext();
    if (renderCtx === "canvas") {
      registerCanvasComponent({
        events: {
          click: restProps.onclick,
          dblclick: restProps.ondblclick,
          pointerenter: restProps.onpointerenter,
          pointermove: restProps.onpointermove,
          pointerleave: restProps.onpointerleave,
          pointerdown: restProps.onpointerdown
        }
      });
    }
    if (renderCtx === "canvas") {
      $$renderer2.push("<!--[-->");
      children?.($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "svg") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<g${attributes(
          {
            class: clsx(["lc-group-g", className]),
            opacity,
            ...restProps
          },
          "svelte-nfdibm",
          void 0,
          { transform },
          3
        )}>`);
        children?.($$renderer2);
        $$renderer2.push(`<!----></g>`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (renderCtx === "html") {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<div${attributes({ ...restProps, class: clsx(["lc-group-div", className]) }, "svelte-nfdibm", void 0, { transform, opacity })}>`);
          children?.($$renderer2);
          $$renderer2.push(`<!----></div>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function flattenPathData(pathData, yOverride = 0) {
  let result = pathData;
  result = result.replace(/([MLTQCSAZ])(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (match, command, x, y) => {
    return `${command}${x},${yOverride}`;
  });
  result = result.replace(/([v])(-?\d*\.?\d+)/g, (match, command, l) => {
    return `${command}${0}`;
  });
  return result;
}
function Marker($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      type,
      id = createId("marker-", uid),
      size = 10,
      markerWidth = size,
      markerHeight = size,
      markerUnits = "userSpaceOnUse",
      orient = "auto-start-reverse",
      refX = ["arrow", "triangle"].includes(type ?? "") ? 9 : 5,
      refY = 5,
      viewBox = "0 0 10 10",
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<defs><marker${attributes(
      {
        id,
        markerWidth,
        markerHeight,
        markerUnits,
        orient,
        refX,
        refY,
        viewBox,
        "data-type": type,
        ...restProps,
        class: clsx(cls("lc-marker", className))
      },
      "svelte-1e1prg5",
      void 0,
      void 0,
      3
    )}>`);
    if (children) {
      $$renderer2.push("<!--[-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (type === "triangle") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<path d="M 0 0 L 10 5 L 0 10 z" class="lc-marker-triangle"></path>`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (type === "arrow") {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<polyline points="0 0, 10 5, 0 10" class="lc-marker-arrow"></polyline>`);
        } else {
          $$renderer2.push("<!--[!-->");
          if (type === "circle" || type === "circle-stroke" || type === "dot") {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<circle${attr("cx", 5)}${attr("cy", 5)}${attr("r", 5)} class="lc-marker-circle"></circle>`);
          } else {
            $$renderer2.push("<!--[!-->");
            if (type === "line") {
              $$renderer2.push("<!--[-->");
              $$renderer2.push(`<polyline points="5 0, 5 10" class="lc-marker-line"></polyline>`);
            } else {
              $$renderer2.push("<!--[!-->");
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></marker></defs>`);
  });
}
function MarkerWrapper($$renderer, $$props) {
  let { id, marker } = $$props;
  if (typeof marker === "function") {
    $$renderer.push("<!--[-->");
    marker($$renderer, { id });
    $$renderer.push(`<!---->`);
  } else {
    $$renderer.push("<!--[!-->");
    if (marker) {
      $$renderer.push("<!--[-->");
      Marker($$renderer, spread_props([
        { id, type: typeof marker === "string" ? marker : void 0 },
        typeof marker === "object" ? marker : null
      ]));
    } else {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]-->`);
  }
  $$renderer.push(`<!--]-->`);
}
function Spline($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    const ctx = getChartContext();
    let {
      data,
      pathData,
      x,
      y,
      motion,
      draw,
      curve,
      defined,
      fill,
      stroke,
      strokeWidth,
      fillOpacity,
      class: className,
      marker,
      markerStart: markerStartProp,
      markerMid: markerMidProp,
      markerEnd: markerEndProp,
      startContent,
      endContent,
      opacity,
      pathRef: pathRefProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let pathRef = void 0;
    const markerStart = markerStartProp ?? marker;
    const markerMid = markerMidProp ?? marker;
    const markerEnd = markerEndProp ?? marker;
    const markerStartId = markerStart ? createId("marker-start", uid) : "";
    const markerMidId = markerMid ? createId("marker-mid", uid) : "";
    const markerEndId = markerEnd ? createId("marker-end", uid) : "";
    function getScaleValue(data2, scale, accessor2) {
      let value = accessor2(data2);
      if (Array.isArray(value)) {
        value = max(value);
      }
      if (scale.domain().length) {
        return scale(value);
      } else {
        return value;
      }
    }
    const xAccessor = x ? accessor(x) : ctx.x;
    const yAccessor = y ? accessor(y) : ctx.y;
    const xOffset = isScaleBand(ctx.xScale) ? ctx.xScale.bandwidth() / 2 : 0;
    const yOffset = isScaleBand(ctx.yScale) ? ctx.yScale.bandwidth() / 2 : 0;
    const extractedTween = extractTweenConfig(motion);
    const tweenedOptions = extractedTween ? {
      type: extractedTween.type,
      options: { interpolate: interpolatePath, ...extractedTween.options }
    } : void 0;
    function defaultPathData() {
      if (!tweenedOptions) {
        return "";
      } else if (pathData) {
        return flattenPathData(pathData, Math.min(ctx.yScale(0) ?? ctx.yRange[0], ctx.yRange[0]));
      } else if (ctx.config.x) {
        const path2 = ctx.radial ? lineRadial().angle((d2) => ctx.xScale(xAccessor(d2)) + 0).radius((d2) => Math.min(ctx.yScale(0), ctx.yRange[0])) : line().x((d2) => ctx.xScale(xAccessor(d2)) + xOffset).y((d2) => Math.min(ctx.yScale(0), ctx.yRange[0]));
        path2.defined(defined ?? ((d2) => xAccessor(d2) != null && yAccessor(d2) != null));
        if (curve) path2.curve(curve);
        return path2(data ?? ctx.data);
      }
    }
    const d = (() => {
      const path2 = ctx.radial ? lineRadial().angle((d2) => getScaleValue(d2, ctx.xScale, xAccessor) + 0).radius((d2) => getScaleValue(d2, ctx.yScale, yAccessor) + yOffset) : line().x((d2) => getScaleValue(d2, ctx.xScale, xAccessor) + xOffset).y((d2) => getScaleValue(d2, ctx.yScale, yAccessor) + yOffset);
      path2.defined(defined ?? ((d2) => xAccessor(d2) != null && yAccessor(d2) != null));
      if (curve) path2.curve(curve);
      return pathData ?? path2(data ?? ctx.data) ?? "";
    })();
    const tweenedState = createMotion(defaultPathData(), () => d, tweenedOptions);
    const renderCtx = getRenderContext();
    createKey(() => fill);
    createKey(() => stroke);
    if (renderCtx === "canvas") {
      registerCanvasComponent({
        events: {
          click: restProps.onclick,
          pointerenter: restProps.onpointerenter,
          pointermove: restProps.onpointermove,
          pointerleave: restProps.onpointerleave,
          pointerdown: restProps.onpointerdown,
          pointerover: restProps.onpointerover,
          pointerout: restProps.onpointerout,
          touchmove: restProps.ontouchmove
        }
      });
    }
    let startPoint = void 0;
    const endPointDuration = (() => {
      if (typeof draw === "object" && draw.duration !== void 0 && typeof draw.duration !== "function") {
        return draw.duration;
      }
      return 800;
    })();
    const endPoint = createControlledMotion(void 0, draw ? {
      type: "tween",
      duration: () => endPointDuration,
      easing: typeof draw === "object" && draw.easing ? draw.easing : cubicInOut,
      interpolate() {
        return (t) => {
          const totalLength = 0;
          const point = pathRef?.getPointAtLength(totalLength * t);
          return point;
        };
      }
    } : { type: "none" });
    if (
      // Anytime the path data changes, redraw
      renderCtx === "svg"
    ) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!---->`);
      {
        $$renderer2.push(`<path${attributes(
          {
            d: tweenedState.current,
            ...restProps,
            class: clsx(cls("lc-spline-path", className)),
            fill,
            "fill-opacity": fillOpacity,
            stroke,
            "stroke-width": strokeWidth,
            opacity,
            "marker-start": markerStartId ? `url(#${markerStartId})` : void 0,
            "marker-mid": markerMidId ? `url(#${markerMidId})` : void 0,
            "marker-end": markerEndId ? `url(#${markerEndId})` : void 0
          },
          void 0,
          void 0,
          void 0,
          3
        )}></path>`);
        MarkerWrapper($$renderer2, { id: markerStartId, marker: markerStart });
        $$renderer2.push(`<!---->`);
        MarkerWrapper($$renderer2, { id: markerMidId, marker: markerMid });
        $$renderer2.push(`<!---->`);
        MarkerWrapper($$renderer2, { id: markerEndId, marker: markerEnd });
        $$renderer2.push(`<!---->`);
        if (startContent && startPoint) {
          $$renderer2.push("<!--[-->");
          Group($$renderer2, {
            x: startPoint.x,
            y: startPoint.y,
            class: "lc-spline-g-start",
            children: ($$renderer3) => {
              startContent($$renderer3, {
                point: startPoint,
                value: {
                  x: ctx.xScale?.invert?.(startPoint.x),
                  y: ctx.yScale?.invert?.(startPoint.y)
                }
              });
              $$renderer3.push(`<!---->`);
            },
            $$slots: { default: true }
          });
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
        if (endContent && endPoint.current) {
          $$renderer2.push("<!--[-->");
          Group($$renderer2, {
            x: endPoint.current.x,
            y: endPoint.current.y,
            class: "lc-spline-g-end",
            children: ($$renderer3) => {
              endContent($$renderer3, {
                point: endPoint.current,
                value: {
                  x: ctx.xScale?.invert?.(endPoint.current.x),
                  y: ctx.yScale?.invert?.(endPoint.current.y)
                }
              });
              $$renderer3.push(`<!---->`);
            },
            $$slots: { default: true }
          });
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { pathRef: pathRefProp });
  });
}
function Circle($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      cx = 0,
      initialCx: initialCxProp,
      cy = 0,
      initialCy: initialCyProp,
      r = 1,
      initialR: initialRProp,
      motion,
      fill,
      fillOpacity,
      stroke,
      strokeWidth,
      opacity,
      class: className,
      ref: refProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const initialCx = initialCxProp ?? cx;
    const initialCy = initialCyProp ?? cy;
    const initialR = initialRProp ?? r;
    const renderCtx = getRenderContext();
    const motionCx = createMotion(initialCx, () => cx, motion);
    const motionCy = createMotion(initialCy, () => cy, motion);
    const motionR = createMotion(initialR, () => r, motion);
    createKey(() => fill);
    createKey(() => stroke);
    if (renderCtx === "canvas") {
      registerCanvasComponent({
        events: {
          click: restProps.onclick,
          pointerdown: restProps.onpointerdown,
          pointerenter: restProps.onpointerenter,
          pointermove: restProps.onpointermove,
          pointerleave: restProps.onpointerleave
        }
      });
    }
    if (renderCtx === "svg") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<circle${attributes(
        {
          cx: motionCx.current,
          cy: motionCy.current,
          r: motionR.current,
          fill,
          "fill-opacity": fillOpacity,
          stroke,
          "stroke-width": strokeWidth,
          opacity,
          class: clsx(cls("lc-circle", className)),
          ...restProps
        },
        void 0,
        void 0,
        void 0,
        3
      )}></circle>`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "html") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div${attributes({ class: clsx(cls("lc-circle", className)), ...restProps }, void 0, void 0, {
          position: "absolute",
          left: `${stringify(motionCx.current)}px`,
          top: `${stringify(motionCy.current)}px`,
          width: `${stringify(motionR.current * 2)}px`,
          height: `${stringify(motionR.current * 2)}px`,
          "border-radius": "50%",
          "background-color": fill,
          opacity,
          "border-width": strokeWidth,
          "border-color": stroke,
          "border-style": "solid",
          transform: "translate(-50%, -50%)"
        })}></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function CircleClipPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("clipPath-", uid),
      cx = 0,
      cy = 0,
      r,
      motion,
      disabled = false,
      ref: refProp = void 0,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      {
        let clip = function($$renderer4) {
          Circle($$renderer4, spread_props([
            { cx, cy, r, motion },
            extractLayerProps(restProps, "lc-clip-path-circle"),
            {
              get ref() {
                return ref;
              },
              set ref($$value) {
                ref = $$value;
                $$settled = false;
              }
            }
          ]));
        };
        ClipPath($$renderer3, { id, disabled, children, clip, $$slots: { clip: true } });
      }
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp });
  });
}
function Voronoi($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      data,
      r,
      classes = {},
      onclick,
      onpointerenter,
      onpointerdown,
      onpointermove,
      class: className,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const geo = getGeoContext();
    const points = (data ?? ctx.flatData).map((d) => {
      const xValue = geo.projection ? ctx.x(d) : ctx.xGet(d);
      const yValue = geo.projection ? ctx.y(d) : ctx.yGet(d);
      const x = Array.isArray(xValue) ? min(xValue) : xValue;
      const y = Array.isArray(yValue) ? min(yValue) : yValue;
      let point;
      if (ctx.radial) {
        const radialPoint = pointRadial(x, y);
        point = [
          radialPoint[0] + ctx.width / 2,
          radialPoint[1] + ctx.height / 2
        ];
      } else {
        point = [x, y];
      }
      point.data = d;
      return point;
    });
    const boundWidth = Math.max(ctx.width, 0);
    const boundHeight = Math.max(ctx.height, 0);
    const disableClip = r === 0 || r == null || r === Infinity;
    Group($$renderer2, spread_props([
      restProps,
      {
        class: cls("lc-voronoi-g", classes.root, className),
        children: ($$renderer3) => {
          if (geo.projection) {
            $$renderer3.push("<!--[-->");
            const polygons = geoVoronoi().polygons(points);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(polygons.features);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let feature = each_array[$$index];
              const point = r ? geo.projection?.(feature.properties.sitecoordinates) : null;
              CircleClipPath($$renderer3, {
                cx: point?.[0],
                cy: point?.[1],
                r: r ?? 0,
                disabled: point == null || disableClip,
                children: ($$renderer4) => {
                  GeoPath($$renderer4, {
                    geojson: feature,
                    class: ["lc-voronoi-geo-path", classes.path],
                    onclick: (e) => onclick?.(e, { data: feature.properties.site.data, feature }),
                    onpointerenter: (e) => onpointerenter?.(e, { data: feature.properties.site.data, feature }),
                    onpointermove: (e) => onpointermove?.(e, { data: feature.properties.site.data, feature }),
                    onpointerdown: (e) => onpointerdown?.(e, { data: feature.properties.site.data, feature }),
                    onpointerleave,
                    ontouchmove: (e) => {
                      e.preventDefault();
                    }
                  });
                },
                $$slots: { default: true }
              });
            }
            $$renderer3.push(`<!--]-->`);
          } else {
            $$renderer3.push("<!--[!-->");
            const voronoi = Delaunay.from(points).voronoi([0, 0, boundWidth, boundHeight]);
            $$renderer3.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(points);
            for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
              let point = each_array_1[i];
              const pathData = voronoi.renderCell(i);
              if (pathData) {
                $$renderer3.push("<!--[-->");
                CircleClipPath($$renderer3, {
                  cx: point[0],
                  cy: point[1],
                  r: r ?? 0,
                  disabled: disableClip,
                  children: ($$renderer4) => {
                    Spline($$renderer4, {
                      pathData,
                      class: ["lc-voronoi-path", classes.path],
                      onclick: (e) => onclick?.(e, { data: point.data, point }),
                      onpointerenter: (e) => onpointerenter?.(e, { data: point.data, point }),
                      onpointermove: (e) => onpointermove?.(e, { data: point.data, point }),
                      onpointerleave,
                      onpointerdown: (e) => onpointerdown?.(e, { data: point.data, point }),
                      ontouchmove: (e) => {
                        e.preventDefault();
                      }
                    });
                  },
                  $$slots: { default: true }
                });
              } else {
                $$renderer3.push("<!--[!-->");
              }
              $$renderer3.push(`<!--]-->`);
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]-->`);
        },
        $$slots: { default: true }
      }
    ]));
  });
}
function quadtreeRects(quadtree2, showLeaves = true) {
  const rects = [];
  quadtree2.visit((node, x0, y0, x1, y1) => {
    if (showLeaves || Array.isArray(node)) {
      rects.push({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 });
    }
  });
  return rects;
}
function asAny(x) {
  return x;
}
function handleBarTooltipPayload({ ctx, data, metaCtx }) {
  const seriesItems = metaCtx.stackSeries ? [...metaCtx.visibleSeries].reverse() : metaCtx.visibleSeries;
  const payload = seriesItems.map((s) => {
    const seriesTooltipData = s.data ? findRelatedData(s.data, data, ctx.x) : data;
    const valueAccessor = accessor(s.value ?? (s.data ? ctx.y : s.key));
    const label = metaCtx.orientation === "vertical" ? ctx.x(data) : ctx.y(data);
    const name = s.label ?? (s.key !== "default" ? s.key : "value");
    const value = seriesTooltipData ? valueAccessor(seriesTooltipData) : void 0;
    const color = s.color ?? ctx.cScale?.(ctx.c(data));
    return {
      ...s.data,
      chartType: "bar",
      color,
      label,
      name,
      value,
      valueAccessor,
      key: s.key,
      payload: data,
      rawSeriesData: s,
      formatter: format
    };
  });
  return payload;
}
function handleAreaTooltipPayload({ ctx, data, metaCtx }) {
  const seriesItems = metaCtx.stackSeries ? [...metaCtx.visibleSeries].reverse() : metaCtx.visibleSeries;
  const payload = seriesItems.map((s) => {
    const seriesTooltipData = s.data ? findRelatedData(s.data, data, ctx.x) : data;
    const valueAccessor = accessor(s.value ?? (s.data ? asAny(ctx.y) : s.key));
    const label = ctx.x(data);
    const name = s.label ?? (s.key !== "default" ? s.key : "value");
    const value = seriesTooltipData ? valueAccessor(seriesTooltipData) : void 0;
    const color = s.color ?? ctx.cScale?.(ctx.c(data));
    return {
      ...s.data,
      chartType: "area",
      color,
      label,
      name,
      value,
      valueAccessor,
      key: s.key,
      payload: data,
      rawSeriesData: s,
      formatter: format
    };
  });
  return payload;
}
function handleLineTooltipPayload({ ctx, data, metaCtx }) {
  return metaCtx.visibleSeries.map((s) => {
    const seriesTooltipData = s.data ? findRelatedData(s.data, data, ctx.x) : data;
    const label = ctx.x(data);
    const valueAccessor = accessor(s.value ?? (s.data ? asAny(ctx.y) : s.key));
    const name = s.label ?? (s.key !== "default" ? s.key : "value");
    const value = seriesTooltipData ? valueAccessor(seriesTooltipData) : void 0;
    const color = s.color ?? ctx.cScale?.(ctx.c(data));
    return {
      ...s.data,
      chartType: "line",
      color,
      label,
      name,
      value,
      valueAccessor,
      key: s.key,
      payload: data,
      rawSeriesData: s,
      formatter: format
    };
  });
}
function handlePieOrArcTooltipPayload({ ctx, data, metaCtx }) {
  const keyAccessor = accessor(metaCtx.key);
  const labelAccessor = accessor(metaCtx.label);
  const valueAccessor = accessor(metaCtx.value);
  const colorAccessor = accessor(metaCtx.color);
  return [
    {
      key: keyAccessor(data),
      label: labelAccessor(data) || keyAccessor(data),
      value: valueAccessor(data),
      color: colorAccessor(data) ?? ctx.cScale?.(ctx.c(data)),
      payload: data,
      chartType: "pie",
      labelAccessor,
      keyAccessor,
      valueAccessor,
      colorAccessor
    }
  ];
}
function handleScatterTooltipPayload({ ctx, data, metaCtx }) {
  return [{ payload: data, key: "" }];
}
const _TooltipMetaContext = new Context("TooltipMetaContext");
function getTooltipMetaContext() {
  return _TooltipMetaContext.getOr(null);
}
function setTooltipMetaContext(v) {
  return _TooltipMetaContext.set(v);
}
function getTooltipPayload({ ctx, tooltipData, metaCtx }) {
  if (!metaCtx)
    return [{ payload: tooltipData, key: "" }];
  switch (metaCtx.type) {
    case "bar":
      return handleBarTooltipPayload({ ctx, data: tooltipData, metaCtx });
    case "area":
      return handleAreaTooltipPayload({ ctx, data: tooltipData, metaCtx });
    case "line":
      return handleLineTooltipPayload({ ctx, data: tooltipData, metaCtx });
    case "pie":
    case "arc":
      return handlePieOrArcTooltipPayload({ ctx, data: tooltipData, metaCtx });
    case "scatter":
      return handleScatterTooltipPayload({ ctx, data: tooltipData, metaCtx });
  }
}
const _TooltipContext = new Context("TooltipContext");
function getTooltipContext() {
  return _TooltipContext.get();
}
function setTooltipContext(tooltip) {
  return _TooltipContext.set(tooltip);
}
function TooltipContext($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    const geoCtx = getGeoContext();
    let {
      ref: refProp = void 0,
      debug = false,
      findTooltipData = "closest",
      hideDelay = 0,
      locked = false,
      touchEvents = "pan-y",
      mode = "manual",
      onclick = () => {
      },
      radius = Infinity,
      raiseTarget = false,
      tooltipContext: tooltipContextProp = void 0,
      children
    } = $$props;
    let x = 0;
    let y = 0;
    let data = null;
    let payload = [];
    let isHoveringTooltipArea = false;
    let isHoveringTooltipContent = false;
    const metaCtx = getTooltipMetaContext();
    const tooltipContext = {
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get data() {
        return data;
      },
      get payload() {
        return payload;
      },
      show: showTooltip,
      hide: hideTooltip,
      get mode() {
        return mode;
      },
      get isHoveringTooltipArea() {
        return isHoveringTooltipArea;
      },
      get isHoveringTooltipContent() {
        return isHoveringTooltipContent;
      },
      set isHoveringTooltipContent(value) {
        isHoveringTooltipContent = value;
      }
    };
    tooltipContextProp = tooltipContext;
    setTooltipContext(tooltipContext);
    let hideTimeoutId;
    const bisectX = bisector((d) => {
      const value = ctx.x(d);
      if (Array.isArray(value)) {
        return value[0];
      } else {
        return value;
      }
    }).left;
    const bisectY = bisector((d) => {
      const value = ctx.y(d);
      if (Array.isArray(value)) {
        return value[0];
      } else {
        return value;
      }
    }).left;
    function findData(previousValue, currentValue, valueAtPoint, accessor2) {
      switch (findTooltipData) {
        case "closest":
          if (currentValue === void 0) {
            return previousValue;
          } else if (previousValue === void 0) {
            return currentValue;
          } else {
            return Number(valueAtPoint) - Number(accessor2(previousValue)) > Number(accessor2(currentValue)) - Number(valueAtPoint) ? currentValue : previousValue;
          }
        case "left":
          return previousValue;
        case "right":
        default:
          return currentValue;
      }
    }
    function showTooltip(e, tooltipData) {
      if (hideTimeoutId) {
        clearTimeout(hideTimeoutId);
      }
      if (locked) {
        return;
      }
      const containerNode = e.target.closest(".lc-root-container");
      const point = localPoint(e, containerNode);
      if (tooltipData == null) {
        switch (mode) {
          case "bisect-x": {
            let xValueAtPoint;
            if (ctx.radial) {
              const { radians } = cartesianToPolar(point.x - ctx.width / 2, point.y - ctx.height / 2);
              xValueAtPoint = scaleInvert(ctx.xScale, radians);
            } else {
              xValueAtPoint = scaleInvert(ctx.xScale, point.x - ctx.padding.left);
            }
            const index = bisectX(ctx.flatData, xValueAtPoint, 1);
            const previousValue = ctx.flatData[index - 1];
            const currentValue = ctx.flatData[index];
            tooltipData = findData(previousValue, currentValue, xValueAtPoint, ctx.x);
            break;
          }
          case "bisect-y": {
            const yValueAtPoint = scaleInvert(ctx.yScale, point.y - ctx.padding.top);
            const index = bisectY(ctx.flatData, yValueAtPoint, 1);
            const previousValue = ctx.flatData[index - 1];
            const currentValue = ctx.flatData[index];
            tooltipData = findData(previousValue, currentValue, yValueAtPoint, ctx.y);
            break;
          }
          case "bisect-band": {
            const xValueAtPoint = scaleInvert(ctx.xScale, point.x);
            const yValueAtPoint = scaleInvert(ctx.yScale, point.y);
            if (isScaleBand(ctx.xScale)) {
              const bandData = ctx.flatData.filter((d) => ctx.x(d) === xValueAtPoint).sort(sortFunc(ctx.y));
              const index = bisectY(bandData, yValueAtPoint, 1);
              const previousValue = bandData[index - 1];
              const currentValue = bandData[index];
              tooltipData = findData(previousValue, currentValue, yValueAtPoint, ctx.y);
            } else if (isScaleBand(ctx.yScale)) {
              const bandData = ctx.flatData.filter((d) => ctx.y(d) === yValueAtPoint).sort(sortFunc(ctx.x));
              const index = bisectX(bandData, xValueAtPoint, 1);
              const previousValue = bandData[index - 1];
              const currentValue = bandData[index];
              tooltipData = findData(previousValue, currentValue, xValueAtPoint, ctx.x);
            } else ;
            break;
          }
          case "quadtree-x":
          case "quadtree-y":
          case "quadtree": {
            tooltipData = quadtree$1?.find(point.x - ctx.padding.left, point.y - ctx.padding.top, radius);
            break;
          }
        }
      }
      if (tooltipData) {
        if (raiseTarget) {
          raise(e.target);
        }
        const payloadData = getTooltipPayload({ ctx, tooltipData, metaCtx });
        x = point.x;
        y = point.y;
        data = tooltipData;
        payload = payloadData;
      } else {
        hideTooltip();
      }
    }
    function hideTooltip() {
      if (locked) {
        return;
      }
      isHoveringTooltipArea = false;
      hideTimeoutId = setTimeout(
        () => {
          if (!isHoveringTooltipArea && !isHoveringTooltipContent) {
            data = null;
            payload = [];
          }
        },
        hideDelay
      );
    }
    const quadtree$1 = (() => {
      if (["quadtree", "quadtree-x", "quadtree-y"].includes(mode)) {
        return quadtree().x((d) => {
          if (mode === "quadtree-y") {
            return 0;
          }
          if (geoCtx.projection) {
            const lat = ctx.x(d);
            const long = ctx.y(d);
            const geoValue = geoCtx.projection([lat, long]) ?? [0, 0];
            return geoValue[0];
          }
          const value = ctx.xGet(d);
          if (Array.isArray(value)) {
            return min(value);
          } else {
            return value;
          }
        }).y((d) => {
          if (mode === "quadtree-x") {
            return 0;
          }
          if (geoCtx.projection) {
            const lat = ctx.x(d);
            const long = ctx.y(d);
            const geoValue = geoCtx.projection([lat, long]) ?? [0, 0];
            return geoValue[1];
          }
          const value = ctx.yGet(d);
          if (Array.isArray(value)) {
            return min(value);
          } else {
            return value;
          }
        }).addAll(ctx.flatData);
      }
    })();
    const rects = (() => {
      if (mode === "bounds" || mode === "band") {
        return ctx.flatData.map((d) => {
          const xValue = ctx.xGet(d);
          const yValue = ctx.yGet(d);
          const x2 = Array.isArray(xValue) ? xValue[0] : xValue;
          const y2 = Array.isArray(yValue) ? yValue[0] : yValue;
          const xOffset = isScaleBand(ctx.xScale) ? ctx.xScale.padding() * ctx.xScale.step() / 2 : 0;
          const yOffset = isScaleBand(ctx.yScale) ? ctx.yScale.padding() * ctx.yScale.step() / 2 : 0;
          const fullWidth = max(ctx.xRange) - min(ctx.xRange);
          const fullHeight = max(ctx.yRange) - min(ctx.yRange);
          if (mode === "band") {
            if (isScaleBand(ctx.xScale)) {
              return {
                x: x2 - xOffset,
                y: isScaleBand(ctx.yScale) ? y2 - yOffset : min(ctx.yRange),
                width: ctx.xScale.step(),
                height: isScaleBand(ctx.yScale) ? ctx.yScale.step() : fullHeight,
                data: d
              };
            } else if (isScaleBand(ctx.yScale)) {
              return {
                x: isScaleBand(ctx.xScale) ? x2 - xOffset : min(ctx.xRange),
                y: y2 - yOffset,
                width: isScaleBand(ctx.xScale) ? ctx.xScale.step() : fullWidth,
                height: ctx.yScale.step(),
                data: d
              };
            } else if (ctx.xInterval) {
              const xVal = ctx.x(d);
              const start = ctx.xInterval.floor(xVal);
              const end = ctx.xInterval.offset(start);
              return {
                x: ctx.xScale(start),
                y: isScaleBand(ctx.yScale) ? y2 - yOffset : min(ctx.yRange),
                width: ctx.xScale(end) - ctx.xScale(start),
                height: isScaleBand(ctx.yScale) ? ctx.yScale.step() : fullHeight,
                data: d
              };
            } else if (ctx.yInterval) {
              const yVal = ctx.y(d);
              const start = ctx.yInterval.floor(yVal);
              const end = ctx.yInterval.offset(start);
              return {
                x: isScaleBand(ctx.xScale) ? x2 - xOffset : min(ctx.xRange),
                y: ctx.yScale(start),
                width: isScaleBand(ctx.xScale) ? ctx.xScale.step() : fullWidth,
                height: ctx.yScale(end) - ctx.yScale(start),
                data: d
              };
            } else if (isScaleTime(ctx.xScale)) {
              const index = ctx.flatData.findIndex((d2) => Number(ctx.x(d2)) === Number(ctx.x(d)));
              const isLastPoint = index + 1 === ctx.flatData.length;
              const nextDataPoint = isLastPoint ? max(ctx.xDomain) : ctx.x(ctx.flatData[index + 1]);
              return {
                x: x2 - xOffset,
                y: isScaleBand(ctx.yScale) ? y2 - yOffset : min(ctx.yRange),
                width: (ctx.xScale(nextDataPoint) ?? 0) - (xValue ?? 0),
                height: isScaleBand(ctx.yScale) ? ctx.yScale.step() : fullHeight,
                data: d
              };
            } else if (isScaleTime(ctx.yScale)) {
              const index = ctx.flatData.findIndex((d2) => Number(ctx.y(d2)) === Number(ctx.y(d)));
              const isLastPoint = index + 1 === ctx.flatData.length;
              const nextDataPoint = isLastPoint ? max(ctx.yDomain) : ctx.y(ctx.flatData[index + 1]);
              return {
                x: isScaleBand(ctx.xScale) ? x2 - xOffset : min(ctx.xRange),
                y: y2 - yOffset,
                width: isScaleBand(ctx.xScale) ? ctx.xScale.step() : fullWidth,
                height: (ctx.yScale(nextDataPoint) ?? 0) - (yValue ?? 0),
                data: d
              };
            } else {
              console.warn("[layerchart] TooltipContext band mode requires at least one scale to be band or time.");
              return void 0;
            }
          } else if (mode === "bounds") {
            return {
              x: isScaleBand(ctx.xScale) || Array.isArray(xValue) ? x2 - xOffset : min(ctx.xRange),
              // y: isScaleBand($yScale) || Array.isArray(yValue) ? y - yOffset : min($yRange),
              y: y2 - yOffset,
              width: Array.isArray(xValue) ? xValue[1] - xValue[0] : isScaleBand(ctx.xScale) ? ctx.xScale.step() : min(ctx.xRange) + x2,
              height: Array.isArray(yValue) ? yValue[1] - yValue[0] : isScaleBand(ctx.yScale) ? ctx.yScale.step() : max(ctx.yRange) - y2,
              data: d
            };
          }
        }).filter((x2) => x2 !== void 0).sort(sortFunc("x"));
      }
      return [];
    })();
    const triggerPointerEvents = [
      "bisect-x",
      "bisect-y",
      "bisect-band",
      "quadtree",
      "quadtree-x",
      "quadtree-y"
    ].includes(mode);
    $$renderer2.push(`<div${attr_class("lc-tooltip-context svelte-mdxi5d", void 0, { "debug": debug && triggerPointerEvents })}${attr_style("", {
      top: `${stringify(ctx.padding.top)}px`,
      left: `${stringify(ctx.padding.left)}px`,
      width: `${stringify(ctx.width)}px`,
      height: `${stringify(ctx.height)}px`,
      "--touch-action": touchEvents
    })}><div class="lc-tooltip-context-container svelte-mdxi5d"${attr_style("", {
      top: `-${stringify(
        // Ignore clicks without data (triggered from Legend clicks, for example)
        ctx.padding.top ?? 0
      )}px`,
      left: `-${stringify(ctx.padding.left ?? 0)}px`,
      width: `${stringify(ctx.containerWidth)}px`,
      height: `${stringify(ctx.containerHeight)}px`
    })}>`);
    children?.($$renderer2, { tooltipContext });
    $$renderer2.push(`<!----> `);
    if (mode === "voronoi") {
      $$renderer2.push("<!--[-->");
      Svg($$renderer2, {
        children: ($$renderer3) => {
          Voronoi($$renderer3, {
            r: radius,
            onpointerenter: (e, { data: data2 }) => {
              showTooltip(e, data2);
            },
            onpointermove: (e, { data: data2 }) => {
              showTooltip(e, data2);
            },
            onpointerleave: () => hideTooltip(),
            onpointerdown: (e) => {
              if (e.target?.hasPointerCapture(e.pointerId)) {
                e.target.releasePointerCapture(e.pointerId);
              }
            },
            onclick: (e, { data: data2 }) => {
              onclick(e, { data: data2 });
            },
            classes: { path: cls("lc-tooltip-voronoi-path", debug && "debug") }
          });
        },
        $$slots: { default: true }
      });
    } else {
      $$renderer2.push("<!--[!-->");
      if (mode === "bounds" || mode === "band") {
        $$renderer2.push("<!--[-->");
        Svg($$renderer2, {
          center: ctx.radial,
          children: ($$renderer3) => {
            $$renderer3.push(`<g class="lc-tooltip-rects-g"><!--[-->`);
            const each_array = ensure_array_like(rects);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let rect = each_array[$$index];
              if (ctx.radial) {
                $$renderer3.push("<!--[-->");
                Arc($$renderer3, {
                  innerRadius: rect.y,
                  outerRadius: rect.y + rect.height,
                  startAngle: rect.x,
                  endAngle: rect.x + rect.width,
                  class: cls("lc-tooltip-rect", debug && "debug"),
                  onpointerenter: (e) => showTooltip(e, rect?.data),
                  onpointermove: (e) => showTooltip(e, rect?.data),
                  onpointerleave: () => hideTooltip(),
                  onpointerdown: (e) => {
                    const target = e.target;
                    if (target?.hasPointerCapture(e.pointerId)) {
                      target.releasePointerCapture(e.pointerId);
                    }
                  },
                  onclick: (e) => {
                    onclick(e, { data: rect?.data });
                  }
                });
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push(`<rect${attr("x", rect?.x)}${attr("y", rect?.y)}${attr("width", rect?.width)}${attr("height", rect?.height)}${attr_class(clsx(cls("lc-tooltip-rect", debug && "debug")), "svelte-mdxi5d")}></rect>`);
              }
              $$renderer3.push(`<!--]-->`);
            }
            $$renderer3.push(`<!--]--></g>`);
          },
          $$slots: { default: true }
        });
      } else {
        $$renderer2.push("<!--[!-->");
        if (["quadtree", "quadtree-x", "quadtree-y"].includes(mode) && debug) {
          $$renderer2.push("<!--[-->");
          Svg($$renderer2, {
            pointerEvents: false,
            children: ($$renderer3) => {
              ChartClipPath($$renderer3, {
                children: ($$renderer4) => {
                  $$renderer4.push(`<g class="lc-tooltip-quadtree-g">`);
                  if (quadtree$1) {
                    $$renderer4.push("<!--[-->");
                    $$renderer4.push(`<!--[-->`);
                    const each_array_1 = ensure_array_like(quadtreeRects(quadtree$1, false));
                    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                      let rect = each_array_1[$$index_1];
                      $$renderer4.push(`<rect${attr("x", rect.x)}${attr("y", rect.y)}${attr("width", rect.width)}${attr("height", rect.height)}${attr_class(clsx(cls("lc-tooltip-quadtree-rect", debug && "debug")), "svelte-mdxi5d")}></rect>`);
                    }
                    $$renderer4.push(`<!--]-->`);
                  } else {
                    $$renderer4.push("<!--[!-->");
                  }
                  $$renderer4.push(`<!--]--></g>`);
                },
                $$slots: { default: true }
              });
            },
            $$slots: { default: true }
          });
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div>`);
    bind_props($$props, { ref: refProp, tooltipContext: tooltipContextProp });
  });
}
const _BrushContext = new Context("BrushContext");
function setBrushContext(brush) {
  return _BrushContext.set(brush);
}
function BrushContext($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    let {
      brushContext: brushContextProp = void 0,
      axis = "x",
      handleSize = 5,
      resetOnEnd = false,
      ignoreResetClick = false,
      xDomain,
      yDomain,
      mode = "integrated",
      disabled = false,
      range: range2 = {},
      handle = {},
      classes = {},
      onBrushEnd = () => {
      },
      onBrushStart = () => {
      },
      onChange = () => {
      },
      onReset = () => {
      },
      children
    } = $$props;
    if (xDomain === void 0) {
      xDomain = ctx.xScale.domain();
    }
    if (yDomain === void 0) {
      yDomain = ctx.yScale.domain();
    }
    ctx.config.xDomain;
    ctx.config.yDomain;
    const xDomainMinMax = extent(ctx.xScale.domain());
    xDomainMinMax[0];
    xDomainMinMax[1];
    const yDomainMinMax = extent(ctx.yScale.domain());
    yDomainMinMax[0];
    yDomainMinMax[1];
    const top = ctx.yScale(yDomain?.[1]);
    const bottom = ctx.yScale(yDomain?.[0]);
    const left = ctx.xScale(xDomain?.[0]);
    const right = ctx.xScale(xDomain?.[1]);
    const _range = {
      x: axis === "both" || axis === "x" ? left : 0,
      y: axis === "both" || axis === "y" ? top : 0,
      width: axis === "both" || axis === "x" ? right - left : ctx.width,
      height: axis === "both" || axis === "y" ? bottom - top : ctx.height
    };
    let isActive = false;
    const brushContext = {
      get xDomain() {
        return xDomain;
      },
      set xDomain(v) {
        xDomain = v;
      },
      get yDomain() {
        return yDomain;
      },
      set yDomain(v) {
        yDomain = v;
      },
      get isActive() {
        return isActive;
      },
      set isActive(v) {
        isActive = v;
      },
      get range() {
        return _range;
      },
      get handleSize() {
        return handleSize;
      }
    };
    brushContextProp = brushContext;
    setBrushContext(brushContext);
    new Logger("BrushContext");
    if (
      // Set reactively to handle cases where xDomain/yDomain are set externally (ex. `bind:xDomain`)
      disabled
    ) {
      $$renderer2.push("<!--[-->");
      children?.($$renderer2, { brushContext });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div${attr_class(clsx(cls("lc-brush-context")), "svelte-1ewn9ow")}${attr_style("", {
        top: `${stringify(ctx.padding.top)}px`,
        left: `${stringify(ctx.padding.left)}px`,
        width: `${stringify(ctx.width)}px`,
        height: `${stringify(ctx.height)}px`
      })}><div${attr_class(clsx(cls("lc-brush-container")), "svelte-1ewn9ow")}${attr_style("", {
        top: `-${stringify(ctx.padding.top ?? 0)}px`,
        left: `-${stringify(ctx.padding.left ?? 0)}px`,
        width: `${stringify(ctx.containerWidth)}px`,
        height: `${stringify(ctx.containerHeight)}px`
      })}>`);
      children?.($$renderer2, { brushContext });
      $$renderer2.push(`<!----></div> `);
      if (brushContext.isActive) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div${attributes(
          {
            ...range2,
            class: clsx(cls("lc-brush-range", classes.range, range2?.class))
          },
          "svelte-1ewn9ow",
          void 0,
          {
            left: `${stringify(_range.x)}px`,
            top: `${stringify(_range.y)}px`,
            width: `${stringify(_range.width)}px`,
            height: `${stringify(_range.height)}px`
          }
        )}></div> `);
        if (axis === "both" || axis === "y") {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<div${attributes(
            {
              ...handle,
              "data-position": "top",
              class: clsx(cls("lc-brush-handle", classes.handle, handle?.class))
            },
            "svelte-1ewn9ow",
            void 0,
            {
              left: `${stringify(_range.x)}px`,
              top: `${stringify(_range.y)}px`,
              width: `${stringify(_range.width)}px`,
              height: `${stringify(handleSize)}px`
            }
          )}></div> <div${attributes(
            {
              ...handle,
              "data-position": "bottom",
              class: clsx(cls("lc-brush-handle", classes.handle, handle?.class))
            },
            "svelte-1ewn9ow",
            void 0,
            {
              left: `${stringify(_range.x)}px`,
              top: `${stringify(bottom - handleSize)}px`,
              width: `${stringify(_range.width)}px`,
              height: `${stringify(handleSize)}px`
            }
          )}></div>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (axis === "both" || axis === "x") {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<div${attributes(
            {
              ...handle,
              "data-position": "left",
              class: clsx(cls("lc-brush-handle", classes.handle, handle?.class))
            },
            "svelte-1ewn9ow",
            void 0,
            {
              left: `${stringify(_range.x)}px`,
              top: `${stringify(_range.y)}px`,
              width: `${stringify(handleSize)}px`,
              height: `${stringify(_range.height)}px`
            }
          )}></div> <div${attributes(
            {
              ...handle,
              "data-position": "right",
              class: clsx(cls("lc-brush-handle", classes.handle, handle?.class))
            },
            "svelte-1ewn9ow",
            void 0,
            {
              left: `${stringify(right - handleSize + 1)}px`,
              top: `${stringify(_range.y)}px`,
              width: `${stringify(handleSize)}px`,
              height: `${stringify(_range.height)}px`
            }
          )}></div>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { brushContext: brushContextProp });
  });
}
const defaultPadding = { top: 0, right: 0, bottom: 0, left: 0 };
const _ChartContext = new Context("ChartContext");
function getChartContext() {
  return _ChartContext.getOr({});
}
function setChartContext(context) {
  return _ChartContext.set(context);
}
const _RenderContext = new Context("RenderContext");
function getRenderContext() {
  return _RenderContext.get();
}
function setRenderContext(context) {
  return _RenderContext.set(context);
}
function Chart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ssr = false,
      pointerEvents = true,
      position = "relative",
      percentRange = false,
      ref: refProp = void 0,
      x: xProp,
      y: yProp,
      z: zProp,
      r: rProp,
      data = [],
      flatData: flatDataProp,
      xDomain: xDomainProp,
      yDomain: yDomainProp,
      zDomain: zDomainProp,
      rDomain: rDomainProp,
      xNice = false,
      yNice = false,
      zNice = false,
      rNice = false,
      xPadding,
      yPadding,
      zPadding,
      rPadding,
      // @ts-expect-error shh
      xScale: xScaleProp = autoScale(xDomainProp, flatDataProp ?? data, xProp),
      // @ts-expect-error shh
      yScale: yScaleProp = autoScale(yDomainProp, flatDataProp ?? data, yProp),
      // @ts-expect-error shh
      zScale: zScaleProp = autoScale(zDomainProp, flatDataProp ?? data, zProp),
      rScale: rScaleProp = scaleSqrt(),
      padding: paddingProp = {},
      verbose = true,
      debug = false,
      extents: extentsProp = {},
      xDomainSort = false,
      yDomainSort = false,
      zDomainSort = false,
      rDomainSort = false,
      xReverse = false,
      zReverse = false,
      rReverse = false,
      yRange: _yRangeProp,
      zRange: zRangeProp,
      rRange: rRangeProp,
      xBaseline = null,
      yBaseline = null,
      xInterval = null,
      yInterval = null,
      meta = {},
      children: _children,
      radial = false,
      xRange: _xRangeProp,
      x1: x1Prop,
      x1Domain: x1DomainProp,
      x1Range: x1RangeProp,
      x1Scale: x1ScaleProp,
      y1: y1Prop,
      y1Domain: y1DomainProp,
      y1Range: y1RangeProp,
      y1Scale: y1ScaleProp,
      c: cProp,
      cScale: cScaleProp,
      cDomain: cDomainProp,
      cRange: cRangeProp,
      onResize,
      geo,
      context: contextProp = void 0,
      tooltip,
      transform,
      onTransform,
      ondragend,
      ondragstart,
      brush
    } = $$props;
    let ref = void 0;
    const xRangeProp = _xRangeProp ? _xRangeProp : radial ? [0, 2 * Math.PI] : void 0;
    let containerWidth = 100;
    let containerHeight = 100;
    useDebounce(printDebug, 200);
    const _xDomain = (() => {
      if (xDomainProp !== void 0) return xDomainProp;
      if (xInterval != null && Array.isArray(data) && data.length > 0) {
        const lastXValue = accessor(xProp)(data[data.length - 1]);
        return [null, xInterval.offset(lastXValue)];
      }
      if (xBaseline != null && Array.isArray(data)) {
        const xValues = data.flatMap(accessor(xProp));
        return [min([xBaseline, ...xValues]), max([xBaseline, ...xValues])];
      }
    })();
    const _yDomain = (() => {
      if (yDomainProp !== void 0) return yDomainProp;
      if (yInterval != null && Array.isArray(data) && data.length > 0) {
        const lastYValue = accessor(yProp)(data[data.length - 1]);
        return [null, yInterval.offset(lastYValue)];
      }
      if (yBaseline != null && Array.isArray(data)) {
        const yValues = data.flatMap(accessor(yProp));
        return [min([yBaseline, ...yValues]), max([yBaseline, ...yValues])];
      }
    })();
    const yRangeProp = _yRangeProp ?? (radial ? ({ height: height2 }) => [0, height2 / 2] : void 0);
    const yReverse = yScaleProp ? !isScaleBand(yScaleProp) && !isScaleTime(yScaleProp) : true;
    const x = makeAccessor(xProp);
    const y = makeAccessor(yProp);
    const z = makeAccessor(zProp);
    const r = makeAccessor(rProp);
    const c = accessor(cProp);
    const x1 = accessor(x1Prop);
    const y1 = accessor(y1Prop);
    const flatData = flatDataProp ?? data;
    const filteredExtents = filterObject(snapshot(extentsProp));
    const activeGetters = { x, y, z, r };
    const padding = (() => {
      if (typeof paddingProp === "number") {
        return {
          ...defaultPadding,
          top: paddingProp,
          right: paddingProp,
          bottom: paddingProp,
          left: paddingProp
        };
      }
      return { ...defaultPadding, ...paddingProp };
    })();
    const box = (() => {
      const top = padding.top;
      const right = containerWidth - padding.right;
      const bottom = containerHeight - padding.bottom;
      const left = padding.left;
      const width2 = right - left;
      const height2 = bottom - top;
      return { top, left, bottom, right, width: width2, height: height2 };
    })();
    const width = box.width;
    const height = box.height;
    const extents = (() => {
      const scaleLookup = {
        x: { scale: xScaleProp, sort: xDomainSort },
        y: { scale: yScaleProp, sort: yDomainSort },
        z: { scale: zScaleProp, sort: zDomainSort },
        r: { scale: rScaleProp, sort: rDomainSort }
      };
      const getters = filterObject(activeGetters, filteredExtents);
      const activeScales = Object.fromEntries(Object.keys(getters).map((k) => [k, scaleLookup[k]]));
      if (Object.keys(getters).length > 0) {
        const calculatedExtents = calcScaleExtents(flatData, getters, activeScales);
        return { ...calculatedExtents, ...filteredExtents };
      } else {
        return {};
      }
    })();
    const xDomain = calcDomain("x", extents, _xDomain);
    const yDomain = calcDomain("y", extents, _yDomain);
    const zDomain = calcDomain("z", extents, zDomainProp);
    const rDomain = calcDomain("r", extents, rDomainProp);
    const x1Domain = x1DomainProp ?? extent(chartDataArray(data), x1);
    const y1Domain = y1DomainProp ?? extent(chartDataArray(data), y1);
    const cDomain = cDomainProp ?? unique(chartDataArray(data).map(c));
    const snappedPadding = snapshot(xPadding);
    snapshot(extents);
    const xScale = createChartScale("x", {
      scale: xScaleProp,
      domain: xDomain,
      padding: snappedPadding,
      nice: xNice,
      reverse: xReverse,
      percentRange,
      range: xRangeProp,
      height,
      width
    });
    const xGet = createGetter(x, xScale);
    const yScale = createChartScale("y", {
      scale: yScaleProp,
      domain: yDomain,
      padding: yPadding,
      nice: yNice,
      reverse: yReverse,
      percentRange,
      range: yRangeProp,
      height,
      width
    });
    const yGet = createGetter(y, yScale);
    const zScale = createChartScale("z", {
      scale: zScaleProp,
      domain: zDomain,
      padding: zPadding,
      nice: zNice,
      reverse: zReverse,
      percentRange,
      range: zRangeProp,
      height,
      width
    });
    const zGet = createGetter(z, zScale);
    const rScale = createChartScale("r", {
      scale: rScaleProp,
      domain: rDomain,
      padding: rPadding,
      nice: rNice,
      reverse: rReverse,
      percentRange,
      range: rRangeProp,
      height,
      width
    });
    const rGet = createGetter(r, rScale);
    const x1Scale = x1RangeProp ? createScale(
      // @ts-expect-error shh
      x1ScaleProp ?? autoScale(x1DomainProp, flatDataProp ?? data, x1Prop),
      x1Domain,
      x1RangeProp,
      { xScale, width, height }
    ) : null;
    const x1Get = createGetter(x1, x1Scale);
    const y1Scale = y1RangeProp ? createScale(
      // @ts-expect-error shh
      y1ScaleProp ?? autoScale(y1DomainProp, flatDataProp ?? data, y1Prop),
      y1Domain,
      y1RangeProp,
      { yScale, width, height }
    ) : null;
    const y1Get = createGetter(y1, y1Scale);
    const cScale = cRangeProp ? createScale(cScaleProp ?? scaleOrdinal(), cDomain, cRangeProp, { width, height }) : null;
    const cGet = (d) => cScale?.(c(d));
    const xDomainPossiblyNice = xScale.domain();
    const yDomainPossiblyNice = yScale.domain();
    const zDomainPossiblyNice = zScale.domain();
    const rDomainPossiblyNice = rScale.domain();
    const xRange = getRange(xScale);
    const yRange = getRange(yScale);
    const zRange = getRange(zScale);
    const rRange = getRange(rScale);
    const aspectRatio = width / height;
    const config = {
      x: xProp,
      y: yProp,
      z: zProp,
      r: rProp,
      c: cProp,
      x1: x1Prop,
      y1: y1Prop,
      xDomain: _xDomain,
      yDomain: _yDomain,
      zDomain: zDomainProp,
      rDomain: rDomainProp,
      x1Domain: x1DomainProp,
      y1Domain: y1DomainProp,
      cDomain: cDomainProp,
      xRange: _xRangeProp,
      yRange: _yRangeProp,
      zRange: zRangeProp,
      rRange: rRangeProp,
      cRange: cRangeProp,
      x1Range: x1RangeProp,
      y1Range: y1RangeProp
    };
    let geoContext = null;
    let transformContext = null;
    let tooltipContext = null;
    let brushContext = null;
    const context = {
      get activeGetters() {
        return activeGetters;
      },
      get config() {
        return config;
      },
      get width() {
        return width;
      },
      get height() {
        return height;
      },
      get percentRange() {
        return percentRange;
      },
      get aspectRatio() {
        return aspectRatio;
      },
      get containerWidth() {
        return containerWidth;
      },
      get containerHeight() {
        return containerHeight;
      },
      get x() {
        return x;
      },
      get y() {
        return y;
      },
      get z() {
        return z;
      },
      get r() {
        return r;
      },
      get c() {
        return c;
      },
      get x1() {
        return x1;
      },
      get y1() {
        return y1;
      },
      get data() {
        return data;
      },
      get xNice() {
        return xNice;
      },
      get yNice() {
        return yNice;
      },
      get zNice() {
        return zNice;
      },
      get rNice() {
        return rNice;
      },
      get xDomainSort() {
        return xDomainSort;
      },
      get yDomainSort() {
        return yDomainSort;
      },
      get zDomainSort() {
        return zDomainSort;
      },
      get rDomainSort() {
        return rDomainSort;
      },
      get xReverse() {
        return xReverse;
      },
      get yReverse() {
        return yReverse;
      },
      get zReverse() {
        return zReverse;
      },
      get rReverse() {
        return rReverse;
      },
      get xPadding() {
        return xPadding;
      },
      get yPadding() {
        return yPadding;
      },
      get zPadding() {
        return zPadding;
      },
      get rPadding() {
        return rPadding;
      },
      get padding() {
        return padding;
      },
      get flatData() {
        return flatData;
      },
      get extents() {
        return extents;
      },
      get xDomain() {
        return xDomainPossiblyNice;
      },
      get yDomain() {
        return yDomainPossiblyNice;
      },
      get zDomain() {
        return zDomainPossiblyNice;
      },
      get rDomain() {
        return rDomainPossiblyNice;
      },
      get cDomain() {
        return cDomain;
      },
      get x1Domain() {
        return x1Domain;
      },
      get y1Domain() {
        return y1Domain;
      },
      get xRange() {
        return xRange;
      },
      get yRange() {
        return yRange;
      },
      get zRange() {
        return zRange;
      },
      get rRange() {
        return rRange;
      },
      get cRange() {
        return cRangeProp;
      },
      get x1Range() {
        return x1RangeProp;
      },
      get y1Range() {
        return y1RangeProp;
      },
      get meta() {
        return meta;
      },
      set meta(v) {
        meta = v;
      },
      get xScale() {
        return xScale;
      },
      get yScale() {
        return yScale;
      },
      get zScale() {
        return zScale;
      },
      get rScale() {
        return rScale;
      },
      get yGet() {
        return yGet;
      },
      get xGet() {
        return xGet;
      },
      get zGet() {
        return zGet;
      },
      get rGet() {
        return rGet;
      },
      get cGet() {
        return cGet;
      },
      get x1Get() {
        return x1Get;
      },
      get y1Get() {
        return y1Get;
      },
      get cScale() {
        return cScale;
      },
      get x1Scale() {
        return x1Scale;
      },
      get y1Scale() {
        return y1Scale;
      },
      get xInterval() {
        return xInterval;
      },
      get yInterval() {
        return yInterval;
      },
      get radial() {
        return radial;
      },
      get containerRef() {
        return ref;
      },
      get geo() {
        return geoContext;
      },
      get transform() {
        return transformContext;
      },
      get tooltip() {
        return tooltipContext;
      },
      get brush() {
        return brushContext;
      }
    };
    contextProp = context;
    setChartContext(context);
    const initialTransform = geo?.applyTransform?.includes("translate") && geo?.fitGeojson && geo?.projection ? geoFitObjectTransform(geo.projection(), [width, height], geo.fitGeojson) : void 0;
    const processTranslate = (() => {
      if (!geo) return void 0;
      return (x2, y2, deltaX, deltaY) => {
        if (geo.applyTransform?.includes("rotate") && geoContext?.projection) {
          const projectionScale = geoContext.projection.scale() ?? 0;
          const sensitivity = 75;
          return {
            x: x2 + deltaX * (sensitivity / projectionScale),
            y: y2 + deltaY * (sensitivity / projectionScale) * -1
          };
        } else {
          return { x: x2 + deltaX, y: y2 + deltaY };
        }
      };
    })();
    const brushProps = typeof brush === "object" ? brush : { disabled: !brush };
    const tooltipProps = typeof tooltip === "object" ? tooltip : {};
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (ssr === true || typeof window !== "undefined") {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div class="lc-root-container svelte-2ex2wv"${attr_style("", {
          position,
          top: position === "absolute" ? "0" : null,
          right: position === "absolute" ? "0" : null,
          bottom: position === "absolute" ? "0" : null,
          left: position === "absolute" ? "0" : null,
          "pointer-events": pointerEvents === false ? "none" : null
        })}><!---->`);
        {
          TransformContext($$renderer3, spread_props([
            {
              mode: transform?.mode ?? geo?.applyTransform?.length ? "manual" : "none",
              initialTranslate: initialTransform?.translate,
              initialScale: initialTransform?.scale,
              processTranslate
            },
            transform,
            {
              ondragstart,
              onTransform,
              ondragend,
              get transformContext() {
                return transformContext;
              },
              set transformContext($$value) {
                transformContext = $$value;
                $$settled = false;
              },
              children: ($$renderer4) => {
                GeoContext($$renderer4, spread_props([
                  geo,
                  {
                    get geoContext() {
                      return geoContext;
                    },
                    set geoContext($$value) {
                      geoContext = $$value;
                      $$settled = false;
                    },
                    children: ($$renderer5) => {
                      BrushContext($$renderer5, spread_props([
                        brushProps,
                        {
                          get brushContext() {
                            return brushContext;
                          },
                          set brushContext($$value) {
                            brushContext = $$value;
                            $$settled = false;
                          },
                          children: ($$renderer6) => {
                            TooltipContext($$renderer6, spread_props([
                              tooltipProps,
                              {
                                get tooltipContext() {
                                  return tooltipContext;
                                },
                                set tooltipContext($$value) {
                                  tooltipContext = $$value;
                                  $$settled = false;
                                },
                                children: ($$renderer7) => {
                                  _children?.($$renderer7, { context });
                                  $$renderer7.push(`<!---->`);
                                },
                                $$slots: { default: true }
                              }
                            ]));
                          },
                          $$slots: { default: true }
                        }
                      ]));
                    },
                    $$slots: { default: true }
                  }
                ]));
              },
              $$slots: { default: true }
            }
          ]));
        }
        $$renderer3.push(`<!----></div>`);
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp, context: contextProp });
  });
}
function extractOutsideArc(arcPath) {
  const matches = arcPath.match(/(^.+?)(L|Z)/);
  if (!matches || !matches[1]) return arcPath;
  return matches[1];
}
function normalizeAngle(angle) {
  return (angle % 360 + 360) % 360;
}
function getArcPathMiddle(props) {
  const centerRadius = (props.innerRadius() + props.outerRadius()) / 2;
  const cornerAngleOffset = (() => {
    if (props.cornerRadius() <= 0 || centerRadius <= 0) return 0;
    const effectiveCornerRadius = Math.min(props.cornerRadius(), centerRadius);
    return effectiveCornerRadius * 0.5 / centerRadius;
  })();
  const effectiveStartAngle = (() => {
    if (props.invertCorner()) {
      return props.startAngle() - cornerAngleOffset;
    }
    return props.startAngle() + cornerAngleOffset;
  })();
  const effectiveEndAngle = (() => {
    if (props.invertCorner()) {
      return props.endAngle() + cornerAngleOffset;
    }
    return props.endAngle() - cornerAngleOffset;
  })();
  const path2 = extractOutsideArc(arc().outerRadius(centerRadius).innerRadius(centerRadius - 0.5).startAngle(effectiveStartAngle).endAngle(effectiveEndAngle)() ?? "");
  return {
    get current() {
      return path2;
    }
  };
}
function getArcPathInner(props) {
  const cornerAngleOffset = (() => {
    if (props.cornerRadius() <= 0 || props.innerRadius() <= 0) return 0;
    if (props.cornerRadius() >= props.innerRadius()) return Math.PI / 4;
    return props.cornerRadius() * 0.5 / props.innerRadius();
  })();
  const effectiveStartAngle = (() => {
    if (props.invertCorner()) {
      return props.startAngle() - cornerAngleOffset;
    }
    return props.startAngle() + cornerAngleOffset;
  })();
  const effectiveEndAngle = (() => {
    if (props.invertCorner()) {
      return props.endAngle() + cornerAngleOffset;
    }
    return props.endAngle() - cornerAngleOffset;
  })();
  const path2 = extractOutsideArc(arc().innerRadius(props.innerRadius()).outerRadius(props.innerRadius() + 0.5).startAngle(effectiveStartAngle).endAngle(effectiveEndAngle)() ?? "");
  return {
    get current() {
      return path2;
    }
  };
}
function getArcPathOuter(props) {
  const cornerAngleOffset = (() => {
    if (props.cornerRadius() <= 0 || props.outerRadius() <= 0) return 0;
    return props.cornerRadius() * 0.5 / props.outerRadius();
  })();
  const effectiveStartAngle = (() => {
    if (props.invertCorner()) {
      return props.startAngle() - cornerAngleOffset;
    }
    return props.startAngle() + cornerAngleOffset;
  })();
  const effectiveEndAngle = (() => {
    if (props.invertCorner()) {
      return props.endAngle() + cornerAngleOffset;
    }
    return props.endAngle() - cornerAngleOffset;
  })();
  const path2 = extractOutsideArc(arc().innerRadius(props.outerRadius() - 0.5).outerRadius(props.outerRadius()).startAngle(effectiveStartAngle).endAngle(effectiveEndAngle)() ?? "");
  return {
    get current() {
      return path2;
    }
  };
}
function pointOnCircle(radius, angle) {
  const adjustedAngle = angle - Math.PI / 2;
  return [
    radius * Math.cos(adjustedAngle),
    radius * Math.sin(adjustedAngle)
  ];
}
function createArcTextProps(props, opts = {}, position) {
  const effectiveStartAngleRadians = (() => {
    const start = props.startAngle();
    const end = props.endAngle();
    const offset = opts.startOffset;
    if (offset) {
      try {
        const percentage = parseFloat(offset.slice(0, -1)) / 100;
        if (!isNaN(percentage) && percentage >= 0 && percentage <= 1) {
          const span = end - start;
          return start + span * percentage;
        } else {
          console.warn("Invalid percentage for startOffset:", offset);
        }
      } catch (e) {
        console.warn("Could not parse startOffset percentage:", offset, e);
      }
    }
    return start;
  })();
  const effectiveStartDegrees = radiansToDegrees(effectiveStartAngleRadians);
  const normalizedStartDegrees = normalizeAngle(effectiveStartDegrees);
  const startDegrees = radiansToDegrees(props.startAngle());
  const endDegrees = radiansToDegrees(props.endAngle());
  const isClockwise = startDegrees < endDegrees;
  const isTopCw = isClockwise && (normalizedStartDegrees >= 270 || normalizedStartDegrees <= 90);
  const isTopCcw = !isClockwise && (normalizedStartDegrees > 270 || normalizedStartDegrees <= 90);
  const isBottomCw = isClockwise && normalizedStartDegrees < 270 && normalizedStartDegrees >= 90;
  const isBottomCcw = !isClockwise && normalizedStartDegrees <= 270 && normalizedStartDegrees > 90;
  const reverseText = isTopCcw || isBottomCw;
  const pathGenProps = {
    ...props,
    startAngle: () => reverseText ? props.endAngle() : props.startAngle(),
    endAngle: () => reverseText ? props.startAngle() : props.endAngle(),
    invertCorner: () => isBottomCw || isBottomCcw
  };
  const innerPath = getArcPathInner(pathGenProps);
  const middlePath = getArcPathMiddle(pathGenProps);
  const outerPath = getArcPathOuter(pathGenProps);
  const innerDominantBaseline = (() => {
    if (isBottomCw || isBottomCcw) return "auto";
    if (isTopCw || isTopCcw) return "hanging";
    return "auto";
  })();
  const outerDominantBaseline = (() => {
    if (isBottomCw || isBottomCcw) return "hanging";
    return void 0;
  })();
  const sharedProps = (() => {
    if (reverseText) {
      return { startOffset: opts.startOffset ?? "100%", textAnchor: "end" };
    }
    return { startOffset: opts.startOffset ?? void 0 };
  })();
  const radialPositionProps = (() => {
    if (position !== "outer-radial") return {};
    const midAngle = (props.startAngle() + props.endAngle()) / 2;
    const basePadding = opts.radialOffset ?? opts.outerPadding ?? 23;
    const midAngleDegrees = normalizeAngle(radiansToDegrees(midAngle));
    let textAnchor = "middle";
    let effectivePadding = basePadding;
    const isBottomZone = midAngleDegrees > 45 && midAngleDegrees < 135;
    const isTopZone = midAngleDegrees > 225 && midAngleDegrees < 315;
    const isRightZone = midAngleDegrees <= 45 || midAngleDegrees >= 315;
    const isLeftZone = midAngleDegrees >= 135 && midAngleDegrees <= 225;
    const positionRadius = props.outerRadius() + effectivePadding;
    const [x, y] = pointOnCircle(positionRadius, midAngle);
    if (isRightZone) {
      textAnchor = "start";
      if (midAngleDegrees > 350 || midAngleDegrees < 10) textAnchor = "start";
    } else if (isLeftZone) {
      textAnchor = "end";
      if (midAngleDegrees > 170 && midAngleDegrees < 190) textAnchor = "end";
    } else if (isBottomZone) {
      textAnchor = "middle";
    } else if (isTopZone) {
      textAnchor = "middle";
    }
    return { x, y, textAnchor, dominantBaseline: "middle" };
  })();
  const current = (() => {
    if (position === "inner") {
      return {
        path: innerPath.current,
        ...sharedProps,
        dominantBaseline: innerDominantBaseline
      };
    } else if (position === "outer") {
      return {
        path: outerPath.current,
        ...sharedProps,
        dominantBaseline: outerDominantBaseline
      };
    } else if (position === "middle") {
      return {
        path: middlePath.current,
        ...sharedProps,
        dominantBaseline: "middle"
      };
    } else if (position === "centroid") {
      const centroid = props.centroid();
      return {
        x: centroid[0],
        y: centroid[1],
        textAnchor: "middle",
        verticalAnchor: "middle"
      };
    } else {
      return radialPositionProps;
    }
  })();
  return {
    get current() {
      return current;
    }
  };
}
function Arc($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      trackRef: trackRefProp = void 0,
      motion,
      value = 0,
      initialValue = 0,
      domain = [0, 100],
      range: range2 = [0, 360],
      // degrees
      startAngle: startAngleProp,
      endAngle: endAngleProp,
      innerRadius: innerRadiusProp,
      outerRadius: outerRadiusProp,
      cornerRadius = 0,
      padAngle = 0,
      trackStartAngle: trackStartAngleProp,
      trackEndAngle: trackEndAngleProp,
      trackInnerRadius: trackInnerRadiusProp,
      trackOuterRadius: trackOuterRadiusProp,
      trackCornerRadius: trackCornerRadiusProp,
      trackPadAngle: trackPadAngleProp,
      fill,
      fillOpacity,
      stroke = "none",
      strokeWidth,
      opacity,
      data,
      offset = 0,
      onpointerenter = () => {
      },
      onpointermove = () => {
      },
      onpointerleave: onpointerleave2 = () => {
      },
      ontouchmove = () => {
      },
      tooltipContext,
      track = false,
      children,
      class: className,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    let trackRef = void 0;
    const ctx = getChartContext();
    const endAngle = endAngleProp ?? degreesToRadians(ctx.xRange ? max(ctx.xRange) : max(range2));
    const motionEndAngle = createMotion(initialValue, () => value, motion);
    const scale = scaleLinear().domain(domain).range(range2);
    function getOuterRadius(outerRadius2, chartRadius) {
      if (!outerRadius2) {
        return chartRadius;
      } else if (outerRadius2 > 1) {
        return outerRadius2;
      } else if (outerRadius2 > 0) {
        return chartRadius * outerRadius2;
      } else if (outerRadius2 < 0) {
        return chartRadius + outerRadius2;
      } else {
        return outerRadius2;
      }
    }
    const outerRadius = getOuterRadius(outerRadiusProp, (Math.min(ctx.xRange[1], ctx.yRange[0]) ?? 0) / 2);
    const trackOuterRadius = trackOuterRadiusProp ? getOuterRadius(trackOuterRadiusProp, (Math.min(ctx.xRange[1], ctx.yRange[0]) ?? 0) / 2) : outerRadius;
    function getInnerRadius(innerRadius2, outerRadius2) {
      if (innerRadius2 == null) {
        return Math.min(...ctx.yRange);
      } else if (innerRadius2 > 1) {
        return innerRadius2;
      } else if (innerRadius2 > 0) {
        return outerRadius2 * innerRadius2;
      } else if (innerRadius2 < 0) {
        return outerRadius2 + innerRadius2;
      } else {
        return innerRadius2;
      }
    }
    const innerRadius = getInnerRadius(innerRadiusProp, outerRadius);
    const trackInnerRadius = trackInnerRadiusProp ? getInnerRadius(trackInnerRadiusProp, trackOuterRadius) : innerRadius;
    const startAngle = startAngleProp ?? degreesToRadians(range2[0]);
    const trackStartAngle = trackStartAngleProp ?? startAngleProp ?? degreesToRadians(range2[0]);
    const trackEndAngle = trackEndAngleProp ?? endAngleProp ?? degreesToRadians(range2[1]);
    const trackCornerRadius = trackCornerRadiusProp ?? cornerRadius;
    const trackPadAngle = trackPadAngleProp ?? padAngle;
    const arcEndAngle = endAngleProp ?? degreesToRadians(scale(motionEndAngle.current));
    const arc$1 = arc().innerRadius(innerRadius).outerRadius(outerRadius).startAngle(startAngle).endAngle(arcEndAngle).cornerRadius(cornerRadius).padAngle(padAngle);
    const trackArc = arc().innerRadius(trackInnerRadius).outerRadius(trackOuterRadius).startAngle(trackStartAngle).endAngle(trackEndAngle).cornerRadius(trackCornerRadius).padAngle(trackPadAngle);
    const angle = ((startAngle ?? 0) + (endAngle ?? 0)) / 2;
    const xOffset = Math.sin(angle) * offset;
    const yOffset = -Math.cos(angle) * offset;
    const trackArcCentroid = (() => {
      const centroid = trackArc.centroid();
      return [centroid[0] + xOffset, centroid[1] + yOffset];
    })();
    const boundingBox = trackRef ? trackRef.getBBox() : {};
    const onPointerEnter = (e) => {
      onpointerenter?.(e);
      tooltipContext?.show(e, data);
    };
    const onPointerMove = (e) => {
      onpointermove?.(e);
      tooltipContext?.show(e, data);
    };
    const onPointerLeave = (e) => {
      onpointerleave2?.(e);
      tooltipContext?.hide();
    };
    function getTrackTextProps(position, opts = {}) {
      return createArcTextProps(
        {
          startAngle: () => trackStartAngle,
          endAngle: () => trackEndAngle,
          outerRadius: () => trackOuterRadius + (opts.outerPadding ? opts.outerPadding : 0),
          innerRadius: () => trackInnerRadius,
          cornerRadius: () => trackCornerRadius,
          centroid: () => trackArcCentroid
        },
        opts,
        position
      ).current;
    }
    function getArcTextProps(position, opts = {}) {
      return createArcTextProps(
        {
          startAngle: () => startAngle,
          endAngle: () => arcEndAngle,
          outerRadius: () => outerRadius + (opts.outerPadding ? opts.outerPadding : 0),
          innerRadius: () => innerRadius,
          cornerRadius: () => cornerRadius,
          centroid: () => trackArcCentroid
        },
        opts,
        position
      ).current;
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (track) {
        $$renderer3.push("<!--[-->");
        Spline($$renderer3, spread_props([
          { pathData: trackArc(), stroke: "none" },
          extractLayerProps(track, "lc-arc-track"),
          {
            get pathRef() {
              return trackRef;
            },
            set pathRef($$value) {
              trackRef = $$value;
              $$settled = false;
            }
          }
        ]));
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> `);
      Spline($$renderer3, spread_props([
        {
          pathData: arc$1(),
          transform: `translate(${stringify(xOffset)}, ${stringify(yOffset)})`,
          fill,
          fillOpacity,
          stroke,
          "stroke-width": strokeWidth,
          opacity
        },
        restProps,
        {
          class: cls("lc-arc-line", className),
          onpointerenter: onPointerEnter,
          onpointermove: onPointerMove,
          onpointerleave: onPointerLeave,
          ontouchmove: (e) => {
            ontouchmove?.(e);
            if (!tooltipContext) return;
            e.preventDefault();
          },
          get pathRef() {
            return ref;
          },
          set pathRef($$value) {
            ref = $$value;
            $$settled = false;
          }
        }
      ]));
      $$renderer3.push(`<!----> `);
      children?.($$renderer3, {
        centroid: trackArcCentroid,
        boundingBox,
        value: motionEndAngle.current,
        getTrackTextProps,
        getArcTextProps
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp, trackRef: trackRefProp });
  });
}
function Html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      zIndex = 0,
      pointerEvents = true,
      role,
      "aria-label": label,
      "aria-labelledby": labelledBy,
      "aria-describedby": describedBy,
      center = false,
      ignoreTransform = false,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    const roleVal = role || (label || labelledBy || describedBy ? "figure" : void 0);
    const ctx = getChartContext();
    const transformCtx = getTransformContext();
    const transform = (() => {
      if (transformCtx.mode === "canvas" && !ignoreTransform) {
        return `translate(${transformCtx.translate.x}px,${transformCtx.translate.y}px) scale(${transformCtx.scale})`;
      } else if (center) {
        return `translate(${center === "x" || center === true ? ctx.width / 2 : 0}px, ${center === "y" || center === true ? ctx.height / 2 : 0}px)`;
      }
    })();
    setRenderContext("html");
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(["lc-layout-html", className]),
        role: roleVal,
        "aria-label": label,
        "aria-labelledby": labelledBy,
        "aria-describedby": describedBy,
        ...restProps
      },
      "svelte-3aqz3p",
      { disablePointerEvents: pointerEvents === false },
      {
        transform,
        "transform-origin": "top left",
        "z-index": zIndex,
        top: `${stringify(ctx.padding.top)}px`,
        bottom: `${stringify(ctx.padding.bottom)}px`,
        left: `${stringify(ctx.padding.left)}px`,
        right: `${stringify(ctx.padding.right)}px`
      }
    )}>`);
    children?.($$renderer2, { ref });
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function Layer($$renderer, $$props) {
  let { type, children, $$slots, $$events, ...restProps } = $$props;
  if (type === "canvas") {
    $$renderer.push("<!--[-->");
    Canvas($$renderer, spread_props([
      restProps,
      {
        children: ($$renderer2) => {
          children?.($$renderer2);
          $$renderer2.push(`<!---->`);
        },
        $$slots: { default: true }
      }
    ]));
  } else {
    $$renderer.push("<!--[!-->");
    if (type === "svg") {
      $$renderer.push("<!--[-->");
      Svg($$renderer, spread_props([
        restProps,
        {
          children: ($$renderer2) => {
            children?.($$renderer2);
            $$renderer2.push(`<!---->`);
          },
          $$slots: { default: true }
        }
      ]));
    } else {
      $$renderer.push("<!--[!-->");
      if (type === "html") {
        $$renderer.push("<!--[-->");
        Html($$renderer, spread_props([
          restProps,
          {
            children: ($$renderer2) => {
              children?.($$renderer2);
              $$renderer2.push(`<!---->`);
            },
            $$slots: { default: true }
          }
        ]));
      } else {
        $$renderer.push("<!--[!-->");
      }
      $$renderer.push(`<!--]-->`);
    }
    $$renderer.push(`<!--]-->`);
  }
  $$renderer.push(`<!--]-->`);
}
function ColorRamp($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      interpolator,
      steps = 10,
      height = "20px",
      width = "100%",
      ref: refProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let href = "";
    $$renderer2.push(`<image${attributes(
      {
        href,
        preserveAspectRatio: "none",
        height,
        width,
        ...extractLayerProps(restProps, "lc-color-ramp")
      },
      void 0,
      void 0,
      void 0,
      3
    )}></image>`);
    bind_props($$props, { ref: refProp });
  });
}
function Legend($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      scale: scaleProp,
      title = "",
      width = 320,
      height = 10,
      ticks = width / 64,
      tickFormat: tickFormatProp,
      tickValues: tickValuesProp,
      tickFontSize = 10,
      tickLength: tickLengthProp = 4,
      placement,
      orientation = "horizontal",
      onclick,
      onpointerenter,
      onpointerleave: onpointerleave2,
      variant = "ramp",
      selected = [],
      classes = {},
      ref: refProp = void 0,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const scale = scaleProp ?? ctx.cScale;
    const scaleConfig = (() => {
      if (!scale) {
        return {
          xScale: void 0,
          interpolator: void 0,
          swatches: void 0,
          tickLabelOffset: 0,
          tickLine: true,
          tickLength: tickLengthProp,
          tickFormat: tickFormatProp,
          tickValues: tickValuesProp
        };
      } else if (scale.interpolate) {
        const n = Math.min(scale.domain().length, scale.range().length);
        const xScale = scale.copy().rangeRound?.(quantize(interpolate(0, width), n));
        const interpolator = scale.copy().domain(quantize(interpolate(0, 1), n));
        const _tickFormat = tickFormatProp ?? xScale?.tickFormat?.();
        return {
          xScale,
          interpolator,
          tickFormat: _tickFormat,
          tickLabelOffset: 0,
          tickLine: true,
          tickValues: tickValuesProp,
          tickLength: tickLengthProp,
          swatches: void 0
        };
      } else if (scale.interpolator) {
        const xScale = Object.assign(scale.copy().interpolator(interpolateRound(0, width)), {
          range() {
            return [0, width];
          }
        });
        const interpolator = scale.interpolator();
        let tickValues = tickValuesProp;
        if (!xScale.ticks) {
          if (tickValues === void 0) {
            const n = Math.round(ticks + 1);
            tickValues = range(n).map((i) => quantile(scale.domain(), i / (n - 1)));
          }
        }
        const tickFormat = tickFormatProp ?? xScale.tickFormat?.();
        return {
          interpolator,
          tickValues,
          tickFormat,
          swatches: void 0,
          tickLabelOffset: 0,
          tickLine: true,
          tickLength: tickLengthProp,
          xScale
        };
      } else if (scale.invertExtent) {
        const thresholds = scale.thresholds ? scale.thresholds() : (
          // scaleQuantize
          scale.quantiles ? scale.quantiles() : (
            // scaleQuantile
            scale.domain()
          )
        );
        const xScale = scaleLinear().domain([-1, scale.range().length - 1]).rangeRound([0, width]);
        const swatches = scale.range().map((d, i) => {
          return {
            x: xScale(i - 1),
            y: 0,
            width: xScale(i) - xScale(i - 1),
            height,
            fill: d
          };
        });
        const tickValues = range(thresholds.length);
        const tickFormat = (i) => {
          const value = thresholds[i];
          return tickFormatProp ? format(value, tickFormatProp) : value;
        };
        return {
          xScale,
          swatches,
          tickValues,
          tickFormat,
          tickLabelOffset: 0,
          tickLine: true,
          tickLength: tickLengthProp,
          interpolator: void 0
        };
      } else {
        const xScale = scaleBand().domain(scale.domain()).rangeRound([0, width]);
        const swatches = scale.domain().map((d) => {
          return {
            x: xScale(d),
            y: 0,
            width: Math.max(0, xScale.bandwidth() - 1),
            height,
            fill: scale(d)
          };
        });
        const tickValues = scale.domain();
        const tickLabelOffset = xScale.bandwidth() / 2;
        const tickLine = false;
        const tickLength = 0;
        return {
          xScale,
          tickFormat: tickFormatProp,
          tickLabelOffset,
          tickLine,
          tickLength,
          tickValues,
          swatches,
          interpolator: void 0
        };
      }
    })();
    $$renderer2.push(`<div${attributes(
      {
        ...restProps,
        "data-placement": placement,
        class: clsx(cls("lc-legend-container", className, classes.root))
      },
      "svelte-1odwfni"
    )}><div${attr_class(clsx(cls("lc-legend-title", classes.title)), "svelte-1odwfni")}>${escape_html(title)}</div> `);
    if (children) {
      $$renderer2.push("<!--[-->");
      children($$renderer2, {
        values: scaleConfig.tickValues ?? scaleConfig.xScale?.ticks?.(ticks) ?? [],
        scale
      });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (variant === "ramp") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<svg${attr("width", width)}${attr("height", height + tickLengthProp + tickFontSize)}${attr("viewBox", `0 0 ${stringify(width)} ${stringify(height + tickLengthProp + tickFontSize)}`)}${attr_class(clsx(cls("lc-legend-ramp-svg")), "svelte-1odwfni")}><g class="lc-legend-ramp-g">`);
        if (scaleConfig.interpolator) {
          $$renderer2.push("<!--[-->");
          ColorRamp($$renderer2, {
            width,
            height,
            interpolator: scaleConfig.interpolator,
            class: "lc-legend-color-ramp"
          });
        } else {
          $$renderer2.push("<!--[!-->");
          if (scaleConfig.swatches) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<!--[-->`);
            const each_array = ensure_array_like(scaleConfig.swatches);
            for (let i = 0, $$length = each_array.length; i < $$length; i++) {
              let swatch = each_array[i];
              $$renderer2.push(`<rect${attributes({ ...extractLayerProps(swatch, "lc-legend-ramp-swatch") }, "svelte-1odwfni", void 0, void 0, 3)}></rect>`);
            }
            $$renderer2.push(`<!--]-->`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></g><g class="lc-legend-tick-group"><!--[-->`);
        const each_array_1 = ensure_array_like(tickValuesProp ?? scaleConfig.xScale?.ticks?.(ticks) ?? []);
        for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
          let tick = each_array_1[i];
          $$renderer2.push(`<text text-anchor="middle"${attr("x", scaleConfig.xScale?.(tick) + scaleConfig.tickLabelOffset)}${attr("y", height + tickLengthProp + tickFontSize)}${attr_class(clsx(cls("lc-legend-tick-text", classes.label)), "svelte-1odwfni")}${attr_style("", { "font-size": tickFontSize })}>${escape_html(tickFormatProp ? format(tick, asAny(tickFormatProp)) : tick)}</text>`);
          if (scaleConfig.tickLine) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<line${attr("x1", scaleConfig.xScale?.(tick))}${attr("y1", 0)}${attr("x2", scaleConfig.xScale?.(tick))}${attr("y2", height + tickLengthProp)}${attr_class(clsx(cls("lc-legend-tick-line", classes.tick)), "svelte-1odwfni")}></line>`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></g></svg>`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (variant === "swatches") {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<div${attr_class(clsx(cls("lc-legend-swatch-group", classes.items)), "svelte-1odwfni")}${attr("data-orientation", orientation)}><!--[-->`);
          const each_array_2 = ensure_array_like(scaleConfig.tickValues ?? scaleConfig.xScale?.ticks?.(ticks) ?? []);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let tick = each_array_2[$$index_2];
            const color = scale?.(tick) ?? "";
            const item = { value: tick, color };
            $$renderer2.push(`<button${attr_class(clsx(cls("lc-legend-swatch-button", resolveMaybeFn(classes?.item, item))), "svelte-1odwfni")}${attr_style("", {
              opacity: selected.length === 0 || selected.includes(tick) ? 1 : 0.3
            })}><div${attr_class(clsx(cls("lc-legend-swatch", classes.swatch)), "svelte-1odwfni")}${attr_style("", { "background-color": color })}></div> <div${attr_class(clsx(cls("lc-legend-swatch-label", classes.label)), "svelte-1odwfni")}>${escape_html(tickFormatProp ? format(tick, asAny(tickFormatProp)) : tick)}</div></button>`);
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function TooltipHeader($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      colorRef: colorRefProp = void 0,
      value,
      format: format$1,
      color,
      classes = { root: "", color: "" },
      props = { root: {}, color: {} },
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(cls("lc-tooltip-header", classes.root, props.root?.class, className)),
        ...restProps
      },
      "svelte-1d44xgt"
    )}>`);
    if (color) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div${attr_class(clsx(cls("lc-tooltip-header-color", classes.color)), "svelte-1d44xgt")}${attr_style("", { "--color": color })}></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (children) {
      $$renderer2.push("<!--[-->");
      children?.($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`${escape_html(format$1 ? format(value, asAny(format$1)) : value)}`);
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { ref: refProp, colorRef: colorRefProp });
  });
}
function TooltipItem($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      labelRef: labelRefProp = void 0,
      valueRef: valueRefProp = void 0,
      colorRef: colorRefProp = void 0,
      label,
      value,
      format: format$1,
      valueAlign = "left",
      color,
      classes = { root: "", label: "", value: "", color: "" },
      props = { root: {}, label: {}, value: {}, color: {} },
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        ...props.root,
        class: clsx(cls("lc-tooltip-item-root", classes.root, className, props.root?.class)),
        ...restProps
      },
      "svelte-ytd3mj"
    )}><div${attributes(
      {
        ...props.label,
        class: clsx(cls("lc-tooltip-item-label", "label", classes.label, props.label?.class))
      },
      "svelte-ytd3mj"
    )}>`);
    if (color) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div${attributes(
        {
          ...props.color,
          class: clsx(cls("lc-tooltip-item-color", "color", classes.color, props.color?.class))
        },
        "svelte-ytd3mj",
        void 0,
        { "--color": color }
      )}></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (typeof label === "function") {
      $$renderer2.push("<!--[-->");
      label($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`${escape_html(label)}`);
    }
    $$renderer2.push(`<!--]--></div> <div${attributes(
      {
        ...props.value,
        class: clsx(cls("lc-tooltip-item-value", "value", classes.value, props.value?.class)),
        "data-align": valueAlign
      },
      "svelte-ytd3mj"
    )}>`);
    if (children) {
      $$renderer2.push("<!--[-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`${escape_html(format$1 ? format(value, asAny(format$1)) : value)}`);
    }
    $$renderer2.push(`<!--]--></div></div>`);
    bind_props($$props, {
      ref: refProp,
      labelRef: labelRefProp,
      valueRef: valueRefProp,
      colorRef: colorRefProp
    });
  });
}
function TooltipList($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(cls("lc-tooltip-list", className)),
        ...restProps
      },
      "svelte-10s3jfe"
    )}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function TooltipSeparator($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(cls("lc-tooltip-separator", className)),
        ...restProps
      },
      "svelte-rriep1"
    )}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function Tooltip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      anchor = "top-left",
      classes = {},
      contained = "container",
      motion = "spring",
      pointerEvents = false,
      variant = "default",
      x = "pointer",
      xOffset = x === "pointer" ? 10 : 0,
      y = "pointer",
      yOffset = y === "pointer" ? 10 : 0,
      children,
      rootRef: rootRefProp = void 0,
      props = { root: {}, container: {}, content: {} },
      class: className
    } = $$props;
    getChartContext();
    const tooltipCtx = getTooltipContext();
    let tooltipWidth = null;
    const positions = (() => {
      if (!tooltipCtx.data || tooltipWidth === null) {
        return { x: null, y: null };
      }
    })();
    const motionX = createMotion(null, () => positions.x, motion);
    const motionY = createMotion(null, () => positions.y, motion);
    if (tooltipCtx.data) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div${attributes(
        {
          ...props.root,
          class: clsx(cls("lc-tooltip-root", classes.root, props.root?.class))
        },
        "svelte-crp5m6",
        { disablePointerEvents: pointerEvents === false },
        {
          top: `${stringify(motionY.current)}px`,
          left: `${stringify(motionX.current)}px`
        }
      )}><div${attributes(
        {
          ...props.container,
          class: clsx(cls("lc-tooltip-container", classes.container, props.container?.class, className)),
          "data-variant": variant
        },
        "svelte-crp5m6"
      )}>`);
      if (children) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<div${attributes(
          {
            ...props.content,
            class: clsx(cls("lc-tooltip-content", classes.content))
          },
          "svelte-crp5m6"
        )}>`);
        children($$renderer2, { data: tooltipCtx.data, payload: tooltipCtx.payload });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { rootRef: rootRefProp });
  });
}
class HighlightKey {
  current = null;
  set = (seriesKey) => {
    this.current = seriesKey;
  };
}
class SeriesState {
  #series = [];
  selectedKeys = new SelectionState();
  highlightKey = new HighlightKey();
  constructor(getSeries) {
    this.#series = getSeries();
  }
  get series() {
    return this.#series;
  }
  get isDefaultSeries() {
    return this.#series.length === 1 && this.#series[0].key === "default";
  }
  get visibleSeries() {
    return this.#series.filter((s) => this.isVisible(s.key));
  }
  /**
   * Check if series is visible
   */
  isVisible(seriesKey) {
    return this.selectedKeys.isEmpty() || this.selectedKeys.isSelected(seriesKey);
  }
  /**
   * Check if series is highlighted
   * Changing default to `true` is useful to determine if series should be faded
   */
  isHighlighted(seriesKey, defaultValue = false) {
    if (this.highlightKey.current === null) {
      return defaultValue;
    } else {
      return this.highlightKey.current === seriesKey;
    }
  }
  get allSeriesData() {
    return this.#series.flatMap((s) => s.data?.map((d) => ({ seriesKey: s.key, ...d }))).filter((d) => d);
  }
  get allSeriesColors() {
    return this.#series.map((s) => s.color).filter((c) => c != null);
  }
}
function createLegendProps(opts) {
  return {
    scale: opts.seriesState.isDefaultSeries ? void 0 : scaleOrdinal(opts.seriesState.series.map((s) => s.key), opts.seriesState.series.map((s) => s.color)),
    tickFormat: (key) => opts.seriesState.series.find((s) => s.key === key)?.label ?? key,
    placement: "bottom",
    variant: "swatches",
    selected: opts.seriesState.selectedKeys.current,
    onclick: (_, item) => opts.seriesState.selectedKeys.toggle(item.value),
    onpointerenter: (_, item) => opts.seriesState.highlightKey.current = item.value,
    onpointerleave: () => opts.seriesState.highlightKey.current = null,
    ...opts.props,
    classes: {
      item: (item) => {
        return cls(resolveMaybeFn(opts.props?.classes?.item, item));
      },
      ...opts.props?.classes
    }
  };
}
function Area($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    const renderCtx = getRenderContext();
    let {
      clipPath,
      curve,
      data,
      defined,
      fill,
      fillOpacity,
      line: line2 = false,
      opacity,
      pathData,
      stroke,
      strokeWidth,
      motion,
      x,
      y0,
      y1,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const xAccessor = x ? accessor(x) : ctx.x;
    const y0Accessor = y0 ? accessor(y0) : (d2) => min(ctx.yDomain);
    const y1Accessor = y1 ? accessor(y1) : ctx.y;
    const xOffset = isScaleBand(ctx.xScale) ? ctx.xScale.bandwidth() / 2 : 0;
    const yOffset = isScaleBand(ctx.yScale) ? ctx.yScale.bandwidth() / 2 : 0;
    const extractedTween = extractTweenConfig(motion);
    const tweenOptions = extractedTween ? {
      type: extractedTween.type,
      options: { interpolate: interpolatePath, ...extractedTween.options }
    } : void 0;
    function defaultPathData() {
      if (!tweenOptions) {
        return "";
      } else if (pathData) {
        return flattenPathData(pathData, Math.min(ctx.yScale(0), ctx.yRange[0]));
      } else if (ctx.config.x) {
        const path2 = ctx.radial ? areaRadial().angle((d2) => ctx.xScale(xAccessor(d2))).innerRadius(() => Math.min(ctx.yScale(0), ctx.yRange[0])).outerRadius(() => Math.min(ctx.yScale(0), ctx.yRange[0])) : area().x((d2) => ctx.xScale(xAccessor(d2)) + xOffset).y0(() => Math.min(ctx.yScale(0), ctx.yRange[0])).y1(() => Math.min(ctx.yScale(0), ctx.yRange[0]));
        path2.defined(defined ?? ((d2) => xAccessor(d2) != null && y1Accessor(d2) != null));
        if (curve) path2.curve(curve);
        return path2(data ?? ctx.data);
      }
    }
    const d = (() => {
      const _path = ctx.radial ? areaRadial().angle((d2) => ctx.xScale(xAccessor(d2))).innerRadius((d2) => ctx.yScale(y0Accessor(d2))).outerRadius((d2) => ctx.yScale(y1Accessor(d2))) : area().x((d2) => {
        const v = xAccessor(d2);
        return ctx.xScale(v) + xOffset;
      }).y0((d2) => {
        let value = max(ctx.yRange);
        if (y0) {
          value = ctx.yScale(y0Accessor(d2));
        } else if (Array.isArray(ctx.config.y) && ctx.config.y[0] === 0) {
          value = ctx.yScale(ctx.y(d2)[0]);
        }
        return value + yOffset;
      }).y1((d2) => {
        let value = max(ctx.yRange);
        if (y1) {
          value = ctx.yScale(y1Accessor(d2));
        } else if (Array.isArray(ctx.config.y) && ctx.config.y[1] === 1) {
          value = ctx.yScale(ctx.y(d2)[1]);
        } else {
          value = ctx.yScale(ctx.y(d2));
        }
        return value + yOffset;
      });
      _path.defined(defined ?? ((d2) => xAccessor(d2) != null && y1Accessor(d2) != null));
      if (curve) _path.curve(curve);
      return pathData ?? _path(data ?? ctx.data) ?? defaultPathData();
    })();
    const tweenState = createMotion(defaultPathData(), () => d, tweenOptions);
    createKey(() => fill);
    createKey(() => stroke);
    if (renderCtx === "canvas") {
      registerCanvasComponent({
        events: {
          click: restProps.onclick,
          pointerenter: restProps.onpointerenter,
          pointermove: restProps.onpointermove,
          pointerleave: restProps.onpointerleave
        }
      });
    }
    if (line2) {
      $$renderer2.push("<!--[-->");
      Spline($$renderer2, spread_props([
        { data, x, y: y1, curve, defined, motion },
        extractLayerProps(line2, "lc-area-line")
      ]));
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
    if (renderCtx === "svg") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<path${attributes(
        {
          d: tweenState.current,
          "clip-path": clipPath,
          fill,
          "fill-opacity": fillOpacity,
          stroke,
          "stroke-width": strokeWidth,
          opacity,
          ...extractLayerProps(restProps, "lc-area-path")
        },
        void 0,
        void 0,
        void 0,
        3
      )}></path>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Line($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      x1,
      initialX1 = x1,
      y1,
      initialY1 = y1,
      x2,
      initialX2 = x2,
      y2,
      initialY2 = y2,
      class: className,
      strokeWidth,
      opacity,
      fill,
      stroke,
      marker,
      markerEnd,
      markerStart,
      markerMid,
      motion,
      fillOpacity,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const markerStartId = markerStart || marker ? createId("marker-start", uid) : "";
    const markerMidId = markerMid || marker ? createId("marker-mid", uid) : "";
    const markerEndId = markerEnd || marker ? createId("marker-end", uid) : "";
    const motionX1 = createMotion(initialX1, () => x1, motion);
    const motionY1 = createMotion(initialY1, () => y1, motion);
    const motionX2 = createMotion(initialX2, () => x2, motion);
    const motionY2 = createMotion(initialY2, () => y2, motion);
    const renderCtx = getRenderContext();
    createKey(() => fill);
    createKey(() => stroke);
    if (renderCtx === "canvas") {
      registerCanvasComponent({
        events: {
          click: restProps.onclick,
          pointerenter: restProps.onpointerenter,
          pointermove: restProps.onpointermove,
          pointerleave: restProps.onpointerleave
        }
      });
    }
    if (renderCtx === "svg") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<line${attributes(
        {
          x1: motionX1.current,
          y1: motionY1.current,
          x2: motionX2.current,
          y2: motionY2.current,
          fill,
          stroke,
          "fill-opacity": fillOpacity,
          "stroke-width": strokeWidth,
          opacity,
          "marker-start": markerStartId ? `url(#${markerStartId})` : void 0,
          "marker-mid": markerMidId ? `url(#${markerMidId})` : void 0,
          "marker-end": markerEndId ? `url(#${markerEndId})` : void 0,
          class: clsx(cls("lc-line", className)),
          ...restProps
        },
        void 0,
        void 0,
        void 0,
        3
      )}></line>`);
      MarkerWrapper($$renderer2, { id: markerStartId, marker: markerStart ?? marker });
      $$renderer2.push(`<!---->`);
      MarkerWrapper($$renderer2, { id: markerMidId, marker: markerMid ?? marker });
      $$renderer2.push(`<!---->`);
      MarkerWrapper($$renderer2, { id: markerEndId, marker: markerEnd ?? marker });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "html") {
        $$renderer2.push("<!--[-->");
        const { angle, length } = pointsToAngleAndLength({ x: motionX1.current, y: motionY1.current }, { x: motionX2.current, y: motionY2.current });
        $$renderer2.push(`<div${attr_class(clsx(cls("lc-line", className)))}${attr_style(restProps.style, {
          position: "absolute",
          left: `${stringify(motionX1.current)}px`,
          top: `${stringify(motionY1.current)}px`,
          width: `${stringify(length)}px`,
          height: `${stringify(strokeWidth ?? 1)}px`,
          transform: `translateY(-50%) rotate(${stringify(angle)}deg)`,
          "transform-origin": "0 50%",
          opacity,
          "background-color": stroke
        })}></div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Rule($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      data: dataProp,
      x = false,
      xOffset = 0,
      y = false,
      yOffset = 0,
      stroke: strokeProp,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const data = chartDataArray(dataProp ?? ctx.data);
    const singleX = typeof x === "number" || x instanceof Date || x === true || x === "$left" || x === "$right" || isScaleBand(ctx.xScale) && ctx.xDomain.includes(x);
    const singleY = typeof y === "number" || y instanceof Date || y === true || y === "$bottom" || y === "$top" || isScaleBand(ctx.yScale) && ctx.yDomain.includes(y);
    const xRangeMinMax = extent(ctx.xRange);
    const yRangeMinMax = extent(ctx.yRange);
    const lines = (() => {
      const result = [];
      if (singleX) {
        const _x = x === true || x === "$left" ? xRangeMinMax[0] : x === "$right" ? xRangeMinMax[1] : ctx.xScale(x) + xOffset;
        result.push({
          x1: _x,
          y1: ctx.yRange[0] || 0,
          x2: _x,
          y2: ctx.yRange[1] || 0,
          axis: "x"
        });
      }
      if (singleY) {
        const _y = y === true || y === "$bottom" ? yRangeMinMax[1] : y === "$top" ? yRangeMinMax[0] : ctx.yScale(y) + yOffset;
        result.push({
          x1: ctx.xRange[0] || 0,
          y1: _y,
          x2: ctx.xRange[1] || 0,
          y2: _y,
          axis: "y"
        });
      }
      if (!singleX && !singleY) {
        const xAccessor = x !== false ? accessor(x) : ctx.x;
        const yAccessor = y !== false ? accessor(y) : ctx.y;
        const xBandOffset = isScaleBand(ctx.xScale) ? ctx.xScale.bandwidth() / 2 : 0;
        const yBandOffset = isScaleBand(ctx.yScale) ? ctx.yScale.bandwidth() / 2 : 0;
        for (const d of data) {
          const xValue = xAccessor(d);
          const yValue = yAccessor(d);
          const x1Value = Array.isArray(xValue) ? xValue[0] : isScaleNumeric(ctx.xScale) ? 0 : xValue;
          const x2Value = Array.isArray(xValue) ? xValue[1] : xValue;
          const y1Value = Array.isArray(yValue) ? yValue[0] : isScaleNumeric(ctx.yScale) ? 0 : yValue;
          const y2Value = Array.isArray(yValue) ? yValue[1] : yValue;
          result.push({
            x1: ctx.xScale(x1Value) + xBandOffset + xOffset,
            y1: ctx.yScale(y1Value) + yBandOffset + yOffset,
            x2: ctx.xScale(x2Value) + xBandOffset + xOffset,
            y2: ctx.yScale(y2Value) + yBandOffset + yOffset,
            axis: Array.isArray(yValue) || isScaleBand(ctx.xScale) ? "x" : "y",
            // TODO: what about single prop like lollipop?
            stroke: strokeProp ?? ctx.config.c ? ctx.cGet(d) : null
            // use color scale, if available
          });
        }
      }
      return result.filter((line2) => {
        return line2.x1 >= xRangeMinMax[0] && line2.x2 <= xRangeMinMax[1] && line2.y1 >= yRangeMinMax[0] && line2.y2 <= yRangeMinMax[1];
      });
    })();
    Group($$renderer2, {
      class: "lc-rule-g",
      children: ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(lines);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let line2 = each_array[$$index];
          const stroke = line2.stroke ?? strokeProp;
          if (ctx.radial) {
            $$renderer3.push("<!--[-->");
            if (line2.axis === "x") {
              $$renderer3.push("<!--[-->");
              const [x1, y1] = pointRadial(line2.x1, line2.y1);
              const [x2, y2] = pointRadial(line2.x2, line2.y2);
              Line($$renderer3, spread_props([
                restProps,
                {
                  x1,
                  y1,
                  x2,
                  y2,
                  stroke,
                  class: cls("lc-rule-x-radial-line", className)
                }
              ]));
            } else {
              $$renderer3.push("<!--[!-->");
              if (line2.axis === "y") {
                $$renderer3.push("<!--[-->");
                Circle($$renderer3, {
                  r: line2.y1,
                  stroke,
                  class: cls("lc-rule-y-radial-circle", className)
                });
              } else {
                $$renderer3.push("<!--[!-->");
              }
              $$renderer3.push(`<!--]-->`);
            }
            $$renderer3.push(`<!--]-->`);
          } else {
            $$renderer3.push("<!--[!-->");
            Line($$renderer3, spread_props([
              restProps,
              {
                x1: line2.x1,
                y1: line2.y1,
                x2: line2.x2,
                y2: line2.y2,
                stroke,
                class: cls(line2.axis === "x" ? "lc-rule-x-line" : "lc-rule-y-line", className)
              }
            ]));
          }
          $$renderer3.push(`<!--]-->`);
        }
        $$renderer3.push(`<!--]-->`);
      },
      $$slots: { default: true }
    });
  });
}
function getPathLength(pathRef) {
  return 0;
}
function Text($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      value,
      x = 0,
      initialX = x,
      y = 0,
      initialY = y,
      dx = 0,
      dy = 0,
      lineHeight = "1em",
      capHeight = "0.71em",
      width,
      scaleToFit = false,
      textAnchor = "start",
      verticalAnchor = "end",
      dominantBaseline = "auto",
      rotate,
      opacity = 1,
      strokeWidth = 0,
      stroke,
      fill,
      fillOpacity,
      motion,
      svgRef: svgRefProp = void 0,
      ref: refProp = void 0,
      class: className,
      svgProps = {},
      truncate = false,
      path: path2,
      pathId = createId("text-path", uid),
      startOffset = "0%",
      transform: transformProp,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const renderCtx = getRenderContext();
    let style = void 0;
    const resolvedWidth = path2 ? getPathLength() : width;
    const defaultTruncateOptions = {
      maxChars: void 0,
      position: "end",
      maxWidth: resolvedWidth
    };
    const truncateConfig = (() => {
      if (typeof truncate === "boolean") {
        if (truncate) return defaultTruncateOptions;
        return false;
      }
      return { ...defaultTruncateOptions, ...truncate };
    })();
    const rawText = value != null ? value.toString().replace(/\\n/g, "\n") : "";
    const textValue = (() => {
      if (!truncateConfig) return rawText;
      return truncateText(rawText, truncateConfig);
    })();
    const spaceWidth = getStringWidth(" ", style) || 0;
    const wordsByLines = (() => {
      const lines = textValue.split("\n");
      return lines.flatMap((line2) => {
        const words = line2.split(/(?:(?!\u00A0+)\s+)/);
        if (width == null) {
          return [{ words }];
        } else {
          return words.reduce(
            (result, item) => {
              const currentLine = result[result.length - 1];
              const itemWidth = getStringWidth(item, style) || 0;
              if (currentLine && (width == null || scaleToFit || (currentLine.width || 0) + itemWidth + spaceWidth < width)) {
                currentLine.words.push(item);
                currentLine.width = currentLine.width || 0;
                currentLine.width += itemWidth + spaceWidth;
              } else {
                const newLine = { words: [item], width: itemWidth };
                result.push(newLine);
              }
              return result;
            },
            []
          );
        }
      });
    })();
    const lineCount = wordsByLines.length;
    function getPixelValue(cssValue) {
      if (typeof cssValue === "number") return cssValue;
      const result = cssValue.match(/([\d.]+)(\D+)/);
      const number = Number(result?.[1]);
      switch (result?.[2]) {
        case "px":
          return number;
        case "em":
        case "rem":
          return number * 16;
        default:
          return 0;
      }
    }
    const startDy = (() => {
      if (verticalAnchor === "start") {
        return getPixelValue(lineHeight);
      } else if (verticalAnchor === "middle") {
        return (lineCount - 1) / 2 * -getPixelValue(lineHeight) + getPixelValue(capHeight) / 2;
      } else {
        return (lineCount - 1) * -getPixelValue(lineHeight) - getPixelValue(capHeight) / 2;
      }
    })();
    const scaleTransform = (() => {
      if (scaleToFit && lineCount > 0 && typeof x == "number" && typeof y == "number" && typeof width == "number") {
        const lineWidth = wordsByLines[0].width || 1;
        const sx = width / lineWidth;
        const sy = sx;
        const originX = x - sx * x;
        const originY = y - sy * y;
        return `matrix(${sx}, 0, 0, ${sy}, ${originX}, ${originY})`;
      } else {
        return "";
      }
    })();
    const rotateTransform = rotate ? `rotate(${rotate}, ${x}, ${y})` : "";
    const transform = transformProp ?? `${scaleTransform} ${rotateTransform}`;
    function isValidXOrY(xOrY) {
      return (
        // number that is not NaN or Infinity
        typeof xOrY === "number" && Number.isFinite(xOrY) || // for percentage
        typeof xOrY === "string"
      );
    }
    const motionX = createMotion(initialX, () => x, motion);
    const motionY = createMotion(initialY, () => y, motion);
    createKey(() => fill);
    createKey(() => stroke);
    if (renderCtx === "canvas") {
      registerCanvasComponent();
    }
    if (renderCtx === "svg") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<svg${attributes(
        {
          x: dx,
          y: dy,
          ...svgProps,
          class: clsx(["lc-text-svg", svgProps?.class])
        },
        void 0,
        void 0,
        void 0,
        3
      )}>`);
      if (path2) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<defs><!---->`);
        {
          $$renderer2.push(`<path${attr("id", pathId)}${attr("d", path2)}></path>`);
        }
        $$renderer2.push(`<!----></defs><text${attributes(
          {
            dy,
            ...restProps,
            fill,
            "fill-opacity": fillOpacity,
            stroke,
            "stroke-width": strokeWidth,
            opacity,
            transform: transformProp,
            class: clsx(["lc-text", className])
          },
          void 0,
          void 0,
          void 0,
          3
        )}><textPath${attr_style(`text-anchor: ${stringify(textAnchor)};`)}${attr("dominant-baseline", dominantBaseline)}${attr("href", `#${stringify(pathId)}`)}${attr("startOffset", startOffset)} class="lc-text-path">${escape_html(wordsByLines.map((line2) => line2.words.join(" ")).join())}</textPath></text>`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (isValidXOrY(x) && isValidXOrY(y)) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<text${attributes(
            {
              x: motionX.current,
              y: motionY.current,
              transform,
              "text-anchor": textAnchor,
              "dominant-baseline": dominantBaseline,
              ...restProps,
              fill,
              "fill-opacity": fillOpacity,
              stroke,
              "stroke-width": strokeWidth,
              opacity,
              class: clsx(["lc-text", className])
            },
            void 0,
            void 0,
            void 0,
            3
          )}><!--[-->`);
          const each_array = ensure_array_like(wordsByLines);
          for (let index = 0, $$length = each_array.length; index < $$length; index++) {
            let line2 = each_array[index];
            $$renderer2.push(`<tspan${attr("x", motionX.current)}${attr("dy", index === 0 ? startDy : getPixelValue(lineHeight))} class="lc-text-tspan">${escape_html(line2.words.join(" "))}</tspan>`);
          }
          $$renderer2.push(`<!--]--></text>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></svg>`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "html") {
        $$renderer2.push("<!--[-->");
        const translateX = textAnchor === "middle" ? "-50%" : textAnchor === "end" ? "-100%" : "0%";
        const translateY = verticalAnchor === "middle" ? "-50%" : verticalAnchor === "end" ? "-100%" : "0%";
        $$renderer2.push(`<div${attr_class(clsx(["lc-text", className]))}${attr_style("", {
          position: "absolute",
          left: `${stringify(dx + motionX.current)}px`,
          top: `${stringify(dy + motionY.current)}px`,
          transform: `translate(${stringify(translateX)}, ${stringify(translateY)}) rotate(${stringify(rotate ?? 0)}deg)`,
          "transform-origin": `${stringify(verticalAnchor === "middle" ? "center" : verticalAnchor === "end" ? "bottom" : "top")} ${stringify(textAnchor === "middle" ? "center" : textAnchor === "end" ? "right" : "left")}`
        })}>${escape_html(textValue)}</div>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { svgRef: svgRefProp, ref: refProp });
  });
}
function getDurationFormat(duration, options = {
  multiline: false
}) {
  const { multiline = false, placement = "bottom" } = options;
  return function(date, i) {
    let result = "";
    if (+duration >= +new Duration({ duration: { years: 1 } })) {
      result = format(date, "year");
    } else if (+duration >= +new Duration({ duration: { days: 28 } })) {
      const isFirst = i === 0 || +timeYear.floor(date) === +date;
      if (multiline) {
        result = [format(date, "month", { variant: "short" }), isFirst && format(date, "year")];
      } else {
        result = format(date, "month", { variant: "short" }) + (isFirst ? ` '${format(date, "year", { variant: "short" })}` : "");
      }
    } else if (+duration >= +new Duration({ duration: { days: 1 } })) {
      const isFirst = i === 0 || date.getDate() <= duration.days;
      if (multiline) {
        result = [
          format(date, "custom", { custom: DateToken.DayOfMonth_numeric }),
          isFirst && format(date, "month", { variant: "short" })
        ];
      } else {
        result = format(date, "day", { variant: "short" });
      }
    } else if (+duration >= +new Duration({ duration: { hours: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date) === +date;
      if (multiline) {
        result = [
          format(date, "custom", { custom: DateToken.Hour_numeric }),
          isFirst && format(date, "day", { variant: "short" })
        ];
      } else {
        result = isFirst ? format(date, "day", { variant: "short" }) : format(date, "custom", { custom: DateToken.Hour_numeric });
      }
    } else if (+duration >= +new Duration({ duration: { minutes: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date) === +date;
      if (multiline) {
        result = [
          format(date, "time", { variant: "short" }),
          isFirst && format(date, "day", { variant: "short" })
        ];
      } else {
        result = format(date, "time", { variant: "short" });
      }
    } else if (+duration >= +new Duration({ duration: { seconds: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date) === +date;
      result = [
        format(date, "time"),
        multiline && isFirst && format(date, "day", { variant: "short" })
      ];
    } else if (+duration >= +new Duration({ duration: { milliseconds: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date) === +date;
      result = [
        format(date, "custom", {
          custom: [
            DateToken.Hour_2Digit,
            DateToken.Minute_2Digit,
            DateToken.Second_2Digit,
            DateToken.MiliSecond_3,
            DateToken.Hour_woAMPM
          ]
        }),
        multiline && isFirst && format(date, "day", { variant: "short" })
      ];
    } else {
      result = date.toString();
    }
    if (Array.isArray(result)) {
      switch (placement) {
        case "top":
          return result.filter(Boolean).reverse().join("\n");
        case "bottom":
          return result.filter(Boolean).join("\n");
        case "left":
          return result.filter(Boolean).reverse().join(" ");
        case "right":
          return result.filter(Boolean).join(" ");
        default:
          return result.filter(Boolean).join("\n");
      }
    } else {
      return result;
    }
  };
}
function autoTickVals(scale, ticks, count) {
  if (Array.isArray(ticks))
    return ticks;
  if (typeof ticks === "function")
    return ticks(scale) ?? [];
  if (isLiteralObject(ticks) && "interval" in ticks) {
    if (ticks.interval === null || !("ticks" in scale) || typeof scale.ticks !== "function") {
      return [];
    }
    return scale.ticks(ticks.interval);
  }
  if (isScaleBand(scale)) {
    return ticks && typeof ticks === "number" ? scale.domain().filter((_, i) => i % ticks === 0) : scale.domain();
  }
  if (scale.ticks && typeof scale.ticks === "function") {
    return scale.ticks(count ?? (typeof ticks === "number" ? ticks : void 0));
  }
  return [];
}
function autoTickFormat(options) {
  const { scale, ticks, count, formatType, multiline, placement } = options;
  if (formatType) {
    return (tick) => format(tick, formatType);
  }
  if (isScaleTime(scale) && count) {
    if (isLiteralObject(ticks) && "interval" in ticks && ticks.interval != null) {
      const start = ticks.interval.floor(/* @__PURE__ */ new Date());
      const end = ticks.interval.ceil(/* @__PURE__ */ new Date());
      return getDurationFormat(new Duration({ start, end }), { multiline, placement });
    } else {
      const [start, end] = timeTicks(scale.domain()[0], scale.domain()[1], count);
      return getDurationFormat(new Duration({ start, end }), { multiline, placement });
    }
  }
  if (scale.tickFormat) {
    return scale.tickFormat(count);
  }
  return (tick) => `${tick}`;
}
function Axis($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      placement,
      label = "",
      labelPlacement = "middle",
      labelProps,
      rule = false,
      grid = false,
      ticks,
      tickSpacing = ["top", "bottom", "angle"].includes(placement) ? 80 : ["left", "right", "radius"].includes(placement) ? 50 : void 0,
      tickMultiline = false,
      tickLength = 4,
      tickMarks = true,
      format: format2,
      tickLabelProps,
      motion,
      transitionIn,
      transitionInParams,
      scale: scaleProp,
      classes = {},
      class: className,
      tickLabel,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const orientation = placement === "angle" ? "angle" : placement === "radius" ? "radius" : ["top", "bottom"].includes(placement) ? "horizontal" : "vertical";
    const scale = scaleProp ?? (["horizontal", "angle"].includes(orientation) ? ctx.xScale : ctx.yScale);
    const interval = ["horizontal", "angle"].includes(orientation) ? ctx.xInterval : ctx.yInterval;
    const xRangeMinMax = extent(ctx.xRange);
    const yRangeMinMax = extent(ctx.yRange);
    const ctxSize = orientation === "vertical" ? ctx.height : orientation === "horizontal" ? ctx.width : orientation === "radius" ? ctx.height / 2 : orientation === "angle" ? ctx.width : null;
    const tickCount = typeof ticks === "number" ? ticks : tickSpacing && ctxSize ? Math.round(ctxSize / tickSpacing) : void 0;
    const tickVals = (() => {
      let tickVals2 = autoTickVals(scale, ticks, tickCount);
      if (interval != null) {
        tickVals2.pop();
      }
      const formatType = typeof format2 === "object" ? format2?.type : format2;
      if (formatType === "integer") {
        tickVals2 = tickVals2.filter(Number.isInteger);
      } else if (formatType === "year" || formatType === PeriodType.CalendarYear) {
        tickVals2 = tickVals2.filter((val) => +timeYear.floor(val) === +val);
      } else if (formatType === "month" || formatType === PeriodType.Month || formatType === PeriodType.MonthYear) {
        tickVals2 = tickVals2.filter((val) => val.getDate() < 7);
      } else if (formatType === "day" || formatType === PeriodType.Day) {
        tickVals2 = tickVals2.filter((val) => +timeDay.floor(val) === +val);
      } else if (formatType === "hour" || formatType === PeriodType.Hour) {
        tickVals2 = tickVals2.filter((val) => +timeHour.floor(val) === +val);
      } else if (formatType === "minute" || formatType === PeriodType.Minute) {
        tickVals2 = tickVals2.filter((val) => +timeMinute.floor(val) === +val);
      } else if (formatType === "second" || formatType === PeriodType.Second) {
        tickVals2 = tickVals2.filter((val) => +timeSecond.floor(val) === +val);
      } else if (formatType === "millisecond" || formatType === PeriodType.Millisecond) {
        tickVals2 = tickVals2.filter((val) => +timeMillisecond.floor(val) === +val);
      }
      return unique(tickVals2);
    })();
    const tickFormat = autoTickFormat({
      scale,
      ticks,
      count: tickCount,
      formatType: format2,
      multiline: tickMultiline,
      placement
    });
    function getCoords(tick) {
      switch (placement) {
        case "top":
        case "bottom":
          return {
            x: scale(tick) + (isScaleBand(scale) ? scale.bandwidth() / 2 : ctx.xInterval ? (scale(ctx.xInterval.offset(tick)) - scale(tick)) / 2 : (
              // offset 1/2 width of time interval
              0
            )),
            y: placement === "top" ? yRangeMinMax[0] : yRangeMinMax[1]
          };
        case "left":
        case "right":
          return {
            x: placement === "left" ? xRangeMinMax[0] : xRangeMinMax[1],
            y: scale(tick) + (isScaleBand(scale) ? scale.bandwidth() / 2 : ctx.yInterval ? (scale(ctx.yInterval.offset(tick)) - scale(tick)) / 2 : (
              // offset 1/2 height of time interval
              0
            ))
          };
        case "angle":
          return { x: scale(tick), y: yRangeMinMax[1] };
        case "radius":
          return {
            x: xRangeMinMax[0],
            y: scale(tick) + (isScaleBand(scale) ? scale.bandwidth() / 2 : 0)
          };
      }
    }
    function getDefaultTickLabelProps(tick) {
      switch (placement) {
        case "top":
          return { textAnchor: "middle", verticalAnchor: "end", dy: -tickLength };
        case "bottom":
          return {
            textAnchor: "middle",
            verticalAnchor: "start",
            dy: tickLength
          };
        case "left":
          return { textAnchor: "end", verticalAnchor: "middle", dx: -tickLength };
        case "right":
          return {
            textAnchor: "start",
            verticalAnchor: "middle",
            dx: tickLength
          };
        case "angle":
          const xValue = scale(tick);
          return {
            textAnchor: xValue === 0 || Math.abs(xValue - Math.PI) < 0.01 || // ~180deg
            Math.abs(xValue - Math.PI * 2) < 0.01 ? (
              // ~360deg
              // ~360deg
              "middle"
            ) : xValue > Math.PI ? "end" : "start",
            verticalAnchor: "middle",
            dx: Math.sin(xValue) * tickLength,
            dy: -Math.cos(xValue) * (tickLength + 4)
            // manually adjusted until Text supports custom styles
          };
        case "radius":
          return { textAnchor: "middle", verticalAnchor: "middle", dx: 2 };
      }
    }
    const resolvedLabelX = (() => {
      if (placement === "left" || orientation === "horizontal" && labelPlacement === "start") {
        return -ctx.padding.left;
      } else if (placement === "right" || orientation === "horizontal" && labelPlacement === "end") {
        return ctx.width + ctx.padding.right;
      }
      return ctx.width / 2;
    })();
    const resolvedLabelY = (() => {
      if (placement === "top" || orientation === "vertical" && labelPlacement === "start") {
        return -ctx.padding.top;
      } else if (orientation === "vertical" && labelPlacement === "middle") {
        return ctx.height / 2;
      } else if (placement === "bottom" || labelPlacement === "end") {
        return ctx.height + ctx.padding.bottom;
      }
      return "0";
    })();
    const resolvedLabelTextAnchor = (() => {
      if (labelPlacement === "middle") {
        return "middle";
      } else if (placement === "right" || orientation === "horizontal" && labelPlacement === "end") {
        return "end";
      }
      return "start";
    })();
    const resolvedLabelVerticalAnchor = (() => {
      if (placement === "top" || orientation === "vertical" && labelPlacement === "start" || placement === "left" && labelPlacement === "middle") {
        return "start";
      }
      return "end";
    })();
    const resolvedLabelProps = {
      value: typeof label === "function" ? "" : label,
      x: resolvedLabelX,
      y: resolvedLabelY,
      textAnchor: resolvedLabelTextAnchor,
      verticalAnchor: resolvedLabelVerticalAnchor,
      rotate: orientation === "vertical" && labelPlacement === "middle" ? -90 : 0,
      // complement 10px text (until Text supports custom styles)
      capHeight: "7px",
      lineHeight: "11px",
      ...labelProps,
      class: cls("lc-axis-label", classes.label, labelProps?.class)
    };
    Group($$renderer2, spread_props([
      restProps,
      {
        "data-placement": placement,
        class: cls("lc-axis", `placement-${placement}`, classes.root, className),
        children: ($$renderer3) => {
          if (rule !== false) {
            $$renderer3.push("<!--[-->");
            Rule($$renderer3, spread_props([
              {
                x: placement === "left" ? "$left" : placement === "right" ? "$right" : placement === "angle",
                y: placement === "top" ? "$top" : placement === "bottom" ? "$bottom" : placement === "radius",
                motion
              },
              extractLayerProps(rule, "lc-axis-rule", classes.rule ?? "")
            ]));
          } else {
            $$renderer3.push("<!--[!-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (typeof label === "function") {
            $$renderer3.push("<!--[-->");
            label($$renderer3, { props: resolvedLabelProps });
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[!-->");
            if (label) {
              $$renderer3.push("<!--[-->");
              Text($$renderer3, spread_props([resolvedLabelProps]));
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]--> <!--[-->`);
          const each_array = ensure_array_like(tickVals);
          for (let index = 0, $$length = each_array.length; index < $$length; index++) {
            let tick = each_array[index];
            const tickCoords = getCoords(tick);
            const [radialTickCoordsX, radialTickCoordsY] = pointRadial(tickCoords.x, tickCoords.y);
            const [radialTickMarkCoordsX, radialTickMarkCoordsY] = pointRadial(tickCoords.x, tickCoords.y + tickLength);
            const resolvedTickLabelProps = {
              x: orientation === "angle" ? radialTickCoordsX : tickCoords.x,
              y: orientation === "angle" ? radialTickCoordsY : tickCoords.y,
              value: tickFormat(tick, index),
              ...getDefaultTickLabelProps(tick),
              motion,
              capHeight: "7px",
              lineHeight: "11px",
              ...tickLabelProps,
              class: cls("lc-axis-tick-label", classes.tickLabel, tickLabelProps?.class)
            };
            Group($$renderer3, {
              transitionIn,
              transitionInParams,
              class: "lc-axis-tick-group",
              children: ($$renderer4) => {
                if (grid !== false) {
                  $$renderer4.push("<!--[-->");
                  Rule($$renderer4, spread_props([
                    {
                      x: orientation === "horizontal" || orientation === "angle" ? tick : false,
                      y: orientation === "vertical" || orientation === "radius" ? tick : false,
                      motion
                    },
                    extractLayerProps(grid, "lc-axis-grid", classes.rule ?? "")
                  ]));
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]--> `);
                if (tickMarks) {
                  $$renderer4.push("<!--[-->");
                  const tickClasses = cls("lc-axis-tick", classes.tick);
                  if (orientation === "horizontal") {
                    $$renderer4.push("<!--[-->");
                    Line($$renderer4, {
                      x1: tickCoords.x,
                      y1: tickCoords.y,
                      x2: tickCoords.x,
                      y2: tickCoords.y + (placement === "top" ? -tickLength : tickLength),
                      motion,
                      class: tickClasses
                    });
                  } else {
                    $$renderer4.push("<!--[!-->");
                    if (orientation === "vertical") {
                      $$renderer4.push("<!--[-->");
                      Line($$renderer4, {
                        x1: tickCoords.x,
                        y1: tickCoords.y,
                        x2: tickCoords.x + (placement === "left" ? -tickLength : tickLength),
                        y2: tickCoords.y,
                        motion,
                        class: tickClasses
                      });
                    } else {
                      $$renderer4.push("<!--[!-->");
                      if (orientation === "angle") {
                        $$renderer4.push("<!--[-->");
                        Line($$renderer4, {
                          x1: radialTickCoordsX,
                          y1: radialTickCoordsY,
                          x2: radialTickMarkCoordsX,
                          y2: radialTickMarkCoordsY,
                          motion,
                          class: tickClasses
                        });
                      } else {
                        $$renderer4.push("<!--[!-->");
                      }
                      $$renderer4.push(`<!--]-->`);
                    }
                    $$renderer4.push(`<!--]-->`);
                  }
                  $$renderer4.push(`<!--]-->`);
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]--> `);
                if (tickLabel) {
                  $$renderer4.push("<!--[-->");
                  tickLabel($$renderer4, { props: resolvedTickLabelProps, index });
                  $$renderer4.push(`<!---->`);
                } else {
                  $$renderer4.push("<!--[!-->");
                  Text($$renderer4, spread_props([resolvedTickLabelProps]));
                }
                $$renderer4.push(`<!--]-->`);
              },
              $$slots: { default: true }
            });
          }
          $$renderer3.push(`<!--]-->`);
        },
        $$slots: { default: true }
      }
    ]));
  });
}
function Grid($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    let {
      x = false,
      y = false,
      xTicks,
      yTicks: yTicksProp,
      bandAlign = "center",
      radialY = "circle",
      motion,
      transitionIn: transitionInProp,
      transitionInParams = { easing: cubicIn },
      classes = {},
      class: className,
      ref: refProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    const yTicks = yTicksProp ?? (!isScaleBand(ctx.yScale) ? 4 : void 0);
    const tweenConfig = extractTweenConfig(motion);
    const transitionIn = transitionInProp ?? tweenConfig?.options ? fade : () => ({});
    const xTickVals = autoTickVals(ctx.xScale, xTicks);
    const yTickVals = autoTickVals(ctx.yScale, yTicks);
    const xBandOffset = isScaleBand(ctx.xScale) ? bandAlign === "between" ? -(ctx.xScale.padding() * ctx.xScale.step()) / 2 : (
      // before
      ctx.xScale.step() / 2 - ctx.xScale.padding() * ctx.xScale.step() / 2
    ) : (
      // center
      0
    );
    const yBandOffset = isScaleBand(ctx.yScale) ? bandAlign === "between" ? -(ctx.yScale.padding() * ctx.yScale.step()) / 2 : (
      // before
      ctx.yScale.step() / 2 - ctx.yScale.padding() * ctx.yScale.step() / 2
    ) : (
      // center
      0
    );
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Group($$renderer3, spread_props([
        { class: cls("lc-grid", classes.root, className) },
        restProps,
        {
          get ref() {
            return ref;
          },
          set ref($$value) {
            ref = $$value;
            $$settled = false;
          },
          children: ($$renderer4) => {
            if (x) {
              $$renderer4.push("<!--[-->");
              const splineProps = extractLayerProps(x, "lc-grid-x-line");
              Group($$renderer4, {
                transitionIn,
                transitionInParams,
                class: "lc-grid-x",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!--[-->`);
                  const each_array = ensure_array_like(xTickVals);
                  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                    let x2 = each_array[$$index];
                    if (ctx.radial) {
                      $$renderer5.push("<!--[-->");
                      const [x1, y1] = pointRadial(ctx.xScale(x2), ctx.yRange[0]);
                      const [x22, y2] = pointRadial(ctx.xScale(x2), ctx.yRange[1]);
                      Line($$renderer5, spread_props([
                        { x1, y1, x2: x22, y2, motion: tweenConfig },
                        splineProps,
                        {
                          class: cls("lc-grid-x-radial-line", classes.line, splineProps?.class)
                        }
                      ]));
                    } else {
                      $$renderer5.push("<!--[!-->");
                      Rule($$renderer5, spread_props([
                        { x: x2, xOffset: xBandOffset, motion },
                        splineProps,
                        {
                          class: cls("lc-grid-x-rule", classes.line, splineProps?.class)
                        }
                      ]));
                    }
                    $$renderer5.push(`<!--]-->`);
                  }
                  $$renderer5.push(`<!--]--> `);
                  if (isScaleBand(ctx.xScale) && bandAlign === "between" && !ctx.radial && xTickVals.length) {
                    $$renderer5.push("<!--[-->");
                    ctx.xScale(xTickVals[xTickVals.length - 1]) + ctx.xScale.step() + xBandOffset;
                    Rule($$renderer5, spread_props([
                      {
                        x: xTickVals[xTickVals.length - 1],
                        xOffset: ctx.xScale.step() + xBandOffset,
                        motion
                      },
                      splineProps,
                      {
                        class: cls("lc-grid-x-end-rule", classes.line, splineProps?.class)
                      }
                    ]));
                  } else {
                    $$renderer5.push("<!--[!-->");
                  }
                  $$renderer5.push(`<!--]-->`);
                },
                $$slots: { default: true }
              });
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]--> `);
            if (y) {
              $$renderer4.push("<!--[-->");
              const splineProps = extractLayerProps(y, "lc-grid-y-line");
              Group($$renderer4, {
                transitionIn,
                transitionInParams,
                class: "lc-grid-y",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!--[-->`);
                  const each_array_1 = ensure_array_like(yTickVals);
                  for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                    let y2 = each_array_1[$$index_1];
                    if (ctx.radial) {
                      $$renderer5.push("<!--[-->");
                      if (radialY === "circle") {
                        $$renderer5.push("<!--[-->");
                        Circle($$renderer5, spread_props([
                          { r: ctx.yScale(y2) + yBandOffset, motion },
                          splineProps,
                          {
                            class: cls("lc-grid-y-radial-circle", classes.line, splineProps?.class)
                          }
                        ]));
                      } else {
                        $$renderer5.push("<!--[!-->");
                        Spline($$renderer5, spread_props([
                          {
                            data: xTickVals.map((x2) => ({ x: x2, y: y2 })),
                            x: "x",
                            y: "y",
                            motion: tweenConfig,
                            curve: curveLinearClosed
                          },
                          splineProps,
                          {
                            class: cls("lc-grid-y-radial-line", classes.line, splineProps?.class)
                          }
                        ]));
                      }
                      $$renderer5.push(`<!--]-->`);
                    } else {
                      $$renderer5.push("<!--[!-->");
                      Line($$renderer5, spread_props([
                        {
                          x1: ctx.xRange[0],
                          y1: ctx.yScale(y2) + yBandOffset,
                          x2: ctx.xRange[1],
                          y2: ctx.yScale(y2) + yBandOffset,
                          motion
                        },
                        splineProps,
                        {
                          class: cls("lc-grid-y-rule", classes.line, splineProps?.class)
                        }
                      ]));
                    }
                    $$renderer5.push(`<!--]-->`);
                  }
                  $$renderer5.push(`<!--]--> `);
                  if (isScaleBand(ctx.yScale) && bandAlign === "between" && yTickVals.length) {
                    $$renderer5.push("<!--[-->");
                    if (ctx.radial) {
                      $$renderer5.push("<!--[-->");
                      Circle($$renderer5, spread_props([
                        {
                          r: ctx.yScale(yTickVals[yTickVals.length - 1]) + ctx.yScale.step() + yBandOffset,
                          motion
                        },
                        splineProps,
                        {
                          class: cls("lc-grid-y-radial-circle", classes.line, splineProps?.class)
                        }
                      ]));
                    } else {
                      $$renderer5.push("<!--[!-->");
                      const y2 = ctx.yScale(yTickVals[yTickVals.length - 1]) + ctx.yScale.step() + yBandOffset;
                      Line($$renderer5, spread_props([
                        { x1: ctx.xRange[0], y1: y2, x2: ctx.xRange[1], y2, motion },
                        splineProps,
                        {
                          class: cls("lc-grid-y-end-rule", classes.line, splineProps?.class)
                        }
                      ]));
                    }
                    $$renderer5.push(`<!--]-->`);
                  } else {
                    $$renderer5.push("<!--[!-->");
                  }
                  $$renderer5.push(`<!--]-->`);
                },
                $$slots: { default: true }
              });
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]-->`);
          },
          $$slots: { default: true }
        }
      ]));
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp });
  });
}
function resolveInsets(insets) {
  const all = insets?.all ?? 0;
  const x = insets?.x ?? all;
  const y = insets?.y ?? all;
  const left = insets?.left ?? x;
  const right = insets?.right ?? x;
  const top = insets?.top ?? y;
  const bottom = insets?.bottom ?? y;
  return { left, right, bottom, top };
}
function createDimensionGetter(ctx, getOptions) {
  const options = getOptions?.();
  return (item) => {
    const insets = resolveInsets(options?.insets);
    const xDomainMinMax = ctx.xScale.domain();
    const yDomainMinMax = ctx.yScale.domain();
    const _x = accessor(options?.x ?? ctx.x);
    const _y = accessor(options?.y ?? ctx.y);
    const _x1 = accessor(options?.x1 ?? ctx.x1);
    const _y1 = accessor(options?.y1 ?? ctx.y1);
    if (isScaleBand(ctx.yScale)) {
      const y = firstValue(ctx.yScale(_y(item)) ?? 0) + (ctx.y1Scale ? ctx.y1Scale(_y1(item)) : 0) + insets.top;
      const height = Math.max(0, ctx.yScale.bandwidth ? (ctx.y1Scale ? ctx.y1Scale.bandwidth?.() ?? 0 : ctx.yScale.bandwidth()) - insets.bottom - insets.top : 0);
      const xValue = _x(item);
      let left = 0;
      let right = 0;
      if (Array.isArray(xValue)) {
        left = min(xValue);
        right = max(xValue);
      } else if (xValue == null) {
        left = 0;
        right = 0;
      } else if (xValue > 0) {
        left = max([0, xDomainMinMax[0]]);
        right = xValue;
      } else {
        left = xValue;
        right = min([0, xDomainMinMax[1]]);
      }
      const x = ctx.xScale(left) + insets.left;
      const width = Math.max(0, ctx.xScale(right) - ctx.xScale(left) - insets.left - insets.right);
      return { x, y, width, height };
    } else if (isScaleBand(ctx.xScale)) {
      const x = firstValue(ctx.xScale(_x(item))) + (ctx.x1Scale ? ctx.x1Scale(_x1(item)) : 0) + insets.left;
      const width = Math.max(0, ctx.xScale.bandwidth ? (ctx.x1Scale ? ctx.x1Scale.bandwidth?.() ?? 0 : ctx.xScale.bandwidth()) - insets.left - insets.right : 0);
      const yValue = _y(item);
      let top = 0;
      let bottom = 0;
      if (Array.isArray(yValue)) {
        top = max(yValue);
        bottom = min(yValue);
      } else if (yValue == null) {
        top = 0;
        bottom = 0;
      } else if (yValue > 0) {
        top = yValue;
        bottom = max([0, yDomainMinMax[0]]);
      } else {
        top = min([0, yDomainMinMax[1]]);
        bottom = yValue;
      }
      if (ctx.yRange[0] < ctx.yRange[1]) {
        [top, bottom] = [bottom, top];
      }
      const y = ctx.yScale(top) + insets.top;
      const height = ctx.yScale(bottom) - ctx.yScale(top) - insets.bottom - insets.top;
      return { x, y, width, height };
    } else if (ctx.xInterval) {
      const xValue = _x(item);
      const start = ctx.xInterval.floor(xValue);
      const end = ctx.xInterval.offset(start);
      const x = ctx.xScale(start) + insets.left;
      const width = ctx.xScale(end) - x - insets.right;
      const yValue = _y(item);
      let top = 0;
      let bottom = 0;
      if (Array.isArray(yValue)) {
        top = max(yValue);
        bottom = min(yValue);
      } else if (yValue == null) {
        top = 0;
        bottom = 0;
      } else if (yValue > 0) {
        top = yValue;
        bottom = max([0, yDomainMinMax[0]]);
      } else {
        top = min([0, yDomainMinMax[1]]);
        bottom = yValue;
      }
      const y = ctx.yScale(top) + insets.top;
      const height = ctx.yScale(bottom) - ctx.yScale(top) - insets.bottom - insets.top;
      return { x, y, width, height };
    } else if (ctx.yInterval) {
      const yValue = _y(item);
      const start = ctx.yInterval.floor(yValue);
      const end = ctx.yInterval.offset(start);
      const y = ctx.yScale(start) + insets.top;
      const height = ctx.yScale(end) - y - insets.bottom;
      const xValue = _x(item);
      let left = 0;
      let right = 0;
      if (Array.isArray(xValue)) {
        left = min(xValue);
        right = max(xValue);
      } else if (xValue == null) {
        left = 0;
        right = 0;
      } else if (xValue > 0) {
        left = max([0, xDomainMinMax[0]]);
        right = xValue;
      } else {
        left = xValue;
        right = min([0, xDomainMinMax[1]]);
      }
      const x = ctx.xScale(left) + insets.left;
      const width = ctx.xScale(right) - x - insets.right;
      return { x, y, width, height };
    }
  };
}
function firstValue(value) {
  return Array.isArray(value) ? value[0] : value;
}
function Bar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    let {
      data,
      x = ctx.x,
      y = ctx.y,
      x1,
      y1,
      fill,
      fillOpacity,
      stroke: strokeProp = "black",
      strokeWidth = 0,
      opacity,
      radius = 0,
      rounded: roundedProp = "all",
      motion,
      insets,
      initialX,
      initialY,
      initialHeight,
      initialWidth,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const stroke = strokeProp === null || strokeProp === void 0 ? "black" : strokeProp;
    const getDimensions = createDimensionGetter(ctx, () => ({ x, y, x1, y1, insets }));
    const dimensions = getDimensions(data) ?? { x: 0, y: 0, width: 0, height: 0 };
    const isVertical = isScaleBand(ctx.xScale) || isScaleTime(ctx.xScale);
    const valueAccessor = accessor(isVertical ? y : x);
    const value = valueAccessor(data);
    const resolvedValue = Array.isArray(value) ? greatestAbs(value) : value;
    const rounded = roundedProp === "edge" ? isVertical ? resolvedValue >= 0 && ctx.yRange[0] > ctx.yRange[1] ? (
      // not inverted (bottom to top)
      "top"
    ) : "bottom" : resolvedValue >= 0 && ctx.xRange[0] < ctx.xRange[1] ? (
      // not inverted (left to right)
      // not inverted (left to right)
      "right"
    ) : "left" : roundedProp;
    const topLeft = ["all", "top", "left", "top-left"].includes(rounded);
    const topRight = ["all", "top", "right", "top-right"].includes(rounded);
    const bottomLeft = ["all", "bottom", "left", "bottom-left"].includes(rounded);
    const bottomRight = ["all", "bottom", "right", "bottom-right"].includes(rounded);
    const width = dimensions.width;
    const height = dimensions.height;
    const r = Math.min(radius, width / 2, height / 2);
    const diameter = 2 * r;
    const pathData = `M${dimensions.x + r},${dimensions.y} h${width - diameter}
      ${topRight ? `a${r},${r} 0 0 1 ${r},${r}` : `h${r}v${r}`}
      v${height - diameter}
      ${bottomRight ? `a${r},${r} 0 0 1 ${-r},${r}` : `v${r}h${-r}`}
      h${diameter - width}
      ${bottomLeft ? `a${r},${r} 0 0 1 ${-r},${-r}` : `h${-r}v${-r}`}
      v${diameter - height}
      ${topLeft ? `a${r},${r} 0 0 1 ${r},${-r}` : `v${-r}h${r}`}
      z`.split("\n").join("");
    if (ctx.radial) {
      $$renderer2.push("<!--[-->");
      Arc($$renderer2, spread_props([
        {
          innerRadius: dimensions.y,
          outerRadius: dimensions.y + dimensions.height,
          startAngle: dimensions.x,
          endAngle: dimensions.x + dimensions.width,
          fill,
          fillOpacity,
          stroke,
          strokeWidth,
          opacity,
          cornerRadius: radius
        },
        extractLayerProps(restProps, "lc-bar")
      ]));
    } else {
      $$renderer2.push("<!--[!-->");
      if (rounded === "all" || rounded === "none" || radius === 0) {
        $$renderer2.push("<!--[-->");
        Rect($$renderer2, spread_props([
          {
            fill,
            fillOpacity,
            stroke,
            strokeWidth,
            opacity,
            rx: rounded === "none" ? 0 : radius,
            motion,
            initialX,
            initialY,
            initialHeight,
            initialWidth
          },
          dimensions,
          extractLayerProps(restProps, "lc-bar")
        ]));
      } else {
        $$renderer2.push("<!--[!-->");
        const tweenMotion = extractTweenConfig(motion);
        Spline($$renderer2, spread_props([
          {
            pathData,
            fill,
            fillOpacity,
            stroke,
            strokeWidth,
            opacity,
            motion: tweenMotion
          },
          extractLayerProps(restProps, "lc-bar")
        ]));
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Highlight($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    const tooltipCtx = getTooltipContext();
    let {
      data,
      x: xProp = ctx.x,
      y: yProp = ctx.y,
      axis: axisProp,
      points = false,
      lines: linesProp = false,
      area: area2 = false,
      bar = false,
      opacity,
      motion = "spring",
      onAreaClick,
      onBarClick,
      onPointClick,
      onPointEnter,
      onPointLeave
    } = $$props;
    const x = accessor(xProp);
    const y = accessor(yProp);
    const highlightData = data ?? tooltipCtx.data;
    const xValue = x(highlightData);
    const xCoord = Array.isArray(xValue) ? xValue.map((v) => ctx.xScale(v)) : ctx.xScale(xValue);
    const xOffset = isScaleBand(ctx.xScale) && !ctx.radial ? ctx.xScale.bandwidth() / 2 : 0;
    const yValue = y(highlightData);
    const yCoord = Array.isArray(yValue) ? yValue.map((v) => ctx.yScale(v)) : ctx.yScale(yValue);
    const yOffset = isScaleBand(ctx.yScale) && !ctx.radial ? ctx.yScale.bandwidth() / 2 : 0;
    const axis = axisProp == null ? isScaleBand(ctx.yScale) || isScaleTime(ctx.yScale) ? "y" : "x" : axisProp;
    const _lines = (() => {
      let tmpLines = [];
      if (!highlightData) return tmpLines;
      if (axis === "x" || axis === "both") {
        if (Array.isArray(xCoord)) {
          tmpLines = [
            ...tmpLines,
            ...xCoord.filter(notNull).map((xItem, i) => ({
              x1: xItem + xOffset,
              y1: min(ctx.yRange),
              x2: xItem + xOffset,
              y2: max(ctx.yRange)
            }))
          ];
        } else if (xCoord != null) {
          tmpLines = [
            ...tmpLines,
            {
              x1: xCoord + xOffset,
              y1: min(ctx.yRange),
              x2: xCoord + xOffset,
              y2: max(ctx.yRange)
            }
          ];
        }
      }
      if (axis === "y" || axis === "both") {
        if (Array.isArray(yCoord)) {
          tmpLines = [
            ...tmpLines,
            ...yCoord.filter(notNull).map((yItem, i) => ({
              x1: min(ctx.xRange),
              y1: yItem + yOffset,
              x2: max(ctx.xRange),
              y2: yItem + yOffset
            }))
          ];
        } else if (yCoord != null) {
          tmpLines = [
            ...tmpLines,
            {
              x1: min(ctx.xRange),
              y1: yCoord + yOffset,
              x2: max(ctx.xRange),
              y2: yCoord + yOffset
            }
          ];
        }
      }
      if (ctx.radial) {
        tmpLines = tmpLines.map((l) => {
          const [x1, y1] = pointRadial(l.x1, l.y1);
          const [x2, y2] = pointRadial(l.x2, l.y2);
          return { ...l, x1, y1, x2, y2 };
        });
      }
      return tmpLines;
    })();
    const _area = (() => {
      const tmpArea = { x: 0, y: 0, width: 0, height: 0 };
      if (!highlightData) return tmpArea;
      if (axis === "x" || axis === "both") {
        if (Array.isArray(xCoord)) {
          tmpArea.width = max(xCoord) - min(xCoord);
        } else if (isScaleBand(ctx.xScale)) {
          tmpArea.width = ctx.xScale.step();
        } else if (ctx.xInterval) {
          const start = ctx.xInterval.floor(xValue);
          const end = ctx.xInterval.offset(start);
          tmpArea.width = ctx.xScale(end) - ctx.xScale(start);
        } else {
          const index = ctx.flatData.findIndex((d) => Number(x(d)) === Number(x(highlightData)));
          const isLastPoint = index + 1 === ctx.flatData.length;
          const nextDataPoint = isLastPoint ? max(ctx.xDomain) : x(ctx.flatData[index + 1]);
          tmpArea.width = (ctx.xScale(nextDataPoint) ?? 0) - (xCoord ?? 0);
        }
        tmpArea.x = (Array.isArray(xCoord) ? min(xCoord) : xCoord) - (isScaleBand(ctx.xScale) ? ctx.xScale.padding() * ctx.xScale.step() / 2 : 0);
        if (axis === "x") {
          tmpArea.y = min(ctx.yRange);
          tmpArea.height = max(ctx.yRange) - min(ctx.yRange);
        }
      }
      if (axis === "y" || axis === "both") {
        if (Array.isArray(yCoord)) {
          tmpArea.height = max(yCoord) - min(yCoord);
        } else if (isScaleBand(ctx.yScale)) {
          tmpArea.height = ctx.yScale.step();
        } else if (ctx.yInterval) {
          const start = ctx.yInterval.floor(yValue);
          const end = ctx.yInterval.offset(start);
          tmpArea.height = ctx.yScale(end) - ctx.yScale(start);
        } else {
          const index = ctx.flatData.findIndex((d) => Number(y(d)) === Number(y(highlightData)));
          const isLastPoint = index + 1 === ctx.flatData.length;
          const nextDataPoint = isLastPoint ? max(ctx.yDomain) : y(ctx.flatData[index + 1]);
          tmpArea.height = (ctx.yScale(nextDataPoint) ?? 0) - (yCoord ?? 0);
        }
        tmpArea.y = (Array.isArray(yCoord) ? min(yCoord) : yCoord) - (isScaleBand(ctx.yScale) ? ctx.yScale.padding() * ctx.yScale.step() / 2 : 0);
        if (axis === "y") {
          tmpArea.width = max(ctx.xRange);
        }
      }
      return tmpArea;
    })();
    const _points = (() => {
      let tmpPoints = [];
      if (!highlightData) return tmpPoints;
      if (Array.isArray(xCoord)) {
        if (Array.isArray(highlightData)) {
          const highlightSeriesPoint = highlightData;
          if (Array.isArray(ctx.data)) {
            const seriesPointsData = ctx.data.map((series) => {
              return {
                series,
                point: series.find((d) => y(d) === y(highlightSeriesPoint))
              };
            }).filter((d) => d.point);
            tmpPoints = seriesPointsData.map((seriesPoint, i) => {
              return {
                x: ctx.xScale(seriesPoint.point[1]) + xOffset,
                y: yCoord + yOffset,
                fill: ctx.config.c ? ctx.cGet(seriesPoint.series) : null,
                data: { x: seriesPoint.point[1], y: yValue }
              };
            });
          }
        } else {
          tmpPoints = xCoord.filter(notNull).map((xItem, i) => {
            const _key = ctx.config.x?.[i];
            return {
              x: xItem + xOffset,
              y: yCoord + yOffset,
              // TODO: is there a better way to expose the series key/value?
              fill: ctx.config.c ? ctx.cGet({ ...highlightData, $key: _key }) : null,
              data: {
                x: xValue,
                // TODO: use highlightData[$key]?
                y: yValue
              }
            };
          });
        }
      } else if (Array.isArray(yCoord)) {
        if (Array.isArray(highlightData)) {
          const highlightSeriesPoint = highlightData;
          if (Array.isArray(ctx.data)) {
            const seriesPointsData = ctx.data.map((series) => {
              return {
                series,
                point: series.find((d) => x(d) === x(highlightSeriesPoint))
              };
            }).filter((d) => d.point);
            tmpPoints = seriesPointsData.map((seriesPoint, i) => ({
              x: xCoord + xOffset,
              y: ctx.yScale(seriesPoint.point[1]) + yOffset,
              fill: ctx.config.c ? ctx.cGet(seriesPoint.series) : null,
              data: { x: xValue, y: seriesPoint.point[1] }
            }));
          }
        } else {
          tmpPoints = yCoord.filter(notNull).map((yItem, i) => {
            const _key = ctx.config.y[i];
            return {
              x: xCoord + xOffset,
              y: yItem + yOffset,
              // TODO: is there a better way to expose the series key/value?
              fill: ctx.config.c ? ctx.cGet({ ...highlightData, $key: _key }) : null,
              data: {
                x: xValue,
                y: yValue
                // TODO: use highlightData[$key] ?
              }
            };
          });
        }
      } else if (xCoord != null && yCoord != null) {
        tmpPoints = [
          {
            x: xCoord + xOffset,
            y: yCoord + yOffset,
            fill: ctx.config.c ? ctx.cGet(highlightData) : null,
            data: { x: xValue, y: yValue }
          }
        ];
      } else {
        tmpPoints = [];
      }
      if (ctx.radial) {
        tmpPoints = tmpPoints.map((p) => {
          const [x2, y2] = pointRadial(p.x, p.y);
          return { ...p, x: x2, y: y2 };
        });
      }
      return tmpPoints;
    })();
    if (highlightData) {
      $$renderer2.push("<!--[-->");
      if (area2) {
        $$renderer2.push("<!--[-->");
        if (typeof area2 === "function") {
          $$renderer2.push("<!--[-->");
          area2($$renderer2, { area: _area });
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
          if (ctx.radial) {
            $$renderer2.push("<!--[-->");
            Arc($$renderer2, {
              motion: motion === "spring" ? "spring" : void 0,
              startAngle: _area.x,
              endAngle: _area.x + _area.width,
              innerRadius: _area.y,
              outerRadius: _area.y + _area.height,
              opacity,
              class: "lc-highlight-area",
              onclick: onAreaClick && ((e) => onAreaClick(e, { data: highlightData }))
            });
          } else {
            $$renderer2.push("<!--[!-->");
            Rect($$renderer2, spread_props([
              { motion: motion === "spring" ? "spring" : void 0, opacity },
              _area,
              extractLayerProps(area2, "lc-highlight-area"),
              {
                onclick: onAreaClick && ((e) => onAreaClick(e, { data: highlightData }))
              }
            ]));
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (bar) {
        $$renderer2.push("<!--[-->");
        if (typeof bar === "function") {
          $$renderer2.push("<!--[-->");
          bar($$renderer2);
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
          Bar($$renderer2, spread_props([
            {
              motion: motion === "spring" ? "spring" : void 0,
              data: highlightData,
              opacity
            },
            extractLayerProps(bar, "lc-highlight-bar"),
            {
              onclick: onBarClick && ((e) => onBarClick(e, { data: highlightData }))
            }
          ]));
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (linesProp) {
        $$renderer2.push("<!--[-->");
        if (typeof linesProp === "function") {
          $$renderer2.push("<!--[-->");
          linesProp($$renderer2, { lines: _lines });
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push(`<!--[-->`);
          const each_array = ensure_array_like(_lines);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let line2 = each_array[$$index];
            Line($$renderer2, spread_props([
              {
                motion: motion === "spring" ? "spring" : void 0,
                x1: line2.x1,
                y1: line2.y1,
                x2: line2.x2,
                y2: line2.y2,
                opacity
              },
              extractLayerProps(linesProp, "lc-highlight-line")
            ]));
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (points) {
        $$renderer2.push("<!--[-->");
        if (typeof points === "function") {
          $$renderer2.push("<!--[-->");
          points($$renderer2, { points: _points });
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(_points);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let point = each_array_1[$$index_1];
            Circle($$renderer2, spread_props([
              {
                motion: motion === "spring" ? "spring" : void 0,
                cx: point.x,
                cy: point.y,
                fill: point.fill,
                r: 4,
                strokeWidth: 6,
                opacity
              },
              extractLayerProps(points, "lc-highlight-point"),
              {
                onpointerdown: onPointClick && ((e) => {
                  e.stopPropagation();
                }),
                onclick: onPointClick && ((e) => onPointClick(e, { point, data: highlightData })),
                onpointerenter: onPointEnter && ((e) => {
                  if (onPointClick) {
                    asAny(e.target).style.cursor = "pointer";
                  }
                  onPointEnter(e, { point, data: highlightData });
                }),
                onpointerleave: onPointLeave && ((e) => {
                  if (onPointClick) {
                    asAny(e.target).style.cursor = "default";
                  }
                  onPointLeave(e, { point, data: highlightData });
                })
              }
            ]));
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Points($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    let {
      data,
      x,
      y,
      r = 5,
      offsetX,
      offsetY,
      fill,
      fillOpacity,
      stroke,
      strokeWidth,
      opacity,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    function getOffset(value, offset, scale) {
      if (typeof offset === "function") {
        return offset(value, ctx);
      } else if (offset != null) {
        return offset;
      } else if (isScaleBand(scale) && !ctx.radial) {
        return scale.bandwidth() / 2;
      } else {
        return 0;
      }
    }
    const xAccessor = x ? accessor(x) : ctx.x;
    const yAccessor = y ? accessor(y) : ctx.y;
    const pointsData = data ?? ctx.data;
    const getPointObject = (xVal, yVal, d) => {
      const scaledX = ctx.xScale(xVal);
      const scaledY = ctx.yScale(yVal);
      const x2 = scaledX + getOffset(scaledX, offsetX, ctx.xScale);
      const y2 = scaledY + getOffset(scaledY, offsetY, ctx.yScale);
      const radialPoint = pointRadial(x2, y2);
      return {
        x: ctx.radial ? radialPoint[0] : x2,
        y: ctx.radial ? radialPoint[1] : y2,
        r: ctx.config.r ? ctx.rGet(d) : r,
        xValue: xVal,
        yValue: yVal,
        data: d
      };
    };
    const points = pointsData.flatMap((d) => {
      const xValue = xAccessor(d);
      const yValue = yAccessor(d);
      if (Array.isArray(xValue)) {
        return xValue.filter(Boolean).map((xVal) => getPointObject(xVal, yValue, d));
      } else if (Array.isArray(yValue)) {
        return yValue.filter(Boolean).map((yVal) => getPointObject(xValue, yVal, d));
      } else if (xValue != null && yValue != null) {
        return getPointObject(xValue, yValue, d);
      }
      return [];
    });
    if (children) {
      $$renderer2.push("<!--[-->");
      children($$renderer2, { points });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(points);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let point = each_array[$$index];
        Circle($$renderer2, spread_props([
          {
            cx: point.x,
            cy: point.y,
            r: point.r,
            fill: fill ?? (ctx.config.c ? ctx.cGet(point.data) : null),
            fillOpacity,
            stroke,
            strokeWidth,
            opacity
          },
          extractLayerProps(restProps, "lc-point")
        ]));
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Labels($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    let {
      data,
      value,
      x,
      y,
      placement = "outside",
      offset = placement === "center" ? 0 : 4,
      format: format$1,
      key = (_, i) => i,
      children: childrenProp,
      class: className,
      fill,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    function getTextProps(point) {
      const pointValue = isScaleBand(ctx.yScale) ? point.xValue : point.yValue;
      const fillValue = typeof fill === "function" ? accessor(fill)(point.data) : fill;
      const displayValue = value ? accessor(value)(point.data) : isScaleBand(ctx.yScale) ? point.xValue : point.yValue;
      const formattedValue = format(
        displayValue,
        // @ts-expect-error - improve types
        format$1 ?? (value ? void 0 : isScaleBand(ctx.yScale) ? ctx.xScale.tickFormat?.() : ctx.yScale.tickFormat?.())
      );
      if (isScaleBand(ctx.yScale)) {
        if (pointValue < 0) {
          return {
            value: formattedValue,
            fill: fillValue,
            x: point.x + (placement === "outside" ? -offset : offset),
            y: point.y,
            textAnchor: placement === "outside" ? "end" : "start",
            verticalAnchor: "middle",
            capHeight: ".6rem"
          };
        } else {
          return {
            value: formattedValue,
            fill: fillValue,
            x: point.x + (placement === "outside" ? offset : -offset),
            y: point.y,
            textAnchor: placement === "outside" ? "start" : "end",
            verticalAnchor: "middle",
            capHeight: ".6rem"
          };
        }
      } else {
        if (pointValue < 0) {
          return {
            value: formattedValue,
            fill: fillValue,
            x: point.x,
            y: point.y + (placement === "outside" ? offset : -offset),
            capHeight: ".6rem",
            textAnchor: "middle",
            verticalAnchor: placement === "center" ? "middle" : placement === "outside" ? "start" : "end"
          };
        } else {
          return {
            value: formattedValue,
            fill: fillValue,
            x: point.x,
            y: point.y + (placement === "outside" ? -offset : offset),
            capHeight: ".6rem",
            textAnchor: "middle",
            verticalAnchor: placement === "center" ? "middle" : placement === "outside" ? "end" : "start"
          };
        }
      }
    }
    Group($$renderer2, {
      class: "lc-labels-g",
      children: ($$renderer3) => {
        {
          let children = function($$renderer4, { points }) {
            $$renderer4.push(`<!--[-->`);
            const each_array = ensure_array_like(points);
            for (let i = 0, $$length = each_array.length; i < $$length; i++) {
              let point = each_array[i];
              const textProps = extractLayerProps(getTextProps(point), "lc-labels-text");
              if (childrenProp) {
                $$renderer4.push("<!--[-->");
                childrenProp($$renderer4, { data: point, textProps });
                $$renderer4.push(`<!---->`);
              } else {
                $$renderer4.push("<!--[!-->");
                Text($$renderer4, spread_props([
                  { "data-placement": placement },
                  textProps,
                  restProps,
                  extractLayerProps(getTextProps(point), "lc-labels-text", className ?? "")
                ]));
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]-->`);
          };
          Points($$renderer3, { data, x, y, children, $$slots: { default: true } });
        }
      },
      $$slots: { default: true }
    });
  });
}
function DefaultTooltip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { tooltipProps, seriesState, canHaveTotal = false } = $$props;
    const context = getChartContext();
    $$renderer2.push(`<!---->`);
    {
      let children = function($$renderer3, { data, payload }) {
        $$renderer3.push(`<!---->`);
        TooltipHeader($$renderer3, spread_props([{ value: payload[0].label, format }, tooltipProps?.header]));
        $$renderer3.push(`<!----> <!---->`);
        TooltipList($$renderer3, spread_props([
          tooltipProps?.list,
          {
            children: ($$renderer4) => {
              $$renderer4.push(`<!--[-->`);
              const each_array = ensure_array_like(payload);
              for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                let p = each_array[i];
                $$renderer4.push(`<!---->`);
                TooltipItem($$renderer4, spread_props([
                  {
                    label: p.name,
                    value: p.value,
                    color: p.color,
                    format,
                    valueAlign: "right",
                    onpointerenter: () => seriesState.highlightKey.current = p.key,
                    onpointerleave: () => seriesState.highlightKey.current = null
                  },
                  tooltipProps?.item
                ]));
                $$renderer4.push(`<!---->`);
              }
              $$renderer4.push(`<!--]--> `);
              if (canHaveTotal && payload.length > 1 && !tooltipProps?.hideTotal) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<!---->`);
                TooltipSeparator($$renderer4, spread_props([tooltipProps?.separator, { children: void 0 }]));
                $$renderer4.push(`<!----> <!---->`);
                TooltipItem($$renderer4, spread_props([
                  {
                    label: "total",
                    value: sum(seriesState.visibleSeries, (s) => {
                      const seriesTooltipData = s.data ? findRelatedData(s.data, data, context.x) : data;
                      const valueAccessor = accessor(s.value ?? (s.data ? context.y : s.key));
                      return seriesTooltipData ? valueAccessor(seriesTooltipData) : 0;
                    }),
                    format: "integer",
                    valueAlign: "right"
                  },
                  tooltipProps?.item
                ]));
                $$renderer4.push(`<!---->`);
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]-->`);
            },
            $$slots: { default: true }
          }
        ]));
        $$renderer3.push(`<!---->`);
      };
      Tooltip($$renderer2, spread_props([
        { context },
        tooltipProps?.root,
        { children, $$slots: { default: true } }
      ]));
    }
    $$renderer2.push(`<!---->`);
  });
}
function AnnotationLine($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const {
      x,
      y,
      label,
      labelPlacement = "top-right",
      labelXOffset = 0,
      labelYOffset = 0,
      props
    } = $$props;
    const ctx = getChartContext();
    const isVertical = x != null;
    const line2 = {
      x1: x ? ctx.xScale(x) : ctx.xRange[0],
      y1: y && !x ? ctx.yScale(y) : ctx.yRange[0],
      x2: x ? ctx.xScale(x) : ctx.xRange[1],
      y2: y ? ctx.yScale(y) : ctx.yRange[1]
    };
    const labelProps = isVertical ? {
      x: line2.x1 + (labelPlacement.includes("left") ? -labelXOffset : labelXOffset),
      y: (labelPlacement.includes("top") ? line2.y2 : labelPlacement.includes("bottom") ? line2.y1 : (line2.y1 - line2.y2) / 2) + (["top", "bottom-left", "bottom-right"].includes(labelPlacement) ? -labelYOffset : labelYOffset),
      dy: -2,
      // adjust for smaller font size
      textAnchor: labelPlacement.includes("left") ? "end" : labelPlacement.includes("right") ? "start" : "middle",
      verticalAnchor: labelPlacement === "top" ? "end" : (
        // place above line
        labelPlacement === "bottom" ? "start" : (
          // place below line
          labelPlacement.includes("top") ? "start" : labelPlacement.includes("bottom") ? "end" : "middle"
        )
      )
    } : {
      x: (labelPlacement.includes("left") ? line2.x1 : labelPlacement.includes("right") ? line2.x2 : (line2.x2 - line2.x1) / 2) + (["left", "top-right", "bottom-right"].includes(labelPlacement) ? -labelXOffset : labelXOffset),
      y: line2.y1 + (labelPlacement.includes("top") ? -labelYOffset : labelYOffset),
      dy: -2,
      // adjust for smaller font size
      textAnchor: labelPlacement === "left" ? "end" : (
        // place beside line
        labelPlacement === "right" ? "start" : (
          // place beside line
          labelPlacement.includes("left") ? "start" : labelPlacement.includes("right") ? "end" : "middle"
        )
      ),
      verticalAnchor: labelPlacement.includes("top") ? "end" : labelPlacement.includes("bottom") ? "start" : "middle"
    };
    Line($$renderer2, spread_props([
      { x1: line2.x1, y1: line2.y1, x2: line2.x2, y2: line2.y2 },
      props?.line,
      { class: cls("lc-annotation-line", props?.line?.class) }
    ]));
    $$renderer2.push(`<!----> `);
    if (label) {
      $$renderer2.push("<!--[-->");
      Text($$renderer2, spread_props([
        { value: label },
        labelProps,
        props?.label,
        { class: cls("lc-annotation-line-label", props?.label?.class) }
      ]));
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function AnnotationPoint($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const {
      x,
      y,
      r = 4,
      label,
      labelPlacement = "center",
      labelXOffset = 0,
      labelYOffset = 0,
      details,
      props
    } = $$props;
    const ctx = getChartContext();
    const point = {
      x: x ? ctx.xScale(x) + (isScaleBand(ctx.xScale) ? ctx.xScale.bandwidth() / 2 : 0) : 0,
      y: y ? ctx.yScale(y) + (isScaleBand(ctx.yScale) ? ctx.yScale.bandwidth() / 2 : 0) : ctx.height
    };
    const labelProps = {
      x: point.x + ((["top", "center", "bottom"].includes(labelPlacement) ? 0 : r) + labelXOffset) * (labelPlacement.includes("left") ? -1 : 1),
      y: point.y + ((["left", "center", "right"].includes(labelPlacement) ? 0 : r) + labelYOffset) * (labelPlacement.includes("top") ? -1 : 1),
      dy: -2,
      // adjust for smaler font size
      textAnchor: labelPlacement.includes("left") ? "end" : labelPlacement.includes("right") ? "start" : "middle",
      verticalAnchor: labelPlacement.includes("top") ? "end" : labelPlacement.includes("bottom") ? "start" : "middle"
    };
    function onPointerMove(e) {
      if (details) {
        e.stopPropagation();
        ctx.tooltip.show(e, { annotation: { label, details } });
      }
    }
    function onPointerLeave(e) {
      if (details) {
        e.stopPropagation();
        ctx.tooltip.hide();
      }
    }
    Circle($$renderer2, spread_props([
      {
        cx: point.x,
        cy: point.y,
        r,
        onpointermove: onPointerMove,
        onmousemove: onPointerMove,
        ontouchmove: onPointerMove,
        onpointerleave: onPointerLeave,
        onmouseleave: onPointerLeave,
        ontouchend: onPointerLeave
      },
      props?.circle,
      { class: cls("lc-annotation-point", props?.circle?.class) }
    ]));
    $$renderer2.push(`<!----> `);
    if (label) {
      $$renderer2.push("<!--[-->");
      Text($$renderer2, spread_props([
        { value: label },
        labelProps,
        props?.label,
        { class: cls("lc-annotation-point-label", props?.label?.class) }
      ]));
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function LinearGradient($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("linearGradient-", uid),
      stops = ["var(--tw-gradient-from)", "var(--tw-gradient-to)"],
      vertical = false,
      x1 = "0%",
      y1 = "0%",
      x2 = vertical ? "0%" : "100%",
      y2 = vertical ? "100%" : "0%",
      rotate,
      units = "objectBoundingBox",
      ref: refProp = void 0,
      class: className,
      stopsContent,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    getChartContext();
    const renderCtx = getRenderContext();
    let canvasGradient = void 0;
    function createCSSGradient() {
      if (!stops?.length) return "";
      let direction;
      if (rotate !== void 0) {
        const baseAngle = vertical ? 180 : 90;
        const cssAngle = baseAngle + rotate;
        direction = `${cssAngle}deg`;
      } else {
        direction = vertical ? "to bottom" : "to right";
      }
      const cssStops = stops.map((stop, i) => {
        if (Array.isArray(stop)) {
          return `${stop[1]} ${stop[0]}`;
        } else {
          return `${stop} ${i * (100 / (stops.length - 1))}%`;
        }
      }).join(", ");
      return `linear-gradient(${direction}, ${cssStops})`;
    }
    if (renderCtx === "canvas") {
      registerCanvasComponent();
    }
    if (renderCtx === "canvas") {
      $$renderer2.push("<!--[-->");
      children?.($$renderer2, { id, gradient: asAny(canvasGradient) });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "svg") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<defs><linearGradient${attributes(
          {
            id,
            x1,
            y1,
            x2,
            y2,
            gradientTransform: rotate ? `rotate(${rotate})` : "",
            gradientUnits: units,
            ...extractLayerProps(restProps, "lc-linear-gradient")
          },
          void 0,
          void 0,
          void 0,
          3
        )}>`);
        if (stopsContent) {
          $$renderer2.push("<!--[-->");
          stopsContent?.($$renderer2);
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
          if (stops) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<!--[-->`);
            const each_array = ensure_array_like(stops);
            for (let i = 0, $$length = each_array.length; i < $$length; i++) {
              let stop = each_array[i];
              if (Array.isArray(stop)) {
                $$renderer2.push("<!--[-->");
                $$renderer2.push(`<stop${attr("offset", stop[0])}${attr("stop-color", stop[1])}${attr_class(clsx(cls("lc-linear-gradient-stop", className)))}></stop>`);
              } else {
                $$renderer2.push("<!--[!-->");
                $$renderer2.push(`<stop${attr("offset", `${stringify(i * (100 / (stops.length - 1)))}%`)}${attr("stop-color", stop)}${attr_class(clsx(cls("lc-linear-gradient-stop", className)))}></stop>`);
              }
              $$renderer2.push(`<!--]-->`);
            }
            $$renderer2.push(`<!--]-->`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></linearGradient></defs>`);
        children?.($$renderer2, { id, gradient: `url(#${id})` });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
        if (renderCtx === "html") {
          $$renderer2.push("<!--[-->");
          children?.($$renderer2, { id, gradient: createCSSGradient() });
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Pattern($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("pattern-", uid),
      size = 4,
      width = size,
      height = size,
      lines: linesProp,
      circles: circlesProp,
      background,
      patternContent,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const renderCtx = getRenderContext();
    let canvasPattern = null;
    let shapes = [];
    if (linesProp) {
      const lineDefs = Array.isArray(linesProp) ? linesProp : linesProp === true ? [{}] : [linesProp];
      for (const line2 of lineDefs) {
        const stroke = line2.color ?? "var(--color-surface-content, currentColor)";
        const strokeWidth = line2.width ?? 1;
        const opacity = line2.opacity ?? 1;
        let rotate = Math.round(line2.rotate ?? 0) % 360;
        if (rotate > 180) rotate = rotate - 360;
        else if (rotate > 90) rotate = rotate - 180;
        else if (rotate < -180) rotate = rotate + 360;
        else if (rotate < -90) rotate = rotate + 180;
        let path2 = "";
        if (rotate === 0) {
          path2 = `
        M 0 0 L ${width} 0
        M 0 ${height} L ${width} ${height}
    `;
        } else if (rotate === 90) {
          path2 = `
        M 0 0 L 0 ${height}
        M ${width} 0 L ${width} ${height}
    `;
        } else {
          if (rotate > 0) {
            path2 = `
          M 0 ${-height} L ${width * 2} ${height}
          M ${-width} ${-height} L ${width} ${height}
          M ${-width} 0 L ${width} ${height * 2}
      `;
          } else {
            path2 = `
          M ${-width} ${height} L ${width} ${-height}
          M ${-width} ${height * 2} L ${width * 2} ${-height}
          M 0 ${height * 2} L ${width * 2} 0
      `;
          }
        }
        shapes.push({ type: "line", path: path2, stroke, strokeWidth, opacity });
      }
    }
    if (circlesProp) {
      const circleDefs = Array.isArray(circlesProp) ? circlesProp : circlesProp === true ? [{}] : [circlesProp];
      for (const circle of circleDefs) {
        if (circle.stagger) {
          shapes.push(
            {
              type: "circle",
              cx: size / 4,
              cy: size / 4,
              r: circle.radius ?? 1,
              fill: circle.color ?? "var(--color-surface-content, currentColor)",
              opacity: circle.opacity ?? 1
            },
            {
              type: "circle",
              cx: size * 3 / 4,
              cy: size * 3 / 4,
              r: circle.radius ?? 1,
              fill: circle.color ?? "var(--color-surface-content, currentColor)",
              opacity: circle.opacity ?? 1
            }
          );
        } else {
          shapes.push({
            type: "circle",
            cx: size / 2,
            cy: size / 2,
            r: circle.radius ?? 1,
            fill: circle.color ?? "var(--color-surface-content, currentColor)",
            opacity: circle.opacity ?? 1
          });
        }
      }
    }
    if (renderCtx === "canvas") {
      registerCanvasComponent();
    }
    if (renderCtx === "canvas") {
      $$renderer2.push("<!--[-->");
      children?.($$renderer2, { id, pattern: asAny(canvasPattern) });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      if (renderCtx === "svg") {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<defs><pattern${attributes(
          {
            id,
            width,
            height,
            patternUnits: "userSpaceOnUse",
            ...extractLayerProps(restProps, "lc-pattern")
          },
          void 0,
          void 0,
          void 0,
          3
        )}>`);
        if (patternContent) {
          $$renderer2.push("<!--[-->");
          patternContent?.($$renderer2);
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[!-->");
          if (background) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<rect${attr("width", width)}${attr("height", height)}${attr("fill", background)}></rect>`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]--><!--[-->`);
          const each_array = ensure_array_like(shapes.filter((shape) => shape.type === "line"));
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let line2 = each_array[$$index];
            $$renderer2.push(`<path${attr("d", line2.path)}${attr("stroke", line2.stroke)}${attr("stroke-width", line2.strokeWidth)} fill="none"${attr("opacity", line2.opacity)}></path>`);
          }
          $$renderer2.push(`<!--]--><!--[-->`);
          const each_array_1 = ensure_array_like(shapes.filter((shape) => shape.type === "circle"));
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let circle = each_array_1[$$index_1];
            $$renderer2.push(`<circle${attr("cx", circle.cx)}${attr("cy", circle.cy)}${attr("r", circle.r)}${attr("fill", circle.fill)}${attr("opacity", circle.opacity)}></circle>`);
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></pattern></defs>`);
        children?.($$renderer2, { id, pattern: `url(#${id})` });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function AnnotationRange($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const {
      x,
      y,
      fill,
      class: className,
      gradient,
      pattern,
      label,
      labelPlacement = "center",
      labelXOffset = 0,
      labelYOffset = 0,
      props
    } = $$props;
    const ctx = getChartContext();
    const rect = {
      x: x ? ctx.xScale(x[0] ?? ctx.xDomain[0]) - (isScaleBand(ctx.xScale) ? ctx.xScale.padding() * ctx.xScale.step() / 2 : 0) : ctx.xRange[0],
      y: y ? ctx.yScale(y[1] ?? ctx.yDomain[1]) : ctx.yRange[1],
      width: x ? ctx.xScale(x[1] ?? ctx.xDomain[1]) - ctx.xScale(x[0] ?? ctx.xDomain[0]) + (isScaleBand(ctx.xScale) ? ctx.xScale.step() : 0) : ctx.width,
      height: y ? ctx.yScale(y[0] ?? ctx.yDomain[0]) - ctx.yScale(y[1] ?? ctx.yDomain[1]) : ctx.height
    };
    const labelProps = {
      x: ((labelPlacement.includes("left") ? rect.x : labelPlacement.includes("right") ? (rect.x ?? 0) + rect.width : (rect.x ?? 0) + rect.width / 2) ?? 0) + (labelPlacement.includes("right") ? -labelXOffset : labelXOffset),
      y: ((labelPlacement.includes("top") ? rect.y : labelPlacement.includes("bottom") ? (rect.y ?? 0) + rect.height : (rect.y ?? 0) + rect.height / 2) ?? 0) + (labelPlacement.includes("bottom") ? -labelYOffset : labelYOffset),
      dy: -2,
      // adjust for smaler font size
      textAnchor: labelPlacement.includes("left") ? "start" : labelPlacement.includes("right") ? "end" : "middle",
      verticalAnchor: labelPlacement.includes("top") ? "start" : labelPlacement.includes("bottom") ? "end" : "middle"
    };
    if (fill || className) {
      $$renderer2.push("<!--[-->");
      Rect($$renderer2, spread_props([
        rect,
        props?.rect,
        {
          fill,
          class: cls("lc-annotation-range", props?.rect?.class, className)
        }
      ]));
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (gradient) {
      $$renderer2.push("<!--[-->");
      {
        let children = function($$renderer3, { gradient: gradient2 }) {
          Rect($$renderer3, spread_props([rect, props?.rect, { fill: gradient2 }]));
        };
        LinearGradient($$renderer2, spread_props([gradient, { children, $$slots: { default: true } }]));
      }
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (pattern) {
      $$renderer2.push("<!--[-->");
      {
        let children = function($$renderer3, { pattern: pattern2 }) {
          Rect($$renderer3, spread_props([rect, props?.rect, { fill: pattern2 }]));
        };
        Pattern($$renderer2, spread_props([pattern, { children, $$slots: { default: true } }]));
      }
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (label) {
      $$renderer2.push("<!--[-->");
      Text($$renderer2, spread_props([
        { value: label },
        labelProps,
        props?.label,
        { class: cls("lc-annotation-range-label", props?.label?.class) }
      ]));
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function ChartAnnotations($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { annotations, layer, highlightKey, visibleSeries } = $$props;
    let visibleAnnotations = annotations.filter((a) => (a.layer === layer || a.layer == null && layer === "above") && (highlightKey == null || a.seriesKey == null || a.seriesKey === highlightKey) && visibleSeries.some((s) => a.seriesKey == null || a.seriesKey === s.key));
    $$renderer2.push(`<!--[-->`);
    const each_array = ensure_array_like(visibleAnnotations);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let annotation = each_array[$$index];
      if (annotation.type === "point") {
        $$renderer2.push("<!--[-->");
        AnnotationPoint($$renderer2, spread_props([annotation]));
      } else {
        $$renderer2.push("<!--[!-->");
        if (annotation.type === "line") {
          $$renderer2.push("<!--[-->");
          AnnotationLine($$renderer2, spread_props([annotation]));
        } else {
          $$renderer2.push("<!--[!-->");
          if (annotation.type === "range") {
            $$renderer2.push("<!--[-->");
            AnnotationRange($$renderer2, spread_props([annotation]));
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function AreaChart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      data = [],
      x,
      y,
      xDomain,
      radial = false,
      series: seriesProp,
      seriesLayout = "overlap",
      axis = true,
      brush = false,
      grid = true,
      labels = false,
      legend = false,
      points = false,
      tooltip = true,
      highlight = true,
      annotations = [],
      rule = true,
      onTooltipClick = () => {
      },
      onPointClick,
      props = {},
      renderContext = "svg",
      profile = false,
      debug = false,
      children: childrenProp,
      aboveContext,
      belowContext,
      belowMarks,
      aboveMarks,
      marks,
      context = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const series = seriesProp === void 0 ? [
      {
        key: "default",
        label: typeof y === "string" ? y : "value",
        value: y,
        color: "var(--color-primary, currentColor)"
      }
    ] : seriesProp;
    const seriesState = new SeriesState(() => series);
    const stackSeries = seriesLayout.startsWith("stack");
    const chartData = (() => {
      let _chartData = seriesState.allSeriesData.length ? seriesState.allSeriesData : chartDataArray(data);
      if (stackSeries) {
        const seriesKeys = seriesState.visibleSeries.map((s) => s.key);
        const offset = seriesLayout === "stackExpand" ? stackOffsetExpand : seriesLayout === "stackDiverging" ? stackOffsetDiverging : stackOffsetNone;
        const stackData = stack().keys(seriesKeys).value((d, key) => {
          const s = series.find((d2) => d2.key === key);
          const value = accessor(s.value ?? y ?? s.key)(d);
          return value;
        }).offset(offset)(_chartData);
        for (let [seriesIndex, s] of series.entries()) {
          if (s.data) {
            s.data = s.data.map((d, i) => {
              return { ...d, stackData: stackData[seriesIndex][i] };
            });
          }
        }
        _chartData = _chartData.map((d, i) => {
          return { ...d, stackData: stackData.map((sd) => sd[i]) };
        });
      }
      return _chartData;
    })();
    function isStackData(d) {
      return d && typeof d === "object" && "stackData" in d;
    }
    function getStackData(s, d, i) {
      if (s.data) {
        return d.stackData;
      }
      return d.stackData[i] ?? [];
    }
    function getAreaProps(s, i) {
      const lineProps = {
        ...props.line,
        ...typeof props.area?.line === "object" ? props.area.line : null,
        ...typeof s.props?.line === "object" ? s.props.line : null
      };
      return {
        data: s.data,
        y0: stackSeries ? (d) => getStackData(s, d, i)[0] : Array.isArray(s.value) ? s.value[0] : void 0,
        y1: stackSeries ? (d) => getStackData(s, d, i)[1] : Array.isArray(s.value) ? s.value[1] : s.value ?? (s.data ? void 0 : s.key),
        fill: s.color,
        fillOpacity: 0.3,
        opacity: (
          // Checking `visibleSeries.length <= 1` fixes re-animated tweened areas on hover
          seriesState.visibleSeries.length <= 1 || seriesState.isHighlighted(s.key, true) ? 1 : 0.1
        ),
        ...props.area,
        ...s.props,
        class: cls(props.area?.class, s.props?.class),
        line: {
          stroke: s.color,
          opacity: (
            // Checking `visibleSeries.length <= 1` fixes re-animated tweened areas on hover
            seriesState.visibleSeries.length <= 1 || seriesState.isHighlighted(s.key, true) ? 1 : 0.1
          ),
          ...lineProps
        }
      };
    }
    function getPointsProps(s, i) {
      return {
        data: s.data,
        y: stackSeries ? (d) => getStackData(s, d, i)[1] : Array.isArray(s.value) ? s.value[1] : s.value ?? (s.data ? void 0 : s.key),
        fill: s.color,
        stroke: "var(--color-surface-100, light-dark(white, black))",
        opacity: seriesState.isHighlighted(s.key, true) ? 1 : 0.1,
        ...props.points,
        ...typeof points === "object" ? points : null,
        class: cls(props.points?.class, typeof points === "object" && points.class)
      };
    }
    function getLabelsProps(s, i) {
      return {
        data: s.data,
        y: stackSeries ? (d) => isStackData(d) ? getStackData(s, d, i)[1] : void 0 : Array.isArray(s.value) ? s.value[1] : s.value ?? (s.data ? void 0 : s.key),
        stroke: "var(--color-surface-100, light-dark(white, black))",
        opacity: seriesState.isHighlighted(s.key, true) ? 1 : 0.1,
        ...props.labels,
        ...typeof labels === "object" ? labels : null,
        class: cls(props.labels?.class, typeof labels === "object" && labels.class)
      };
    }
    const brushProps = { ...typeof brush === "object" ? brush : null, ...props.brush };
    function getHighlightProps(s, i) {
      if (!context) return {};
      const seriesTooltipData = s.data && context.tooltip.data ? findRelatedData(s.data, context.tooltip.data, context.x) ?? {} : null;
      const highlightPointsProps = typeof props.highlight?.points === "object" ? props.highlight.points : null;
      return {
        data: seriesTooltipData,
        y: stackSeries ? (d) => getStackData(s, d, i)[1] : s.value ?? (s.data ? void 0 : s.key),
        lines: i == 0,
        onPointClick: onPointClick ? (e, detail) => onPointClick(e, { ...detail, series: s }) : void 0,
        onPointEnter: () => seriesState.highlightKey.current = s.key,
        onPointLeave: () => seriesState.highlightKey.current = null,
        ...props.highlight,
        opacity: seriesState.highlightKey.current && seriesState.highlightKey.current !== s.key ? 0.1 : 1,
        points: props.highlight?.points == false ? false : { ...highlightPointsProps, fill: s.color }
      };
    }
    function getLegendProps() {
      return createLegendProps({
        seriesState,
        props: {
          ...props.legend,
          ...typeof legend === "object" ? legend : null
        }
      });
    }
    function getGridProps() {
      return {
        x: radial,
        y: true,
        ...typeof grid === "object" ? grid : null,
        ...props.grid
      };
    }
    if (profile) {
      console.time("AreaChart render");
    }
    setTooltipMetaContext({
      type: "area",
      get stackSeries() {
        return stackSeries;
      },
      get visibleSeries() {
        return seriesState.visibleSeries;
      }
    });
    function resolveAccessor(acc) {
      if (stackSeries) {
        return (d) => isStackData(d) ? seriesState.visibleSeries.flatMap((s, i) => d.stackData[i]) : void 0;
      }
      if (acc) return acc;
      return seriesState.visibleSeries.map((s) => s.value ?? s.key);
    }
    function getAxisProps(axisDirection) {
      if (axisDirection === "y") {
        return {
          placement: radial ? "radius" : "left",
          format: seriesLayout === "stackExpand" ? "percentRound" : void 0,
          ...typeof axis === "object" ? axis : null,
          ...props.yAxis
        };
      }
      return {
        placement: radial ? "angle" : "bottom",
        ...typeof axis === "object" ? axis : null,
        ...props.xAxis
      };
    }
    function getRuleProps() {
      return {
        x: 0,
        y: 0,
        ...typeof rule === "object" ? rule : null,
        ...props.rule
      };
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      {
        let children = function($$renderer4, { context: context2 }) {
          const snippetProps = {
            context: context2,
            series,
            visibleSeries: seriesState.visibleSeries,
            getAreaProps,
            getLabelsProps,
            getPointsProps,
            getHighlightProps,
            getLegendProps,
            getGridProps,
            getAxisProps,
            getRuleProps,
            highlightKey: seriesState.highlightKey.current,
            setHighlightKey: seriesState.highlightKey.set
          };
          if (childrenProp) {
            $$renderer4.push("<!--[-->");
            childrenProp($$renderer4, snippetProps);
            $$renderer4.push(`<!---->`);
          } else {
            $$renderer4.push("<!--[!-->");
            belowContext?.($$renderer4, snippetProps);
            $$renderer4.push(`<!----> `);
            Layer($$renderer4, spread_props([
              { type: renderContext },
              asAny(renderContext === "canvas" ? props.canvas : props.svg),
              {
                center: radial,
                debug,
                children: ($$renderer5) => {
                  if (typeof grid === "function") {
                    $$renderer5.push("<!--[-->");
                    grid($$renderer5, snippetProps);
                    $$renderer5.push(`<!---->`);
                  } else {
                    $$renderer5.push("<!--[!-->");
                    if (grid) {
                      $$renderer5.push("<!--[-->");
                      Grid($$renderer5, spread_props([getGridProps()]));
                    } else {
                      $$renderer5.push("<!--[!-->");
                    }
                    $$renderer5.push(`<!--]-->`);
                  }
                  $$renderer5.push(`<!--]--> `);
                  ChartClipPath($$renderer5, {
                    disabled: !brush,
                    children: ($$renderer6) => {
                      ChartAnnotations($$renderer6, {
                        annotations,
                        layer: "below",
                        highlightKey: seriesState.highlightKey.current,
                        visibleSeries: seriesState.visibleSeries
                      });
                      $$renderer6.push(`<!----> `);
                      belowMarks?.($$renderer6, snippetProps);
                      $$renderer6.push(`<!----> `);
                      if (marks) {
                        $$renderer6.push("<!--[-->");
                        marks($$renderer6, snippetProps);
                        $$renderer6.push(`<!---->`);
                      } else {
                        $$renderer6.push("<!--[!-->");
                        $$renderer6.push(`<!--[-->`);
                        const each_array = ensure_array_like(seriesState.visibleSeries);
                        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                          let s = each_array[i];
                          Area($$renderer6, spread_props([getAreaProps(s, i)]));
                        }
                        $$renderer6.push(`<!--]-->`);
                      }
                      $$renderer6.push(`<!--]-->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!----> `);
                  aboveMarks?.($$renderer5, snippetProps);
                  $$renderer5.push(`<!----> `);
                  if (typeof axis === "function") {
                    $$renderer5.push("<!--[-->");
                    axis($$renderer5, snippetProps);
                    $$renderer5.push(`<!----> `);
                    if (typeof rule === "function") {
                      $$renderer5.push("<!--[-->");
                      rule($$renderer5, snippetProps);
                      $$renderer5.push(`<!---->`);
                    } else {
                      $$renderer5.push("<!--[!-->");
                      if (rule) {
                        $$renderer5.push("<!--[-->");
                        Rule($$renderer5, spread_props([getRuleProps()]));
                      } else {
                        $$renderer5.push("<!--[!-->");
                      }
                      $$renderer5.push(`<!--]-->`);
                    }
                    $$renderer5.push(`<!--]-->`);
                  } else {
                    $$renderer5.push("<!--[!-->");
                    if (axis) {
                      $$renderer5.push("<!--[-->");
                      if (axis !== "x") {
                        $$renderer5.push("<!--[-->");
                        Axis($$renderer5, spread_props([getAxisProps("y")]));
                      } else {
                        $$renderer5.push("<!--[!-->");
                      }
                      $$renderer5.push(`<!--]--> `);
                      if (axis !== "y") {
                        $$renderer5.push("<!--[-->");
                        Axis($$renderer5, spread_props([getAxisProps("x")]));
                      } else {
                        $$renderer5.push("<!--[!-->");
                      }
                      $$renderer5.push(`<!--]--> `);
                      if (typeof rule === "function") {
                        $$renderer5.push("<!--[-->");
                        rule($$renderer5, snippetProps);
                        $$renderer5.push(`<!---->`);
                      } else {
                        $$renderer5.push("<!--[!-->");
                        if (rule) {
                          $$renderer5.push("<!--[-->");
                          Rule($$renderer5, spread_props([getRuleProps()]));
                        } else {
                          $$renderer5.push("<!--[!-->");
                        }
                        $$renderer5.push(`<!--]-->`);
                      }
                      $$renderer5.push(`<!--]-->`);
                    } else {
                      $$renderer5.push("<!--[!-->");
                    }
                    $$renderer5.push(`<!--]-->`);
                  }
                  $$renderer5.push(`<!--]--> `);
                  ChartClipPath($$renderer5, {
                    disabled: !brush,
                    full: true,
                    children: ($$renderer6) => {
                      if (typeof points === "function") {
                        $$renderer6.push("<!--[-->");
                        points($$renderer6, snippetProps);
                        $$renderer6.push(`<!---->`);
                      } else {
                        $$renderer6.push("<!--[!-->");
                        if (points) {
                          $$renderer6.push("<!--[-->");
                          $$renderer6.push(`<!--[-->`);
                          const each_array_1 = ensure_array_like(seriesState.visibleSeries);
                          for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
                            let s = each_array_1[i];
                            Points($$renderer6, spread_props([getPointsProps(s, i)]));
                          }
                          $$renderer6.push(`<!--]-->`);
                        } else {
                          $$renderer6.push("<!--[!-->");
                        }
                        $$renderer6.push(`<!--]-->`);
                      }
                      $$renderer6.push(`<!--]--> `);
                      if (typeof highlight === "function") {
                        $$renderer6.push("<!--[-->");
                        highlight($$renderer6, snippetProps);
                        $$renderer6.push(`<!---->`);
                      } else {
                        $$renderer6.push("<!--[!-->");
                        if (highlight) {
                          $$renderer6.push("<!--[-->");
                          $$renderer6.push(`<!--[-->`);
                          const each_array_2 = ensure_array_like(seriesState.visibleSeries);
                          for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
                            let s = each_array_2[i];
                            Highlight($$renderer6, spread_props([getHighlightProps(s, i)]));
                          }
                          $$renderer6.push(`<!--]-->`);
                        } else {
                          $$renderer6.push("<!--[!-->");
                        }
                        $$renderer6.push(`<!--]-->`);
                      }
                      $$renderer6.push(`<!--]--> `);
                      if (typeof labels === "function") {
                        $$renderer6.push("<!--[-->");
                        labels($$renderer6, snippetProps);
                        $$renderer6.push(`<!---->`);
                      } else {
                        $$renderer6.push("<!--[!-->");
                        if (labels) {
                          $$renderer6.push("<!--[-->");
                          $$renderer6.push(`<!--[-->`);
                          const each_array_3 = ensure_array_like(seriesState.visibleSeries);
                          for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
                            let s = each_array_3[i];
                            Labels($$renderer6, spread_props([getLabelsProps(s, i)]));
                          }
                          $$renderer6.push(`<!--]-->`);
                        } else {
                          $$renderer6.push("<!--[!-->");
                        }
                        $$renderer6.push(`<!--]-->`);
                      }
                      $$renderer6.push(`<!--]--> `);
                      ChartAnnotations($$renderer6, {
                        annotations,
                        layer: "above",
                        highlightKey: seriesState.highlightKey.current,
                        visibleSeries: seriesState.visibleSeries
                      });
                      $$renderer6.push(`<!---->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer5.push(`<!---->`);
                },
                $$slots: { default: true }
              }
            ]));
            $$renderer4.push(`<!----> `);
            aboveContext?.($$renderer4, snippetProps);
            $$renderer4.push(`<!----> `);
            if (typeof legend === "function") {
              $$renderer4.push("<!--[-->");
              legend($$renderer4, snippetProps);
              $$renderer4.push(`<!---->`);
            } else {
              $$renderer4.push("<!--[!-->");
              if (legend) {
                $$renderer4.push("<!--[-->");
                Legend($$renderer4, spread_props([getLegendProps()]));
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]--> `);
            if (typeof tooltip === "function") {
              $$renderer4.push("<!--[-->");
              tooltip($$renderer4, snippetProps);
              $$renderer4.push(`<!---->`);
            } else {
              $$renderer4.push("<!--[!-->");
              if (tooltip) {
                $$renderer4.push("<!--[-->");
                DefaultTooltip($$renderer4, {
                  tooltipProps: props.tooltip,
                  seriesState,
                  canHaveTotal: stackSeries
                });
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]-->`);
          }
          $$renderer4.push(`<!--]-->`);
        };
        Chart($$renderer3, spread_props([
          {
            data: chartData,
            x,
            xDomain,
            y: resolveAccessor(y),
            yBaseline: 0,
            yNice: true,
            radial,
            padding: radial ? void 0 : defaultChartPadding(axis, legend)
          },
          restProps,
          {
            tooltip: tooltip === false ? false : {
              mode: "quadtree-x",
              onclick: onTooltipClick,
              debug,
              ...props.tooltip?.context,
              ...typeof tooltip === "object" ? tooltip : null
            },
            brush: brush && (brush === true || brush.mode == void 0 || brush.mode === "integrated") ? {
              axis: "x",
              resetOnEnd: true,
              xDomain,
              ...brushProps,
              onBrushEnd: (e) => {
                xDomain = e.xDomain;
                brushProps.onBrushEnd?.(e);
              }
            } : false,
            get context() {
              return context;
            },
            set context($$value) {
              context = $$value;
              $$settled = false;
            },
            children,
            $$slots: { default: true }
          }
        ]));
      }
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { context });
  });
}
function Chart_tooltip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    function defaultFormatter(value, _payload) {
      return `${value}`;
    }
    let {
      ref = null,
      class: className,
      hideLabel = false,
      indicator = "dot",
      hideIndicator = false,
      labelKey,
      label,
      labelFormatter = defaultFormatter,
      labelClassName,
      formatter,
      nameKey,
      color,
      $$slots,
      $$events,
      ...restProps
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } = $$props;
    const chart = useChart();
    const tooltipCtx = getTooltipContext();
    const formattedLabel = (() => {
      if (hideLabel || !tooltipCtx.payload?.length) return null;
      const [item] = tooltipCtx.payload;
      const key = labelKey ?? item?.label ?? item?.name ?? "value";
      const itemConfig = getPayloadConfigFromPayload(chart.config, item, key);
      const value = !labelKey && typeof label === "string" ? chart.config[label]?.label ?? label : itemConfig?.label ?? item.label;
      if (value === void 0) return null;
      if (!labelFormatter) return value;
      return labelFormatter(value, tooltipCtx.payload);
    })();
    const nestLabel = tooltipCtx.payload.length === 1 && indicator !== "dot";
    function TooltipLabel($$renderer3) {
      if (formattedLabel) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div${attr_class(clsx(cn("font-medium", labelClassName)))}>`);
        if (typeof formattedLabel === "function") {
          $$renderer3.push("<!--[-->");
          formattedLabel($$renderer3);
          $$renderer3.push(`<!---->`);
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`${escape_html(formattedLabel)}`);
        }
        $$renderer3.push(`<!--]--></div>`);
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]-->`);
    }
    $$renderer2.push(`<!---->`);
    Tooltip($$renderer2, {
      variant: "none",
      children: ($$renderer3) => {
        $$renderer3.push(`<div${attributes({
          class: clsx(cn("border-border/50 bg-background grid min-w-[9rem] items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl", className)),
          ...restProps
        })}>`);
        if (!nestLabel) {
          $$renderer3.push("<!--[-->");
          TooltipLabel($$renderer3);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> <div class="grid gap-1.5"><!--[-->`);
        const each_array = ensure_array_like(tooltipCtx.payload);
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let item = each_array[i];
          const key = `${nameKey || item.key || item.name || "value"}`;
          const itemConfig = getPayloadConfigFromPayload(chart.config, item, key);
          const indicatorColor = color || item.payload?.color || item.color;
          $$renderer3.push(`<div${attr_class(clsx(cn("[&>svg]:text-muted-foreground flex w-full flex-wrap items-stretch gap-2 [&>svg]:size-2.5", indicator === "dot" && "items-center")))}>`);
          if (formatter && item.value !== void 0 && item.name) {
            $$renderer3.push("<!--[-->");
            formatter($$renderer3, {
              value: item.value,
              name: item.name,
              item,
              index: i,
              payload: tooltipCtx.payload
            });
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[!-->");
            if (itemConfig?.icon) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`<!---->`);
              itemConfig.icon($$renderer3, {});
              $$renderer3.push(`<!---->`);
            } else {
              $$renderer3.push("<!--[!-->");
              if (!hideIndicator) {
                $$renderer3.push("<!--[-->");
                $$renderer3.push(`<div${attr_style(`--color-bg: ${stringify(indicatorColor)}; --color-border: ${stringify(indicatorColor)};`)}${attr_class(clsx(cn("shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)", {
                  "size-2.5": indicator === "dot",
                  "h-full w-1": indicator === "line",
                  "w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                  "my-0.5": nestLabel && indicator === "dashed"
                })))}></div>`);
              } else {
                $$renderer3.push("<!--[!-->");
              }
              $$renderer3.push(`<!--]-->`);
            }
            $$renderer3.push(`<!--]--> <div${attr_class(clsx(cn("flex flex-1 shrink-0 justify-between leading-none", nestLabel ? "items-end" : "items-center")))}><div class="grid gap-1.5">`);
            if (nestLabel) {
              $$renderer3.push("<!--[-->");
              TooltipLabel($$renderer3);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--> <span class="text-muted-foreground">${escape_html(itemConfig?.label || item.name)}</span></div> `);
            if (item.value !== void 0) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`<span class="text-foreground font-mono font-medium tabular-nums">${escape_html(item.value.toLocaleString())}</span>`);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--></div>`);
          }
          $$renderer3.push(`<!--]--></div>`);
        }
        $$renderer3.push(`<!--]--></div></div>`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!---->`);
    bind_props($$props, { ref });
  });
}
function GradeChart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { assignments, gradeCategories, error = false } = $$props;
    const chartData = (() => {
      if (gradeCategories) {
        const assignmentsByDate = new SvelteMap();
        const calculableAssignments = getCalculableAssignmentsWithCategories(assignments);
        calculableAssignments.forEach((assignment) => {
          const ms = assignment.date.getTime();
          const existingAssignments = assignmentsByDate.get(ms) ?? [];
          assignmentsByDate.set(ms, [...existingAssignments, assignment]);
        });
        const entries = [...assignmentsByDate.entries()].toSorted(([ms_a], [ms_b]) => ms_a - ms_b);
        return entries.map(([ms, assignments2], i) => {
          const assignmentsUntil = entries.map((entry) => entry[1]).slice(0, i + 1).flat();
          const grade = calculateCourseGradePercentageFromCategories(getPointsByCategory(assignmentsUntil), gradeCategories);
          const metadata = { assignmentsOnDate: assignments2 };
          return { date: new Date(ms), grade, metadata };
        }).filter((x) => x !== null);
      } else {
        const assignmentsByDate = new SvelteMap();
        const calculableAssignments = getCalculableAssignments(assignments);
        calculableAssignments.forEach((assignment) => {
          const ms = assignment.date.getTime();
          const existingAssignments = assignmentsByDate.get(ms) ?? [];
          assignmentsByDate.set(ms, [...existingAssignments, assignment]);
        });
        const entries = [...assignmentsByDate.entries()].toSorted(([ms_a], [ms_b]) => ms_a - ms_b);
        return entries.map(([ms, assignments2], i) => {
          const assignmentsUntil = entries.map((entry) => entry[1]).slice(0, i + 1).flat();
          const grade = calculateCourseGradePercentageFromTotals(assignmentsUntil);
          const metadata = { assignmentsOnDate: assignments2 };
          return { date: new Date(ms), grade, metadata };
        }).filter((x) => x !== null);
      }
    })();
    const dayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" });
    const percentFormatter = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 3 });
    $$renderer2.push(`<!---->`);
    Chart_container($$renderer2, {
      config: {},
      class: "m-4 aspect-auto h-64",
      children: ($$renderer3) => {
        {
          let tooltip = function($$renderer4) {
            $$renderer4.push(`<!---->`);
            {
              let formatter = function($$renderer5, { value, item }) {
                $$renderer5.push(`<div><p>${escape_html(percentFormatter.format(Number(value) / 100))}</p> <!--[-->`);
                const each_array = ensure_array_like(item.payload.metadata.assignmentsOnDate);
                for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                  let assignment = each_array[$$index];
                  $$renderer5.push(`<p>${escape_html(assignment.name)}</p>`);
                }
                $$renderer5.push(`<!--]--></div>`);
              };
              Chart_tooltip($$renderer4, {
                labelFormatter: dayFormatter.format,
                hideIndicator: true,
                formatter,
                $$slots: { formatter: true }
              });
            }
            $$renderer4.push(`<!---->`);
          }, marks = function($$renderer4) {
            {
              let children = function($$renderer5, { gradient }) {
                Area($$renderer5, {
                  line: {
                    class: cn(["stroke-2", error ? "stroke-chart-error" : "stroke-chart"])
                  },
                  fill: gradient
                });
              };
              LinearGradient($$renderer4, {
                stops: [
                  "var(--tw-gradient-from)",
                  "var(--tw-gradient-via)",
                  "var(--tw-gradient-to)"
                ],
                class: error ? "from-chart-bg-error/50 via-chart-bg-error/15 to-chart-bg-error/1" : "from-chart-bg/50 via-chart-bg/15 to-chart-bg/1",
                vertical: true,
                children,
                $$slots: { default: true }
              });
            }
            $$renderer4.push(`<!----> `);
            Points($$renderer4, { r: 4, class: error ? "fill-chart-error" : "fill-chart" });
            $$renderer4.push(`<!---->`);
          };
          AreaChart($$renderer3, {
            data: chartData,
            x: "date",
            y: "grade",
            yDomain: null,
            tooltip,
            marks,
            $$slots: { tooltip: true, marks: true }
          });
        }
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!---->`);
  });
}
function Dialog_trigger($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { ref = null, $$slots, $$events, ...restProps } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Dialog_trigger$1($$renderer3, spread_props([
        { "data-slot": "dialog-trigger" },
        restProps,
        {
          get ref() {
            return ref;
          },
          set ref($$value) {
            ref = $$value;
            $$settled = false;
          }
        }
      ]));
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref });
  });
}
function Radio_group($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      value = "",
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Radio_group$1($$renderer3, spread_props([
        {
          "data-slot": "radio-group",
          class: cn("grid gap-3", className)
        },
        restProps,
        {
          get ref() {
            return ref;
          },
          set ref($$value) {
            ref = $$value;
            $$settled = false;
          },
          get value() {
            return value;
          },
          set value($$value) {
            value = $$value;
            $$settled = false;
          }
        }
      ]));
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref, value });
  });
}
function Radio_group_item($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      {
        let children = function($$renderer4, { checked }) {
          $$renderer4.push(`<div data-slot="radio-group-indicator" class="relative flex items-center justify-center">`);
          if (checked) {
            $$renderer4.push("<!--[-->");
            Circle$1($$renderer4, {
              class: "fill-primary absolute start-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2"
            });
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div>`);
        };
        Radio_group_item$1($$renderer3, spread_props([
          {
            "data-slot": "radio-group-item",
            class: cn("border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", className)
          },
          restProps,
          {
            get ref() {
              return ref;
            },
            set ref($$value) {
              ref = $$value;
              $$settled = false;
            },
            children,
            $$slots: { default: true }
          }
        ]));
      }
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref });
  });
}
function Square_dashed_mouse_pointer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"
        }
      ],
      ["path", { "d": "M5 3a2 2 0 0 0-2 2" }],
      ["path", { "d": "M19 3a2 2 0 0 1 2 2" }],
      ["path", { "d": "M5 21a2 2 0 0 1-2-2" }],
      ["path", { "d": "M9 3h1" }],
      ["path", { "d": "M9 21h2" }],
      ["path", { "d": "M14 3h1" }],
      ["path", { "d": "M3 9v1" }],
      ["path", { "d": "M21 9v2" }],
      ["path", { "d": "M3 14v1" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "square-dashed-mouse-pointer" },
      /**
       * @component @name SquareDashedMousePointer
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIuMDM0IDEyLjY4MWEuNDk4LjQ5OCAwIDAgMSAuNjQ3LS42NDdsOSAzLjVhLjUuNSAwIDAgMS0uMDMzLjk0M2wtMy40NDQgMS4wNjhhMSAxIDAgMCAwLS42Ni42NmwtMS4wNjcgMy40NDNhLjUuNSAwIDAgMS0uOTQzLjAzM3oiIC8+CiAgPHBhdGggZD0iTTUgM2EyIDIgMCAwIDAtMiAyIiAvPgogIDxwYXRoIGQ9Ik0xOSAzYTIgMiAwIDAgMSAyIDIiIC8+CiAgPHBhdGggZD0iTTUgMjFhMiAyIDAgMCAxLTItMiIgLz4KICA8cGF0aCBkPSJNOSAzaDEiIC8+CiAgPHBhdGggZD0iTTkgMjFoMiIgLz4KICA8cGF0aCBkPSJNMTQgM2gxIiAvPgogIDxwYXRoIGQ9Ik0zIDl2MSIgLz4KICA8cGF0aCBkPSJNMjEgOXYyIiAvPgogIDxwYXRoIGQ9Ik0zIDE0djEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/square-dashed-mouse-pointer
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
function Square_mouse_pointer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"
        }
      ],
      [
        "path",
        {
          "d": "M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"
        }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "square-mouse-pointer" },
      /**
       * @component @name SquareMousePointer
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIuMDM0IDEyLjY4MWEuNDk4LjQ5OCAwIDAgMSAuNjQ3LS42NDdsOSAzLjVhLjUuNSAwIDAgMS0uMDMzLjk0M2wtMy40NDQgMS4wNjhhMSAxIDAgMCAwLS42Ni42NmwtMS4wNjcgMy40NDNhLjUuNSAwIDAgMS0uOTQzLjAzM3oiIC8+CiAgPHBhdGggZD0iTTIxIDExVjVhMiAyIDAgMCAwLTItMkg1YTIgMiAwIDAgMC0yIDJ2MTRhMiAyIDAgMCAwIDIgMmg2IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/square-mouse-pointer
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
function TargetGradeCalculator($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const {
      assignments,
      categoryColors,
      initialGradePercentage,
      gradeCategoryWeightProportions,
      onclose
    } = $$props;
    let targetGradePercentage = initialGradePercentage;
    let targetAssignmentId = "";
    let targetAssignment = targetAssignmentId !== "" ? assignments.find((assignment) => assignment.id === targetAssignmentId) : void 0;
    const categoryDependentOptions = gradeCategoryWeightProportions && targetAssignment?.category ? {
      hasCategories: true,
      otherAssignments: getCalculableAssignmentsWithCategories(assignments).filter(({ id }) => id !== targetAssignment?.id),
      gradeCategoryWeightProportions,
      assignmentCategoryName: targetAssignment.category
    } : gradeCategoryWeightProportions === void 0 ? {
      hasCategories: false,
      otherAssignments: getCalculableAssignments(assignments).filter(({ id }) => id !== targetAssignment?.id)
    } : void 0;
    const targetGradePointsNeeded = targetGradePercentage !== void 0 && targetAssignment?.pointsPossible !== void 0 && categoryDependentOptions ? calculatePointsNeededForTargetGrade({
      targetGradePercentage,
      assignmentPointsPossible: targetAssignment.pointsPossible,
      ...categoryDependentOptions
    }) : void 0;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Item($$renderer3, {
        variant: "outline",
        class: "mx-auto w-fit flex-col",
        children: ($$renderer4) => {
          $$renderer4.push(`<div class="flex w-full justify-between"><!---->`);
          Item_title($$renderer4, {
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Target Grade Calculator`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            onclick: onclose,
            variant: "outline",
            size: "icon-sm",
            children: ($$renderer5) => {
              X($$renderer5, {});
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----></div> <div class="grid grid-flow-col grid-rows-2 gap-x-4">`);
          Label($$renderer4, {
            for: "target-grade-input",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Target grade`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <p class="flex items-center text-sm">`);
          Number_input($$renderer4, {
            id: "target-grade-input",
            class: "w-20 text-right",
            get value() {
              return targetGradePercentage;
            },
            set value($$value) {
              targetGradePercentage = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!---->%</p> `);
          Label($$renderer4, {
            for: "target-assignment-input",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Target assignment`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <!---->`);
          Dialog($$renderer4, {
            children: ($$renderer5) => {
              if (targetAssignment) {
                $$renderer5.push("<!--[-->");
                $$renderer5.push(`<p class="flex items-center gap-2">${escape_html(targetAssignment.name)} <!---->`);
                Dialog_trigger($$renderer5, {
                  class: buttonVariants({ variant: "outline", size: "icon" }),
                  title: "Select another assignment",
                  children: ($$renderer6) => {
                    Square_dashed_mouse_pointer($$renderer6, {});
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!----></p>`);
              } else {
                $$renderer5.push("<!--[!-->");
                $$renderer5.push(`<!---->`);
                Dialog_trigger($$renderer5, {
                  class: [buttonVariants({ variant: "default" }), "w-fit"],
                  children: ($$renderer6) => {
                    Square_mouse_pointer($$renderer6, {});
                    $$renderer6.push(`<!----> Select`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!---->`);
              }
              $$renderer5.push(`<!--]--> <!---->`);
              Dialog_content($$renderer5, {
                class: "flex h-[calc(100%-2rem)] max-h-full w-[calc(100%-2rem)] flex-col sm:max-w-3xl",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->`);
                  Dialog_header($$renderer6, {
                    class: "text-start",
                    children: ($$renderer7) => {
                      $$renderer7.push(`<!---->`);
                      Dialog_title($$renderer7, {
                        children: ($$renderer8) => {
                          $$renderer8.push(`<!---->Select Assignment`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer7.push(`<!----> <!---->`);
                      Dialog_description($$renderer7, {
                        children: ($$renderer8) => {
                          $$renderer8.push(`<!---->To use an assignment that has not yet been entered, first create it as a hypothetical
						assignment, then select it in this menu.`);
                        },
                        $$slots: { default: true }
                      });
                      $$renderer7.push(`<!---->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer6.push(`<!----> <!---->`);
                  Radio_group($$renderer6, {
                    class: "overflow-y-scroll",
                    get value() {
                      return targetAssignmentId;
                    },
                    set value($$value) {
                      targetAssignmentId = $$value;
                      $$settled = false;
                    },
                    children: ($$renderer7) => {
                      $$renderer7.push(`<!--[-->`);
                      const each_array = ensure_array_like(assignments);
                      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                        let {
                          name,
                          id,
                          pointsEarned,
                          pointsPossible,
                          unscaledPoints,
                          extraCredit,
                          notForGrade,
                          hidden,
                          newHypothetical,
                          category,
                          date,
                          comments
                        } = each_array[$$index];
                        $$renderer7.push(`<!---->`);
                        Field($$renderer7, {
                          orientation: "horizontal",
                          children: ($$renderer8) => {
                            $$renderer8.push(`<!---->`);
                            Radio_group_item($$renderer8, { value: id, id: `assignment-picker-${stringify(id)}` });
                            $$renderer8.push(`<!----> <!---->`);
                            Field_label($$renderer8, {
                              for: `assignment-picker-${stringify(id)}`,
                              class: "block",
                              children: ($$renderer9) => {
                                AssignmentCard($$renderer9, {
                                  name,
                                  id,
                                  pointsEarned,
                                  pointsPossible,
                                  unscaledPoints,
                                  extraCredit,
                                  notForGrade,
                                  hidden,
                                  showHypotheticalLabel: newHypothetical,
                                  categoryBadge: category !== void 0 ? {
                                    name: category,
                                    color: categoryColors.get(category) ?? "default"
                                  } : void 0,
                                  date,
                                  comments
                                });
                              },
                              $$slots: { default: true }
                            });
                            $$renderer8.push(`<!---->`);
                          },
                          $$slots: { default: true }
                        });
                        $$renderer7.push(`<!---->`);
                      }
                      $$renderer7.push(`<!--]-->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer6.push(`<!---->`);
                },
                $$slots: { default: true }
              });
              $$renderer5.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----></div> <div class="w-full">`);
          if (targetAssignment?.pointsPossible !== void 0 && !(gradeCategoryWeightProportions && targetAssignment.category === void 0) && targetGradePointsNeeded !== void 0) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<p class="text-sm">Required assignment grade:</p> <div class="mt-2 ml-auto w-fit text-lg">`);
            NumberFlowGroup($$renderer4, {
              children: ($$renderer5) => {
                NumberFlow($$renderer5, {
                  value: targetGradePointsNeeded,
                  format: { maximumFractionDigits: 3 },
                  spinTiming: { duration: 400, easing: numberFlowDefaultEasing },
                  suffix: `/${stringify(targetAssignment.pointsPossible)} `,
                  class: "font-bold [&::part(suffix)]:ml-[0.0625em] [&::part(suffix)]:text-sm [&::part(suffix)]:font-normal [&::part(suffix)]:text-gray-300 [&::part(suffix)]:dark:text-gray-400"
                });
                $$renderer5.push(`<!----> `);
                NumberFlow($$renderer5, {
                  value: targetGradePointsNeeded / targetAssignment.pointsPossible,
                  format: { style: "percent", maximumFractionDigits: 3 },
                  spinTiming: { duration: 400, easing: numberFlowDefaultEasing },
                  class: "font-bold"
                });
                $$renderer5.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----></div>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (targetAssignment && targetAssignment.pointsPossible === void 0) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<p class="mt-4 text-sm">Selected assignment is missing the "points possible" value.</p>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          if (targetAssignment && gradeCategoryWeightProportions && targetAssignment.category === void 0) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<p class="mt-4 text-sm">Selected assignment is missing a category.</p>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div>`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const synergyCourse = page.params.index !== void 0 ? getActiveGradebook()?.Courses.Course?.[parseInt(page.params.index)] : void 0;
    const mark = synergyCourse?.Marks?.Mark[0];
    const courseName = synergyCourse ? removeCourseType(synergyCourse._CourseName) : "";
    const synergyGradePercentage = parseFloat(mark?._CalculatedScoreRaw ?? "");
    const categories = synergyCourse ? getSynergyCourseAssignmentCategories(synergyCourse) : void 0;
    const gradeCategories = categories?.filter((category) => category.name !== "TOTAL");
    const synergyAssignments = mark?.Assignments?.Assignment ?? [];
    const realAssignments = calculateAssignmentGPCs(synergyAssignments.map(parseSynergyAssignment), gradeCategories);
    const hiddenAssignments = categories ? getHiddenAssignmentsFromCategories(categories, getPointsByCategory(getCalculableAssignments(realAssignments))) : [];
    const assignments = [...hiddenAssignments, ...realAssignments];
    let hypotheticalMode = false;
    let calculatedGrade = NaN;
    let hypotheticalGrade = NaN;
    let rawGradeCalcMatches = gradesMatch(calculatedGrade, synergyGradePercentage);
    let reactiveAssignments = [];
    function initReactiveAssignments() {
      reactiveAssignments = assignments.map((assignment) => {
        const reactiveAssignment = { ...assignment, reactive: true };
        return reactiveAssignment;
      });
      const calculable = getCalculableAssignments(assignments);
      calculatedGrade = gradeCategories ? calculateCourseGradePercentageFromCategories(getPointsByCategory(calculable), gradeCategories) : calculateCourseGradePercentageFromTotals(calculable);
      hypotheticalGrade = calculatedGrade;
      showTargetGradeCalculator = false;
    }
    function recalculateGradePercentage() {
      if (gradeCategories === void 0) {
        reactiveAssignments = calculateAssignmentGPCsFromTotals(reactiveAssignments);
        const calculable = getCalculableAssignments(reactiveAssignments);
        hypotheticalGrade = calculateCourseGradePercentageFromTotals(calculable);
      } else {
        reactiveAssignments = calculateAssignmentGPCsFromCategories(reactiveAssignments, gradeCategories);
        const calculable = getCalculableAssignmentsWithCategories(reactiveAssignments);
        hypotheticalGrade = calculateCourseGradePercentageFromCategories(getPointsByCategory(calculable), gradeCategories);
      }
    }
    const pointsByCategory = getPointsByCategoryMap(getCalculableAssignmentsWithCategories(reactiveAssignments));
    function addHypotheticalAssignment() {
      const newHypotheticalAssignment = {
        name: "Hypothetical Assignment",
        id: randomAssignmentID(),
        pointsEarned: void 0,
        pointsPossible: void 0,
        unscaledPoints: void 0,
        extraCredit: false,
        gradePercentageChange: void 0,
        notForGrade: false,
        hidden: false,
        category: void 0,
        newHypothetical: true,
        date: /* @__PURE__ */ new Date(),
        reactive: true
      };
      reactiveAssignments = [newHypotheticalAssignment, ...reactiveAssignments];
    }
    const prefix = hypotheticalMode ? "" : `${mark?._CalculatedScoreString} `;
    const grade = hypotheticalMode ? hypotheticalGrade / 100 : mark ? parseFloat(mark._CalculatedScoreRaw) / 100 : void 0;
    const unseenAssignments = realAssignments.filter(({ id }) => !seenAssignmentIDs.has(id));
    let pinChart = false;
    let showTargetGradeCalculator = false;
    function toggleTargetGradeCalculator() {
      showTargetGradeCalculator = !showTargetGradeCalculator;
    }
    const gradeCategoryWeightProportions = gradeCategories ? new Map(gradeCategories.map(({ name, weightPercentage }) => [name, weightPercentage / 100])) : void 0;
    const roundedGradePercentage = grade !== void 0 ? Math.round(grade * 100 * 1e3) / 1e3 : void 0;
    const realCategoryNames = new Set(realAssignments.map((assignment) => assignment.category).toSorted());
    const assignmentCategoryNames = hypotheticalMode ? /* @__PURE__ */ new Set([
      ...realCategoryNames,
      ...reactiveAssignments.map((assignment) => assignment.category).filter((category) => category !== void 0).toSorted()
    ]) : realCategoryNames;
    const assignmentCategoryColors = new Map([
      .../* @__PURE__ */ new Set([
        ...realCategoryNames,
        ...(gradeCategories ?? []).map((category) => category.name).toSorted()
      ])
    ].map((name, i) => [name, tailwindColors[i * 4 % tailwindColors.length]]));
    let showCategoryTable = false;
    function markSeenAssignments() {
      realAssignments.forEach(({ id }) => seenAssignmentIDs.add(id));
      saveSeenAssignmentsToLocalStorage(seenAssignmentIDs);
    }
    let triedHypotheticalMode = localStorage.getItem(LocalStorageKey.triedHypotheticalMode) === "true";
    function markHypotheticalModeTried() {
      triedHypotheticalMode = true;
      localStorage.setItem(LocalStorageKey.triedHypotheticalMode, "true");
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1ladhfx", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>${escape_html(courseName)} - ${escape_html(brand)}</title>`);
        });
      });
      if (synergyCourse) {
        let chart = function($$renderer4) {
          GradeChart($$renderer4, {
            assignments: hypotheticalMode ? reactiveAssignments : realAssignments,
            gradeCategories,
            error: !rawGradeCalcMatches
          });
        };
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div${attr_class(clsx([
          "bg-background sticky top-10 z-10 transition-all md:top-0",
          !pinChart && "md:bg-transparent"
        ]))}><div class="flex justify-between rounded-b-lg"><div class="bg-background flex items-center truncate rounded-br-xl px-4 py-2"><span class="truncate text-xl sm:text-2xl">${escape_html(courseName)}</span></div> <div class="bg-background flex shrink-0 items-center rounded-bl-xl px-4 py-2 text-xl sm:text-2xl">`);
        if (hypotheticalMode && !categories && !rawGradeCalcMatches) {
          $$renderer3.push("<!--[-->");
          Circle_alert($$renderer3, { class: "mr-2 h-5 w-5" });
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (grade !== void 0) {
          $$renderer3.push("<!--[-->");
          NumberFlow($$renderer3, {
            prefix,
            value: grade,
            format: { style: "percent", maximumFractionDigits: 3 },
            spinTiming: { duration: 400, easing: numberFlowDefaultEasing }
          });
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--></div></div> `);
        if (pinChart) {
          $$renderer3.push("<!--[-->");
          chart($$renderer3);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--></div> `);
        if (!rawGradeCalcMatches) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="m-4 flex justify-center">`);
          CalculationError($$renderer3, { hypotheticalMode });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (!pinChart) {
          $$renderer3.push("<!--[-->");
          chart($$renderer3);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> <div class="m-4 flex min-h-9 flex-wrap items-center gap-4"><div class="flex items-center gap-2">`);
        Checkbox($$renderer3, {
          onclick: markHypotheticalModeTried,
          id: "hypothetical-mode",
          title: "Hypothetical mode allows you to see what your grade would be if you got a certain score on an assignment.",
          get checked() {
            return hypotheticalMode;
          },
          set checked($$value) {
            hypotheticalMode = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----> `);
        Label($$renderer3, {
          for: "hypothetical-mode",
          class: demoState.enabled && !triedHypotheticalMode ? "animate-underline-in font-bold underline decoration-transparent decoration-2 underline-offset-3" : "",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Hypothetical Mode`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----></div> `);
        if (categories && gradeCategories) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="flex items-center gap-2">`);
          Checkbox($$renderer3, {
            id: "show-category-breakdown",
            get checked() {
              return showCategoryTable;
            },
            set checked($$value) {
              showCategoryTable = $$value;
              $$settled = false;
            }
          });
          $$renderer3.push(`<!----> `);
          Label($$renderer3, {
            for: "show-category-breakdown",
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->Show category breakdown`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> <div class="hidden items-center gap-2 sm:flex">`);
        Checkbox($$renderer3, {
          id: "pin-chart",
          get checked() {
            return pinChart;
          },
          set checked($$value) {
            pinChart = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----> `);
        Label($$renderer3, {
          for: "pin-chart",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Pin chart to top of screen`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----></div> `);
        if (hypotheticalMode) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="ml-auto flex flex-wrap gap-1">`);
          Button($$renderer3, {
            variant: "card",
            onclick: initReactiveAssignments,
            children: ($$renderer4) => {
              Rotate_ccw($$renderer4, { class: "mr-2 h-4 w-4" });
              $$renderer4.push(`<!----> Reset`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> `);
          if (!showTargetGradeCalculator) {
            $$renderer3.push("<!--[-->");
            $$renderer3.push(`<div>`);
            Button($$renderer3, {
              variant: "card",
              onclick: toggleTargetGradeCalculator,
              children: ($$renderer4) => {
                Columns_3_cog($$renderer4, { class: "mr-2 h-4 w-4" });
                $$renderer4.push(`<!----> Target Grade Calculator`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push(`<!----></div>`);
          } else {
            $$renderer3.push("<!--[!-->");
          }
          $$renderer3.push(`<!--]--> `);
          Button($$renderer3, {
            variant: "card",
            onclick: addHypotheticalAssignment,
            children: ($$renderer4) => {
              Grid_2x2_plus($$renderer4, { class: "mr-2 h-4 w-4" });
              $$renderer4.push(`<!----> Add Hypothetical Assignment`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--></div> `);
        if (categories && gradeCategories && showCategoryTable) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="m-4 flex justify-center">`);
          GradeCategoryTable($$renderer3, { gradeCategories, hypotheticalMode, pointsByCategory });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (hypotheticalMode && showTargetGradeCalculator) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="m-4">`);
          TargetGradeCalculator($$renderer3, {
            initialGradePercentage: roundedGradePercentage,
            assignments: reactiveAssignments,
            categoryColors: assignmentCategoryColors,
            gradeCategoryWeightProportions,
            onclose: toggleTargetGradeCalculator
          });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (synergyAssignments.length > 0 || hypotheticalMode) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div>`);
          AssignmentTabs($$renderer3, {
            assignments,
            reactiveAssignments,
            gradeCategories,
            assignmentCategoryNames,
            assignmentCategoryColors,
            hypotheticalMode,
            rawGradeCalcMatches,
            recalculateGradePercentage,
            seenAssignmentIDs
          });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`<div class="flex justify-center"><!---->`);
          Alert($$renderer3, {
            class: "mx-4 w-fit",
            children: ($$renderer4) => {
              Circle_x($$renderer4, {});
              $$renderer4.push(`<!----> <!---->`);
              Alert_title($$renderer4, {
                class: "line-clamp-none",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Looks like this this course doesn't have any assignments yet.`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----></div>`);
        }
        $$renderer3.push(`<!--]--> `);
        if (unseenAssignments.length > 0 && !hypotheticalMode) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="sticky bottom-8 mt-4 flex justify-center"><!---->`);
          Alert($$renderer3, {
            class: "flex w-fit items-center gap-4 shadow-lg/30",
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->`);
              Alert_title($$renderer4, {
                class: "tracking-normal",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->${escape_html(unseenAssignments.length)} new assignment${escape_html(unseenAssignments.length === 1 ? "" : "s")}`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----> `);
              Button($$renderer4, {
                onclick: markSeenAssignments,
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Mark as seen`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]-->`);
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]-->`);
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
