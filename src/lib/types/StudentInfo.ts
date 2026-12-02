export interface StudentInfoResult {
	StudentInfo: StudentInfo;
}

export interface StudentInfo {
	FormattedName: string;
	PermID: number;
	Gender: string;
	/**
	 * Grade level worded the way the portal words it — `11`, `KG`, `Grade 9`.
	 * Empty when the portal publishes none.
	 *
	 * Not a number: the numeric fallback for "missing" was `0`, which the page
	 * then rendered as the literal "Grade 0" — an invented answer presented as a
	 * real one. Anything falsy here means unknown, and is not displayed.
	 */
	Grade: string | number;
	Photo: string;
	'_xmlns:xsd': string;
	'_xmlns:xsi': string;
	_Type: string;
	_ShowPhysicianAndDentistInfo: string;
}
