import { f as fetchStudentSummary, s as stripTags, l as looksLikeLoginPage, a as referencedPages, b as findNavPath, p as parseFocusData, c as parseRemoteDataStores, d as dataSources, e as parseGridRows, h as handle, w as withSession } from "../../../../../chunks/sessions.js";
import { l as loadNavigation, M as MODULE_PAGES, d as fetchRemoteGridRows } from "../../../../../chunks/lanes.js";
function describeGrid(html) {
  const rows = parseGridRows(html);
  const first = rows[0] ?? {};
  const columns = Object.keys(first);
  const wrappedColumns = columns.filter((column) => {
    const value = first[column];
    return typeof value === "string" && value.trimStart().startsWith("{") && value.includes('"value"');
  });
  return {
    gridIds: [...html.matchAll(/id=["']([A-Za-z0-9_-]*[Gg]rid)["']/g)].map(
      (match) => match[1] ?? ""
    ),
    foundDataSource: html.includes('"dataSource"'),
    rowCount: rows.length,
    columns,
    wrappedColumns
  };
}
function describeAllDataSources(html) {
  const sources = [];
  let index = 0;
  for (const rows of dataSources(html)) {
    const first = rows.find((row) => typeof row === "object" && row !== null);
    if (first) sources.push({ index, columns: Object.keys(first) });
    if (++index >= 12) break;
  }
  return sources;
}
function describeRemoteStores(html) {
  return parseRemoteDataStores(html).map((store) => ({
    dataSourceType: store.dataSourceType,
    gridParameterKeys: store.gridParameters && typeof store.gridParameters === "object" ? Object.keys(store.gridParameters) : typeof store.gridParameters
  }));
}
function describeScripting(html) {
  const scriptSrcs = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map((match) => (match[1] ?? "").split("/").pop()?.split("?")[0] ?? "").filter(Boolean);
  const pxpGlobals = [...html.matchAll(/\bPXP\.([A-Za-z0-9_]{2,40})\s*=/g)].map(
    (match) => match[1] ?? ""
  );
  const endpoints = [
    ...html.matchAll(/([A-Za-z0-9_]+\.asmx\/[A-Za-z0-9_]+)/g),
    ...html.matchAll(/(Transfer\?action=[A-Za-z0-9._-]+)/g),
    ...html.matchAll(/\/(api\/[A-Za-z0-9._/-]{3,60})/g)
  ].map((match) => match[1] ?? "");
  const widgets = [...html.matchAll(/\.(dx[A-Z][A-Za-z]+)\s*\(/g)].map((match) => match[1] ?? "");
  return {
    scriptSrcs: [...new Set(scriptSrcs)].slice(0, 30),
    pxpGlobals: [...new Set(pxpGlobals)].slice(0, 40),
    endpoints: [...new Set(endpoints)].slice(0, 30),
    widgets: [...new Set(widgets)].slice(0, 20)
  };
}
function describeHeaders(html) {
  const headers = [...html.matchAll(/<th\b[^>]*>([\s\S]{0,200}?)<\/th>/gi)].map((match) => stripTags(match[1] ?? "")).filter((text) => text.length > 0 && text.length < 60);
  return [...new Set(headers)].slice(0, 30);
}
const pageTitle = (html) => stripTags(html.match(/<title\b[^>]*>([\s\S]{0,200}?)<\/title>/i)?.[1] ?? "");
async function probeRemoteStore(session, context, html) {
  const store = parseRemoteDataStores(html)[0];
  if (!store) return void 0;
  try {
    const rows = await fetchRemoteGridRows(session, context, store);
    return {
      dataSourceType: store.dataSourceType,
      ok: true,
      rowCount: rows.length,
      columns: Object.keys(rows[0] ?? {})
    };
  } catch (error) {
    return {
      dataSourceType: store.dataSourceType,
      ok: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
async function probeGradebook(session, studentGU, agu) {
  const query = new URLSearchParams({ AGU: agu });
  const paths = [`/PXP2_Gradebook.aspx?${query}`];
  if (studentGU) paths.unshift(`/PXP2_Gradebook.aspx?${query}&studentGU=${studentGU}`);
  const reports = [];
  for (const path of paths) {
    try {
      const html = await session.getPage(path);
      const focusData = parseFocusData(html);
      reports.push({
        // Report the shape of the URL, never the student's own id.
        path: path.replace(/studentGU=[^&]*/i, "studentGU=<redacted>"),
        ok: true,
        htmlLength: html.length,
        isLoginPage: looksLikeLoginPage(html),
        foundFocusData: focusData !== void 0,
        focusDataKeys: focusData ? Object.keys(focusData) : void 0,
        schoolCount: focusData?.Schools?.length ?? 0,
        schools: (focusData?.Schools ?? []).map((school) => {
          const periods = school.GradingPeriods ?? [];
          return {
            hasSchoolID: (school.SchoolID ?? school.SchoolId) !== void 0,
            gradingPeriodCount: periods.length,
            periodNames: periods.map((period) => period.Name ?? "").slice(0, 20),
            defaultFocusIndex: periods.findIndex((period) => period.defaultFocus === true),
            orgYearCount: new Set(
              periods.map((period) => period.OrgYearGU ?? period.OrgYearGu ?? "")
            ).size
          };
        }),
        courseCardCount: (html.match(/gb-class-header/g) ?? []).length,
        dataSources: describeAllDataSources(html),
        remoteStores: describeRemoteStores(html),
        scripting: describeScripting(html),
        elementIds: [
          ...new Set(
            [...html.matchAll(/\bid=["']([A-Za-z][A-Za-z0-9_-]{2,60})["']/g)].map(
              (match) => match[1] ?? ""
            )
          )
        ].slice(0, 60),
        markers: {
          GBFocusData: /GBFocusData/i.test(html),
          gbClass: /gb-class/i.test(html),
          dxDataGrid: /dxDataGrid/i.test(html),
          clientSideData: /ClientSideData/i.test(html),
          focusArgs: /FocusArgs/i.test(html),
          gradebookApp: /gbapp|GB\.LoadControl|PXP\.GB/i.test(html)
        }
      });
    } catch (error) {
      reports.push({
        path,
        ok: false,
        foundFocusData: false,
        error: error instanceof Error ? error.message : String(error)
      });
    }
  }
  return reports;
}
async function probe(session, context, module, navPath) {
  const tried = [.../* @__PURE__ */ new Set([navPath, ...MODULE_PAGES[module].defaults])].filter(
    (path) => typeof path === "string"
  );
  let lastError = "";
  for (const path of tried) {
    try {
      const html = await session.getPage(path);
      return {
        module,
        tried,
        path,
        ok: true,
        title: pageTitle(html),
        htmlLength: html.length,
        isLoginPage: looksLikeLoginPage(html),
        grid: describeGrid(html),
        dataSources: describeAllDataSources(html),
        remoteStores: describeRemoteStores(html),
        remoteProbe: await probeRemoteStore(session, context, html),
        scripting: describeScripting(html),
        tableHeaders: describeHeaders(html)
      };
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }
  return { module, tried, ok: false, error: lastError || "no candidate path responded" };
}
async function buildDiagnostics(session) {
  const summary = await fetchStudentSummary(session).catch(() => void 0);
  const student = summary?.students?.[0];
  const context = {
    studentGU: student?.studentGU ?? summary?.personGU ?? "",
    agu: student?.agu ?? "0",
    schoolID: "",
    gradingPeriods: [],
    defaultIndex: 0,
    gradebookHtml: ""
  };
  const homePath = "/Home_PXP2.aspx?AGU=0";
  const home = { path: homePath, ok: false };
  try {
    const html = await session.getPage(homePath);
    home.ok = true;
    home.title = pageTitle(html);
    home.htmlLength = html.length;
    home.isLoginPage = looksLikeLoginPage(html);
    home.anchorCount = (html.match(/<a\b/gi) ?? []).length;
    home.referencedPages = referencedPages(html);
  } catch (error) {
    home.error = error instanceof Error ? error.message : String(error);
  }
  const nav = await loadNavigation(session, context).catch(() => []);
  const pages = [];
  for (const module of Object.keys(MODULE_PAGES))
    pages.push(
      await probe(session, context, module, findNavPath(nav, [...MODULE_PAGES[module].match]))
    );
  return {
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    studentSummary: {
      ok: summary !== void 0,
      studentCount: summary?.students?.length ?? 0,
      fields: Object.keys(student ?? {}).sort()
    },
    home,
    gradebook: await probeGradebook(session, context.studentGU, context.agu),
    // Page names only — menu labels can carry a student's name on some
    // districts, so the link text is not reported.
    navigation: nav.map((link) => ({
      name: /[A-Za-z]/.test(link.name) && link.name.length < 40 ? link.name : "",
      page: link.path.split("?")[0]?.split("/").pop() ?? ""
    })),
    pages
  };
}
const prerender = false;
const POST = handle(
  async ({ domain, username, password }) => await withSession({ domain, username, password }, async (session) => ({
    report: await buildDiagnostics(session)
  }))
);
export {
  POST,
  prerender
};
