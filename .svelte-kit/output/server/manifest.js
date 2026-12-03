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
			__memo(() => import('./nodes/10.js'))
		],
		remotes: {
			
		},
		routes: [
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
				id: "/(authed)/grades/[index]",
				pattern: /^\/grades\/([^/]+?)\/?$/,
				params: [{"name":"index","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,3,], errors: [1,,,], leaf: 4 },
				endpoint: null
			}
		],
		prerendered_routes: new Set(["/","/attendance","/coursehistory","/documents","/documents/document","/feedback","/grades","/grades/data","/login","/mail","/mail/attachment","/migrate/import","/privacy","/privacy/data","/studentinfo"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
