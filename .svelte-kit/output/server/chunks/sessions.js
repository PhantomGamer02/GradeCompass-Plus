import { json } from "@sveltejs/kit";
const namedEntities = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " "
};
const fromCodePoint = (code) => {
  if (!Number.isFinite(code) || code < 0 || code > 1114111) return void 0;
  try {
    return String.fromCodePoint(code);
  } catch {
    return void 0;
  }
};
function decodeEntities(value) {
  return value.replace(/&(#[xX][0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity[0] === "#") {
      const hex = entity[1] === "x" || entity[1] === "X";
      const code = Number.parseInt(hex ? entity.slice(2) : entity.slice(1), hex ? 16 : 10);
      return fromCodePoint(code) ?? match;
    }
    return namedEntities[entity.toLowerCase()] ?? match;
  });
}
const stripTags = (html) => decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
function extractBalanced(source, startIndex) {
  const open = source[startIndex];
  const close = open === "{" ? "}" : open === "[" ? "]" : void 0;
  if (!close) return void 0;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = startIndex; index < source.length; index++) {
    const character = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === open) depth++;
    else if (character === close && --depth === 0) return source.slice(startIndex, index + 1);
  }
  return void 0;
}
function parseJsonAfterMarker(source, marker, bracket = "{") {
  let searchFrom = 0;
  for (; ; ) {
    const markerIndex = source.indexOf(marker, searchFrom);
    if (markerIndex < 0) return void 0;
    searchFrom = markerIndex + marker.length;
    const start = source.indexOf(bracket, searchFrom);
    if (start < 0) return void 0;
    const raw = extractBalanced(source, start);
    if (raw !== void 0) {
      try {
        return JSON.parse(raw);
      } catch {
      }
    }
  }
}
function extractHiddenInputs(html) {
  const inputs = {};
  for (const match of html.matchAll(/<input\b[^>]*>/gi)) {
    const tag = match[0];
    if (!/\btype\s*=\s*["']?hidden\b/i.test(tag)) continue;
    const name = readAttribute(tag, "name");
    if (!name) continue;
    inputs[name] = readAttribute(tag, "value") ?? "";
  }
  return inputs;
}
function readAttribute(tag, attribute) {
  const pattern = new RegExp(`\\b${attribute}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i");
  const match = tag.match(pattern);
  if (!match) return void 0;
  return decodeEntities(match[2] ?? match[3] ?? "");
}
function readCellValue(cell) {
  if (typeof cell !== "string") return void 0;
  const trimmed = cell.trim();
  if (!trimmed) return void 0;
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object" && "value" in parsed) {
        const value = parsed.value;
        if (typeof value === "string") return decodeEntities(value).trim();
      }
      return void 0;
    } catch {
      return void 0;
    }
  }
  return decodeEntities(trimmed);
}
const DEFAULT_TIMEOUT_MS = 25e3;
const MAX_REDIRECTS = 5;
const LOGIN_PATH = "/PXP2_Login_Student.aspx";
const USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
const BROWSER_HEADERS = {
  "User-Agent": USER_AGENT,
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9"
};
const JSON_HEADERS = {
  "User-Agent": USER_AGENT,
  Accept: "application/json, text/javascript, */*; q=0.01",
  "Content-Type": "application/json; charset=utf-8",
  "X-Requested-With": "XMLHttpRequest"
};
class PortalError extends Error {
  status;
  constructor(message, status = 502, options) {
    super(message, options);
    this.name = "PortalError";
    this.status = status;
  }
}
class PortalAuthError extends PortalError {
  constructor(message = "Incorrect username, password, or domain") {
    super(message, 401);
    this.name = "PortalAuthError";
  }
}
const BLOCKED_HOST = /^(localhost$|127\.|10\.|192\.168\.|169\.254\.|0\.|::1$|\[|172\.(1[6-9]|2\d|3[01])\.)/i;
function normalizeDomain(input) {
  const domain = input.trim().replace(/^[a-z]+:\/\//i, "").replace(/\/.*$/, "").replace(/:\d+$/, "").toLowerCase();
  const valid = domain.length > 0 && domain.length <= 253 && domain.includes(".") && /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(domain) && !BLOCKED_HOST.test(domain) && !/^\d+\.\d+\.\d+\.\d+$/.test(domain);
  if (!valid) throw new PortalError(`"${input}" is not a valid portal domain`, 400);
  return domain;
}
class CookieJar {
  cookies = /* @__PURE__ */ new Map();
  update(headers) {
    for (const cookie of readSetCookies(headers)) {
      const pair = cookie.split(";", 1)[0] ?? "";
      const separator = pair.indexOf("=");
      if (separator <= 0) continue;
      const name = pair.slice(0, separator).trim();
      const value = pair.slice(separator + 1).trim();
      if (value) this.cookies.set(name, value);
      else this.cookies.delete(name);
    }
  }
  header() {
    if (this.cookies.size === 0) return void 0;
    return [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; ");
  }
  has(name) {
    return this.cookies.has(name);
  }
}
function readSetCookies(headers) {
  if (typeof headers.getSetCookie === "function") return headers.getSetCookie();
  const raw = headers.get("set-cookie");
  if (!raw) return [];
  return raw.split(/,(?=\s*[^;,=\s]+=)/g);
}
class PortalSession {
  domain;
  origin;
  jar = new CookieJar();
  requestFetch;
  timeoutMs;
  constructor(domain, options = {}) {
    this.domain = normalizeDomain(domain);
    this.origin = `https://${this.domain}`;
    this.requestFetch = options.fetch ?? fetch;
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }
  /**
   * Issues a request against the portal, carrying the cookie jar and following
   * redirects manually so we can keep collecting `Set-Cookie` along the way.
   */
  async request(path, init = {}, followRedirects = true) {
    let url = new URL(path, this.origin);
    let method = init.method ?? "GET";
    let body = init.body;
    for (let redirect = 0; redirect <= MAX_REDIRECTS; redirect++) {
      if (url.origin !== this.origin)
        throw new PortalError("The portal attempted a cross-origin redirect");
      const headers = new Headers(init.headers);
      const cookie = this.jar.header();
      if (cookie) headers.set("cookie", cookie);
      let response;
      try {
        response = await this.requestFetch(url, {
          ...init,
          method,
          body,
          headers,
          redirect: "manual",
          signal: AbortSignal.timeout(this.timeoutMs)
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === "TimeoutError")
          throw new PortalError(`${this.domain} timed out`, 504, { cause: error });
        throw new PortalError(`Could not reach ${this.domain}`, 502, { cause: error });
      }
      this.jar.update(response.headers);
      const location = response.headers.get("location");
      const isRedirect = response.status >= 300 && response.status < 400 && location;
      if (!followRedirects || !isRedirect) return response;
      url = new URL(location, url);
      if (response.status === 303 || response.status !== 307 && response.status !== 308) {
        method = "GET";
        body = void 0;
      }
    }
    throw new PortalError("The portal redirected too many times");
  }
  /** GET an HTML page. */
  async getPage(path) {
    const response = await this.request(path, { headers: BROWSER_HEADERS });
    if (!response.ok)
      throw new PortalError(`${this.domain} returned HTTP ${response.status} for ${path}`);
    return await response.text();
  }
  /** GETs a portal file (photo, report card PDF) as base64. */
  async getBase64(path) {
    const response = await this.request(path, { headers: { "User-Agent": USER_AGENT } });
    if (!response.ok) return void 0;
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length === 0) return void 0;
    if (bytes[0] === 60) return void 0;
    return Buffer.from(bytes).toString("base64");
  }
  /**
   * POST to one of the portal's JSON endpoints. `extraHeaders` carries the
   * portal-specific headers (`AGU`, `FOCUS_KEY`, `CURRENT_WEB_PORTAL`).
   */
  async postJson(path, payload, extraHeaders = {}) {
    const response = await this.request(path, {
      method: "POST",
      headers: {
        ...JSON_HEADERS,
        Referer: `${this.origin}/PXP2_Gradebook.aspx`,
        ...extraHeaders
      },
      body: JSON.stringify(payload)
    });
    if (!response.ok)
      throw new PortalError(`${this.domain} returned HTTP ${response.status} for ${path}`);
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch (error) {
      if (looksLikeLoginPage(text)) throw new PortalAuthError("The portal session expired");
      throw new PortalError(`${this.domain} returned an unreadable response for ${path}`, 502, {
        cause: error
      });
    }
  }
  /** POST an `application/x-www-form-urlencoded` body, returning raw text. */
  async postForm(path, form) {
    const response = await this.request(path, {
      method: "POST",
      headers: {
        ...BROWSER_HEADERS,
        Accept: "*/*",
        "Content-Type": "application/x-www-form-urlencoded",
        "X-Requested-With": "XMLHttpRequest"
      },
      body: String(form)
    });
    if (!response.ok)
      throw new PortalError(`${this.domain} returned HTTP ${response.status} for ${path}`);
    return await response.text();
  }
  /**
   * Performs the WebForms login: fetch the page for its anti-forgery fields,
   * then post them back alongside the credentials.
   */
  async login(username, password) {
    const loginPage = await this.getPage(LOGIN_PATH);
    const form = new URLSearchParams();
    for (const [name, value] of Object.entries(extractHiddenInputs(loginPage)))
      form.set(name, value);
    if (!form.has("__VIEWSTATE") && !form.has("__EVENTVALIDATION"))
      throw new PortalError(
        `${this.domain} did not serve a recognizable StudentVUE login page. Check the domain.`,
        400
      );
    form.set("ctl00$MainContent$username", username);
    form.set("ctl00$MainContent$password", password);
    form.set("ctl00$MainContent$Submit1", "Login");
    const response = await this.request(`${LOGIN_PATH}?regenerateSessionId=true`, {
      method: "POST",
      headers: {
        ...BROWSER_HEADERS,
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: `${this.origin}${LOGIN_PATH}`
      },
      body: String(form)
    });
    if (!response.ok)
      throw new PortalError(`${this.domain} returned HTTP ${response.status} during login`);
    const html = await response.text();
    if (looksLikeLoginPage(html)) throw new PortalAuthError(readLoginError(html));
    if (!this.jar.has("ASP.NET_SessionId") && !this.jar.header())
      throw new PortalError(`${this.domain} did not issue a session cookie`);
  }
}
function looksLikeLoginPage(html) {
  return /id=["']ctl00_MainContent_username["']/i.test(html) || /name=["']ctl00\$MainContent\$username["']/i.test(html);
}
function readLoginError(html) {
  const patterns = [
    /<[^>]*id=["']ctl00_MainContent_ERROR["'][^>]*>([\s\S]{0,400}?)<\/[a-z]+>/i,
    /<[^>]*class=["'][^"']*validation-summary-errors[^"']*["'][^>]*>([\s\S]{0,400}?)<\/div>/i,
    /<[^>]*class=["'][^"']*login-error[^"']*["'][^>]*>([\s\S]{0,400}?)<\/div>/i
  ];
  for (const pattern of patterns) {
    const message = stripTags(html.match(pattern)?.[1] ?? "");
    if (message) return message;
  }
  return "Incorrect username, password, or domain";
}
async function readPortalRequest(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    throw new PortalError("Malformed request body", 400);
  }
  if (typeof body !== "object" || body === null)
    throw new PortalError("Malformed request body", 400);
  const { domain, username, password } = body;
  if (typeof domain !== "string" || typeof username !== "string" || typeof password !== "string")
    throw new PortalError("Missing domain, username, or password", 400);
  if (!username || !password) throw new PortalError("Missing username or password", 400);
  return {
    domain: normalizeDomain(domain),
    username,
    password,
    body
  };
}
function errorResponse(error) {
  if (error instanceof PortalError) return json({ error: error.message }, { status: error.status });
  console.error("Portal request failed:", error);
  return json({ error: "Could not reach the student portal" }, { status: 502 });
}
const handle = (work) => async ({ request }) => {
  try {
    return json(await work(await readPortalRequest(request)));
  } catch (error) {
    return errorResponse(error);
  }
};
function parseFocusData(html) {
  return parseJsonAfterMarker(html, "PXP.GBFocusData") ?? parseJsonAfterMarker(html, "GBFocusData");
}
function parseGridRows(html, gridName, hasColumn = () => true) {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(
    (match) => match[1] ?? ""
  );
  const named = gridName ? scripts.filter((script) => script.includes(gridName)) : [];
  const others = scripts.filter((script) => !named.includes(script));
  for (const candidate of [...named, ...others, html]) {
    for (const rows of dataSources(candidate)) {
      const parsed = rows.filter(
        (row) => typeof row === "object" && row !== null && !Array.isArray(row)
      );
      if (parsed.length > 0 && parsed.some(hasColumn)) return parsed;
    }
  }
  return [];
}
function* dataSources(source) {
  let searchFrom = 0;
  for (; ; ) {
    const marker = source.indexOf('"dataSource"', searchFrom);
    if (marker < 0) return;
    searchFrom = marker + '"dataSource"'.length;
    const start = source.indexOf("[", searchFrom);
    if (start < 0) return;
    if (!/^\s*:\s*$/.test(source.slice(searchFrom, start))) continue;
    const raw = extractBalanced(source, start);
    if (raw === void 0) continue;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) yield parsed;
    } catch {
    }
  }
}
const parseAssignmentGrid = (html) => parseGridRows(
  html,
  "AssignmentsGrid",
  (row) => "GBAssignment" in row || "gradeBookId" in row
);
function parseCurrentGrade(html) {
  const block = html.match(/id=["']current-grade["'][\s\S]{0,600}/i)?.[0];
  if (!block) return {};
  const mark = stripTags(
    block.match(/class=["'][^"']*\bmark\b[^"']*["'][^>]*>([\s\S]{0,80}?)</i)?.[1] ?? ""
  );
  const scoreText = stripTags(
    block.match(/class=["'][^"']*\bscore\b[^"']*["'][^>]*>([\s\S]{0,80}?)</i)?.[1] ?? ""
  );
  const percentage = Number.parseFloat(scoreText.replace("%", ""));
  return {
    mark: mark && mark !== "N/A" ? mark : void 0,
    percentage: Number.isFinite(percentage) ? percentage : void 0
  };
}
function parseCategoryWeights(html) {
  const tag = html.match(/<[^>]*\bdata-data-source\s*=\s*("[^"]*"|'[^']*')[^>]*>/i)?.[0];
  const raw = tag ? readAttribute(tag, "data-data-source") : void 0;
  if (!raw) return [];
  let rows;
  try {
    rows = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(rows)) return [];
  return rows.filter((row) => typeof row === "object" && row !== null).map((row) => ({
    category: String(row.Category ?? row.category ?? "").trim(),
    weight: toNumber(row.PctOfGrade ?? row.Weight),
    categoryGrade: toNumber(row.CategoryGrade ?? row.CurrentGrade),
    pointsEarned: toNumber(row.Points),
    pointsPossible: toNumber(row.PointsPossible)
  })).filter((row) => row.category.length > 0);
}
function parseCourseListings(html) {
  if (!html) return [];
  const markers = [
    ...html.matchAll(/<div\b[^>]*\bclass=["'][^"']*\bgb-class-header\b[^"']*["'][^>]*>/gi)
  ];
  if (markers.length === 0) return [];
  const listings = [];
  for (const [position, marker] of markers.entries()) {
    const start = marker.index ?? 0;
    const block = html.slice(start, markers[position + 1]?.index ?? html.length);
    const classID = toNumber(readAttribute(marker[0], "data-guid")) ?? readFocusClassID(block);
    if (classID === void 0) continue;
    const title = readClassText(block, "course-title") ?? "";
    const titled = title.match(/^\s*(\d+)\s*:\s*(.+)$/);
    listings.push({
      classID,
      name: (titled?.[2] ?? title).trim() || void 0,
      period: titled?.[1],
      room: readRoom(block),
      teacher: readClassText(block, "teacher"),
      // Teacher links go through the portal's own compose dialog rather than
      // a mailto:, so most districts expose no address here.
      teacherEmail: block.match(/mailto:([^"'?\s>]+)/i)?.[1],
      usesRichContent: /Gradebook_RichContentClassDetails/.test(block)
    });
  }
  return listings;
}
function readRoom(block) {
  const text = readClassText(block, "teacher-room") ?? readClassText(block, "room");
  return text?.replace(/^\s*room\s*:?\s*/i, "").trim() || void 0;
}
function readFocusClassID(block) {
  for (const match of block.matchAll(/data-focus\s*=\s*("[^"]*"|'[^']*')/gi)) {
    const raw = readAttribute(`<x data-focus=${match[1]}>`, "data-focus");
    if (!raw) continue;
    const focusArgs = parseJsonAfterMarker(raw, '"FocusArgs"');
    const classID = focusArgs?.classID ?? toNumber(raw.match(/"classID"\s*:\s*(\d+)/)?.[1]);
    if (classID !== void 0) return classID;
  }
  return void 0;
}
function readClassText(block, className) {
  for (const match of block.matchAll(/<([a-z][a-z0-9]*)\b([^>]*)>/gi)) {
    const classes = (readAttribute(`<x ${match[2] ?? ""}>`, "class") ?? "").split(/\s+/);
    if (!classes.includes(className)) continue;
    const start = (match.index ?? 0) + match[0].length;
    const text = stripTags(block.slice(start, start + 600).split("</")[0] ?? "");
    if (text) return text;
  }
  return void 0;
}
function parseNavigation(html) {
  const links = [];
  const seen = /* @__PURE__ */ new Set();
  for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]{0,200}?)<\/a>/gi)) {
    const attrs = match[1] ?? "";
    const href = readAttribute(`<x ${attrs}>`, "href");
    if (!href) continue;
    let path;
    try {
      const url = new URL(href, "https://portal.invalid/");
      path = `${url.pathname}${url.search}`;
    } catch {
      continue;
    }
    if (!/\.aspx(\?|$)/i.test(path) || seen.has(path)) continue;
    seen.add(path);
    links.push({
      name: readAttribute(`<x ${attrs}>`, "data-desc")?.trim() || stripTags(match[2] ?? ""),
      path
    });
  }
  return links;
}
function parseRemoteDataStores(html) {
  const stores = [];
  const seen = /* @__PURE__ */ new Set();
  for (const match of html.matchAll(/PXPRemoteDataStore\s*\(\s*(['"])([^'"]+)\1\s*,\s*/g)) {
    const dataSourceType = match[2];
    if (!dataSourceType) continue;
    const start = (match.index ?? 0) + match[0].length;
    let gridParameters;
    if (html[start] === "{" || html[start] === "[") {
      const raw = extractBalanced(html, start);
      if (raw !== void 0) {
        try {
          gridParameters = JSON.parse(raw);
        } catch {
          gridParameters = raw;
        }
      }
    } else {
      const quote = html[start];
      if (quote === '"' || quote === "'") {
        const end = html.indexOf(quote, start + 1);
        if (end > start) gridParameters = html.slice(start + 1, end);
      }
    }
    const key = `${dataSourceType}:${JSON.stringify(gridParameters ?? null)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    stores.push({ dataSourceType, gridParameters: gridParameters ?? {} });
  }
  return stores;
}
function parseCellHref(value) {
  if (typeof value !== "string" || !value.includes("<")) return void 0;
  const href = value.match(/\bhref\s*=\s*("([^"]*)"|'([^']*)')/i);
  const target = decodeEntities(href?.[2] ?? href?.[3] ?? "").trim();
  if (!target || /^javascript:/i.test(target) || target === "#") return void 0;
  return target;
}
function parseAttendanceDates(html) {
  const cells = [...html.matchAll(/data-date=["']([^"']+)["']/gi)];
  const dates = [];
  const seen = /* @__PURE__ */ new Set();
  for (const cell of cells) {
    const cellEnd = html.indexOf("</td>", cell.index);
    const contents = html.slice(cell.index, cellEnd < 0 ? void 0 : cellEnd);
    if (!/\batt-icon\b|data-type=["'](?:ABS|TDY|EXC|ACT)/i.test(contents)) continue;
    const date = normalizeDate(cell[1]);
    if (!date || seen.has(date)) continue;
    seen.add(date);
    dates.push(date);
  }
  return dates;
}
function parseDocumentKeys(html) {
  const keys = [];
  const seen = /* @__PURE__ */ new Set();
  const start = html.search(/DocumentsGrid|DocumentTitle/i);
  const region = start >= 0 ? html.slice(start) : html;
  for (const match of region.matchAll(
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi
  )) {
    const key = match[0].toUpperCase();
    if (seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}
function referencedPages(html) {
  const pages = [...html.matchAll(/([A-Za-z0-9_]+\.aspx)/g)].map((match) => match[1] ?? "");
  return [...new Set(pages)].sort();
}
function findNavPath(nav, candidates) {
  for (const candidate of candidates) {
    const match = nav.find((link) => candidate.test(link.path));
    if (match) return match.path;
  }
  return void 0;
}
function parseStudentSummary(xml) {
  const cdata = xml.match(
    /<JSON_RESPONSE>\s*(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?\s*<\/JSON_RESPONSE>/i
  )?.[1];
  const candidate = cdata?.trim();
  if (candidate) {
    try {
      return JSON.parse(candidate);
    } catch {
    }
  }
  return parseJsonAfterMarker(xml, '"personGU"') ?? void 0;
}
function defaultGradingPeriodIndex(periods) {
  const explicit = periods.findIndex((period) => period.defaultFocus === true);
  if (explicit >= 0) return explicit;
  const regular = periods.map((period, index) => ({ period, index }));
  const lastRegular = regular.filter(({ period }) => period.GroupName === "Regular").at(-1);
  return lastRegular?.index ?? Math.max(0, periods.length - 1);
}
function toNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : void 0;
  if (typeof value !== "string") return void 0;
  const match = value.replaceAll(",", "").match(/-?\d+(?:\.\d+)?/);
  if (!match) return void 0;
  const parsed = Number.parseFloat(match[0]);
  return Number.isFinite(parsed) ? parsed : void 0;
}
function parsePointPair(value) {
  if (!value) return void 0;
  const text = decodeEntities(value).trim();
  if (!text) return void 0;
  const parts = text.split(/\s*(?:\/|out of)\s*/i);
  if (parts.length < 2) return void 0;
  return { earned: toNumber(parts[0]), possible: toNumber(parts[1]) };
}
function normalizeDate(value) {
  const text = value?.trim();
  if (!text) return "";
  const match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
  if (!match) return text;
  const year = Number.parseInt(match[3] ?? "", 10);
  if (!Number.isFinite(year)) return text;
  const century = year >= 70 ? 1900 : 2e3;
  return `${match[1]}/${match[2]}/${century + year}`;
}
function formatNumber(value) {
  if (value === void 0 || !Number.isFinite(value)) return "";
  return String(Number.parseFloat(value.toFixed(4)));
}
function mapReportPeriod(period, index) {
  return {
    _GradePeriod: period.Name?.trim() || `Report Period ${index}`,
    _Index: String(index),
    _StartDate: normalizeDate(period.StartDate ?? period.beginDate) || "",
    _EndDate: normalizeDate(period.EndDate ?? period.endDate) || ""
  };
}
function mapGradebook({
  gradingPeriods,
  selectedIndex,
  courses,
  now = /* @__PURE__ */ new Date()
}) {
  const reportPeriods = gradingPeriods.map(mapReportPeriod);
  const selected = reportPeriods[selectedIndex] ?? reportPeriods[0] ?? { _GradePeriod: "", _Index: "0", _StartDate: "", _EndDate: "" };
  return {
    ReportingPeriods: { ReportPeriod: reportPeriods },
    ReportingPeriod: selected,
    Courses: { Course: courses.map((course) => mapCourse(course, selected._GradePeriod, now)) },
    "_xmlns:xsd": "http://www.w3.org/2001/XMLSchema",
    "_xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance",
    _Type: "Traditional",
    _ErrorMessage: "",
    _HideStandardGraphInd: false,
    _HideMarksColumnElementary: false,
    _HidePointsColumnElementary: false,
    _HidePercentSecondary: false,
    _DisplayStandardsData: false,
    _GBStandardsTabDefault: false
  };
}
function mapCourse(source, markName, now = /* @__PURE__ */ new Date()) {
  const { focusClass, listing, classData } = source;
  const courseName = (focusClass.Name ?? listing?.name ?? classData?.className ?? "").trim();
  const courseID = String(focusClass.ID ?? listing?.classID ?? classData?.classId ?? "");
  return {
    Marks: { Mark: [mapMark(source, markName, now)] },
    _Period: listing?.period ?? "",
    _Title: courseID ? `${courseName} (${courseID})` : courseName,
    _CourseName: courseName,
    _CourseID: courseID,
    _Room: listing?.room ?? "",
    _Staff: (listing?.teacher ?? focusClass.TeacherName ?? "").trim(),
    _StaffEMail: listing?.teacherEmail ?? "",
    _StaffGU: "",
    _ImageType: "",
    _HighlightPercentageCutOffForProgressBar: "50",
    // The class list names the control we actually request, so it wins over
    // the looser signal scraped from the landing page.
    _UsesRichContent: focusClass.ClassDetailControl ? focusClass.ClassDetailControl === "Gradebook_RichContentClassDetails" : listing?.usesRichContent ?? false
  };
}
function mapMark(source, markName, now) {
  const { classData, currentGrade } = source;
  const classGrade = classData?.classGrades?.[0];
  const student = classData?.students?.[0];
  const letter = currentGrade.mark ?? classGrade?.calculatedMark ?? classGrade?.manualMark ?? student?.calculatedMark ?? "";
  const percentage = currentGrade.percentage ?? student?.percentage ?? (classData?.isAssignmentWeightingOn ? classGrade?.totalWeightedPercentage : percentageOf(classGrade?.points, classGrade?.pointsPossible));
  const assignments = mapAssignments(source, now);
  return {
    StandardViews: null,
    GradeCalculationSummary: mapGradeCalculationSummary(source),
    Assignments: assignments.length > 0 ? { Assignment: assignments } : null,
    AssignmentsSinceLastAccess: null,
    _MarkName: markName,
    _ShortMarkName: markName,
    _CalculatedScoreString: letter,
    _CalculatedScoreRaw: percentage === void 0 ? "" : formatNumber(percentage)
  };
}
function percentageOf(points, possible) {
  if (points === void 0 || !possible) return void 0;
  return points / possible * 100;
}
function mapGradeCalculationSummary(source) {
  const { classData, categoryWeights } = source;
  if (classData && classData.isAssignmentWeightingOn === false) return null;
  const measureTypes = classData?.measureTypes ?? [];
  const measureTypeGrades = classData?.measureTypeGrades ?? [];
  if (measureTypes.length > 0) {
    const gradesByType = new Map(measureTypeGrades.map((grade) => [grade.measureTypeId, grade]));
    const categories = measureTypes.map((type) => {
      const name = type.name?.trim() ?? "";
      if (!name) return null;
      const grade = gradesByType.get(type.id);
      if (grade === void 0 && !((type.weight ?? 0) > 0)) return null;
      const weight = grade?.measureTypeWeight ?? type.weight ?? 0;
      const points = grade?.points ?? 0;
      const pointsPossible = grade?.pointsPossible ?? 0;
      return {
        _Type: name,
        _Weight: `${formatNumber(weight)}%`,
        _Points: formatNumber(points),
        _PointsPossible: formatNumber(pointsPossible),
        _WeightedPct: `${formatNumber(weightedContribution(points, pointsPossible, weight))}%`,
        _CalculatedMark: grade?.calculatedMark ?? ""
      };
    }).filter((category) => category !== null);
    return categories.length > 0 ? { AssignmentGradeCalc: categories } : null;
  }
  if (categoryWeights.length > 0) {
    return {
      AssignmentGradeCalc: categoryWeights.map((category) => ({
        _Type: category.category,
        _Weight: `${formatNumber(category.weight ?? 0)}%`,
        _Points: formatNumber(category.pointsEarned ?? 0),
        _PointsPossible: formatNumber(category.pointsPossible ?? 0),
        _WeightedPct: `${formatNumber(
          weightedContribution(category.pointsEarned, category.pointsPossible, category.weight)
        )}%`,
        _CalculatedMark: ""
      }))
    };
  }
  return null;
}
function weightedContribution(points, possible, weight) {
  if (!possible || weight === void 0) return 0;
  return (points ?? 0) / possible * weight;
}
function mapAssignments(source, now) {
  const { grid, classData } = source;
  const dataByID = /* @__PURE__ */ new Map();
  for (const assignment of classData?.assignments ?? []) {
    const id = assignment.gradeBookId;
    if (id !== void 0) dataByID.set(String(id), assignment);
  }
  const scoreTypeNames = new Map(
    (classData?.gradeBookScoreTypes ?? []).map((type) => [type.id, type.name ?? ""])
  );
  const seen = /* @__PURE__ */ new Set();
  const assignments = [];
  for (const row of grid) {
    const id = String(row.gradeBookId ?? "").trim();
    if (!id) continue;
    seen.add(id);
    const data = dataByID.get(id);
    if (data?.hideInPortal) continue;
    assignments.push(mapAssignment(id, row, data, scoreTypeNames, now));
  }
  for (const [id, data] of dataByID) {
    if (seen.has(id) || data.hideInPortal) continue;
    assignments.push(mapAssignment(id, void 0, data, scoreTypeNames, now));
  }
  return assignments;
}
function mapAssignment(id, row, data, scoreTypeNames, now) {
  const title = readCellValue(row?.GBAssignment) ?? "";
  const displayScore = readCellValue(row?.GBScore);
  const scaled = parsePointPair(row?.GBPoints);
  const unscaled = parsePointPair(displayScore);
  const excused = data?.excused === true;
  const earned = scaled?.earned ?? toNumber(data?.score);
  const possible = scaled?.possible ?? data?.pointsPossible;
  const rawEarned = unscaled?.earned ?? toNumber(data?.originalScore ?? data?.score) ?? earned;
  const rawPossible = unscaled?.possible ?? data?.maxValue ?? possible;
  const hasScore = (data?.score ?? "").toString().trim().length > 0 || scaled?.earned !== void 0;
  const graded = hasScore && !excused && earned !== void 0;
  const extraCredit = graded && (possible === void 0 || possible === 0);
  const category = (row?.GBAssignmentType ?? data?.category ?? "").trim();
  const date = normalizeDate(row?.Date) || normalizeDate(data?.dueDate) || "";
  const dueDate = normalizeDate(data?.dueDate) || date;
  const notes = buildNotes(data);
  return {
    Resources: null,
    Standards: null,
    _GradebookID: id,
    _Measure: title || category || "Assignment",
    _Type: category,
    _Date: date,
    _DueDate: dueDate,
    _Score: graded ? data?.score ?? formatNumber(earned) : void 0,
    _DisplayScore: graded ? displayScore ?? `${formatNumber(rawEarned)} out of ${formatNumber(rawPossible)}` : "Not Graded",
    _ScoreCalValue: graded ? formatNumber(rawEarned) : void 0,
    ...timeSincePost(date, now),
    _ScoreMaxValue: graded ? formatNumber(rawPossible) : void 0,
    _ScoreType: row?.GBScoreType ?? scoreTypeNames.get(data?.gradeBookScoreTypeId) ?? "Raw Score",
    _Points: graded ? extraCredit ? `${formatNumber(earned)} / ` : `${formatNumber(earned)} / ${formatNumber(possible)}` : `${formatNumber(possible)} Points Possible`,
    _Point: graded ? formatNumber(earned) : void 0,
    _PointPossible: graded ? extraCredit ? "" : formatNumber(possible) : void 0,
    _Notes: notes,
    _TeacherID: "",
    _StudentID: String(data?.studentId ?? ""),
    _MeasureDescription: "",
    _HasDropBox: Boolean(row?.GBDropBox),
    _DropStartDate: "",
    _DropEndDate: ""
  };
}
function buildNotes(data) {
  const note = (data?.publicNote ?? "").trim();
  if (data?.isForGrading === false) return `(Not For Grading) ${note}`.trim();
  return note;
}
function timeSincePost(date, now) {
  const posted = date ? new Date(date) : void 0;
  if (!posted || Number.isNaN(posted.getTime()))
    return { _TimeSincePost: "", _TotalSecondsSincePost: "0" };
  const seconds = Math.max(0, Math.floor((now.getTime() - posted.getTime()) / 1e3));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60);
  const label = days > 0 ? `${days}d` : hours > 0 ? `${hours}h` : `${minutes}m`;
  return { _TimeSincePost: label, _TotalSecondsSincePost: String(seconds) };
}
const GRADEBOOK_PAGE = "/PXP2_Gradebook.aspx";
const RT_COMMUNICATION = "/Service/RTCommunication.asmx/XMLDoRequest?PORTAL=StudentVUE";
const FOCUS_CLASS_INFO = "/service/PXP2Communication.asmx/GradebookFocusClassInfo";
const LOAD_CONTROL = "/service/PXP2Communication.asmx/LoadControl";
const CLASS_DATA = "/api/GB/ClientSideData/Transfer?action=genericdata.classdata-GetClassData";
async function fetchStudentSummary(session) {
  const body = new URLSearchParams({
    xml: '<REV_REQUEST><EVENT NAME="PXP_Get_StudentSummary"><REQUEST WINDOW_ID="gradecompass"></REQUEST></EVENT></REV_REQUEST>'
  });
  try {
    const xml = await session.postForm(RT_COMMUNICATION, body);
    if (looksLikeLoginPage(xml)) throw new PortalAuthError("The portal session expired");
    return parseStudentSummary(xml);
  } catch (error) {
    if (error instanceof PortalAuthError) throw error;
    return void 0;
  }
}
async function loadContext(session) {
  const summary = await fetchStudentSummary(session);
  const student = summary?.students?.[0];
  const studentGU = student?.studentGU ?? summary?.personGU ?? "";
  const agu = student?.agu ?? "0";
  const query = new URLSearchParams({ AGU: agu });
  if (studentGU) query.set("studentGU", studentGU);
  const html = await session.getPage(`${GRADEBOOK_PAGE}?${query}`);
  if (looksLikeLoginPage(html))
    throw new PortalAuthError("The portal session expired while loading grades");
  const focusData = parseFocusData(html);
  if (!focusData && !/PXP2_Gradebook\.js/i.test(html))
    throw new PortalError(
      "GradeCompass could not read your district's gradebook page. Its layout differs from the one GradeCompass understands.",
      502
    );
  const schools = focusData?.Schools ?? [];
  const school = schools.find((candidate) => (candidate.GradingPeriods?.length ?? 0) > 0);
  const gradingPeriods = school?.GradingPeriods ?? [];
  return {
    studentGU,
    agu,
    summary,
    school: school ?? schools[0],
    schoolID: school?.SchoolID ?? school?.SchoolId ?? "",
    gradingPeriods,
    defaultIndex: gradingPeriods.length > 0 ? defaultGradingPeriodIndex(gradingPeriods) : 0,
    gradebookHtml: html
  };
}
const periodGU = (period) => period.GU ?? period.Gu ?? "";
const orgYearGU = (period) => period.OrgYearGU ?? period.OrgYearGu ?? "";
const markPeriodGU = (period) => period.MarkPeriods?.[0]?.GU ?? period.MarkPeriods?.[0]?.Gu ?? "";
function unwrap(response, what) {
  const payload = response.d;
  if (!payload) throw new PortalError(`The portal returned an unexpected ${what} response`);
  const error = payload.Error;
  if (error) {
    const message = typeof error === "string" ? error : error.Message ?? "";
    throw new PortalError(message || `The portal could not load ${what}`);
  }
  if (payload.Data === void 0)
    throw new PortalError(`The portal returned an empty ${what} response`);
  return { data: payload.Data, focusKey: payload.FOCUS_KEY ?? "" };
}
async function fetchClassList(session, context, period) {
  const response = await session.postJson(
    FOCUS_CLASS_INFO,
    {
      request: {
        gradingPeriodGU: periodGU(period),
        AGU: context.agu,
        orgYearGU: orgYearGU(period),
        schoolID: context.schoolID,
        markPeriodGU: markPeriodGU(period)
      }
    },
    { AGU: context.agu }
  );
  const { data, focusKey } = unwrap(response, "class list");
  return { classes: data.Classes ?? [], focusKey };
}
async function fetchClassDetailHtml(session, context, period, focusClass, focusKey) {
  const response = await session.postJson(
    LOAD_CONTROL,
    {
      request: {
        control: focusClass.ClassDetailControl ?? "Gradebook_ClassDetails",
        parameters: {
          viewName: null,
          studentGU: context.studentGU,
          schoolID: context.schoolID,
          classID: focusClass.ID,
          markPeriodGU: markPeriodGU(period),
          gradePeriodGU: periodGU(period),
          subjectID: -1,
          teacherID: -1,
          assignmentID: -1,
          standardIdentifier: null,
          AGU: context.agu,
          OrgYearGU: orgYearGU(period),
          gradingPeriodGroup: null
        }
      }
    },
    { AGU: context.agu, ...focusKey ? { FOCUS_KEY: focusKey } : {} }
  );
  return unwrap(response, "class details").data.html ?? "";
}
async function fetchClassData(session, focusKey) {
  try {
    return await session.postJson(
      CLASS_DATA,
      {
        FriendlyName: "genericdata.classdata",
        Method: "GetClassData",
        Parameters: "{}"
      },
      {
        CURRENT_WEB_PORTAL: "StudentVUE",
        ...focusKey ? { FOCUS_KEY: focusKey } : {}
      }
    );
  } catch (error) {
    if (error instanceof PortalAuthError) throw error;
    return void 0;
  }
}
async function fetchGradebook(session, options = {}) {
  const context = options.context ?? await loadContext(session);
  const requested = options.reportPeriod;
  const index = requested !== void 0 && requested >= 0 && requested < context.gradingPeriods.length ? requested : context.defaultIndex;
  const period = context.gradingPeriods[index];
  if (!period)
    return {
      gradebook: mapGradebook({ gradingPeriods: [], selectedIndex: 0, courses: [] }),
      context
    };
  const { classes, focusKey } = await fetchClassList(session, context, period);
  const listings = parseCourseListings(context.gradebookHtml);
  const sources = [];
  for (const focusClass of classes) {
    let html = "";
    try {
      html = await fetchClassDetailHtml(session, context, period, focusClass, focusKey);
    } catch (error) {
      if (error instanceof PortalAuthError) throw error;
    }
    const classData = html ? await fetchClassData(session, focusKey) : void 0;
    sources.push({
      focusClass,
      listing: listings.find((listing) => listing.classID === focusClass.ID),
      grid: parseAssignmentGrid(html),
      currentGrade: parseCurrentGrade(html),
      categoryWeights: parseCategoryWeights(html),
      classData
    });
  }
  return {
    gradebook: mapGradebook({
      gradingPeriods: context.gradingPeriods,
      selectedIndex: index,
      courses: sources
    }),
    context
  };
}
const SESSION_TTL_MS = 30 * 60 * 1e3;
const MAX_SESSIONS = 200;
const cache = /* @__PURE__ */ new Map();
async function cacheKey({ domain, username, password }) {
  const data = new TextEncoder().encode(`${domain}\0${username}\0${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function evictExpired(now) {
  for (const [key, entry] of cache) if (entry.expiresAt <= now) cache.delete(key);
  while (cache.size > MAX_SESSIONS) {
    const oldest = cache.keys().next().value;
    if (oldest === void 0) break;
    cache.delete(oldest);
  }
}
async function createSession(credentials, options) {
  const session = new PortalSession(credentials.domain, options);
  await session.login(credentials.username, credentials.password);
  return session;
}
async function withSession(credentials, work, options = {}) {
  const now = Date.now();
  evictExpired(now);
  const key = await cacheKey(credentials);
  const cached = cache.get(key);
  if (cached) {
    try {
      const result2 = await work(cached.session, cached);
      cached.expiresAt = Date.now() + SESSION_TTL_MS;
      cache.delete(key);
      cache.set(key, cached);
      return result2;
    } catch (error) {
      cache.delete(key);
      if (!(error instanceof PortalAuthError)) throw error;
    }
  }
  const entry = {
    session: await createSession(credentials, options),
    expiresAt: Date.now() + SESSION_TTL_MS
  };
  const result = await work(entry.session, entry);
  cache.set(key, entry);
  evictExpired(Date.now());
  return result;
}
async function resolveContext(session, entry) {
  entry.context ??= await loadContext(session);
  return entry.context;
}
export {
  PortalError as P,
  referencedPages as a,
  findNavPath as b,
  parseRemoteDataStores as c,
  dataSources as d,
  parseGridRows as e,
  fetchStudentSummary as f,
  fetchGradebook as g,
  handle as h,
  PortalAuthError as i,
  parseAttendanceDates as j,
  decodeEntities as k,
  looksLikeLoginPage as l,
  parseNavigation as m,
  normalizeDate as n,
  parseDocumentKeys as o,
  parseFocusData as p,
  parseCellHref as q,
  resolveContext as r,
  stripTags as s,
  toNumber as t,
  withSession as w
};
