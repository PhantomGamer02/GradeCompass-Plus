import { h as handle, w as withSession, r as resolveContext } from "../../../../../chunks/sessions.js";
import { h as fetchMail } from "../../../../../chunks/lanes.js";
const prerender = false;
const POST = handle(
  async ({ domain, username, password }) => await withSession({ domain, username, password }, async (session, entry) => ({
    mailData: await fetchMail(session, await resolveContext(session, entry))
  }))
);
export {
  POST,
  prerender
};
