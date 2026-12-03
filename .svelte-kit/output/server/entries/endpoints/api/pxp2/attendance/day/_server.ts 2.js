import { h as handle, P as PortalError, w as withSession, r as resolveContext } from "../../../../../../chunks/sessions.js";
import { b as fetchAttendanceDay } from "../../../../../../chunks/lanes.js";
const prerender = false;
const POST = handle(async ({ domain, username, password, body }) => {
  const { date } = body;
  if (typeof date !== "string" || !/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(date))
    throw new PortalError("A valid attendance date is required", 400);
  return await withSession({ domain, username, password }, async (session, entry) => ({
    details: await fetchAttendanceDay(session, await resolveContext(session, entry), date)
  }));
});
export {
  POST,
  prerender
};
