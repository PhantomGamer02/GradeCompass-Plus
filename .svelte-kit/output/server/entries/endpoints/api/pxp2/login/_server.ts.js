import { h as handle, w as withSession, r as resolveContext, i as PortalAuthError } from "../../../../../chunks/sessions.js";
const prerender = false;
const POST = handle(
  async ({ domain, username, password }) => await withSession({ domain, username, password }, async (session, entry) => {
    try {
      const context = await resolveContext(session, entry);
      return {
        ok: true,
        student: context.summary?.students?.[0]?.name ?? "",
        school: context.summary?.students?.[0]?.schoolName ?? "",
        hasGrades: context.gradingPeriods.length > 0
      };
    } catch (error) {
      if (error instanceof PortalAuthError) throw error;
      return { ok: true, student: "", school: "", hasGrades: false };
    }
  })
);
export {
  POST,
  prerender
};
