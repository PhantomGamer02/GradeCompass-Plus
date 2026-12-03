import "clsx";
import "buffer";
import { S as SvelteSet } from "./index-server.js";
import { ad as derived, af as props_id, a9 as attributes, ae as bind_props, a0 as spread_props, a1 as attr_class, a7 as attr_style, a3 as clsx, ab as stringify } from "./index2.js";
import { c as cn } from "./utils2.js";
import { a as attachRef, e as createBitsAttrs, c as createId, b as boxWith, m as mergeProps } from "./create-id.js";
const progressAttrs = createBitsAttrs({ component: "progress", parts: ["root"] });
class ProgressRootState {
  static create(opts) {
    return new ProgressRootState(opts);
  }
  opts;
  attachment;
  constructor(opts) {
    this.opts = opts;
    this.attachment = attachRef(this.opts.ref);
  }
  #props = derived(() => ({
    role: "progressbar",
    value: this.opts.value.current,
    "aria-valuemin": this.opts.min.current,
    "aria-valuemax": this.opts.max.current,
    "aria-valuenow": this.opts.value.current === null ? void 0 : this.opts.value.current,
    "data-value": this.opts.value.current === null ? void 0 : this.opts.value.current,
    "data-state": getProgressDataState(this.opts.value.current, this.opts.max.current),
    "data-max": this.opts.max.current,
    "data-min": this.opts.min.current,
    "data-indeterminate": this.opts.value.current === null ? "" : void 0,
    [progressAttrs.root]: "",
    ...this.attachment
  }));
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
}
function getProgressDataState(value, max) {
  if (value === null) return "indeterminate";
  return value === max ? "loaded" : "loading";
}
function Progress$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      child,
      children,
      value = 0,
      max = 100,
      min = 0,
      id = createId(uid),
      ref = null,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const rootState = ProgressRootState.create({
      value: boxWith(() => value),
      max: boxWith(() => max),
      min: boxWith(() => min),
      id: boxWith(() => id),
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
    bind_props($$props, { ref });
  });
}
const seenAssignmentIDs = new SvelteSet();
const getMark = (course) => course.Marks?.Mark[0];
function getCourseGrade(course) {
  const mark = getMark(course);
  if (!mark) return;
  return {
    letter: mark._CalculatedScoreString,
    percentage: parseFloat(mark._CalculatedScoreRaw ?? "0")
  };
}
const getSynergyCourseAssignmentCategories = (course) => getMark(course)?.GradeCalculationSummary?.AssignmentGradeCalc.map((category) => ({
  name: category._Type,
  weightPercentage: parseFloat(category._Weight),
  pointsEarned: parseFloat(category._Points),
  pointsPossible: parseFloat(category._PointsPossible),
  weightedPercentage: parseFloat(category._WeightedPct),
  gradeLetter: category._CalculatedMark
}));
const getCourseUnseenAssignmentsCount = (course) => getMark(course)?.Assignments?.Assignment.filter(
  ({ _GradebookID: id }) => !seenAssignmentIDs.has(id)
).length ?? 0;
function clearCourseUnseenAssignments(course) {
  getMark(course)?.Assignments?.Assignment.forEach(
    ({ _GradebookID: id }) => seenAssignmentIDs.add(id)
  );
}
function Progress($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref = null,
      class: className,
      indicatorClass,
      max = 100,
      value,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Progress$1($$renderer3, spread_props([
        {
          "data-slot": "progress",
          class: cn("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", className),
          value,
          max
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
            $$renderer4.push(`<div data-slot="progress-indicator"${attr_class(clsx(cn("bg-primary h-full w-full flex-1 transition-all", indicatorClass)))}${attr_style(`transform: translateX(-${stringify(100 - 100 * (value ?? 0) / (max ?? 1))}%)`)}></div>`);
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
export {
  Progress as P,
  getCourseGrade as a,
  getSynergyCourseAssignmentCategories as b,
  clearCourseUnseenAssignments as c,
  getCourseUnseenAssignmentsCount as g,
  seenAssignmentIDs as s
};
