import { ac as head, a8 as escape_html, a2 as attr } from "../../../../chunks/index2.js";
import { u as upstreamLink, b as brand } from "../../../../chunks/brand.js";
import "../../../../chunks/button.js";
function _page($$renderer) {
  head("csul8b", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Feedback - ${escape_html(brand)}</title>`);
    });
  });
  $$renderer.push(`<div class="m-4 mt-8 max-w-xl space-y-4"><h1 class="text-2xl font-bold">Reporting a problem</h1> `);
  {
    $$renderer.push("<!--[!-->");
    $$renderer.push(`<p class="text-tertiary-foreground">This site is an independently run build of ${escape_html(brand)} whose source hasn't been released yet, so it
			has no public issue tracker or contact address of its own. Until it does, report problems to whoever
			gave you the link to this site.</p> <p class="text-tertiary-foreground">Please don't send them to the <a${attr("href", upstreamLink)} target="_blank" rel="noreferrer" class="underline">original ${escape_html(brand)} project</a> — its developers didn't build this site and can't fix anything here.</p>`);
  }
  $$renderer.push(`<!--]--> <p class="text-muted-foreground text-sm">If a grade looks wrong, check it against your district's portal first. What it shows is
		authoritative; this site only reads from it.</p></div>`);
}
export {
  _page as default
};
