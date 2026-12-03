import { a9 as attributes, a3 as clsx, ae as bind_props, a0 as spread_props, a8 as escape_html, a4 as ensure_array_like, a2 as attr, ab as stringify, ac as head } from "../../../../chunks/index2.js";
import { b as brand } from "../../../../chunks/brand.js";
import { L as LoadingBanner, R as RecordLoadError } from "../../../../chunks/RecordLoadError.js";
import { R as RefreshIndicator } from "../../../../chunks/item-content.js";
import { S as SvelteSet } from "../../../../chunks/index-server.js";
import { D as DateBadge } from "../../../../chunks/DateBadge.js";
import { B as Badge } from "../../../../chunks/badge.js";
import { B as Button } from "../../../../chunks/button.js";
import { U as User } from "../../../../chunks/user.js";
import { I as Icon } from "../../../../chunks/Icon.js";
import { D as Dialog, a as Dialog_content } from "../../../../chunks/dialog-content.js";
import { D as Dialog_header, a as Dialog_title, b as Dialog_description } from "../../../../chunks/dialog-description2.js";
import { c as cn } from "../../../../chunks/utils2.js";
import "clsx";
import { l as loadRecord, L as LocalStorageKey, a as acc } from "../../../../chunks/index5.js";
function Dialog_footer($$renderer, $$props) {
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
      "data-slot": "dialog-footer",
      class: clsx(cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)),
      ...restProps
    })}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref });
  });
}
function Link($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
        }
      ],
      [
        "path",
        {
          "d": "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
        }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "link" },
      /**
       * @component @name Link
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAgMTNhNSA1IDAgMCAwIDcuNTQuNTRsMy0zYTUgNSAwIDAgMC03LjA3LTcuMDdsLTEuNzIgMS43MSIgLz4KICA8cGF0aCBkPSJNMTQgMTFhNSA1IDAgMCAwLTcuNTQtLjU0bC0zIDNhNSA1IDAgMCAwIDcuMDcgNy4wN2wxLjcxLTEuNzEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/link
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
function Paperclip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const iconNode = [
      [
        "path",
        {
          "d": "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"
        }
      ]
    ];
    Icon($$renderer2, spread_props([
      { name: "paperclip" },
      /**
       * @component @name Paperclip
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTYgNi04LjQxNCA4LjU4NmEyIDIgMCAwIDAgMi44MjkgMi44MjlsOC40MTQtOC41ODZhNCA0IDAgMSAwLTUuNjU3LTUuNjU3bC04LjM3OSA4LjU1MWE2IDYgMCAxIDAgOC40ODUgOC40ODVsOC4zNzktOC41NTEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/paperclip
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
function MessageButton($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { message, onclick, $$slots, $$events, ...props } = $$props;
    const domParser = new DOMParser();
    const doc = domParser.parseFromString(message._MessageText, "text/html");
    const linkCount = new Set([...doc.querySelectorAll("a")].filter((a) => {
      try {
        return new URL(a.href).hostname;
      } catch (error) {
        console.warn("Invalid URL in email body:", a.href, error);
        return false;
      }
    }).map((a) => a.href)).size;
    let attachments = typeof message.Attachments !== "string" ? message.Attachments.AttachmentXML instanceof Array ? message.Attachments.AttachmentXML : [message.Attachments.AttachmentXML] : void 0;
    Button($$renderer2, spread_props([
      props,
      {
        onclick,
        variant: "card",
        class: "flex h-auto w-full flex-col items-start gap-2 overflow-hidden rounded-xl p-4",
        children: ($$renderer3) => {
          $$renderer3.push(`<h2 class="text-start text-lg text-wrap">${escape_html(message._Subject)}</h2> <div class="flex flex-row flex-wrap items-center gap-2">`);
          Badge($$renderer3, {
            variant: "secondary",
            children: ($$renderer4) => {
              User($$renderer4, { class: "mr-1 h-4 w-4" });
              $$renderer4.push(`<!----> ${escape_html(message.From.RecipientXML._Details1)} (${escape_html(message.From.RecipientXML._Details2)})`);
            },
            $$slots: { default: true }
          });
          $$renderer3.push(`<!----> `);
          DateBadge($$renderer3, {
            date: new Date(message._SendDateTime),
            fallback: message._SendDateTime
          });
          $$renderer3.push(`<!----> `);
          if (linkCount > 0) {
            $$renderer3.push("<!--[-->");
            Badge($$renderer3, {
              color: "green",
              children: ($$renderer4) => {
                Link($$renderer4, { class: "mr-1 h-4 w-4" });
                $$renderer4.push(`<!----> ${escape_html(linkCount)}
				${escape_html(linkCount === 1 ? "Link" : "Links")}`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer3.push("<!--[!-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (attachments) {
            $$renderer3.push("<!--[-->");
            Badge($$renderer3, {
              color: "indigo",
              children: ($$renderer4) => {
                Paperclip($$renderer4, { class: "mr-1 h-4 w-4" });
                $$renderer4.push(`<!----> ${escape_html(attachments.length)}
				${escape_html(attachments.length === 1 ? "Attachment" : "Attachments")}`);
              },
              $$slots: { default: true }
            });
          } else {
            $$renderer3.push("<!--[!-->");
          }
          $$renderer3.push(`<!--]--></div>`);
        },
        $$slots: { default: true }
      }
    ]));
  });
}
const srcdoc = (content, openNewTabInstruction) => `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            html {
                font-family: Inter, sans-serif;
                line-height: 1.5;
            }

            a {
                position: relative;
            }
                
            a::before {
                content: "Open the link in a new tab (${openNewTabInstruction})";
                position: absolute;
                bottom: calc(100% + 0.5rem);
                left: 50%;
                transform: translateX(-50%);
                background-color: #333;
                color: white;
                padding: 0.25rem;
                border-radius: 0.25rem;
                font-size: 0.8rem;
                white-space: normal;
                max-width: 12rem;
                width: max-content;
                text-align: center;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.2s;
                pointer-events: none;
            }

            a:focus::before,
            a:active::before,
            a:hover::before {
                opacity: 1;
                visibility: visible;
            }
        
        </style>
    </head>
    <body>
        ${content}
    </body>
</html>`;
function MessageDialog($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      open = void 0,
      touchscreen = false,
      message,
      content = "",
      links = /* @__PURE__ */ new Set()
    } = $$props;
    let from = message.From.RecipientXML;
    let recipients = typeof message.To !== "string" ? message.To.RecipientXML instanceof Array ? message.To.RecipientXML : [message.To.RecipientXML] : void 0;
    let attachments = typeof message.Attachments !== "string" ? message.Attachments.AttachmentXML instanceof Array ? message.Attachments.AttachmentXML : [message.Attachments.AttachmentXML] : void 0;
    const openNewTabInstruction = touchscreen ? "Tap and hold the link to open it in a new tab" : "Ctrl+click or right-click the link to open it in a new tab";
    function extractHostname(url) {
      try {
        return new URL(url).hostname;
      } catch (error) {
        console.warn("Invalid URL in email body:", url, error);
        return "";
      }
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!---->`);
      Dialog($$renderer3, {
        get open() {
          return open;
        },
        set open($$value) {
          open = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->`);
          Dialog_content($$renderer4, {
            class: "flex h-[calc(100%-2rem)] w-[calc(100%-2rem)] flex-col sm:max-w-3xl",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->`);
              Dialog_header($$renderer5, {
                class: "text-start",
                children: ($$renderer6) => {
                  $$renderer6.push(`<!---->`);
                  Dialog_title($$renderer6, {
                    children: ($$renderer7) => {
                      $$renderer7.push(`<!---->${escape_html(message._Subject)}`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer6.push(`<!----> <!---->`);
                  Dialog_description($$renderer6, {
                    children: ($$renderer7) => {
                      $$renderer7.push(`<p>${escape_html(message._SendDateTimeFormattedLong)}</p> <p>From: ${escape_html(from._Details1)} (${escape_html(from._Details2)})</p> `);
                      if (recipients) {
                        $$renderer7.push("<!--[-->");
                        if (recipients.length > 1) {
                          $$renderer7.push("<!--[-->");
                          $$renderer7.push(`<p>To:</p> <ul class="list-inside list-disc"><!--[-->`);
                          const each_array = ensure_array_like(recipients);
                          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                            let recipient = each_array[$$index];
                            $$renderer7.push(`<li>${escape_html(recipient._Details1)} (${escape_html(recipient._Details2)})</li>`);
                          }
                          $$renderer7.push(`<!--]--></ul>`);
                        } else {
                          $$renderer7.push("<!--[!-->");
                          if (recipients[0]) {
                            $$renderer7.push("<!--[-->");
                            $$renderer7.push(`<p>To: ${escape_html(recipients[0]._Details1)} (${escape_html(recipients[0]._Details2)})</p>`);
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
              $$renderer5.push(`<!----> <iframe${attr("srcdoc", srcdoc(content, openNewTabInstruction))} sandbox="" class="h-full bg-white" title="Message Content"></iframe> `);
              if (attachments || links.size > 0) {
                $$renderer5.push("<!--[-->");
                $$renderer5.push(`<!---->`);
                Dialog_footer($$renderer5, {
                  class: "flex-wrap sm:justify-start",
                  children: ($$renderer6) => {
                    $$renderer6.push(`<!--[-->`);
                    const each_array_1 = ensure_array_like(links);
                    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                      let link = each_array_1[$$index_1];
                      Button($$renderer6, {
                        href: link,
                        target: "_blank",
                        variant: "outline",
                        title: "Link",
                        children: ($$renderer7) => {
                          Link($$renderer7, { class: "h-5 w-5 shrink-0" });
                          $$renderer7.push(`<!----> <span class="truncate">${escape_html(extractHostname(link))}</span>`);
                        },
                        $$slots: { default: true }
                      });
                    }
                    $$renderer6.push(`<!--]--> <!--[-->`);
                    const each_array_2 = ensure_array_like(attachments ?? []);
                    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
                      let attachment = each_array_2[$$index_2];
                      Button($$renderer6, {
                        href: `/mail/attachment?attachmentGU=${stringify(encodeURIComponent(attachment._SmAttachmentGU))}`,
                        target: "_blank",
                        variant: "default",
                        title: "Attachment",
                        children: ($$renderer7) => {
                          Paperclip($$renderer7, { class: "h-5 w-5 shrink-0" });
                          $$renderer7.push(`<!----> <span class="truncate">${escape_html(attachment._DocumentName)}</span>`);
                        },
                        $$slots: { default: true }
                      });
                    }
                    $$renderer6.push(`<!--]-->`);
                  },
                  $$slots: { default: true }
                });
                $$renderer5.push(`<!---->`);
              } else {
                $$renderer5.push("<!--[!-->");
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
const mailDataState = { loaded: false };
const loadMailData = async (forceRefresh = false) => {
  const { studentAccount } = acc;
  if (!studentAccount) return;
  await loadRecord(mailDataState, () => studentAccount.mailData(), LocalStorageKey.mailData, 1e3 * 60 * 60, forceRefresh);
};
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    loadMailData();
    let domParser;
    let messageOpen = false;
    let openedMessage = void 0;
    let openedMessageContent = "";
    const openedMessageLinks = new SvelteSet();
    let touchscreen = false;
    function openMessage(message) {
      openedMessage = message;
      const doc = domParser.parseFromString(message._MessageText, "text/html");
      const links = doc.querySelectorAll("a");
      openedMessageLinks.clear();
      links.forEach((link) => {
        link.setAttribute("target", "_blank");
        try {
          if (new URL(link.href).hostname) {
            openedMessageLinks.add(link.href);
          }
        } catch (error) {
          console.warn("Invalid URL in email body:", link.href, error);
        }
      });
      openedMessageContent = doc.body.innerHTML;
      messageOpen = true;
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("g3x7q3", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Mail - ${escape_html(brand)}</title>`);
        });
      });
      if (!mailDataState.loaded) {
        $$renderer3.push("<!--[-->");
        LoadingBanner($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Loading mail...`);
          }
        });
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> `);
      if (mailDataState.lastRefresh !== void 0) {
        $$renderer3.push("<!--[-->");
        RefreshIndicator($$renderer3, {
          canRefresh: mailDataState.loaded,
          lastRefresh: mailDataState.lastRefresh,
          refresh: () => loadMailData(true)
        });
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> `);
      RecordLoadError($$renderer3, { state: mailDataState, what: "your mail" });
      $$renderer3.push(`<!----> `);
      if (mailDataState.data) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<ol class="m-4 flex flex-col items-center gap-4"><!--[-->`);
        const each_array = ensure_array_like(mailDataState.data.InboxItemListings.MessageXML);
        for (let index = 0, $$length = each_array.length; index < $$length; index++) {
          let message = each_array[index];
          $$renderer3.push(`<li class="w-full max-w-3xl">`);
          MessageButton($$renderer3, { message, onclick: () => openMessage(message) });
          $$renderer3.push(`<!----></li>`);
        }
        $$renderer3.push(`<!--]--></ol> `);
        if (openedMessage) {
          $$renderer3.push("<!--[-->");
          MessageDialog($$renderer3, {
            message: openedMessage,
            content: openedMessageContent,
            links: openedMessageLinks,
            touchscreen,
            get open() {
              return messageOpen;
            },
            set open($$value) {
              messageOpen = $$value;
              $$settled = false;
            }
          });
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
