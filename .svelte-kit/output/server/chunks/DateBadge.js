import { ab as stringify, a8 as escape_html } from "./index2.js";
import { i as isValidDate, s as shortDateFormatter, f as fullDateFormatter, g as getRelativeTime } from "./index5.js";
import { B as Badge } from "./badge.js";
function DateBadge($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { date, fallback = "" } = $$props;
    const valid = isValidDate(date);
    if (valid) {
      $$renderer2.push("<!--[-->");
      Badge($$renderer2, {
        id: `date-${stringify(date.getTime())}`,
        variant: "secondary",
        title: `${stringify(fullDateFormatter.format(date))} (${stringify(getRelativeTime(date))})`,
        children: ($$renderer3) => {
          $$renderer3.push(`<!---->${escape_html(shortDateFormatter.format(date))}`);
        },
        $$slots: { default: true }
      });
    } else {
      $$renderer2.push("<!--[!-->");
      if (fallback) {
        $$renderer2.push("<!--[-->");
        Badge($$renderer2, {
          variant: "secondary",
          children: ($$renderer3) => {
            $$renderer3.push(`<!---->${escape_html(fallback)}`);
          },
          $$slots: { default: true }
        });
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  DateBadge as D
};
