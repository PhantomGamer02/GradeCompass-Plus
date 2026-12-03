import { h as handle, w as withSession, r as resolveContext } from "../../../../../chunks/sessions.js";
import { a as fetchAttendance } from "../../../../../chunks/lanes.js";
const prerender = false;
const POST = handle(
  async ({ domain, username, password }) => await withSession({ domain, username, password }, async (session, entry) => ({
    attendance: await fetchAttendance(session, await resolveContext(session, entry))
  }))
);
export {
  POST,
  prerender
};
