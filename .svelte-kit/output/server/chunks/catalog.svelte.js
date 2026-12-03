import "clsx";
import "buffer";
import { a as acc, c as cacheOwner, L as LocalStorageKey, C as CACHE_VERSION } from "./index5.js";
import { a as toast } from "./toast-state.svelte.js";
function saveGradebookCatalogToLocalStorage(gradebookCatalog) {
  const cache = {
    recordCache: gradebookCatalog.recordCache.map((record) => record ?? null),
    defaultIndex: gradebookCatalog.defaultIndex,
    overrideIndex: gradebookCatalog.overrideIndex ?? null,
    owner: cacheOwner(),
    version: CACHE_VERSION
  };
  localStorage.setItem(LocalStorageKey.gradebook, JSON.stringify(cache));
}
async function getGradebookRecord(onReceivingData2, reportPeriod) {
  const { studentAccount } = acc;
  if (!studentAccount) throw new Error("Cannot get gradebook: student account not loaded");
  const gradebook = await studentAccount.gradebook(reportPeriod);
  onReceivingData2?.();
  const record = {
    gradebook,
    lastRefresh: Date.now()
  };
  return record;
}
const cacheExpirationTime = 1e3 * 60 * 30;
const gradebookRefreshNeeded = (record) => Date.now() - record.lastRefresh > cacheExpirationTime;
const gradebookState = {};
const getReportPeriodName = (index) => gradebookState.gradebookCatalog?.canonicalReportPeriodEntries?.[index]?._GradePeriod ?? `Report Period ${index}`;
const onReceivingData = () => {
  if (!gradebookState.gradebookCatalog) return;
  gradebookState.gradebookCatalog.receivingData = true;
};
async function switchReportPeriod({ overrideIndex, forceRefresh } = {}) {
  if (!gradebookState.gradebookCatalog) throw new Error(`Cannot switch report periods: gradebook catalog not initialized`);
  const requestedIndex = overrideIndex ?? gradebookState.gradebookCatalog.defaultIndex;
  gradebookState.gradebookCatalog.loadingIndex = requestedIndex;
  const record = gradebookState.gradebookCatalog.recordCache[requestedIndex];
  if (record) setReportPeriodIndex(overrideIndex ?? gradebookState.gradebookCatalog.defaultIndex);
  if (forceRefresh || !record || gradebookRefreshNeeded(record)) {
    gradebookState.gradebookCatalog.receivingData = false;
    const gradebookRecord = await getGradebookRecord(onReceivingData, overrideIndex);
    const { gradebook } = gradebookRecord;
    const receivedIndex = parseInt(gradebook.ReportingPeriod._Index);
    gradebookState.gradebookCatalog.recordCache[receivedIndex] = gradebookRecord;
    if (overrideIndex === void 0) {
      gradebookState.gradebookCatalog.defaultIndex = receivedIndex;
      gradebookState.gradebookCatalog.canonicalReportPeriodEntries = gradebook.ReportingPeriods.ReportPeriod;
    }
    if (receivedIndex !== requestedIndex) {
      if (overrideIndex === void 0) {
        toast.info(`${gradebook.ReportingPeriod._GradePeriod} is now the default`, {
          description: `${getReportPeriodName(requestedIndex)} may still be viewable`,
          duration: 6e3
        });
      } else {
        toast.error(`${getReportPeriodName(requestedIndex)} is not available`, { duration: 6e3 });
      }
    } else {
      gradebookState.gradebookCatalog.overrideIndex = overrideIndex !== gradebookState.gradebookCatalog.defaultIndex ? overrideIndex : void 0;
    }
  } else {
    setReportPeriodIndex(overrideIndex ?? gradebookState.gradebookCatalog.defaultIndex);
  }
  gradebookState.gradebookCatalog.loadingIndex = void 0;
  saveGradebookCatalogToLocalStorage(gradebookState.gradebookCatalog);
}
function setReportPeriodIndex(index) {
  if (!gradebookState.gradebookCatalog) throw new Error(`Cannot set report period index: gradebook catalog not initialized`);
  gradebookState.gradebookCatalog.overrideIndex = index !== gradebookState.gradebookCatalog.defaultIndex ? index : void 0;
}
export {
  getReportPeriodName as a,
  gradebookState as g,
  switchReportPeriod as s
};
