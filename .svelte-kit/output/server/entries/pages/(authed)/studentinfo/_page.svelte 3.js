import { ad as derived, af as props_id, a9 as attributes, ae as bind_props, a0 as spread_props, a1 as attr_class, a3 as clsx, ac as head, a8 as escape_html, a2 as attr, ab as stringify, a4 as ensure_array_like } from "../../../../chunks/index2.js";
import { L as LocalStorageKey, a as acc } from "../../../../chunks/index5.js";
import { b as brand } from "../../../../chunks/brand.js";
import { L as LoadingBanner, R as RecordLoadError } from "../../../../chunks/RecordLoadError.js";
import { R as RefreshIndicator } from "../../../../chunks/item-content.js";
import { C as Context, a as attachRef, b as boxWith, S as SPACE, E as ENTER, w as watch, R as RovingFocusGroup, e as createBitsAttrs, f as boolToEmptyStrOrUndef, h as getDataOpenClosed, j as boolToStr, c as createId, n as noop, m as mergeProps } from "../../../../chunks/create-id.js";
import { o as on } from "../../../../chunks/events.js";
import { P as PresenceManager, a as afterTick } from "../../../../chunks/presence-manager.svelte.js";
import { c as cn } from "../../../../chunks/utils2.js";
import { C as Chevron_down } from "../../../../chunks/chevron-down.js";
import { B as Button } from "../../../../chunks/button.js";
import { C as Card } from "../../../../chunks/card.js";
import { C as Card_header, a as Card_title, b as Card_content } from "../../../../chunks/card-title.js";
import { C as Card_description } from "../../../../chunks/card-description.js";
import "clsx";
import { T as Table, a as Table_body, b as Table_row, c as Table_cell } from "../../../../chunks/table-row.js";
import { T as Textarea } from "../../../../chunks/textarea.js";
import { l as loadStudentInfo, s as studentInfoState } from "../../../../chunks/studentInfo.svelte.js";
import { I as Icon } from "../../../../chunks/Icon.js";
const accordionAttrs = createBitsAttrs({
  component: "accordion",
  parts: ["root", "trigger", "content", "item", "header"]
});
const AccordionRootContext = new Context("Accordion.Root");
const AccordionItemContext = new Context("Accordion.Item");
class AccordionBaseState {
  opts;
  rovingFocusGroup;
  attachment;
  constructor(opts) {
    this.opts = opts;
    this.rovingFocusGroup = new RovingFocusGroup({
      rootNode: this.opts.ref,
      candidateAttr: accordionAttrs.trigger,
      loop: this.opts.loop,
      orientation: this.opts.orientation
    });
    this.attachment = attachRef(this.opts.ref);
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    "data-orientation": this.opts.orientation.current,
    "data-disabled": boolToEmptyStrOrUndef(this.opts.disabled.current),
    [accordionAttrs.root]: "",
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class AccordionSingleState extends AccordionBaseState {
  opts;
  isMulti = false;
  constructor(opts) {
    super(opts);
    this.opts = opts;
    this.includesItem = this.includesItem.bind(this);
    this.toggleItem = this.toggleItem.bind(this);
  }
  includesItem(item) {
    return this.opts.value.current === item;
  }
  toggleItem(item) {
    this.opts.value.current = this.includesItem(item) ? "" : item;
  }
}
class AccordionMultiState extends AccordionBaseState {
  #value;
  isMulti = true;
  constructor(props) {
    super(props);
    this.#value = props.value;
    this.includesItem = this.includesItem.bind(this);
    this.toggleItem = this.toggleItem.bind(this);
  }
  includesItem(item) {
    return this.#value.current.includes(item);
  }
  toggleItem(item) {
    this.#value.current = this.includesItem(item) ? this.#value.current.filter((v) => v !== item) : [...this.#value.current, item];
  }
}
class AccordionRootState {
  static create(props) {
    const { type, ...rest } = props;
    const rootState = type === "single" ? new AccordionSingleState(rest) : new AccordionMultiState(rest);
    return AccordionRootContext.set(rootState);
  }
}
class AccordionItemState {
  static create(props) {
    return AccordionItemContext.set(new AccordionItemState({ ...props, rootState: AccordionRootContext.get() }));
  }
  opts;
  root;
  #isActive = derived(() => this.root.includesItem(this.opts.value.current));
  get isActive() {
    return this.#isActive();
  }
  set isActive($$value) {
    return this.#isActive($$value);
  }
  #isDisabled = derived(() => this.opts.disabled.current || this.root.opts.disabled.current);
  get isDisabled() {
    return this.#isDisabled();
  }
  set isDisabled($$value) {
    return this.#isDisabled($$value);
  }
  attachment;
  contentNode = null;
  contentPresence;
  constructor(opts) {
    this.opts = opts;
    this.root = opts.rootState;
    this.updateValue = this.updateValue.bind(this);
    this.attachment = attachRef(this.opts.ref);
    this.contentPresence = new PresenceManager({
      ref: boxWith(() => this.contentNode),
      open: boxWith(() => this.isActive)
    });
  }
  updateValue() {
    this.root.toggleItem(this.opts.value.current);
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    "data-state": getDataOpenClosed(this.isActive),
    "data-disabled": boolToEmptyStrOrUndef(this.isDisabled),
    "data-orientation": this.root.opts.orientation.current,
    [accordionAttrs.item]: "",
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class AccordionTriggerState {
  opts;
  itemState;
  #root;
  #isDisabled = derived(() => this.opts.disabled.current || this.itemState.opts.disabled.current || this.#root.opts.disabled.current);
  attachment;
  constructor(opts, itemState) {
    this.opts = opts;
    this.itemState = itemState;
    this.#root = itemState.root;
    this.onclick = this.onclick.bind(this);
    this.onkeydown = this.onkeydown.bind(this);
    this.attachment = attachRef(this.opts.ref);
  }
  static create(props) {
    return new AccordionTriggerState(props, AccordionItemContext.get());
  }
  onclick(e) {
    if (this.#isDisabled() || e.button !== 0) {
      e.preventDefault();
      return;
    }
    this.itemState.updateValue();
  }
  onkeydown(e) {
    if (this.#isDisabled()) return;
    if (e.key === SPACE || e.key === ENTER) {
      e.preventDefault();
      this.itemState.updateValue();
      return;
    }
    this.#root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    disabled: this.#isDisabled(),
    "aria-expanded": boolToStr(this.itemState.isActive),
    "aria-disabled": boolToStr(this.#isDisabled()),
    "data-disabled": boolToEmptyStrOrUndef(this.#isDisabled()),
    "data-state": getDataOpenClosed(this.itemState.isActive),
    "data-orientation": this.#root.opts.orientation.current,
    [accordionAttrs.trigger]: "",
    tabindex: 0,
    onclick: this.onclick,
    onkeydown: this.onkeydown,
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class AccordionContentState {
  opts;
  item;
  attachment;
  #originalStyles = void 0;
  #isMountAnimationPrevented = false;
  #dimensions = { width: 0, height: 0 };
  #open = derived(() => {
    if (this.opts.hiddenUntilFound.current) return this.item.isActive;
    return this.opts.forceMount.current || this.item.isActive;
  });
  get open() {
    return this.#open();
  }
  set open($$value) {
    return this.#open($$value);
  }
  constructor(opts, item) {
    this.opts = opts;
    this.item = item;
    this.#isMountAnimationPrevented = this.item.isActive;
    this.attachment = attachRef(this.opts.ref, (v) => this.item.contentNode = v);
    watch.pre(
      [
        () => this.opts.ref.current,
        () => this.opts.hiddenUntilFound.current
      ],
      ([node, hiddenUntilFound]) => {
        if (!node || !hiddenUntilFound) return;
        const handleBeforeMatch = () => {
          if (this.item.isActive) return;
          requestAnimationFrame(() => {
            this.item.updateValue();
          });
        };
        return on(node, "beforematch", handleBeforeMatch);
      }
    );
    watch([() => this.open, () => this.opts.ref.current], this.#updateDimensions);
  }
  static create(props) {
    return new AccordionContentState(props, AccordionItemContext.get());
  }
  #updateDimensions = ([_, node]) => {
    if (!node) return;
    afterTick(() => {
      const element = this.opts.ref.current;
      if (!element) return;
      this.#originalStyles ??= {
        transitionDuration: element.style.transitionDuration,
        animationName: element.style.animationName
      };
      element.style.transitionDuration = "0s";
      element.style.animationName = "none";
      const rect = element.getBoundingClientRect();
      this.#dimensions = { width: rect.width, height: rect.height };
      if (!this.#isMountAnimationPrevented && this.#originalStyles) {
        element.style.transitionDuration = this.#originalStyles.transitionDuration;
        element.style.animationName = this.#originalStyles.animationName;
      }
    });
  };
  get shouldRender() {
    return this.item.contentPresence.shouldRender;
  }
  #snippetProps = derived(() => ({ open: this.item.isActive }));
  get snippetProps() {
    return this.#snippetProps();
  }
  set snippetProps($$value) {
    return this.#snippetProps($$value);
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    "data-state": getDataOpenClosed(this.item.isActive),
    "data-disabled": boolToEmptyStrOrUndef(this.item.isDisabled),
    "data-orientation": this.item.root.opts.orientation.current,
    [accordionAttrs.content]: "",
    style: {
      "--bits-accordion-content-height": `${this.#dimensions.height}px`,
      "--bits-accordion-content-width": `${this.#dimensions.width}px`
    },
    hidden: this.opts.hiddenUntilFound.current && !this.item.isActive ? "until-found" : void 0,
    ...this.opts.hiddenUntilFound.current && !this.shouldRender ? {} : {
      hidden: this.opts.hiddenUntilFound.current ? !this.shouldRender : this.opts.forceMount.current ? void 0 : !this.shouldRender
    },
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
class AccordionHeaderState {
  opts;
  item;
  attachment;
  constructor(opts, item) {
    this.opts = opts;
    this.item = item;
    this.attachment = attachRef(this.opts.ref);
  }
  static create(props) {
    return new AccordionHeaderState(props, AccordionItemContext.get());
  }
  #props = derived(() => ({
    id: this.opts.id.current,
    role: "heading",
    "aria-level": this.opts.level.current,
    "data-heading-level": this.opts.level.current,
    "data-state": getDataOpenClosed(this.item.isActive),
    "data-orientation": this.item.root.opts.orientation.current,
    [accordionAttrs.header]: "",
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
function Accordion$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      disabled = false,
      children,
      child,
      type,
      value = void 0,
      ref = null,
      id = createId(uid),
      onValueChange = noop,
      loop = true,
      orientation = "vertical",
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    function handleDefaultValue() {
      if (value !== void 0) return;
      value = type === "single" ? "" : [];
    }
    handleDefaultValue();
    watch.pre(() => value, () => {
      handleDefaultValue();
    });
    const rootState = AccordionRootState.create({
      type,
      value: boxWith(() => value, (v) => {
        value = v;
        onValueChange(v);
      }),
      id: boxWith(() => id),
      disabled: boxWith(() => disabled),
      loop: boxWith(() => loop),
      orientation: boxWith(() => orientation),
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
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { value, ref });
  });
}
function Accordion_item$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    const defaultId = createId(uid);
    let {
      id = defaultId,
      disabled = false,
      value = defaultId,
      children,
      child,
      ref = null,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const itemState = AccordionItemState.create({
      value: boxWith(() => value),
      disabled: boxWith(() => disabled),
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v)
    });
    const mergedProps = mergeProps(restProps, itemState.props);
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
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
function Accordion_header($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId(uid),
      level = 2,
      children,
      child,
      ref = null,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const headerState = AccordionHeaderState.create({
      id: boxWith(() => id),
      level: boxWith(() => level),
      ref: boxWith(() => ref, (v) => ref = v)
    });
    const mergedProps = mergeProps(restProps, headerState.props);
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
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
function Accordion_trigger$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      disabled = false,
      ref = null,
      id = createId(uid),
      children,
      child,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const triggerState = AccordionTriggerState.create({
      disabled: boxWith(() => disabled),
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v)
    });
    const mergedProps = mergeProps(restProps, triggerState.props);
    if (child) {
      $$renderer2.push("<!--[-->");
      child($$renderer2, { props: mergedProps });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<button${attributes({ type: "button", ...mergedProps })}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></button>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
function Accordion_content$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      child,
      ref = null,
      id = createId(uid),
      forceMount = false,
      children,
      hiddenUntilFound = false,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const contentState = AccordionContentState.create({
      forceMount: boxWith(() => forceMount),
      id: boxWith(() => id),
      ref: boxWith(() => ref, (v) => ref = v),
      hiddenUntilFound: boxWith(() => hiddenUntilFound)
    });
    const mergedProps = mergeProps(restProps, contentState.props);
    if (child) {
      $$renderer2.push("<!--[-->");
      child($$renderer2, { props: mergedProps, ...contentState.snippetProps });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div${attributes({ ...mergedProps })}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref });
  });
}
function Accordion($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { ref = null, value = void 0, $$slots, $$events, ...restProps } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Accordion$1($$renderer3, spread_props([
        { "data-slot": "accordion" },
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
function Accordion_content($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Accordion_content$1($$renderer3, spread_props([
        {
          "data-slot": "accordion-content",
          class: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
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
          children: ($$renderer4) => {
            $$renderer4.push(`<div${attr_class(clsx(cn("pt-0 pb-4", className)))}>`);
            children?.($$renderer4);
            $$renderer4.push(`<!----></div>`);
          },
          $$slots: { default: true }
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
function Accordion_item($$renderer, $$props) {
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
      Accordion_item$1($$renderer3, spread_props([
        {
          "data-slot": "accordion-item",
          class: cn("border-b last:border-b-0", className)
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
function Accordion_trigger($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      level = 3,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Accordion_header($$renderer3, {
        level,
        class: "flex",
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->`);
          Accordion_trigger$1($$renderer4, spread_props([
            {
              "data-slot": "accordion-trigger",
              class: cn("focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180", className)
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
              children: ($$renderer5) => {
                children?.($$renderer5);
                $$renderer5.push(`<!----> `);
                Chevron_down($$renderer5, {
                  class: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200"
                });
                $$renderer5.push(`<!---->`);
              },
              $$slots: { default: true }
            }
          ]));
          $$renderer4.push(`<!---->`);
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
    bind_props($$props, { ref });
  });
}
function Copy($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "rect",
        {
          "width": "14",
          "height": "14",
          "x": "8",
          "y": "8",
          "rx": "2",
          "ry": "2"
        }
      ],
      [
        "path",
        {
          "d": "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
        }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "copy" },
      /**
       * @component @name Copy
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHg9IjgiIHk9IjgiIHJ4PSIyIiByeT0iMiIgLz4KICA8cGF0aCBkPSJNNCAxNmMtMS4xIDAtMi0uOS0yLTJWNGMwLTEuMS45LTIgMi0yaDEwYzEuMSAwIDIgLjkgMiAyIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/copy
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
function Eye($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
        }
      ],
      ["circle", { "cx": "12", "cy": "12", "r": "3" }]
    ];
    Icon($$renderer2, spread_props([
      { name: "eye" },
      /**
       * @component @name Eye
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMi4wNjIgMTIuMzQ4YTEgMSAwIDAgMSAwLS42OTYgMTAuNzUgMTAuNzUgMCAwIDEgMTkuODc2IDAgMSAxIDAgMCAxIDAgLjY5NiAxMC43NSAxMC43NSAwIDAgMS0xOS44NzYgMCIgLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIzIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/eye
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
function toolButton($$renderer, name, func) {
  $$renderer.push(`<!---->`);
  Table_cell($$renderer, {
    children: ($$renderer2) => {
      Button($$renderer2, {
        variant: "outline",
        onclick: func,
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->${escape_html(name)}`);
        },
        $$slots: { default: true }
      });
    },
    $$slots: { default: true }
  });
  $$renderer.push(`<!---->`);
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    loadStudentInfo();
    const gradeLabel = (() => {
      const grade = String(studentInfoState.data?.Grade ?? "").trim();
      if (!grade || grade === "0") return void 0;
      return /^grade\b/i.test(grade) ? grade : `Grade ${grade}`;
    })();
    const dataSources = Object.values(LocalStorageKey);
    let diagnostics = void 0;
    let diagnosticsError = void 0;
    let diagnosing = false;
    async function runDiagnostics() {
      const account = acc.studentAccount;
      if (!account || diagnosing) return;
      diagnosing = true;
      diagnostics = void 0;
      diagnosticsError = void 0;
      try {
        const response = await fetch("/api/pxp2/diagnose", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            domain: account.domain,
            username: account.userID,
            password: account.password
          })
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload?.error ?? `HTTP ${response.status}`);
        diagnostics = JSON.stringify(payload.report, null, 2);
      } catch (error) {
        diagnosticsError = error instanceof Error ? error.message : String(error);
      } finally {
        diagnosing = false;
      }
    }
    function copyDiagnostics() {
      if (diagnostics) void navigator.clipboard.writeText(diagnostics);
    }
    async function copy(key) {
      const data = localStorage.getItem(key);
      if (data === null) {
        alert("Not found");
        return;
      }
      await navigator.clipboard.writeText(data);
    }
    async function paste(key) {
      const text = await navigator.clipboard.readText();
      try {
        JSON.parse(text);
      } catch {
        alert("Invalid JSON");
        return;
      }
      localStorage.setItem(key, text);
    }
    const remove = (key) => localStorage.removeItem(key);
    let showPassword = false;
    function togglePassword() {
      showPassword = !showPassword;
    }
    function copyUsername() {
      if (!acc.studentAccount) return;
      navigator.clipboard.writeText(acc.studentAccount.userID);
    }
    function copyPassword() {
      if (!acc.studentAccount) return;
      navigator.clipboard.writeText(acc.studentAccount.password);
    }
    function copyDomain() {
      if (!acc.studentAccount) return;
      navigator.clipboard.writeText(acc.studentAccount.domain);
    }
    head("1fy1p33", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Student Info - ${escape_html(brand)}</title>`);
      });
    });
    if (!studentInfoState.loaded) {
      $$renderer2.push("<!--[-->");
      LoadingBanner($$renderer2, {
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->Loading student info...`);
        }
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (studentInfoState.lastRefresh !== void 0) {
      $$renderer2.push("<!--[-->");
      RefreshIndicator($$renderer2, {
        canRefresh: studentInfoState.loaded,
        lastRefresh: studentInfoState.lastRefresh,
        refresh: () => loadStudentInfo(true)
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    RecordLoadError($$renderer2, { state: studentInfoState, what: "your student info" });
    $$renderer2.push(`<!----> <div class="m-4 flex flex-wrap justify-center gap-4">`);
    if (studentInfoState.data) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!---->`);
      Card($$renderer2, {
        class: "w-sm max-w-full",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->`);
          Card_header($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->`);
              Card_title($$renderer4, {
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Student Information`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Card_content($$renderer3, {
            class: "flex h-full items-center justify-between gap-6",
            children: ($$renderer4) => {
              $$renderer4.push(`<div class="space-y-2"><p>${escape_html(studentInfoState.data.FormattedName)}</p> <p class="text-muted-foreground">${escape_html(studentInfoState.data.PermID)}</p> `);
              if (gradeLabel) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<p class="text-muted-foreground">${escape_html(gradeLabel)}</p>`);
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]--> `);
              if (studentInfoState.data.Gender) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<p class="text-muted-foreground">${escape_html(studentInfoState.data.Gender)}</p>`);
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]--></div> <img${attr("src", `data:image/png;base64,${stringify(studentInfoState.data.Photo)}`)} class="max-h-40 w-auto max-w-32 shrink-0 rounded-sm object-contain" alt="Student Portrait"/>`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (acc.studentAccount) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<!---->`);
      Card($$renderer2, {
        class: "w-sm max-w-full",
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->`);
          Card_header($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->`);
              Card_title($$renderer4, {
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Login Information`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----> <!---->`);
              Card_description($$renderer4, {
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Stored on-device`);
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!---->`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> <!---->`);
          Card_content($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<dl><dt>Username</dt> <dd class="flex items-center justify-end gap-2">${escape_html(acc.studentAccount.userID)} `);
              Button($$renderer4, {
                onclick: copyUsername,
                variant: "outline",
                size: "icon-sm",
                title: "Copy username",
                children: ($$renderer5) => {
                  Copy($$renderer5, {});
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----></dd> <dt>Password</dt> <dd class="flex items-center justify-end gap-2"><span${attr_class(`${stringify(showPassword ? "" : "blur select-none")} transition-all`)}>`);
              if (showPassword) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`${escape_html(acc.studentAccount.password)}`);
              } else {
                $$renderer4.push("<!--[!-->");
                $$renderer4.push(`#Wa5$^yB%4R#6K^C`);
              }
              $$renderer4.push(`<!--]--></span> `);
              if (!showPassword) {
                $$renderer4.push("<!--[-->");
                Button($$renderer4, {
                  onclick: togglePassword,
                  variant: "outline",
                  size: "icon-sm",
                  title: "Show password",
                  children: ($$renderer5) => {
                    Eye($$renderer5, {});
                  },
                  $$slots: { default: true }
                });
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]--> `);
              Button($$renderer4, {
                onclick: copyPassword,
                variant: "outline",
                size: "icon-sm",
                title: "Copy password",
                children: ($$renderer5) => {
                  Copy($$renderer5, {});
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----></dd> <dt>Domain</dt> <dd class="flex items-center justify-end gap-2">${escape_html(acc.studentAccount.domain)} `);
              Button($$renderer4, {
                onclick: copyDomain,
                variant: "outline",
                size: "icon-sm",
                title: "Copy domain",
                children: ($$renderer5) => {
                  Copy($$renderer5, {});
                },
                $$slots: { default: true }
              });
              $$renderer4.push(`<!----></dd></dl>`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div> <!---->`);
    Accordion($$renderer2, {
      type: "single",
      class: "mx-auto w-fit",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->`);
        Accordion_item($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->`);
            Accordion_trigger($$renderer4, {
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Developer Tools`);
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----> <!---->`);
            Accordion_content($$renderer4, {
              class: "space-y-4",
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->`);
                Table($$renderer5, {
                  children: ($$renderer6) => {
                    $$renderer6.push(`<!---->`);
                    Table_body($$renderer6, {
                      children: ($$renderer7) => {
                        $$renderer7.push(`<!--[-->`);
                        const each_array = ensure_array_like(dataSources);
                        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                          let dataSource = each_array[$$index];
                          $$renderer7.push(`<!---->`);
                          Table_row($$renderer7, {
                            children: ($$renderer8) => {
                              $$renderer8.push(`<!---->`);
                              Table_cell($$renderer8, {
                                children: ($$renderer9) => {
                                  $$renderer9.push(`<!---->${escape_html(dataSource)}`);
                                },
                                $$slots: { default: true }
                              });
                              $$renderer8.push(`<!----> `);
                              toolButton($$renderer8, "Copy", () => void copy(dataSource));
                              $$renderer8.push(`<!----> `);
                              toolButton($$renderer8, "Paste", () => void paste(dataSource));
                              $$renderer8.push(`<!----> `);
                              toolButton($$renderer8, "Delete", () => remove(dataSource));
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
                $$renderer5.push(`<!----> <div class="space-y-2"><p class="text-muted-foreground text-sm">If Attendance, Documents, or Mail aren't loading, this reports how your district's portal
					lays out those pages so the reader can be fixed. It includes page names and column names
					only — no grades, names, or other personal data.</p> <div class="flex items-center gap-2">`);
                Button($$renderer5, {
                  variant: "outline",
                  onclick: runDiagnostics,
                  disabled: diagnosing,
                  children: ($$renderer6) => {
                    $$renderer6.push(`<!---->${escape_html(diagnosing ? "Checking portal..." : "Check portal layout")}`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!----> `);
                if (diagnostics) {
                  $$renderer5.push("<!--[-->");
                  Button($$renderer5, {
                    variant: "outline",
                    onclick: copyDiagnostics,
                    children: ($$renderer6) => {
                      $$renderer6.push(`<!---->Copy report`);
                    },
                    $$slots: { default: true }
                  });
                } else {
                  $$renderer5.push("<!--[!-->");
                }
                $$renderer5.push(`<!--]--></div> `);
                if (diagnosticsError) {
                  $$renderer5.push("<!--[-->");
                  $$renderer5.push(`<p class="text-destructive text-sm">${escape_html(diagnosticsError)}</p>`);
                } else {
                  $$renderer5.push("<!--[!-->");
                }
                $$renderer5.push(`<!--]--> `);
                if (diagnostics) {
                  $$renderer5.push("<!--[-->");
                  Textarea($$renderer5, {
                    value: diagnostics,
                    class: "h-64 font-mono text-xs",
                    readonly: true
                  });
                } else {
                  $$renderer5.push("<!--[!-->");
                }
                $$renderer5.push(`<!--]--></div>`);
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
export {
  _page as default
};
