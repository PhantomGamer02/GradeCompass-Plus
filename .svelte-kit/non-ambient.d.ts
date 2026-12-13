
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/(authed)" | "/" | "/api" | "/api/pxp2" | "/api/pxp2/attachment" | "/api/pxp2/attendance" | "/api/pxp2/attendance/day" | "/api/pxp2/coursehistory" | "/api/pxp2/diagnose" | "/api/pxp2/documents" | "/api/pxp2/document" | "/api/pxp2/gradebook" | "/api/pxp2/login" | "/api/pxp2/mail" | "/api/pxp2/schedule" | "/api/pxp2/studentinfo" | "/(authed)/attendance" | "/(authed)/coursehistory" | "/(authed)/documents" | "/(authed)/documents/document" | "/(authed)/feedback" | "/(authed)/grades" | "/(authed)/grades/data" | "/(authed)/grades/[index]" | "/login" | "/(authed)/mail" | "/(authed)/mail/attachment" | "/migrate" | "/migrate/import" | "/privacy" | "/privacy/data" | "/(authed)/schedule" | "/(authed)/studentinfo";
		RouteParams(): {
			"/(authed)/grades/[index]": { index: string }
		};
		LayoutParams(): {
			"/(authed)": { index?: string };
			"/": { index?: string };
			"/api": Record<string, never>;
			"/api/pxp2": Record<string, never>;
			"/api/pxp2/attachment": Record<string, never>;
			"/api/pxp2/attendance": Record<string, never>;
			"/api/pxp2/attendance/day": Record<string, never>;
			"/api/pxp2/coursehistory": Record<string, never>;
			"/api/pxp2/diagnose": Record<string, never>;
			"/api/pxp2/documents": Record<string, never>;
			"/api/pxp2/document": Record<string, never>;
			"/api/pxp2/gradebook": Record<string, never>;
			"/api/pxp2/login": Record<string, never>;
			"/api/pxp2/mail": Record<string, never>;
			"/api/pxp2/schedule": Record<string, never>;
			"/api/pxp2/studentinfo": Record<string, never>;
			"/(authed)/attendance": Record<string, never>;
			"/(authed)/coursehistory": Record<string, never>;
			"/(authed)/documents": Record<string, never>;
			"/(authed)/documents/document": Record<string, never>;
			"/(authed)/feedback": Record<string, never>;
			"/(authed)/grades": { index?: string };
			"/(authed)/grades/data": Record<string, never>;
			"/(authed)/grades/[index]": { index: string };
			"/login": Record<string, never>;
			"/(authed)/mail": Record<string, never>;
			"/(authed)/mail/attachment": Record<string, never>;
			"/migrate": Record<string, never>;
			"/migrate/import": Record<string, never>;
			"/privacy": Record<string, never>;
			"/privacy/data": Record<string, never>;
			"/(authed)/schedule": Record<string, never>;
			"/(authed)/studentinfo": Record<string, never>
		};
		Pathname(): "/" | "/api" | "/api/" | "/api/pxp2" | "/api/pxp2/" | "/api/pxp2/attachment" | "/api/pxp2/attachment/" | "/api/pxp2/attendance" | "/api/pxp2/attendance/" | "/api/pxp2/attendance/day" | "/api/pxp2/attendance/day/" | "/api/pxp2/coursehistory" | "/api/pxp2/coursehistory/" | "/api/pxp2/diagnose" | "/api/pxp2/diagnose/" | "/api/pxp2/documents" | "/api/pxp2/documents/" | "/api/pxp2/document" | "/api/pxp2/document/" | "/api/pxp2/gradebook" | "/api/pxp2/gradebook/" | "/api/pxp2/login" | "/api/pxp2/login/" | "/api/pxp2/mail" | "/api/pxp2/mail/" | "/api/pxp2/schedule" | "/api/pxp2/schedule/" | "/api/pxp2/studentinfo" | "/api/pxp2/studentinfo/" | "/attendance" | "/attendance/" | "/coursehistory" | "/coursehistory/" | "/documents" | "/documents/" | "/documents/document" | "/documents/document/" | "/feedback" | "/feedback/" | "/grades" | "/grades/" | "/grades/data" | "/grades/data/" | `/grades/${string}` & {} | `/grades/${string}/` & {} | "/login" | "/login/" | "/mail" | "/mail/" | "/mail/attachment" | "/mail/attachment/" | "/migrate" | "/migrate/" | "/migrate/import" | "/migrate/import/" | "/privacy" | "/privacy/" | "/privacy/data" | "/privacy/data/" | "/schedule" | "/schedule/" | "/studentinfo" | "/studentinfo/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/favicon.ico" | "/pwa-64x64.png" | "/demo_light.webp" | "/pwa-512x512.png" | "/apple-touch-icon-180x180.png" | "/maskable-icon-512x512.png" | "/password-reset-location.png" | "/logo.png" | "/manifest.json" | "/robots.txt" | "/demo_dark.webp" | "/pwa-192x192.png" | "/favicon.svg" | string & {};
	}
}