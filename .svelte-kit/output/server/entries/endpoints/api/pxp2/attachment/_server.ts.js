import { h as handle, P as PortalError, w as withSession } from "../../../../../chunks/sessions.js";
import { f as fetchAttachment } from "../../../../../chunks/lanes.js";
const prerender = false;
const POST = handle(async ({ domain, username, password, body }) => {
  const { attachmentGU } = body;
  if (typeof attachmentGU !== "string") throw new PortalError("Missing attachmentGU", 400);
  return await withSession({ domain, username, password }, async (session) => ({
    attachment: await fetchAttachment(session, attachmentGU)
  }));
});
export {
  POST,
  prerender
};
