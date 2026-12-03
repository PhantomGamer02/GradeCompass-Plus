import { P as PortalError, l as looksLikeLoginPage, e as parseGridRows, n as normalizeDate, j as parseAttendanceDates, b as findNavPath, k as decodeEntities, s as stripTags, m as parseNavigation, c as parseRemoteDataStores, o as parseDocumentKeys, q as parseCellHref, t as toNumber } from "./sessions.js";
const XSD = "http://www.w3.org/2001/XMLSchema";
const XSI = "http://www.w3.org/2001/XMLSchema-instance";
const namespaces = { "_xmlns:xsd": XSD, "_xmlns:xsi": XSI };
function field(row, ...names) {
  const lookup = new Map(Object.entries(row).map(([key, value]) => [key.toLowerCase(), value]));
  for (const name of names) {
    const value = lookup.get(name.toLowerCase());
    if (value === void 0 || value === null || value === "") continue;
    if (typeof value === "string" || typeof value === "number") return String(value);
    if (typeof value === "object" && "value" in value) {
      const inner = value.value;
      if (typeof inner === "string" || typeof inner === "number") return String(inner);
    }
  }
  return void 0;
}
function text(row, ...names) {
  const value = field(row, ...names);
  if (value === void 0) return void 0;
  if (!value.includes("<")) return decodeEntities(value).trim() || void 0;
  return stripTags(value) || void 0;
}
function rawCell(row, name) {
  const entry = Object.entries(row).find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1];
  if (typeof entry === "string") return entry;
  if (typeof entry === "number") return String(entry);
  if (entry && typeof entry === "object" && "value" in entry) {
    const value = entry.value;
    if (typeof value === "string" || typeof value === "number") return String(value);
  }
  if (entry && typeof entry === "object") return JSON.stringify(entry);
  return "";
}
function attendanceIcon(value) {
  const classes = [...value.matchAll(/\bclass=["']([^"']*)["']/gi)].map((match) => match[1] ?? "");
  const images = [...value.matchAll(/\bsrc=["']([^"']*)["']/gi)].map(
    (match) => match[1]?.split(/[\\/]/).pop() ?? ""
  );
  return [...classes, ...images].filter(Boolean).join(" ");
}
function attendanceCell(value) {
  let parsed = value;
  for (let attempt = 0; attempt < 2 && typeof parsed === "string"; attempt++) {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      break;
    }
  }
  if (parsed && typeof parsed === "object") {
    const cell = parsed;
    if (typeof cell.title === "string" || typeof cell.icon === "string") {
      return {
        title: typeof cell.title === "string" ? decodeEntities(cell.title).trim() : "",
        icon: typeof cell.icon === "string" ? cell.icon : ""
      };
    }
  }
  return {
    title: decodeEntities(stripTags(value)).trim(),
    icon: attendanceIcon(value)
  };
}
function cellHref(row, ...names) {
  for (const name of names) {
    const match = Object.entries(row).find(([key]) => key.toLowerCase() === name.toLowerCase());
    const href = parseCellHref(match?.[1]);
    if (href) return href;
  }
  return void 0;
}
async function loadPage(session, path, lane) {
  const html = await session.getPage(path);
  if (looksLikeLoginPage(html))
    throw new PortalError(`The portal session expired while loading ${lane}`, 401);
  return html;
}
const MODULE_PAGES = {
  documents: {
    match: [/PXP2_Documents\.aspx/i],
    defaults: ["/PXP2_Documents.aspx?AGU=0"],
    looksRight: (html) => /DocumentsGrid|DocumentTitle|DocumentUploadDate/i.test(html)
  },
  mail: {
    match: [/PXP2_Messages\.aspx/i, /PXP2_SynergyMail\.aspx/i, /PXP2_Mail\.aspx/i],
    defaults: [
      "/PXP2_Messages.aspx?AGU=0&folderType=Inbox",
      "/PXP2_Messages.aspx?AGU=0",
      "/PXP2_SynergyMail.aspx?AGU=0"
    ],
    looksRight: (html) => /InboxGrid|SMMessageGU|folderType|MessageSubject/i.test(html)
  },
  attendance: {
    // Districts that do not enable the Attendance module often surface the
    // same information through the Calendar instead.
    match: [/PXP2_Attendance\.aspx/i, /PXP2_Calendar\.aspx/i],
    defaults: ["/PXP2_Attendance.aspx?AGU=0", "/PXP2_Calendar.aspx?AGU=0"],
    // Loading the module's own scripts counts as the module being present.
    // Before a term starts there is no calendar to render, and treating that
    // as "your district doesn't publish attendance" would be wrong.
    looksRight: (html) => /attendance-root|calendar-sm|att-icon|data-date=/i.test(html) || /PXP2_Attendance\.js|PXP2_ReportAbsence\.js/i.test(html)
  },
  courseHistory: {
    match: [/PXP2_CourseHistory\.aspx/i],
    defaults: ["/PXP2_CourseHistory.aspx?AGU=0"],
    looksRight: (html) => /CourseHistory|MarkName|SchoolYear|PXP2_CourseHistory\.js/i.test(html)
  },
  studentInfo: {
    // Some districts publish demographics as "My Account" instead.
    match: [/PXP2_Student\.aspx/i, /PXP2_MyAccount\.aspx/i],
    defaults: ["/PXP2_Student.aspx?AGU=0", "/PXP2_MyAccount.aspx?AGU=0"],
    looksRight: () => true
  }
};
async function loadNavigation(session, context) {
  context.navigation ??= parseNavigation(await session.getPage("/Home_PXP2.aspx?AGU=0"));
  return context.navigation;
}
async function resolveModulePage(session, context, module) {
  context.modulePaths ??= {};
  const nav = await loadNavigation(session, context);
  const candidates = [
    context.modulePaths[module],
    findNavPath(nav, [...MODULE_PAGES[module].match]),
    ...MODULE_PAGES[module].defaults
  ].filter((path) => typeof path === "string");
  let lastError;
  let served = false;
  for (const path of [...new Set(candidates)]) {
    try {
      const html = await session.getPage(path);
      if (looksLikeLoginPage(html))
        throw new PortalError(`The portal session expired while loading ${module}`, 401);
      served = true;
      if (!MODULE_PAGES[module].looksRight(html)) continue;
      context.modulePaths[module] = path;
      return { path, html };
    } catch (error) {
      if (error instanceof PortalError && error.status === 401) throw error;
      lastError = error;
    }
  }
  throw new PortalError(
    served ? `Your district does not publish ${module} to StudentVUE.` : `Your district's portal did not serve a ${module} page. ${lastError instanceof Error ? lastError.message : ""}`.trim(),
    404
  );
}
const DX_DATA_GRID = "/service/PXP2Communication.asmx/DXDataGridRequest";
async function fetchRemoteGridRows(session, context, store) {
  const response = await session.postJson(DX_DATA_GRID, {
    request: {
      agu: context.agu,
      dataRequestType: "Load",
      gridParameters: store.gridParameters,
      dataSourceTypeName: store.dataSourceType,
      loadOptions: { skip: 0, take: 500, requireTotalCount: true }
    }
  });
  const rows = response.d?.data ?? response.data ?? [];
  return rows.filter(
    (row) => typeof row === "object" && row !== null && !Array.isArray(row)
  );
}
async function gridRows(session, context, html, gridName, identify, wants) {
  const inline = parseGridRows(html, gridName, identify).filter(identify);
  if (inline.length > 0) return { rows: inline, source: "inline" };
  const stores = parseRemoteDataStores(html).filter((store) => wants.test(store.dataSourceType));
  let answered = false;
  for (const store of stores) {
    try {
      const rows = await fetchRemoteGridRows(session, context, store);
      answered = true;
      if (rows.length > 0) return { rows, source: "remote" };
    } catch {
    }
  }
  return { rows: [], source: answered ? "remote" : "none" };
}
const unreadable = (lane, rows) => new PortalError(
  `GradeCompass could not read your district's ${lane} page.` + (rows.length > 0 ? ` Columns found: ${Object.keys(rows[0] ?? {}).join(", ")}` : "")
);
const GRADE_KEYS = /^(grade|gradelevel|currentgrade|studentgrade|gradelvl|grd)$/i;
const GRADE_VALUE = /^(?:grade\s*)?(?:1[0-2]|[1-9]|K|KG|TK|PK|PreK)$/i;
function summaryGrade(student) {
  for (const [key, value] of Object.entries(student)) {
    if (!GRADE_KEYS.test(key.replace(/[\s_-]/g, ""))) continue;
    if (typeof value !== "string" && typeof value !== "number") continue;
    const grade = String(value).trim();
    if (grade && grade !== "0") return grade;
  }
  return "";
}
async function scrapeGrade(session, context) {
  try {
    const { html } = await resolveModulePage(session, context, "studentInfo");
    for (const match of html.matchAll(/Grade(?:\s*Level)?\s*:?\s*<\/[^>]+>([\s\S]{0,200})/gi)) {
      const value = stripTags(match[1] ?? "").split(/\s+/)[0] ?? "";
      if (GRADE_VALUE.test(value)) return value;
    }
  } catch {
  }
  return "";
}
async function fetchStudentInfo(session, context) {
  const student = context.summary?.students?.[0];
  if (!student) throw new PortalError("The portal did not return your student details");
  const photo = student.photo ? await session.getBase64(`/${student.photo.replace(/^\/+/, "")}`) : void 0;
  const grade = summaryGrade(student) || await scrapeGrade(session, context);
  return {
    FormattedName: student.name ?? "",
    PermID: toNumber(student.sisNumber) ?? 0,
    // Not published on this surface; the portal exposes no demographics here.
    Gender: "",
    Grade: grade,
    Photo: photo ?? "",
    ...namespaces,
    _Type: "Short",
    _ShowPhysicianAndDentistInfo: "false"
  };
}
function humanAttendanceReason(row) {
  const reason = text(
    row,
    "AttendanceReason",
    "ReasonDescription",
    "ReasonType",
    "Description",
    "Reason",
    "Name"
  );
  return reason && !/^\d+$/.test(reason) ? reason : "";
}
const periodEntry = (row, schoolName) => ({
  _Number: text(row, "Period", "PeriodNumber", "periodNumber", "PeriodNum") ?? "",
  _Name: humanAttendanceReason(row),
  _Reason: text(row, "Note", "Comment") ?? "",
  _Course: text(row, "Course", "CourseTitle", "ClassName") ?? "",
  _Staff: text(row, "Teacher", "Staff", "TeacherName") ?? "",
  _StaffEMail: "",
  _IconName: text(row, "IconName", "AttendanceIcon", "Icon") ?? "",
  _SchoolName: schoolName,
  _StaffGU: "",
  _OrgYearGU: ""
});
const ATTENDANCE_REQUESTS_PER_BATCH = 5;
const ATT_CALENDAR_DAY = "/service/PXP2Communication.asmx/AttGetCalendarDay";
async function fetchCalendarDay(session, context, date) {
  const response = await session.postJson(ATT_CALENDAR_DAY, { agu: context.agu, date });
  if (response.d?.Error) {
    const error = response.d.Error;
    let message = "The portal could not load attendance details.";
    if (typeof error === "string") message = error;
    else if (error && typeof error === "object" && "Message" in error && typeof error.Message === "string")
      message = error.Message;
    throw new PortalError(message);
  }
  const schools = response.d?.Data?.PeriodDailySummary?.Schools;
  if (!Array.isArray(schools))
    throw new PortalError("GradeCompass could not read the portal attendance response.");
  const school = schools[0] ?? {};
  const term = school.Terms?.[0] ?? {};
  return {
    rows: schools.flatMap((item) => (item.Terms ?? []).flatMap((entry) => entry.Rows ?? [])),
    school,
    term,
    summary: response.d?.Data?.PeriodDailySummary ?? {}
  };
}
function firstText(rows, ...names) {
  for (const row of rows) {
    const value = text(row, ...names);
    if (value) return value;
  }
  return "";
}
function attendanceDetails(data, date, fallbackSchoolName) {
  const firstRow = data.rows[0] ?? {};
  const metadata = [data.term, data.summary, data.school];
  const containers = [...metadata, firstRow];
  const startTime = firstText(metadata, "ArrivalTime", "ArriveTime", "StartTime");
  const endTime = firstText(metadata, "DepartureTime", "DepartTime", "EndTime", "End Time");
  return {
    _SchoolName: firstText([data.school], "SchoolName", "Name") || fallbackSchoolName,
    _TermName: firstText([data.term], "TermName", "Name", "Description"),
    _Date: firstText(containers, "AttendanceDate", "Date") || date,
    _Reason: firstText(metadata, "DailyReason", "AllDayReason", "AttAllDayReason") || [...metadata, firstRow].map(humanAttendanceReason).find(Boolean) || "",
    _ArrivalTime: startTime,
    _DepartureTime: endTime,
    _RotationDay: firstText(containers, "RotationDay", "DayRotation", "Rotation"),
    _Note: firstText(metadata, "DailyNote", "Note", "Comment"),
    Periods: data.rows.map((row) => {
      const periodStart = text(row, "StartTime");
      const periodEnd = text(row, "EndTime", "End Time");
      return {
        _Number: text(row, "Period", "PeriodNumber", "periodNumber", "PeriodNum") ?? "",
        _Time: text(row, "Time", "PeriodTime", "TimeRange") ?? [periodStart, periodEnd].filter(Boolean).join(" - "),
        _Course: text(row, "Course", "CourseTitle", "ClassName") ?? "",
        _Room: text(row, "Room", "RoomName", "Location") ?? "",
        _Teacher: text(row, "Teacher", "Staff", "TeacherName") ?? "",
        _Reason: humanAttendanceReason(row),
        _Note: text(row, "Note", "Comment") ?? ""
      };
    })
  };
}
async function fetchAttendanceDay(session, context, date) {
  return attendanceDetails(await fetchCalendarDay(session, context, date), date, context.school?.SchoolName ?? "");
}
async function fetchAttendance(session, context) {
  const { html } = await resolveModulePage(session, context, "attendance");
  const schoolName = context.school?.SchoolName ?? "";
  const inlineRows = parseGridRows(
    html,
    "StudentAttendanceData",
    (row) => "Date" in row && Object.keys(row).some((key) => /^AttPeriods_\d+$/i.test(key))
  );
  if (inlineRows.length > 0) {
    const inlineDays = inlineRows.flatMap((row) => {
      const date = normalizeDate(text(row, "Date"));
      if (!date || isFutureAttendanceDate(date)) return [];
      const allDay = attendanceCell(rawCell(row, "AttAllDayReason"));
      const periods = Object.entries(row).flatMap(([key, value]) => {
        const match = key.match(/^AttPeriods_(\d+)$/i);
        if (!match || value === null || value === void 0 || value === "") return [];
        const cell = attendanceCell(rawCell(row, key));
        if (!cell.title) return [];
        return [
          {
            _Number: match[1] ?? "",
            _Name: cell.title,
            _Reason: "",
            _Course: "",
            _Staff: "",
            _StaffEMail: "",
            _IconName: cell.icon,
            _SchoolName: schoolName,
            _StaffGU: "",
            _OrgYearGU: ""
          }
        ];
      });
      return [{ row, date, periods, allDay }];
    });
    const absences2 = [];
    for (let index = 0; index < inlineDays.length; index += ATTENDANCE_REQUESTS_PER_BATCH) {
      const batch = inlineDays.slice(index, index + ATTENDANCE_REQUESTS_PER_BATCH);
      const results = await Promise.all(
        batch.map(async (day) => ({
          ...day,
          details: await fetchCalendarDay(session, context, day.date)
        }))
      );
      absences2.push(
        ...results.map(({ row, date, periods, allDay, details }) => ({
          Periods: { Period: periods },
          _AbsenceDate: date,
          _Reason: allDay.title,
          _Note: text(row, "Note", "Comment") ?? "",
          _DailyIconName: allDay.icon,
          _CodeAllDayReasonType: text(row, "CodeAllDayReasonType") ?? "",
          _CodeAllDayDescription: allDay.title,
          Details: attendanceDetails(details, date, schoolName)
        }))
      );
    }
    return {
      Absences: { Absence: absences2 },
      TotalExcused: { PeriodTotal: [] },
      TotalTardies: { PeriodTotal: [] },
      TotalUnexcused: { PeriodTotal: [] },
      TotalActivities: { PeriodTotal: [] },
      TotalUnexcusedTardies: { PeriodTotal: [] },
      ConcurrentSchoolsLists: "",
      ...namespaces,
      _Type: "Period",
      _StartPeriod: "0",
      _EndPeriod: "0",
      _PeriodCount: "0",
      _SchoolName: schoolName
    };
  }
  const dates = parseAttendanceDates(html).filter(
    (date) => !Number.isNaN(new Date(date).getTime()) && !isFutureAttendanceDate(date)
  );
  const absences = [];
  for (let index = 0; index < dates.length; index += ATTENDANCE_REQUESTS_PER_BATCH) {
    const batch = dates.slice(index, index + ATTENDANCE_REQUESTS_PER_BATCH);
    const results = await Promise.all(
      batch.map(async (date) => ({ date, details: await fetchCalendarDay(session, context, date) }))
    );
    for (const { date, details } of results) {
      const rows = details.rows;
      const firstRow = rows[0] ?? {};
      absences.push({
        Periods: { Period: rows.map((row) => periodEntry(row, schoolName)) },
        _AbsenceDate: date,
        _Reason: text(firstRow, "Reason", "DailyReason", "AllDayReason") ?? "",
        _Note: text(firstRow, "Note", "Comment") ?? "",
        _DailyIconName: text(firstRow, "DailyIconName", "IconName") ?? "",
        _CodeAllDayReasonType: text(firstRow, "CodeAllDayReasonType") ?? "",
        _CodeAllDayDescription: text(firstRow, "CodeAllDayDescription") ?? "",
        Details: attendanceDetails(details, date, schoolName)
      });
    }
  }
  return {
    Absences: { Absence: absences },
    TotalExcused: { PeriodTotal: [] },
    TotalTardies: { PeriodTotal: [] },
    TotalUnexcused: { PeriodTotal: [] },
    TotalActivities: { PeriodTotal: [] },
    TotalUnexcusedTardies: { PeriodTotal: [] },
    ConcurrentSchoolsLists: "",
    ...namespaces,
    _Type: "Period",
    _StartPeriod: "0",
    _EndPeriod: "0",
    _PeriodCount: "0",
    _SchoolName: schoolName
  };
}
function isFutureAttendanceDate(value) {
  const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const parsed = match ? Date.UTC(Number(match[3]), Number(match[1]) - 1, Number(match[2])) : Date.parse(value);
  if (Number.isNaN(parsed)) return true;
  const today = /* @__PURE__ */ new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return parsed > todayUtc;
}
async function fetchDocuments(session, context) {
  const { html } = await resolveModulePage(session, context, "documents");
  const { rows, source } = await gridRows(
    session,
    context,
    html,
    "DocumentsGrid",
    (row) => field(row, "DocumentTitle", "DocumentUploadDate", "DocumentCategory", "DocumentGU", "DGU") !== void 0,
    /document/i
  );
  if (source === "none") throw unreadable("documents", rows);
  const keys = parseDocumentKeys(html);
  const documents = rows.map((row, index) => ({
    // The row's own link is the most reliable handle: this grid publishes no
    // id column, and pairing page GUIDs by position is a guess. Must be
    // unique regardless, since the UI keys its list on it.
    _DocumentGU: cellHref(row, "DocumentTitle", "DocumentFileName", "DocumentName", "Document") ?? field(row, "DocumentGU", "documentGU", "DGU") ?? keys[index] ?? `${UNKEYED_DOCUMENT}${index}`,
    _DocumentFileName: text(row, "DocumentFileName", "FileName", "documentFileName", "DocumentTitle") ?? "",
    _DocumentDate: normalizeDate(
      text(row, "DocumentUploadDate", "DocumentDate", "Date", "documentDate")
    ),
    _DocumentType: text(row, "DocumentCategory", "DocumentType", "Category", "documentType") ?? "Document",
    _StudentGU: context.studentGU,
    _DocumentComment: text(row, "DocumentTitle", "DocumentComment", "Comment", "Notes", "DocumentName") ?? ""
  }));
  return {
    StudentDocumentDatas: { StudentDocumentData: documents },
    ...namespaces,
    _showDateColumn: "true",
    _showDocNameColumn: "true",
    _showDocCatColumn: "true",
    _StudentGU: context.studentGU,
    _StudentSSY: ""
  };
}
const isLink = (identifier) => /\.aspx|^https?:\/\/|^\//i.test(identifier);
function toPath(href) {
  if (/^https?:\/\//i.test(href)) {
    const url = new URL(href);
    return `${url.pathname}${url.search}`;
  }
  return href.startsWith("/") ? href : `/${href}`;
}
async function fetchLinkedFile(session, page, identifier, lane) {
  if (!identifier) throw new PortalError(`Missing ${lane} identifier`, 400);
  let href = isLink(identifier) ? identifier : void 0;
  if (!href) {
    const html = await loadPage(session, page, lane);
    const escaped = identifier.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`["']([^"']*${escaped}[^"']*)["']`, "i");
    const found = html.match(pattern)?.[1];
    if (found && /^[./]|^https?:/i.test(found)) href = found;
  }
  if (!href)
    throw new PortalError(
      `GradeCompass could not find that ${lane} on your district's portal.`,
      404
    );
  const path = toPath(href);
  const base64 = await session.getBase64(path);
  if (!base64)
    throw new PortalError(
      `Your district's portal did not return that ${lane} (tried ${path}).`,
      404
    );
  return {
    base64,
    fileName: path.split("/").pop()?.split("?")[0] ?? identifier
  };
}
const UNKEYED_DOCUMENT = "gradecompass-unkeyed-";
async function fetchDocumentContent(session, documentGU) {
  if (documentGU.startsWith(UNKEYED_DOCUMENT))
    throw new PortalError(
      "Your district's portal does not publish a link for this document. Open it from StudentVUE directly.",
      404
    );
  const { base64, fileName } = await fetchLinkedFile(
    session,
    "/PXP2_Documents.aspx",
    documentGU,
    "document"
  );
  return {
    Base64Code: base64,
    ...namespaces,
    _DocumentGU: documentGU,
    _FileName: fileName,
    _DocFileName: fileName,
    _DocType: fileName.split(".").pop() ?? ""
  };
}
async function fetchAttachment(session, attachmentGU) {
  const { base64, fileName } = await fetchLinkedFile(
    session,
    "/PXP2_SynergyMail.aspx",
    attachmentGU,
    "attachment"
  );
  return {
    Base64Code: base64,
    ...namespaces,
    _SmAttachmentGU: attachmentGU,
    _DocumentName: fileName
  };
}
const stApiPath = (service, method) => `/st_api/${service}/${method}?PORTAL=${STUDENT_PORTAL}`;
const STUDENT_PORTAL = 3;
const MESSAGING_SERVICE = "ST.Messaging";
async function callStService(session, method, params = {}) {
  const response = await session.postJson(stApiPath(MESSAGING_SERVICE, method), params);
  const error = response.Error;
  if (error) {
    const message = typeof error === "string" ? error : error.Message ?? "";
    throw new PortalError(message || `The portal could not load ${method}`);
  }
  return response.Result;
}
async function inboxFolder(session) {
  const folders = await callStService(session, "GetFolders", {
    languageCode: "en"
  });
  if (!Array.isArray(folders)) return void 0;
  return folders.find((folder) => /inbox/i.test(String(folder.folderType ?? ""))) ?? folders.find((folder) => /inbox/i.test(String(folder.name ?? ""))) ?? folders[0];
}
const senderName = (message) => {
  const from = message.from;
  if (typeof from === "string") return stripTags(from);
  return stripTags(from?.contactDetails1 ?? from?.content ?? "");
};
const senderDetail = (message) => {
  const from = message.from;
  if (typeof from === "string") return "";
  return stripTags(from?.contactDetails2 ?? "");
};
const stMessage = (message) => {
  const sent = message.sendDateTimeFormattedShort ?? message.sendDateTime ?? message.sendDateTimeFormattedLong ?? "";
  const attachments = (message.attachments ?? []).map((attachment) => ({
    _SmAttachmentGU: String(attachment.smAttachmentGU ?? attachment.attachmentId ?? ""),
    _DocumentName: attachment.fileName ?? attachment.name ?? "Attachment"
  }));
  return {
    From: {
      RecipientXML: {
        _RecipientType: "From",
        _RecipientList: "Staff",
        _GroupUserTypes: "",
        _Details1: senderName(message),
        _Details2: senderDetail(
          message
        ),
        _ReadCount: "0",
        _PersonCount: "1"
      }
    },
    To: "",
    CC: "",
    BCC: "",
    Attachments: attachments.length > 0 ? { AttachmentXML: attachments } : "",
    _SMMessageGU: String(message.messageId ?? ""),
    _SMMsgPersonGU: String(message.messagePersonId ?? ""),
    _SendDateTime: sent,
    _Subject: stripTags(message.subject ?? ""),
    // Deliberately raw: the app renders this as HTML.
    _MessageText: message.messageText ?? "",
    _FolderType: "Inbox",
    _Priority: "None",
    _IsItDraft: "false",
    _MailRead: String(message.mailRead ?? "true"),
    _OriginalLanguageCode: "",
    _Translated: "false",
    _SendDateTimeFormattedLong: message.sendDateTimeFormattedLong ?? sent,
    _SendDateTimeFormattedShort: message.sendDateTimeFormattedShort ?? sent,
    _ReadCount: "0",
    _PersonCount: "1",
    _UpdateContactLog: "false",
    _TranslationComplete: "false",
    _ContactCategory: "SM",
    _AssociatedStudentGU: "",
    _IsMeeting: "false",
    _VidConfGU: "",
    _MeetingStartDate: "",
    _Deleted: "false",
    _NoReply: "false",
    _EnforceSecurity: "false",
    _MessageStatus: "Sent",
    _MeetingEndDate: "",
    _CanJoinMeeting: "false",
    _MeetingDateString: "",
    _MeetingHost: "",
    _Recurrence: "",
    _RecurrenceText: ""
  };
};
const MAIL_BODY_CONCURRENCY = 6;
const MAX_MESSAGES = 15;
async function fetchMessageBody(session, message) {
  const id = message.messagePersonId ?? message.messageId;
  if (id === void 0) return void 0;
  try {
    return await callStService(session, "GetMessage", {
      id,
      languageCode: "en",
      markAsRead: false,
      isSystemMessage: message.isSystemMessage ?? false
    });
  } catch {
    return void 0;
  }
}
async function fetchMail(session, context) {
  const folder = await inboxFolder(session);
  const result = await callStService(session, "GetMessages", {
    folderType: folder?.folderType ?? "Inbox",
    folderId: folder?.folderId ?? 0,
    languageCode: "en",
    showDeleted: false,
    skip: 0,
    take: MAX_MESSAGES
  });
  const listing = result?.data;
  if (!Array.isArray(listing))
    throw new PortalError("GradeCompass could not read your district's mail.");
  const messages = listing.slice(0, MAX_MESSAGES);
  for (let offset = 0; offset < messages.length; offset += MAIL_BODY_CONCURRENCY) {
    const batch = messages.slice(offset, offset + MAIL_BODY_CONCURRENCY);
    const bodies = await Promise.all(batch.map((message) => fetchMessageBody(session, message)));
    bodies.forEach((body, index) => {
      if (body) messages[offset + index] = { ...messages[offset + index], ...body };
    });
  }
  return {
    FolderListViews: { FolderListViewXML: [] },
    InboxItemListings: { MessageXML: messages.map(stMessage) },
    SentItemListings: { MessageXML: [] },
    DraftItemListings: { MessageXML: [] },
    ArchiveItemListings: "",
    OutboxItemListings: "",
    AllOtherFolderMessages: "",
    ...namespaces,
    ...mailComposeDefaults,
    _PersonGU: context.studentGU
  };
}
const mailComposeDefaults = {
  _NewSignature: "",
  _ReplySignature: "",
  _EnableForwarding: "false",
  _emailAddresses: "",
  _ParentRecipientAccessValue: "0",
  _StudentRecipientAccessValue: "0",
  _StaffRecipientAccessValue: "0",
  _UserGroupsTabAllowed: "false",
  _MassEmailTabAllowed: "false",
  _StudentGroupsTabAllowed: "false",
  _ContactListsTabAllowed: "false",
  _StaffTabAllowed: "false",
  _ParentsTabAllowed: "false",
  _StudentsTabAllowed: "false",
  _ClassesTabAllowed: "false",
  _TeachersTabAllowed: "false",
  _CounselorsTabAllowed: "false",
  _ShowBCC: "false",
  _SynergyMailForwardingEnabled: "false",
  _SM_CheckUnreadMessagesTimeout: "0",
  _SM_MaxAttachmentSizeMB: "0",
  _SM_JobTitleColumnVisible: "false",
  _SM_TypeColumnVisible: "false",
  _SM_ContactLogOption: "",
  _SM_SupportingClassesDropDown: "false",
  _SM_SupportingMessageSubjectAsElement: "false"
};
async function fetchCourseHistory(session, context) {
  const { html } = await resolveModulePage(session, context, "courseHistory");
  const { rows, source } = await gridRows(
    session,
    context,
    html,
    "CourseHistoryGrid",
    (row) => field(row, "CourseTitle", "Course", "CourseName") !== void 0 || field(row, "Mark", "MarkName", "Grade") !== void 0,
    /course|history|mark/i
  );
  if (source === "none") throw unreadable("course history", rows);
  const terms = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const name = text(row, "CourseTitle", "Course", "CourseName", "CourseID");
    const mark = text(row, "Mark", "MarkName", "Grade", "FinalMark");
    if (!name && !mark) continue;
    const year = text(row, "SchoolYear", "Year", "OrgYear") ?? "";
    const term = text(row, "TermName", "Term", "GradePeriod", "MarkPeriod") ?? "";
    const label = [year, term].filter(Boolean).join(" · ") || "Course history";
    terms.set(label, [
      ...terms.get(label) ?? [],
      {
        name: name ?? "",
        mark: mark ?? "",
        period: text(row, "Period", "PeriodNumber"),
        percent: text(row, "Percent", "Percentage", "Score"),
        credit: text(row, "Credit", "CreditEarned", "Credits"),
        school: text(row, "School", "SchoolName")
      }
    ]);
  }
  return {
    terms: [...terms].map(([name, courses]) => ({ name, courses }))
  };
}
export {
  MODULE_PAGES as M,
  fetchAttendance as a,
  fetchAttendanceDay as b,
  fetchCourseHistory as c,
  fetchRemoteGridRows as d,
  fetchDocuments as e,
  fetchAttachment as f,
  fetchDocumentContent as g,
  fetchMail as h,
  fetchStudentInfo as i,
  loadNavigation as l
};
