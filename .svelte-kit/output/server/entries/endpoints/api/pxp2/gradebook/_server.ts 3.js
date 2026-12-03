import { h as handle, w as withSession, r as resolveContext, g as fetchGradebook } from "../../../../../chunks/sessions.js";
const prerender = false;
const POST = handle(async ({ domain, username, password, body }) => {
  const requested = body.reportPeriod;
  const reportPeriod = typeof requested === "number" && Number.isInteger(requested) ? requested : void 0;
  return await withSession({ domain, username, password }, async (session, entry) => {
    const context = await resolveContext(session, entry);
    const { gradebook } = await fetchGradebook(session, { reportPeriod, context });
    return { gradebook };
  });
});
export {
  POST,
  prerender
};
