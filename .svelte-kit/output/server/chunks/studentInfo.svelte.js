import "clsx";
import { l as loadRecord, L as LocalStorageKey, a as acc } from "./index5.js";
const studentInfoState = { loaded: false };
const loadStudentInfo = async (forceRefresh = false) => {
  const { studentAccount } = acc;
  if (!studentAccount) return;
  await loadRecord(studentInfoState, () => studentAccount.studentInfo(), LocalStorageKey.studentInfo, 1e3 * 60 * 60 * 24 * 30, forceRefresh);
};
export {
  loadStudentInfo as l,
  studentInfoState as s
};
