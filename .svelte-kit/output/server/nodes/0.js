import * as server from '../entries/pages/_layout.server.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/+layout.server.ts";
export const imports = ["_app/immutable/nodes/0.X-i69pJt.js","_app/immutable/chunks/DZiW8Xxx.js","_app/immutable/chunks/Bf35LT5l.js","_app/immutable/chunks/BpdvLlnQ.js","_app/immutable/chunks/B0KxcZBi.js","_app/immutable/chunks/DKGB_BUS.js","_app/immutable/chunks/DdRTd1Ks.js","_app/immutable/chunks/CeN2xr86.js","_app/immutable/chunks/CxVmxkXO.js","_app/immutable/chunks/BOLHZN2C.js","_app/immutable/chunks/ChfWCRSM.js","_app/immutable/chunks/BvmCJoxG.js","_app/immutable/chunks/DfdQyhv_.js","_app/immutable/chunks/BBJzqWMJ.js","_app/immutable/chunks/CRcGimPa.js"];
export const stylesheets = ["_app/immutable/assets/0.CAgmscqQ.css"];
export const fonts = [];
