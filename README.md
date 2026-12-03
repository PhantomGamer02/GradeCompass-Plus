# GradeCompass

An advanced grade calculator designed to interface with StudentVUE®.

> **This is an independently operated build.** It is derived from the open-source
> [GradeCompass project](https://github.com/PurelyAnecdotal/gradecompass) and keeps its name, but it
> is not run by, affiliated with, or endorsed by that project's developers. Bug reports for this
> build do not belong on their tracker, and nothing in this app may speak on their behalf. See
> [`src/lib/brand.ts`](src/lib/brand.ts) — every user-facing link and contact address routes through
> it, and this build currently publishes neither, since its source has not been released.

<sub>StudentVUE is a registered trademark of Edupoint Educational Systems LLC. GradeCompass is not affiliated with or endorsed by Edupoint Educational Systems LLC.</sub>

## How GradeCompass talks to StudentVUE

GradeCompass originally used StudentVUE's mobile SOAP service (`PXPCommunication.asmx`) directly from the browser. In July 2026 Edupoint gated every student-data method on that service behind its rewritten mobile apps; it now answers every account with:

```
RT_ERROR ERROR_MESSAGE="This app is deprecated. To continue, please download StudentVUE (New)." Error code: D5518-00.
```

The retirement is mobile-only — browser access to the web portal is unaffected — so GradeCompass uses the portal's own protocol for its web-based lanes and StudentVUE's new mobile JSON API for attendance:

1. `GET /PXP2_Login_Student.aspx` for the ASP.NET `__VIEWSTATE` / `__EVENTVALIDATION` fields
2. `POST` those back with the credentials to get a session cookie
3. `POST /Service/RTCommunication.asmx/XMLDoRequest` (`PXP_Get_StudentSummary`) for the student GUID
4. `GET /PXP2_Gradebook.aspx` for the grading periods (`PXP.GBFocusData`) and course list
5. `POST /service/PXP2Communication.asmx/GradebookFocusClassInfo` for the classes in a period
6. Per class, `POST /service/PXP2Communication.asmx/LoadControl` for the assignments grid, then `POST /api/GB/ClientSideData/Transfer?action=genericdata.classdata-GetClassData` for categories, weights and marks

That result is mapped back onto the same `Gradebook` shape the SOAP service returned, so everything downstream — the grade calculator, hypothetical mode, the target-grade calculator — is unchanged.

`GetClassData` reports on whichever class `LoadControl` last focused, so those two calls are deliberately sequential per course. Do not parallelize them.

Between school years the portal serves the gradebook page with no grading periods at all. That is a normal state rather than a failure: login still succeeds, every other tab still works, and the grades view renders a "nothing published yet" message.

### Why there is now a server

The portal authenticates with session cookies and sends no CORS headers, so a browser cannot call it from another origin. Those requests are relayed through this app's own `/api/pxp2/*` routes. This is a genuine privacy regression from the original client-only design, and it is documented for users on the [privacy page](src/routes/privacy/+page.svelte).

The relay is stateless: there are no accounts and no database, credentials are never written to disk or logged, and portal session cookies are held in memory for a few minutes keyed by a SHA-256 digest of the login rather than the login itself.

### Which parts are verified

| Lane                                               | Status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Login, gradebook, courses, assignments, categories | Verified against captured portal traffic and covered by tests                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Student info                                       | Comes from `PXP_Get_StudentSummary`. Not every district publishes a grade level there, and the field is spelled differently across districts, so `summaryGrade` matches the key rather than assuming it and falls back to scraping the student info page. An unknown grade level stays empty and the card omits the line — it used to fall back to `0` and render "Grade 0". `studentSummary.fields` in the diagnostics report names the keys a district actually returned                       |
| Documents                                          | Read from the page's inline grid. Note the page carries several `dataSource` arrays — a category dropdown sits before the document table — so the table is matched by its columns (`DocumentUploadDate`, `DocumentTitle`, `DocumentCategory`), not by position. Some districts omit a document id column, in which case the page's own row links supply it.                                                                                                                                      |
| Attendance                                         | Uses StudentVUE's mobile JSON API (`AttemptLogin`, `GetStudentAttendanceList`, and `GetStudentPastAttendanceData`) for current records. If the past-history method reports that attendance is unavailable for the school, it falls back to the PXP2 attendance calendar and fetches only dates StudentVUE marks with an event. It does not infer a Present status or invent missing reasons. |
| Mail                                               | Not on the PXP2 page at all. `PXP2_Messages.aspx` carries no data; the inbox comes from `POST /st_api/ST.Messaging/GetMessages?PORTAL=3` (`Result.data`), with `GetFolders` supplying the inbox's `folderId`. That listing has no message bodies — each is a separate `GetMessage` call keyed by **`messagePersonId`**, not `messageId`. `markAsRead` is always sent as false so reading mail here never changes StudentVUE. The inbox is capped at 15 messages because of the per-message cost. |
| Course history                                     | Past years' final marks from `PXP2_CourseHistory.aspx`, shown as its own view. This is the **only** prior-year surface the portal offers — once a year rolls over, the gradebook focuses the current term only and its assignments are gone. The old SOAP API served them, which is why the original app could show last year over the summer and this cannot.                                                                                                                                   |

A district with a module switched off still answers its page with **HTTP 200 and the site shell**, so status is not evidence the page is the right one. The web-page readers declare a `looksRight` check and pass over pages that fail it; attendance uses the StudentVUE mobile JSON API first, with the PXP2 calendar as a fallback for the school's unavailable past-history endpoint.

Grid cells are rendered markup, not plain strings: a document title arrives as `<a href="PXP_ShowDocument…">Title</a>`. Anything displayed as text is stripped of tags first, and that same anchor's `href` is the handle used to open the file, since the grid publishes no id column.

`CACHE_VERSION` in `src/lib/index.ts` must be bumped whenever a change alters how records are read. Records are cached on-device for up to a day, so otherwise a fix cannot reach anyone still holding the old data.
Module page names are **not** uniform across districts — Synergy Mail is `PXP2_Messages.aspx` on some and `PXP2_SynergyMail.aspx` on others — so each tab's URL is read from the `list-group-item` menu on `Home_PXP2.aspx` rather than assumed.

To correct the column names for a district, log in and use **Student Info → Developer Tools → Check portal layout**. It reports page names, grid ids, and column names for that portal and deliberately contains no student data.

## Developing

Make sure to have [Bun](https://bun.sh) installed, then run `bun install` to install dependencies.

### Demo mode

The demo serves a fixture dataset by intercepting the `/api/pxp2/*` routes with [MSW](https://mswjs.io), so no request leaves the browser. Open it from the landing page or the login page — it needs no credentials and no configuration.

### Dev Server

```bash
bun run dev
```

### Tests

```bash
bun test
```

The suite drives the whole portal flow against fixtures shaped like real responses, including the request sequence, the report-period switch, and the assignment mapping the grade calculator depends on.

### Building

```bash
bun run build
```

You can preview the production build with `bun run preview`.

## Hosting

If you host your own version of this, [change](src/lib/brand.ts) the icon, contact address, and
repository link so nobody's bug reports or credentials land with someone who never agreed to receive
them. Two things this build already had to correct, and which any further fork must keep corrected:

- `src/app.html` carried the upstream project's Cloudflare Insights beacon, which reported this
  site's traffic to an account belonging to someone else while `/privacy` promised no such thing. It
  has been removed. Do not add a third-party beacon without documenting it on that page.
- `src/lib/brand.ts` pointed `contactEmail` and `repoLink` at the upstream project, so the Feedback
  page sent this build's users to its developers. Both are now unset, and every surface that used
  them says so rather than linking somewhere that is not this deployment's to link to.

`LICENSE.txt` keeps the original copyright notice. The MIT licence requires retaining it, and it
credits the authors of the code this is built from; it is not a claim about who runs this site.

Because the relay handles student credentials, host it somewhere you control and understand. Vercel and Netlify both work; note that the app now requires a server runtime and can no longer be deployed as a purely static site.

### Deployment region

`svelte.config.js` pins the Vercel function to a single region, currently `pdx1`. **Change it if you
deploy for a different district**, because the right value follows the district's portal rather than
the students.

Loading one gradebook costs `1 + 2N` sequential relay-to-portal requests — about fifteen for a
seven-course schedule, since the `LoadControl` / `GetClassData` pairs cannot overlap. The browser
makes exactly one request to the relay. Relay-to-portal latency is therefore paid roughly fifteen
times per refresh and browser-to-relay latency once, so a region chosen for the portal wins by an
order of magnitude over one chosen for the user. The adapter's default is `iad1`, which is the wrong
coast for a lot of districts.

Serverless functions accept a single region on Hobby and Pro plans; only Enterprise takes a list.
