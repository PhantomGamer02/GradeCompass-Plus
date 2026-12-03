export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.ico","pwa-64x64.png","demo_light.webp","pwa-512x512.png","apple-touch-icon-180x180.png","maskable-icon-512x512.png","password-reset-location.png","mockServiceWorker.js","manifest.json","robots.txt","demo_dark.webp","pwa-192x192.png","favicon.svg"]),
	mimeTypes: {".png":"image/png",".webp":"image/webp",".js":"text/javascript",".json":"application/json",".txt":"text/plain",".svg":"image/svg+xml"},
	_: {
		client: {start:"_app/immutable/entry/start.CpA9EOij.js",app:"_app/immutable/entry/app.Cr9KdhRL.js",imports:["_app/immutable/entry/start.CpA9EOij.js","_app/immutable/chunks/DmAImb87.js","_app/immutable/chunks/Bf35LT5l.js","_app/immutable/chunks/B0KxcZBi.js","_app/immutable/entry/app.Cr9KdhRL.js","_app/immutable/chunks/CQgcM21T.js","_app/immutable/chunks/Bf35LT5l.js","_app/immutable/chunks/DmAImb87.js","_app/immutable/chunks/B0KxcZBi.js","_app/immutable/chunks/CZw-AnjC.js","_app/immutable/chunks/B2TgMaNH.js","_app/immutable/chunks/B8ydQ5_k.js","_app/immutable/chunks/DZiW8Xxx.js","_app/immutable/chunks/CeN2xr86.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:true},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js')),
			__memo(() => import('./nodes/7.js')),
			__memo(() => import('./nodes/8.js')),
			__memo(() => import('./nodes/9.js')),
			__memo(() => import('./nodes/10.js')),
			__memo(() => import('./nodes/11.js')),
			__memo(() => import('./nodes/12.js')),
			__memo(() => import('./nodes/13.js')),
			__memo(() => import('./nodes/14.js')),
			__memo(() => import('./nodes/15.js')),
			__memo(() => import('./nodes/16.js')),
			__memo(() => import('./nodes/17.js')),
			__memo(() => import('./nodes/18.js')),
			__memo(() => import('./nodes/19.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/api/pxp2/attachment",
				pattern: /^\/api\/pxp2\/attachment\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/attachment/_server.ts.js'))
			},
			{
				id: "/api/pxp2/attendance",
				pattern: /^\/api\/pxp2\/attendance\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/attendance/_server.ts.js'))
			},
			{
				id: "/api/pxp2/attendance/day",
				pattern: /^\/api\/pxp2\/attendance\/day\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/attendance/day/_server.ts.js'))
			},
			{
				id: "/api/pxp2/coursehistory",
				pattern: /^\/api\/pxp2\/coursehistory\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/coursehistory/_server.ts.js'))
			},
			{
				id: "/api/pxp2/diagnose",
				pattern: /^\/api\/pxp2\/diagnose\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/diagnose/_server.ts.js'))
			},
			{
				id: "/api/pxp2/documents",
				pattern: /^\/api\/pxp2\/documents\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/documents/_server.ts.js'))
			},
			{
				id: "/api/pxp2/document",
				pattern: /^\/api\/pxp2\/document\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/document/_server.ts.js'))
			},
			{
				id: "/api/pxp2/gradebook",
				pattern: /^\/api\/pxp2\/gradebook\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/gradebook/_server.ts.js'))
			},
			{
				id: "/api/pxp2/login",
				pattern: /^\/api\/pxp2\/login\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/login/_server.ts.js'))
			},
			{
				id: "/api/pxp2/mail",
				pattern: /^\/api\/pxp2\/mail\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/mail/_server.ts.js'))
			},
			{
				id: "/api/pxp2/studentinfo",
				pattern: /^\/api\/pxp2\/studentinfo\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/pxp2/studentinfo/_server.ts.js'))
			},
			{
				id: "/(authed)/attendance",
				pattern: /^\/attendance\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/(authed)/coursehistory",
				pattern: /^\/coursehistory\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/(authed)/documents",
				pattern: /^\/documents\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/(authed)/documents/document",
				pattern: /^\/documents\/document\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/(authed)/feedback",
				pattern: /^\/feedback\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/(authed)/grades",
				pattern: /^\/grades\/?$/,
				params: [],
				page: { layouts: [0,2,3,], errors: [1,,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/(authed)/grades/data",
				pattern: /^\/grades\/data\/?$/,
				params: [],
				page: { layouts: [0,2,3,], errors: [1,,,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/(authed)/grades/[index]",
				pattern: /^\/grades\/([^/]+?)\/?$/,
				params: [{"name":"index","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,3,], errors: [1,,,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 19 },
				endpoint: null
			},
			{
				id: "/(authed)/mail",
				pattern: /^\/mail\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/(authed)/mail/attachment",
				pattern: /^\/mail\/attachment\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/migrate/import",
				pattern: /^\/migrate\/import\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 18 },
				endpoint: null
			},
			{
				id: "/privacy",
				pattern: /^\/privacy\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/privacy/data",
				pattern: /^\/privacy\/data\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/(authed)/studentinfo",
				pattern: /^\/studentinfo\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 14 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
