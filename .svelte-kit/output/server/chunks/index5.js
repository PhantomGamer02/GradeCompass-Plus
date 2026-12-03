import "buffer";
import "clsx";
const acc = {};
const removeCourseType = (name) => name.replace(/ \([A-Z]+\)$/, "");
const rtf = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });
function getRelativeTime(date) {
  const now = /* @__PURE__ */ new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1e3);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);
  if (seconds < 60) {
    return rtf.format(-seconds, "second");
  } else if (minutes < 60) {
    return rtf.format(-minutes, "minute");
  } else if (hours < 24) {
    return rtf.format(-hours, "hour");
  } else if (days < 30) {
    return rtf.format(-days, "day");
  } else if (months < 12) {
    return rtf.format(-months, "month");
  } else {
    return rtf.format(-years, "year");
  }
}
const isValidDate = (date) => !Number.isNaN(date.getTime());
const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "short"
});
const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full"
});
var LocalStorageKey = /* @__PURE__ */ ((LocalStorageKey2) => {
  LocalStorageKey2["token"] = "token";
  LocalStorageKey2["gradebook"] = "gradebook4";
  LocalStorageKey2["seenAssignmentIDs"] = "seenAssignmentIDs";
  LocalStorageKey2["triedHypotheticalMode"] = "triedHypotheticalMode";
  LocalStorageKey2["attendance"] = "attendance";
  LocalStorageKey2["documents"] = "documents";
  LocalStorageKey2["mailData"] = "mailData";
  LocalStorageKey2["studentInfo"] = "studentInfo";
  LocalStorageKey2["courseHistory"] = "courseHistory";
  LocalStorageKey2["demo"] = "demo";
  return LocalStorageKey2;
})(LocalStorageKey || {});
const CACHE_VERSION = 10;
const cacheOwner = () => {
  const account = acc.studentAccount;
  if (!account) return void 0;
  return `${account.domain}|${account.userID}`;
};
const loadRecord = async (recordState, loadFunc, localStorageKey, cacheExpirationTime, forceRefresh = false) => {
  if (recordState.data !== void 0 && !forceRefresh || acc.studentAccount === void 0) return;
  recordState.loaded = false;
  recordState.error = void 0;
  let refresh = true;
  const owner = cacheOwner();
  const cacheStr = localStorage.getItem(localStorageKey);
  if (cacheStr !== null) {
    try {
      const cache = JSON.parse(cacheStr);
      if (cache.owner !== owner || cache.version !== CACHE_VERSION) {
        localStorage.removeItem(localStorageKey);
      } else {
        recordState.data = cache.data;
        recordState.lastRefresh = cache.lastRefresh;
        if (cacheExpirationTime !== void 0 && Date.now() - cache.lastRefresh < cacheExpirationTime)
          refresh = false;
      }
    } catch (error) {
      console.error(error);
      localStorage.removeItem(localStorageKey);
    }
  }
  if (refresh || forceRefresh) {
    try {
      recordState.data = await loadFunc();
      recordState.lastRefresh = Date.now();
      recordState.error = void 0;
      const newCache = {
        data: recordState.data,
        lastRefresh: recordState.lastRefresh,
        owner,
        version: CACHE_VERSION
      };
      localStorage.setItem(localStorageKey, JSON.stringify(newCache));
    } catch (error) {
      console.error(error);
      recordState.error = error;
    }
  }
  recordState.loaded = true;
};
const numberFlowDefaultEasing = "linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)";
const bgColorVariants = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  amber: "bg-amber-500",
  yellow: "bg-yellow-500",
  lime: "bg-lime-500",
  green: "bg-green-500",
  emerald: "bg-emerald-500",
  teal: "bg-teal-500",
  cyan: "bg-cyan-500",
  sky: "bg-sky-500",
  blue: "bg-blue-500",
  indigo: "bg-indigo-500",
  violet: "bg-violet-500",
  purple: "bg-purple-500",
  fuchsia: "bg-fuchsia-500",
  pink: "bg-pink-500",
  rose: "bg-rose-500",
  default: "bg-gray-500"
};
const tailwindColors = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose"
];
export {
  CACHE_VERSION as C,
  LocalStorageKey as L,
  acc as a,
  bgColorVariants as b,
  cacheOwner as c,
  fullDateFormatter as f,
  getRelativeTime as g,
  isValidDate as i,
  loadRecord as l,
  numberFlowDefaultEasing as n,
  removeCourseType as r,
  shortDateFormatter as s,
  tailwindColors as t
};
