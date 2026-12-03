import { h as handle, P as PortalError, w as withSession } from "../../../../../chunks/sessions.js";
import { g as fetchDocumentContent } from "../../../../../chunks/lanes.js";
const prerender = false;
const POST = handle(async ({ domain, username, password, body }) => {
  const { documentGU } = body;
  if (typeof documentGU !== "string") throw new PortalError("Missing documentGU", 400);
  return await withSession({ domain, username, password }, async (session) => ({
    document: await fetchDocumentContent(session, documentGU)
  }));
});
export {
  POST,
  prerender
};
