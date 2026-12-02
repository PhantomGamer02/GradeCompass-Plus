/**
 * XML parsing for the demo fixtures.
 *
 * The demo data was captured back when the app spoke StudentVUE's SOAP service,
 * so it is still stored as that service's XML. Parsing it here keeps the demo
 * dataset intact while the live app takes its data from the portal relay as
 * already-parsed JSON.
 */

import { XMLParser } from 'fast-xml-parser';

const alwaysArray = [
	'Gradebook.Courses.Course',
	'Gradebook.Courses.Course.Marks.Mark',
	'Gradebook.Courses.Course.Marks.Mark.Assignments.Assignment',
	'Gradebook.Courses.Course.Marks.Mark.Assignments.Assignment.Resources.Resource',
	'Gradebook.ReportingPeriods.ReportPeriod',
	'Attendance.Absences.Absence',
	'SynergyMailDataXML.InboxItemListings.MessageXML',
	'StudentDocuments.StudentDocumentDatas.StudentDocumentData'
];

const resultParser = new XMLParser({
	ignoreAttributes: false,
	ignoreDeclaration: true,
	attributeNamePrefix: '_',
	isArray: (_name, jpath) => typeof jpath === 'string' && alwaysArray.includes(jpath),
	attributeValueProcessor: (_name, value) =>
		value === 'true' ? true : value === 'false' ? false : value
});

/** For use only with output of xml parser; applies only to non-attributes */
function convertEmptyElementToNull<T>(obj: T): T {
	if (typeof obj !== 'object' || obj === null) return obj;

	if (Array.isArray(obj)) return obj.map(convertEmptyElementToNull) as T;

	const newObj: Record<string, unknown> = {};
	for (const [key, val] of Object.entries(obj)) {
		if (val === '' && !key.startsWith('_')) {
			newObj[key] = null;
		} else {
			newObj[key] = convertEmptyElementToNull(val);
		}
	}
	return newObj as T;
}

export function parseResult<T>(resultStr: string): T {
	const result = resultParser.parse(resultStr);

	if (result.RT_ERROR) throw new Error(result.RT_ERROR._ERROR_MESSAGE);

	return convertEmptyElementToNull(result);
}
