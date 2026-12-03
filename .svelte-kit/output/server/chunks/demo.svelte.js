import "clsx";
import { g as goto } from "./client2.js";
import { L as LocalStorageKey, a as acc } from "./index5.js";
import { d as demoApiPath } from "./handlers.js";
class PortalRequestError extends Error {
  status;
  constructor(message, status, options) {
    super(message, options);
    this.name = "PortalRequestError";
    this.status = status;
  }
  /** True when the credentials themselves were rejected. */
  get isAuthError() {
    return this.status === 401;
  }
}
class StudentAccount {
  domain;
  userID;
  password;
  constructor(domain, userID, password) {
    this.domain = domain;
    this.userID = userID;
    this.password = password;
  }
  get credentials() {
    return {
      domain: this.domain,
      username: this.userID,
      password: this.password
    };
  }
  /** POSTs to a relay route, unwrapping its error envelope. */
  async request(endpoint, params = {}) {
    let response;
    try {
      response = await fetch(`/api/pxp2/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...this.credentials, ...params })
      });
    } catch (error) {
      throw new PortalRequestError(
        "Could not reach GradeCompass. Check your internet connection.",
        0,
        { cause: error }
      );
    }
    let payload;
    try {
      payload = await response.json();
    } catch {
      payload = void 0;
    }
    if (!response.ok) {
      const message = payload?.error ?? `The portal request failed (HTTP ${response.status})`;
      throw new PortalRequestError(message, response.status);
    }
    return payload;
  }
  /** Verifies the credentials without loading any student data. */
  async checkLogin() {
    await this.request("login");
  }
  /**
   * Retrieves one report period. When the requested period is unavailable the
   * portal falls back to the current one, which the caller detects by reading
   * the returned `ReportingPeriod._Index`.
   */
  async gradebook(reportPeriod) {
    const { gradebook } = await this.request("gradebook", {
      reportPeriod
    });
    return gradebook;
  }
  /** Past years' final marks; the portal's only prior-year surface. */
  async courseHistory() {
    const { courseHistory } = await this.request("coursehistory");
    return courseHistory;
  }
  async attendance() {
    const { attendance } = await this.request("attendance");
    return attendance;
  }
  async attendanceDay(date) {
    const { details } = await this.request("attendance/day", {
      date
    });
    return details;
  }
  async studentInfo() {
    const { studentInfo } = await this.request("studentinfo");
    return studentInfo;
  }
  async documents() {
    const { documents } = await this.request("documents");
    return documents;
  }
  async reportCard(documentGU) {
    const { document } = await this.request(
      "document",
      { documentGU }
    );
    return document;
  }
  async mailData() {
    const { mailData } = await this.request("mail");
    return mailData;
  }
  async attachment(attachmentGU) {
    const { attachment } = await this.request("attachment", {
      attachmentGU
    });
    return attachment;
  }
}
const demoMockDomain = "demo.gradecompass.com";
function warnOnUnhandledPortalRequest(request, print) {
  if (!new URL(request.url).pathname.startsWith(demoApiPath)) return;
  print.warning();
}
function isDemoSession() {
  return false;
}
let demoState = { enabled: isDemoSession() };
async function openDemo() {
  demoState.enabled = true;
  localStorage.setItem(LocalStorageKey.demo, "true");
  const username = "username";
  const password = "password";
  const domain = demoMockDomain;
  acc.studentAccount = new StudentAccount(domain, username, password);
  localStorage.setItem(LocalStorageKey.token, JSON.stringify({ username, password, domain }));
  const { worker } = await import("./browser.js");
  await worker.start({ onUnhandledRequest: warnOnUnhandledPortalRequest });
  goto();
}
async function closeDemo() {
  demoState.enabled = false;
  localStorage.removeItem(LocalStorageKey.demo);
  localStorage.removeItem(LocalStorageKey.token);
  const { worker } = await import("./browser.js");
  await worker.stop();
  goto();
}
export {
  closeDemo as c,
  demoState as d,
  openDemo as o
};
