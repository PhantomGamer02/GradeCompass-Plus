/**
 * Who this deployment actually is.
 *
 * This is an independently run build of the open-source GradeCompass project,
 * operated by someone unaffiliated with that project's developers. Nothing in
 * the app may speak for them — so there is no shared support address and no
 * link to their issue tracker. `upstreamLink` is credit for the original work
 * and nothing more; sending users there would put this build's bug reports on
 * a stranger's desk.
 */

export const brand = 'GradeCompass Plus';

/** Everything this build is not affiliated with, in one sentence. */
export const disclaimer =
	`${brand} is an independent, unofficial tool. This site is not affiliated with, ` +
	'operated by, or endorsed by your school district, by Edupoint Educational Systems LLC, ' +
	'or by the developers of the original GradeCompass project.';

/** The project this build is based on. Attribution only — not a support channel. */
export const upstreamLink = 'https://github.com/PurelyAnecdotal/gradecompass';

/**
 * This build's own source has not been published yet, so the app links to no
 * repository and offers no contact address; every surface that would have used
 * one says so instead of pointing somewhere that is not ours to point at.
 *
 * Setting either of these turns those links back on everywhere at once.
 */
export const repoLink: string | undefined = undefined;
export const contactEmail: string | undefined = undefined;
