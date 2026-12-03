var xt=/(%?)(%([sdijo]))/g;function Pt(e,n){switch(n){case"s":return e;case"d":case"i":return Number(e);case"j":return JSON.stringify(e);case"o":{if(typeof e=="string")return e;const t=JSON.stringify(e);return t==="{}"||t==="[]"||/^\[object .+?\]$/.test(t)?e:t}}}function oe(e,...n){if(n.length===0)return e;let t=0,o=e.replace(xt,(a,s,r,c)=>{const i=n[t],l=Pt(i,c);return s?a:(t++,l)});return t<n.length&&(o+=` ${n.slice(t).join(" ")}`),o=o.replace(/%{2,2}/g,"%"),o}var Ct=2;function It(e){if(!e.stack)return;const n=e.stack.split(`
`);n.splice(1,Ct),e.stack=n.join(`
`)}var Tt=class extends Error{constructor(e,...n){super(e),this.message=e,this.name="Invariant Violation",this.message=oe(e,...n),It(this)}},Je=(e,n,...t)=>{if(!e)throw new Tt(n,...t)};Je.as=(e,n,t,...o)=>{if(!n){const a=o.length===0?t:oe(t,...o);let s;try{s=Reflect.construct(e,[a])}catch{s=e(a)}throw s}};const Mt="[MSW]";function Fe(e,...n){const t=oe(e,...n);return`${Mt} ${t}`}function Et(e,...n){console.warn(Fe(e,...n))}function Rt(e,...n){console.error(Fe(e,...n))}const Ve={formatMessage:Fe,warn:Et,error:Rt};class tr extends Error{constructor(n){super(n),this.name="InternalError"}}function Nt(){Je(typeof URL<"u",Ve.formatMessage(`Global "URL" class is not defined. This likely means that you're running MSW in an environment that doesn't support all Node.js standard API (e.g. React Native). If that's the case, please use an appropriate polyfill for the "URL" class, like "react-native-url-polyfill".`))}var jt=class extends Error{constructor(e,n,t){super(`Possible EventEmitter memory leak detected. ${t} ${n.toString()} listeners added. Use emitter.setMaxListeners() to increase limit`),this.emitter=e,this.type=n,this.count=t,this.name="MaxListenersExceededWarning"}},Xn=class{static listenerCount(e,n){return e.listenerCount(n)}constructor(){this.events=new Map,this.maxListeners=Xn.defaultMaxListeners,this.hasWarnedAboutPotentialMemoryLeak=!1}_emitInternalEvent(e,n,t){this.emit(e,n,t)}_getListeners(e){return Array.prototype.concat.apply([],this.events.get(e))||[]}_removeListener(e,n){const t=e.indexOf(n);return t>-1&&e.splice(t,1),[]}_wrapOnceListener(e,n){const t=(...o)=>(this.removeListener(e,t),n.apply(this,o));return Object.defineProperty(t,"name",{value:n.name}),t}setMaxListeners(e){return this.maxListeners=e,this}getMaxListeners(){return this.maxListeners}eventNames(){return Array.from(this.events.keys())}emit(e,...n){const t=this._getListeners(e);return t.forEach(o=>{o.apply(this,n)}),t.length>0}addListener(e,n){this._emitInternalEvent("newListener",e,n);const t=this._getListeners(e).concat(n);if(this.events.set(e,t),this.maxListeners>0&&this.listenerCount(e)>this.maxListeners&&!this.hasWarnedAboutPotentialMemoryLeak){this.hasWarnedAboutPotentialMemoryLeak=!0;const o=new jt(this,e,this.listenerCount(e));console.warn(o)}return this}on(e,n){return this.addListener(e,n)}once(e,n){return this.addListener(e,this._wrapOnceListener(e,n))}prependListener(e,n){const t=this._getListeners(e);if(t.length>0){const o=[n].concat(t);this.events.set(e,o)}else this.events.set(e,t.concat(n));return this}prependOnceListener(e,n){return this.prependListener(e,this._wrapOnceListener(e,n))}removeListener(e,n){const t=this._getListeners(e);return t.length>0&&(this._removeListener(t,n),this.events.set(e,t),this._emitInternalEvent("removeListener",e,n)),this}off(e,n){return this.removeListener(e,n)}removeAllListeners(e){return e?this.events.delete(e):this.events.clear(),this}listeners(e){return Array.from(this._getListeners(e))}listenerCount(e){return this._getListeners(e).length}rawListeners(e){return this.listeners(e)}},zt=Xn;zt.defaultMaxListeners=10;const qt=/[/\\]msw[/\\]src[/\\](.+)/,Lt=/(node_modules)?[/\\]lib[/\\](core|browser|node|native|iife)[/\\]|^[^/\\]*$/;function Gt(e){const n=e.stack;if(!n)return;const o=n.split(`
`).slice(1).find(s=>!(qt.test(s)||Lt.test(s)));return o?o.replace(/\s*at [^()]*\(([^)]+)\)/,"$1").replace(/^@/,""):void 0}function Vt(e){return e?Reflect.has(e,Symbol.iterator)||Reflect.has(e,Symbol.asyncIterator):!1}class Ae{static cache=new WeakMap;__kind;info;isUsed;resolver;resolverIterator;resolverIteratorResult;options;constructor(n){this.resolver=n.resolver,this.options=n.options;const t=Gt(new Error);this.info={...n.info,callFrame:t},this.isUsed=!1,this.__kind="RequestHandler"}async parse(n){return{}}async test(n){const t=await this.parse({request:n.request,resolutionContext:n.resolutionContext});return this.predicate({request:n.request,parsedResult:t,resolutionContext:n.resolutionContext})}extendResolverArgs(n){return{}}cloneRequestOrGetFromCache(n){const t=Ae.cache.get(n);if(typeof t<"u")return t;const o=n.clone();return Ae.cache.set(n,o),o}async run(n){if(this.isUsed&&this.options?.once)return null;const t=this.cloneRequestOrGetFromCache(n.request),o=await this.parse({request:n.request,resolutionContext:n.resolutionContext});if(!await this.predicate({request:n.request,parsedResult:o,resolutionContext:n.resolutionContext})||this.isUsed&&this.options?.once)return null;this.isUsed=!0;const s=this.wrapResolver(this.resolver),r=this.extendResolverArgs({request:n.request,parsedResult:o}),i=await s({...r,requestId:n.requestId,request:n.request}).catch(u=>{if(u instanceof Response)return u;throw u});return this.createExecutionResult({request:t,requestId:n.requestId,response:i,parsedResult:o})}wrapResolver(n){return async t=>{if(!this.resolverIterator){const r=await n(t);if(!Vt(r))return r;this.resolverIterator=Symbol.iterator in r?r[Symbol.iterator]():r[Symbol.asyncIterator]()}this.isUsed=!1;const{done:o,value:a}=await this.resolverIterator.next(),s=await a;return s&&(this.resolverIteratorResult=s.clone()),o?(this.isUsed=!0,this.resolverIteratorResult?.clone()):s}}createExecutionResult(n){return{handler:this,request:n.request,requestId:n.requestId,response:n.response,parsedResult:n.parsedResult}}}function Yt(e,n){return e.toLowerCase()===n.toLowerCase()}function Zt(e){return e<300?"#69AB32":e<400?"#F0BB4B":"#E95F5D"}function Ot(e){const n=new Date,t=`${n.getHours().toString().padStart(2,"0")}:${n.getMinutes().toString().padStart(2,"0")}:${n.getSeconds().toString().padStart(2,"0")}`;return e?.milliseconds?`${t}.${n.getMilliseconds().toString().padStart(3,"0")}`:t}async function Bt(e){const t=await e.clone().text();return{url:new URL(e.url),method:e.method,headers:Object.fromEntries(e.headers.entries()),body:t}}var Ut=Object.create,_n=Object.defineProperty,Wt=Object.getOwnPropertyDescriptor,$n=Object.getOwnPropertyNames,Ht=Object.getPrototypeOf,Qt=Object.prototype.hasOwnProperty,et=(e,n)=>function(){return n||(0,e[$n(e)[0]])((n={exports:{}}).exports,n),n.exports},Jt=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of $n(n))!Qt.call(e,a)&&a!==t&&_n(e,a,{get:()=>n[a],enumerable:!(o=Wt(n,a))||o.enumerable});return e},Ft=(e,n,t)=>(t=e!=null?Ut(Ht(e)):{},Jt(_n(t,"default",{value:e,enumerable:!0}),e)),Kt=et({"node_modules/.pnpm/statuses@2.0.2/node_modules/statuses/codes.json"(e,n){n.exports={100:"Continue",101:"Switching Protocols",102:"Processing",103:"Early Hints",200:"OK",201:"Created",202:"Accepted",203:"Non-Authoritative Information",204:"No Content",205:"Reset Content",206:"Partial Content",207:"Multi-Status",208:"Already Reported",226:"IM Used",300:"Multiple Choices",301:"Moved Permanently",302:"Found",303:"See Other",304:"Not Modified",305:"Use Proxy",307:"Temporary Redirect",308:"Permanent Redirect",400:"Bad Request",401:"Unauthorized",402:"Payment Required",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",406:"Not Acceptable",407:"Proxy Authentication Required",408:"Request Timeout",409:"Conflict",410:"Gone",411:"Length Required",412:"Precondition Failed",413:"Payload Too Large",414:"URI Too Long",415:"Unsupported Media Type",416:"Range Not Satisfiable",417:"Expectation Failed",418:"I'm a Teapot",421:"Misdirected Request",422:"Unprocessable Entity",423:"Locked",424:"Failed Dependency",425:"Too Early",426:"Upgrade Required",428:"Precondition Required",429:"Too Many Requests",431:"Request Header Fields Too Large",451:"Unavailable For Legal Reasons",500:"Internal Server Error",501:"Not Implemented",502:"Bad Gateway",503:"Service Unavailable",504:"Gateway Timeout",505:"HTTP Version Not Supported",506:"Variant Also Negotiates",507:"Insufficient Storage",508:"Loop Detected",509:"Bandwidth Limit Exceeded",510:"Not Extended",511:"Network Authentication Required"}}}),Xt=et({"node_modules/.pnpm/statuses@2.0.2/node_modules/statuses/index.js"(e,n){var t=Kt();n.exports=c,c.message=t,c.code=o(t),c.codes=a(t),c.redirect={300:!0,301:!0,302:!0,303:!0,305:!0,307:!0,308:!0},c.empty={204:!0,205:!0,304:!0},c.retry={502:!0,503:!0,504:!0};function o(i){var l={};return Object.keys(i).forEach(function(d){var g=i[d],h=Number(d);l[g.toLowerCase()]=h}),l}function a(i){return Object.keys(i).map(function(u){return Number(u)})}function s(i){var l=i.toLowerCase();if(!Object.prototype.hasOwnProperty.call(c.code,l))throw new Error('invalid status message: "'+i+'"');return c.code[l]}function r(i){if(!Object.prototype.hasOwnProperty.call(c.message,i))throw new Error("invalid status code: "+i);return c.message[i]}function c(i){if(typeof i=="number")return r(i);if(typeof i!="string")throw new TypeError("code must be a number or string");var l=parseInt(i,10);return isNaN(l)?s(i):r(l)}}}),yn=Ft(Xt()),nt=yn.default||yn;nt.message;var tt=nt;const{message:_t}=tt;async function $t(e){const n=e.clone(),t=await n.text(),o=n.status||200,a=n.statusText||_t[o]||"OK";return{status:o,statusText:a,headers:Object.fromEntries(n.headers.entries()),body:t}}function ea(e){for(var n=[],t=0;t<e.length;){var o=e[t];if(o==="*"||o==="+"||o==="?"){n.push({type:"MODIFIER",index:t,value:e[t++]});continue}if(o==="\\"){n.push({type:"ESCAPED_CHAR",index:t++,value:e[t++]});continue}if(o==="{"){n.push({type:"OPEN",index:t,value:e[t++]});continue}if(o==="}"){n.push({type:"CLOSE",index:t,value:e[t++]});continue}if(o===":"){for(var a="",s=t+1;s<e.length;){var r=e.charCodeAt(s);if(r>=48&&r<=57||r>=65&&r<=90||r>=97&&r<=122||r===95){a+=e[s++];continue}break}if(!a)throw new TypeError("Missing parameter name at ".concat(t));n.push({type:"NAME",index:t,value:a}),t=s;continue}if(o==="("){var c=1,i="",s=t+1;if(e[s]==="?")throw new TypeError('Pattern cannot start with "?" at '.concat(s));for(;s<e.length;){if(e[s]==="\\"){i+=e[s++]+e[s++];continue}if(e[s]===")"){if(c--,c===0){s++;break}}else if(e[s]==="("&&(c++,e[s+1]!=="?"))throw new TypeError("Capturing groups are not allowed at ".concat(s));i+=e[s++]}if(c)throw new TypeError("Unbalanced pattern at ".concat(t));if(!i)throw new TypeError("Missing pattern at ".concat(t));n.push({type:"PATTERN",index:t,value:i}),t=s;continue}n.push({type:"CHAR",index:t,value:e[t++]})}return n.push({type:"END",index:t,value:""}),n}function na(e,n){n===void 0&&(n={});for(var t=ea(e),o=n.prefixes,a=o===void 0?"./":o,s=n.delimiter,r=s===void 0?"/#?":s,c=[],i=0,l=0,u="",d=function(C){if(l<t.length&&t[l].type===C)return t[l++].value},g=function(C){var A=d(C);if(A!==void 0)return A;var P=t[l],Y=P.type,$=P.index;throw new TypeError("Unexpected ".concat(Y," at ").concat($,", expected ").concat(C))},h=function(){for(var C="",A;A=d("CHAR")||d("ESCAPED_CHAR");)C+=A;return C},S=function(C){for(var A=0,P=r;A<P.length;A++){var Y=P[A];if(C.indexOf(Y)>-1)return!0}return!1},f=function(C){var A=c[c.length-1],P=C||(A&&typeof A=="string"?A:"");if(A&&!P)throw new TypeError('Must have text between two parameters, missing text after "'.concat(A.name,'"'));return!P||S(P)?"[^".concat(H(r),"]+?"):"(?:(?!".concat(H(P),")[^").concat(H(r),"])+?")};l<t.length;){var b=d("CHAR"),m=d("NAME"),p=d("PATTERN");if(m||p){var D=b||"";a.indexOf(D)===-1&&(u+=D,D=""),u&&(c.push(u),u=""),c.push({name:m||i++,prefix:D,suffix:"",pattern:p||f(D),modifier:d("MODIFIER")||""});continue}var k=b||d("ESCAPED_CHAR");if(k){u+=k;continue}u&&(c.push(u),u="");var M=d("OPEN");if(M){var D=h(),j=d("NAME")||"",E=d("PATTERN")||"",L=h();g("CLOSE"),c.push({name:j||(E?i++:""),pattern:j&&!E?f(D):E,prefix:D,suffix:L,modifier:d("MODIFIER")||""});continue}g("END")}return c}function ta(e,n){var t=[],o=ot(e,t,n);return aa(o,t,n)}function aa(e,n,t){t===void 0&&(t={});var o=t.decode,a=o===void 0?function(s){return s}:o;return function(s){var r=e.exec(s);if(!r)return!1;for(var c=r[0],i=r.index,l=Object.create(null),u=function(g){if(r[g]===void 0)return"continue";var h=n[g-1];h.modifier==="*"||h.modifier==="+"?l[h.name]=r[g].split(h.prefix+h.suffix).map(function(S){return a(S,h)}):l[h.name]=a(r[g],h)},d=1;d<r.length;d++)u(d);return{path:c,index:i,params:l}}}function H(e){return e.replace(/([.+*?=^!:${}()[\]|/\\])/g,"\\$1")}function at(e){return e&&e.sensitive?"":"i"}function oa(e,n){if(!n)return e;for(var t=/\((?:\?<(.*?)>)?(?!\?)/g,o=0,a=t.exec(e.source);a;)n.push({name:a[1]||o++,prefix:"",suffix:"",modifier:"",pattern:""}),a=t.exec(e.source);return e}function sa(e,n,t){var o=e.map(function(a){return ot(a,n,t).source});return new RegExp("(?:".concat(o.join("|"),")"),at(t))}function ra(e,n,t){return ia(na(e,t),n,t)}function ia(e,n,t){t===void 0&&(t={});for(var o=t.strict,a=o===void 0?!1:o,s=t.start,r=s===void 0?!0:s,c=t.end,i=c===void 0?!0:c,l=t.encode,u=l===void 0?function(A){return A}:l,d=t.delimiter,g=d===void 0?"/#?":d,h=t.endsWith,S=h===void 0?"":h,f="[".concat(H(S),"]|$"),b="[".concat(H(g),"]"),m=r?"^":"",p=0,D=e;p<D.length;p++){var k=D[p];if(typeof k=="string")m+=H(u(k));else{var M=H(u(k.prefix)),j=H(u(k.suffix));if(k.pattern)if(n&&n.push(k),M||j)if(k.modifier==="+"||k.modifier==="*"){var E=k.modifier==="*"?"?":"";m+="(?:".concat(M,"((?:").concat(k.pattern,")(?:").concat(j).concat(M,"(?:").concat(k.pattern,"))*)").concat(j,")").concat(E)}else m+="(?:".concat(M,"(").concat(k.pattern,")").concat(j,")").concat(k.modifier);else{if(k.modifier==="+"||k.modifier==="*")throw new TypeError('Can not repeat "'.concat(k.name,'" without a prefix and suffix'));m+="(".concat(k.pattern,")").concat(k.modifier)}else m+="(?:".concat(M).concat(j,")").concat(k.modifier)}}if(i)a||(m+="".concat(b,"?")),m+=t.endsWith?"(?=".concat(f,")"):"$";else{var L=e[e.length-1],C=typeof L=="string"?b.indexOf(L[L.length-1])>-1:L===void 0;a||(m+="(?:".concat(b,"(?=").concat(f,"))?")),C||(m+="(?=".concat(b,"|").concat(f,")"))}return new RegExp(m,at(t))}function ot(e,n,t){return e instanceof RegExp?oa(e,n):Array.isArray(e)?sa(e,n,t):ra(e,n,t)}new TextEncoder;function st(){if(typeof navigator<"u"&&navigator.product==="ReactNative")return!0;if(typeof process<"u"){const e=process.type;return e==="renderer"||e==="worker"?!1:!!(process.versions&&process.versions.node)}return!1}var la={},ca=Object.defineProperty,ua=(e,n)=>{for(var t in n)ca(e,t,{get:n[t],enumerable:!0})},Ye={};ua(Ye,{blue:()=>ga,gray:()=>Ze,green:()=>ma,red:()=>pa,yellow:()=>da});function da(e){return`\x1B[33m${e}\x1B[0m`}function ga(e){return`\x1B[34m${e}\x1B[0m`}function Ze(e){return`\x1B[90m${e}\x1B[0m`}function pa(e){return`\x1B[31m${e}\x1B[0m`}function ma(e){return`\x1B[32m${e}\x1B[0m`}var xe=st(),fa=class{constructor(e){this.name=e,this.prefix=`[${this.name}]`;const n=Dn("DEBUG"),t=Dn("LOG_LEVEL");n==="1"||n==="true"||typeof n<"u"&&this.name.startsWith(n)?(this.debug=re(t,"debug")?V:this.debug,this.info=re(t,"info")?V:this.info,this.success=re(t,"success")?V:this.success,this.warning=re(t,"warning")?V:this.warning,this.error=re(t,"error")?V:this.error):(this.info=V,this.success=V,this.warning=V,this.error=V,this.only=V)}prefix;extend(e){return new fa(`${this.name}:${e}`)}debug(e,...n){this.logEntry({level:"debug",message:Ze(e),positionals:n,prefix:this.prefix,colors:{prefix:"gray"}})}info(e,...n){this.logEntry({level:"info",message:e,positionals:n,prefix:this.prefix,colors:{prefix:"blue"}});const t=new ha;return(o,...a)=>{t.measure(),this.logEntry({level:"info",message:`${o} ${Ze(`${t.deltaTime}ms`)}`,positionals:a,prefix:this.prefix,colors:{prefix:"blue"}})}}success(e,...n){this.logEntry({level:"info",message:e,positionals:n,prefix:`✔ ${this.prefix}`,colors:{timestamp:"green",prefix:"green"}})}warning(e,...n){this.logEntry({level:"warning",message:e,positionals:n,prefix:`⚠ ${this.prefix}`,colors:{timestamp:"yellow",prefix:"yellow"}})}error(e,...n){this.logEntry({level:"error",message:e,positionals:n,prefix:`✖ ${this.prefix}`,colors:{timestamp:"red",prefix:"red"}})}only(e){e()}createEntry(e,n){return{timestamp:new Date,level:e,message:n}}logEntry(e){const{level:n,message:t,prefix:o,colors:a,positionals:s=[]}=e,r=this.createEntry(n,t),c=a?.timestamp||"gray",i=a?.prefix||"gray",l={timestamp:Ye[c],prefix:Ye[i]};this.getWriter(n)([l.timestamp(this.formatTimestamp(r.timestamp))].concat(o!=null?l.prefix(o):[]).concat(kn(t)).join(" "),...s.map(kn))}formatTimestamp(e){return`${e.toLocaleTimeString("en-GB")}:${e.getMilliseconds()}`}getWriter(e){switch(e){case"debug":case"success":case"info":return ba;case"warning":return Sa;case"error":return ya}}},ha=class{startTime;endTime;deltaTime;constructor(){this.startTime=performance.now()}measure(){this.endTime=performance.now();const e=this.endTime-this.startTime;this.deltaTime=e.toFixed(2)}},V=()=>{};function ba(e,...n){if(xe){process.stdout.write(oe(e,...n)+`
`);return}console.log(e,...n)}function Sa(e,...n){if(xe){process.stderr.write(oe(e,...n)+`
`);return}console.warn(e,...n)}function ya(e,...n){if(xe){process.stderr.write(oe(e,...n)+`
`);return}console.error(e,...n)}function Dn(e){return xe?la[e]:globalThis[e]?.toString()}function re(e,n){return e!==void 0&&e!==n}function kn(e){return typeof e>"u"?"undefined":e===null?"null":typeof e=="string"?e:typeof e=="object"?JSON.stringify(e):e.toString()}function Da(e){try{return new URL(e),!0}catch{return!1}}function An(e,n){const o=Object.getOwnPropertySymbols(n).find(a=>a.description===e);if(o)return Reflect.get(n,o)}var ae=class extends Response{static isConfigurableStatusCode(e){return e>=200&&e<=599}static isRedirectResponse(e){return ae.STATUS_CODES_WITH_REDIRECT.includes(e)}static isResponseWithBody(e){return!ae.STATUS_CODES_WITHOUT_BODY.includes(e)}static setUrl(e,n){if(!e||e==="about:"||!Da(e))return;const t=An("state",n);t?t.urlList.push(new URL(e)):Object.defineProperty(n,"url",{value:e,enumerable:!0,configurable:!0,writable:!1})}static parseRawHeaders(e){const n=new Headers;for(let t=0;t<e.length;t+=2)n.append(e[t],e[t+1]);return n}constructor(e,n={}){var t;const o=(t=n.status)!=null?t:200,a=ae.isConfigurableStatusCode(o)?o:200,s=ae.isResponseWithBody(o)?e:null;if(super(s,{status:a,statusText:n.statusText,headers:n.headers}),o!==a){const r=An("state",this);r?r.status=o:Object.defineProperty(this,"status",{value:o,enumerable:!0,configurable:!0,writable:!1})}ae.setUrl(n.url,this)}},Ke=ae;Ke.STATUS_CODES_WITHOUT_BODY=[101,103,204,205,304];Ke.STATUS_CODES_WITH_REDIRECT=[301,302,303,307,308];function ka(e,n=!0){return[n&&e.origin,e.pathname].filter(Boolean).join("")}const Aa=/[?|#].*$/g;function rt(e){return e.endsWith("?")?e:e.replace(Aa,"")}function va(e){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function wa(e,n){if(va(e)||e.startsWith("*"))return e;const t=n||typeof location<"u"&&location.href;return t?decodeURI(new URL(encodeURI(e),t).href):e}function xa(e,n){if(e instanceof RegExp)return e;const t=wa(e,n);return rt(t)}function Pa(e){return e.replace(/([:a-zA-Z_-]*)(\*{1,2})+/g,(n,t,o)=>{const a="(.*)";return t?t.startsWith(":")?`${t}${o}`:`${t}${a}`:a}).replace(/([^/])(:)(?=\d+)/,"$1\\$2").replace(/^([^/]+)(:)(?=\/\/)/,"$1\\$2")}function Ca(e,n,t){const o=xa(n,t),a=typeof o=="string"?Pa(o):o,s=ka(e),r=ta(a,{decode:decodeURIComponent})(s),c=r&&r.params||{};return{matches:r!==!1,params:c}}function Ia(e){const n=e instanceof URL?e:new URL(e);return typeof location<"u"&&n.origin===location.origin?n.pathname:n.origin+n.pathname}var Ta=Object.create,it=Object.defineProperty,Ma=Object.getOwnPropertyDescriptor,lt=Object.getOwnPropertyNames,Ea=Object.getPrototypeOf,Ra=Object.prototype.hasOwnProperty,Na=(e,n)=>function(){return n||(0,e[lt(e)[0]])((n={exports:{}}).exports,n),n.exports},ja=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of lt(n))!Ra.call(e,a)&&a!==t&&it(e,a,{get:()=>n[a],enumerable:!(o=Ma(n,a))||o.enumerable});return e},za=(e,n,t)=>(t=e!=null?Ta(Ea(e)):{},ja(it(t,"default",{value:e,enumerable:!0}),e)),qa=Na({"node_modules/.pnpm/cookie@1.0.2/node_modules/cookie/dist/index.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.parse=c,e.serialize=u;var n=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,t=/^[\u0021-\u003A\u003C-\u007E]*$/,o=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,a=/^[\u0020-\u003A\u003D-\u007E]*$/,s=Object.prototype.toString,r=(()=>{const h=function(){};return h.prototype=Object.create(null),h})();function c(h,S){const f=new r,b=h.length;if(b<2)return f;const m=S?.decode||d;let p=0;do{const D=h.indexOf("=",p);if(D===-1)break;const k=h.indexOf(";",p),M=k===-1?b:k;if(D>M){p=h.lastIndexOf(";",D-1)+1;continue}const j=i(h,p,D),E=l(h,D,j),L=h.slice(j,E);if(f[L]===void 0){let C=i(h,D+1,M),A=l(h,M,C);const P=m(h.slice(C,A));f[L]=P}p=M+1}while(p<b);return f}function i(h,S,f){do{const b=h.charCodeAt(S);if(b!==32&&b!==9)return S}while(++S<f);return f}function l(h,S,f){for(;S>f;){const b=h.charCodeAt(--S);if(b!==32&&b!==9)return S+1}return f}function u(h,S,f){const b=f?.encode||encodeURIComponent;if(!n.test(h))throw new TypeError(`argument name is invalid: ${h}`);const m=b(S);if(!t.test(m))throw new TypeError(`argument val is invalid: ${S}`);let p=h+"="+m;if(!f)return p;if(f.maxAge!==void 0){if(!Number.isInteger(f.maxAge))throw new TypeError(`option maxAge is invalid: ${f.maxAge}`);p+="; Max-Age="+f.maxAge}if(f.domain){if(!o.test(f.domain))throw new TypeError(`option domain is invalid: ${f.domain}`);p+="; Domain="+f.domain}if(f.path){if(!a.test(f.path))throw new TypeError(`option path is invalid: ${f.path}`);p+="; Path="+f.path}if(f.expires){if(!g(f.expires)||!Number.isFinite(f.expires.valueOf()))throw new TypeError(`option expires is invalid: ${f.expires}`);p+="; Expires="+f.expires.toUTCString()}if(f.httpOnly&&(p+="; HttpOnly"),f.secure&&(p+="; Secure"),f.partitioned&&(p+="; Partitioned"),f.priority)switch(typeof f.priority=="string"?f.priority.toLowerCase():void 0){case"low":p+="; Priority=Low";break;case"medium":p+="; Priority=Medium";break;case"high":p+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${f.priority}`)}if(f.sameSite)switch(typeof f.sameSite=="string"?f.sameSite.toLowerCase():f.sameSite){case!0:case"strict":p+="; SameSite=Strict";break;case"lax":p+="; SameSite=Lax";break;case"none":p+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${f.sameSite}`)}return p}function d(h){if(h.indexOf("%")===-1)return h;try{return decodeURIComponent(h)}catch{return h}}function g(h){return s.call(h)==="[object Date]"}}}),vn=za(qa()),ct=vn.default||vn,La=ct.parse,Ga=ct.serialize;function Va(e,n){return e.endsWith(n)?e.length===n.length||e[e.length-n.length-1]===".":!1}function Ya(e,n){const t=e.length-n.length-2,o=e.lastIndexOf(".",t);return o===-1?e:e.slice(o+1)}function Za(e,n,t){if(t.validHosts!==null){const a=t.validHosts;for(const s of a)if(Va(n,s))return s}let o=0;if(n.startsWith("."))for(;o<n.length&&n[o]===".";)o+=1;return e.length===n.length-o?null:Ya(n,e)}function wn(e,n){let t=0,o=e.length,a=!1;if(!n){if(e.startsWith("data:"))return null;for(;t<e.length&&e.charCodeAt(t)<=32;)t+=1;for(;o>t+1&&e.charCodeAt(o-1)<=32;)o-=1;if(e.charCodeAt(t)===47&&e.charCodeAt(t+1)===47)t+=2;else{const l=e.indexOf(":/",t);if(l!==-1){const u=l-t,d=e.charCodeAt(t),g=e.charCodeAt(t+1),h=e.charCodeAt(t+2),S=e.charCodeAt(t+3),f=e.charCodeAt(t+4);if(!(u===5&&d===104&&g===116&&h===116&&S===112&&f===115)){if(!(u===4&&d===104&&g===116&&h===116&&S===112)){if(!(u===3&&d===119&&g===115&&h===115)){if(!(u===2&&d===119&&g===115))for(let b=t;b<l;b+=1){const m=e.charCodeAt(b)|32;if(!(m>=97&&m<=122||m>=48&&m<=57||m===46||m===45||m===43))return null}}}}for(t=l+2;e.charCodeAt(t)===47;)t+=1}}let r=-1,c=-1,i=-1;for(let l=t;l<o;l+=1){const u=e.charCodeAt(l);if(u===35||u===47||u===63){o=l;break}else u===64?r=l:u===93?c=l:u===58?i=l:u>=65&&u<=90&&(a=!0)}if(r!==-1&&r>t&&r<o&&(t=r+1),e.charCodeAt(t)===91)return c!==-1?e.slice(t+1,c).toLowerCase():null;i!==-1&&i>t&&i<o&&(o=i)}for(;o>t+1&&e.charCodeAt(o-1)===46;)o-=1;const s=t!==0||o!==e.length?e.slice(t,o):e;return a?s.toLowerCase():s}function Oa(e){if(e.length<7||e.length>15)return!1;let n=0;for(let t=0;t<e.length;t+=1){const o=e.charCodeAt(t);if(o===46)n+=1;else if(o<48||o>57)return!1}return n===3&&e.charCodeAt(0)!==46&&e.charCodeAt(e.length-1)!==46}function Ba(e){if(e.length<3)return!1;let n=e.startsWith("[")?1:0,t=e.length;if(e[t-1]==="]"&&(t-=1),t-n>39)return!1;let o=!1;for(;n<t;n+=1){const a=e.charCodeAt(n);if(a===58)o=!0;else if(!(a>=48&&a<=57||a>=97&&a<=102||a>=65&&a<=90))return!1}return o}function Ua(e){return Ba(e)||Oa(e)}function xn(e){return e>=97&&e<=122||e>=48&&e<=57||e>127}function Pn(e){if(e.length>255||e.length===0||!xn(e.charCodeAt(0))&&e.charCodeAt(0)!==46&&e.charCodeAt(0)!==95)return!1;let n=-1,t=-1;const o=e.length;for(let a=0;a<o;a+=1){const s=e.charCodeAt(a);if(s===46){if(a-n>64||t===46||t===45||t===95)return!1;n=a}else if(!(xn(s)||s===45||s===95))return!1;t=s}return o-n-1<=63&&t!==45}function ut({allowIcannDomains:e=!0,allowPrivateDomains:n=!1,detectIp:t=!0,extractHostname:o=!0,mixedInputs:a=!0,validHosts:s=null,validateHostname:r=!0}){return{allowIcannDomains:e,allowPrivateDomains:n,detectIp:t,extractHostname:o,mixedInputs:a,validHosts:s,validateHostname:r}}const Wa=ut({});function Ha(e){return e===void 0?Wa:ut(e)}function Qa(){return{domain:null,domainWithoutSuffix:null,hostname:null,isIcann:null,isIp:null,isPrivate:null,publicSuffix:null,subdomain:null}}function Ja(e){e.domain=null,e.domainWithoutSuffix=null,e.hostname=null,e.isIcann=null,e.isIp=null,e.isPrivate=null,e.publicSuffix=null,e.subdomain=null}function Fa(e,n,t,o,a){const s=Ha(o);return typeof e!="string"||(s.extractHostname?s.mixedInputs?a.hostname=wn(e,Pn(e)):a.hostname=wn(e,!1):a.hostname=e,s.detectIp&&a.hostname!==null&&(a.isIp=Ua(a.hostname),a.isIp))?a:s.validateHostname&&s.extractHostname&&a.hostname!==null&&!Pn(a.hostname)?(a.hostname=null,a):(a.hostname===null||(t(a.hostname,s,a),a.publicSuffix===null)||(a.domain=Za(a.publicSuffix,a.hostname,s)),a)}function Ka(e,n,t){if(!n.allowPrivateDomains&&e.length>3){const o=e.length-1,a=e.charCodeAt(o),s=e.charCodeAt(o-1),r=e.charCodeAt(o-2),c=e.charCodeAt(o-3);if(a===109&&s===111&&r===99&&c===46)return t.isIcann=!0,t.isPrivate=!1,t.publicSuffix="com",!0;if(a===103&&s===114&&r===111&&c===46)return t.isIcann=!0,t.isPrivate=!1,t.publicSuffix="org",!0;if(a===117&&s===100&&r===101&&c===46)return t.isIcann=!0,t.isPrivate=!1,t.publicSuffix="edu",!0;if(a===118&&s===111&&r===103&&c===46)return t.isIcann=!0,t.isPrivate=!1,t.publicSuffix="gov",!0;if(a===116&&s===101&&r===110&&c===46)return t.isIcann=!0,t.isPrivate=!1,t.publicSuffix="net",!0;if(a===101&&s===100&&r===46)return t.isIcann=!0,t.isPrivate=!1,t.publicSuffix="de",!0}return!1}const Xa=(function(){const e=[1,{}],n=[0,{city:e}];return[0,{ck:[0,{www:e}],jp:[0,{kawasaki:n,kitakyushu:n,kobe:n,nagoya:n,sapporo:n,sendai:n,yokohama:n}]}]})(),_a=(function(){const e=[1,{}],n=[2,{}],t=[1,{com:e,edu:e,gov:e,net:e,org:e}],o=[1,{com:e,edu:e,gov:e,mil:e,net:e,org:e}],a=[0,{"*":n}],s=[2,{s:a}],r=[0,{relay:n}],c=[2,{id:n}],i=[1,{gov:e}],l=[0,{airflow:a,"lambda-url":n,"transfer-webapp":n}],u=[0,{airflow:a,"transfer-webapp":n}],d=[0,{"transfer-webapp":n,"transfer-webapp-fips":n}],g=[0,{notebook:n,studio:n}],h=[0,{labeling:n,notebook:n,studio:n}],S=[0,{notebook:n}],f=[0,{labeling:n,notebook:n,"notebook-fips":n,studio:n}],b=[0,{notebook:n,"notebook-fips":n,studio:n,"studio-fips":n}],m=[0,{shop:n}],p=[0,{"*":e}],D=[1,{co:n}],k=[0,{objects:n}],M=[2,{nodes:n}],j=[0,{my:n}],E=[0,{s3:n,"s3-accesspoint":n,"s3-website":n}],L=[0,{s3:n,"s3-accesspoint":n}],C=[0,{direct:n}],A=[0,{"webview-assets":n}],P=[0,{vfs:n,"webview-assets":n}],Y=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:E,s3:n,"s3-accesspoint":n,"s3-object-lambda":n,"s3-website":n,"aws-cloud9":A,cloud9:P}],$=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:L,s3:n,"s3-accesspoint":n,"s3-object-lambda":n,"s3-website":n,"aws-cloud9":A,cloud9:P}],ee=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:E,s3:n,"s3-accesspoint":n,"s3-object-lambda":n,"s3-website":n,"analytics-gateway":n,"aws-cloud9":A,cloud9:P}],ne=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:E,s3:n,"s3-accesspoint":n,"s3-object-lambda":n,"s3-website":n}],fe=[0,{s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-fips":n,"s3-website":n}],nn=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:fe,s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-fips":n,"s3-object-lambda":n,"s3-website":n,"aws-cloud9":A,cloud9:P}],tn=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:fe,s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-deprecated":n,"s3-fips":n,"s3-object-lambda":n,"s3-website":n,"analytics-gateway":n,"aws-cloud9":A,cloud9:P}],wt=[0,{s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-fips":n}],an=[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:wt,s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-fips":n,"s3-object-lambda":n,"s3-website":n}],v=[0,{auth:n}],he=[0,{auth:n,"auth-fips":n}],on=[0,{"auth-fips":n}],sn=[0,{apps:n}],Ce=[0,{paas:n}],rn=[2,{eu:n}],Ie=[0,{app:n}],Te=[0,{site:n}],be=[1,{com:e,edu:e,net:e,org:e}],Me=[0,{j:n}],ln=[0,{dyn:n}],cn=[2,{web:n}],un=[1,{co:e,com:e,edu:e,gov:e,net:e,org:e}],dn=[0,{p:n}],gn=[0,{user:n}],se=[0,{cdn:n}],pn=[2,{raw:a}],Ee=[0,{cust:n,reservd:n}],mn=[0,{cust:n}],Re=[0,{s3:n}],fn=[1,{biz:e,com:e,edu:e,gov:e,info:e,net:e,org:e}],Ne=[0,{ipfs:n}],Se=[1,{framer:n}],hn=[0,{forgot:n}],w=[1,{gs:e}],bn=[0,{nes:e}],y=[1,{k12:e,cc:e,lib:e}],Sn=[1,{cc:e}],ye=[1,{cc:e,lib:e}];return[0,{ac:[1,{com:e,edu:e,gov:e,mil:e,net:e,org:e,drr:n,feedback:n,forms:n}],ad:e,ae:[1,{ac:e,co:e,gov:e,mil:e,net:e,org:e,sch:e}],aero:[1,{airline:e,airport:e,"accident-investigation":e,"accident-prevention":e,aerobatic:e,aeroclub:e,aerodrome:e,agents:e,"air-surveillance":e,"air-traffic-control":e,aircraft:e,airtraffic:e,ambulance:e,association:e,author:e,ballooning:e,broker:e,caa:e,cargo:e,catering:e,certification:e,championship:e,charter:e,civilaviation:e,club:e,conference:e,consultant:e,consulting:e,control:e,council:e,crew:e,design:e,dgca:e,educator:e,emergency:e,engine:e,engineer:e,entertainment:e,equipment:e,exchange:e,express:e,federation:e,flight:e,freight:e,fuel:e,gliding:e,government:e,groundhandling:e,group:e,hanggliding:e,homebuilt:e,insurance:e,journal:e,journalist:e,leasing:e,logistics:e,magazine:e,maintenance:e,marketplace:e,media:e,microlight:e,modelling:e,navigation:e,parachuting:e,paragliding:e,"passenger-association":e,pilot:e,press:e,production:e,recreation:e,repbody:e,res:e,research:e,rotorcraft:e,safety:e,scientist:e,services:e,show:e,skydiving:e,software:e,student:e,taxi:e,trader:e,trading:e,trainer:e,union:e,workinggroup:e,works:e}],af:t,ag:[1,{co:e,com:e,net:e,nom:e,org:e,obj:n}],ai:[1,{com:e,net:e,off:e,org:e,uwu:n,framer:n}],al:o,am:[1,{co:e,com:e,commune:e,net:e,org:e,radio:n}],ao:[1,{co:e,ed:e,edu:e,gov:e,gv:e,it:e,og:e,org:e,pb:e}],aq:e,ar:[1,{bet:e,com:e,coop:e,edu:e,gob:e,gov:e,int:e,mil:e,musica:e,mutual:e,net:e,org:e,seg:e,senasa:e,tur:e}],arpa:[1,{e164:e,home:e,"in-addr":e,ip6:e,iris:e,uri:e,urn:e}],as:i,asia:[1,{cloudns:n,daemon:n,dix:n}],at:[1,{4:n,ac:[1,{sth:e}],co:e,gv:e,or:e,funkfeuer:[0,{wien:n}],futurecms:[0,{"*":n,ex:a,in:a}],futurehosting:n,futuremailing:n,ortsinfo:[0,{ex:a,kunden:a}],biz:n,info:n,"123webseite":n,priv:n,my:n,myspreadshop:n,"12hp":n,"2ix":n,"4lima":n,"lima-city":n}],au:[1,{asn:e,com:[1,{cloudlets:[0,{mel:n}],myspreadshop:n}],edu:[1,{act:e,catholic:e,nsw:e,nt:e,qld:e,sa:e,tas:e,vic:e,wa:e}],gov:[1,{qld:e,sa:e,tas:e,vic:e,wa:e}],id:e,net:e,org:e,conf:e,oz:e,act:e,nsw:e,nt:e,qld:e,sa:e,tas:e,vic:e,wa:e,hrsn:[0,{vps:n}]}],aw:[1,{com:e}],ax:e,az:[1,{biz:e,co:e,com:e,edu:e,gov:e,info:e,int:e,mil:e,name:e,net:e,org:e,pp:e,pro:e}],ba:[1,{com:e,edu:e,gov:e,mil:e,net:e,org:e,brendly:m,rs:n}],bb:[1,{biz:e,co:e,com:e,edu:e,gov:e,info:e,net:e,org:e,store:e,tv:e}],bd:[1,{ac:e,ai:e,co:e,com:e,edu:e,gov:e,id:e,info:e,it:e,mil:e,net:e,org:e,sch:e,tv:e}],be:[1,{ac:e,cloudns:n,webhosting:n,interhostsolutions:[0,{cloud:n}],kuleuven:[0,{ezproxy:n}],"123website":n,myspreadshop:n,transurl:a}],bf:i,bg:[1,{0:e,1:e,2:e,3:e,4:e,5:e,6:e,7:e,8:e,9:e,a:e,b:e,c:e,d:e,e,f:e,g:e,h:e,i:e,j:e,k:e,l:e,m:e,n:e,o:e,p:e,q:e,r:e,s:e,t:e,u:e,v:e,w:e,x:e,y:e,z:e,barsy:n}],bh:t,bi:[1,{co:e,com:e,edu:e,or:e,org:e}],biz:[1,{activetrail:n,"cloud-ip":n,cloudns:n,jozi:n,dyndns:n,"for-better":n,"for-more":n,"for-some":n,"for-the":n,selfip:n,webhop:n,orx:n,mmafan:n,myftp:n,"no-ip":n,dscloud:n}],bj:[1,{africa:e,agro:e,architectes:e,assur:e,avocats:e,co:e,com:e,eco:e,econo:e,edu:e,info:e,loisirs:e,money:e,net:e,org:e,ote:e,restaurant:e,resto:e,tourism:e,univ:e}],bm:t,bn:[1,{com:e,edu:e,gov:e,net:e,org:e,co:n}],bo:[1,{com:e,edu:e,gob:e,int:e,mil:e,net:e,org:e,tv:e,web:e,academia:e,agro:e,arte:e,blog:e,bolivia:e,ciencia:e,cooperativa:e,democracia:e,deporte:e,ecologia:e,economia:e,empresa:e,indigena:e,industria:e,info:e,medicina:e,movimiento:e,musica:e,natural:e,nombre:e,noticias:e,patria:e,plurinacional:e,politica:e,profesional:e,pueblo:e,revista:e,salud:e,tecnologia:e,tksat:e,transporte:e,wiki:e}],br:[1,{"9guacu":e,abc:e,adm:e,adv:e,agr:e,aju:e,am:e,anani:e,aparecida:e,api:e,app:e,arq:e,art:e,ato:e,b:e,barueri:e,belem:e,bet:e,bhz:e,bib:e,bio:e,blog:e,bmd:e,boavista:e,bsb:e,campinagrande:e,campinas:e,caxias:e,cim:e,cng:e,cnt:e,com:[1,{simplesite:n}],contagem:e,coop:e,coz:e,cri:e,cuiaba:e,curitiba:e,def:e,des:e,det:e,dev:e,ecn:e,eco:e,edu:e,emp:e,enf:e,eng:e,esp:e,etc:e,eti:e,far:e,feira:e,flog:e,floripa:e,fm:e,fnd:e,fortal:e,fot:e,foz:e,fst:e,g12:e,geo:e,ggf:e,goiania:e,gov:[1,{ac:e,al:e,am:e,ap:e,ba:e,ce:e,df:e,es:e,go:e,ma:e,mg:e,ms:e,mt:e,pa:e,pb:e,pe:e,pi:e,pr:e,rj:e,rn:e,ro:e,rr:e,rs:e,sc:e,se:e,sp:e,to:e}],gru:e,ia:e,imb:e,ind:e,inf:e,jab:e,jampa:e,jdf:e,joinville:e,jor:e,jus:e,leg:[1,{ac:n,al:n,am:n,ap:n,ba:n,ce:n,df:n,es:n,go:n,ma:n,mg:n,ms:n,mt:n,pa:n,pb:n,pe:n,pi:n,pr:n,rj:n,rn:n,ro:n,rr:n,rs:n,sc:n,se:n,sp:n,to:n}],leilao:e,lel:e,log:e,londrina:e,macapa:e,maceio:e,manaus:e,maringa:e,mat:e,med:e,mil:e,morena:e,mp:e,mus:e,natal:e,net:e,niteroi:e,nom:p,not:e,ntr:e,odo:e,ong:e,org:e,osasco:e,palmas:e,poa:e,ppg:e,pro:e,psc:e,psi:e,pvh:e,qsl:e,radio:e,rec:e,recife:e,rep:e,ribeirao:e,rio:e,riobranco:e,riopreto:e,salvador:e,sampa:e,santamaria:e,santoandre:e,saobernardo:e,saogonca:e,seg:e,sjc:e,slg:e,slz:e,social:e,sorocaba:e,srv:e,taxi:e,tc:e,tec:e,teo:e,the:e,tmp:e,trd:e,tur:e,tv:e,udi:e,vet:e,vix:e,vlog:e,wiki:e,xyz:e,zlg:e,tche:n}],bs:[1,{com:e,edu:e,gov:e,net:e,org:e,we:n}],bt:t,bv:e,bw:[1,{ac:e,co:e,gov:e,net:e,org:e}],by:[1,{gov:e,mil:e,com:e,of:e,mediatech:n}],bz:[1,{co:e,com:e,edu:e,gov:e,net:e,org:e,za:n,mydns:n,gsj:n}],ca:[1,{ab:e,bc:e,mb:e,nb:e,nf:e,nl:e,ns:e,nt:e,nu:e,on:e,pe:e,qc:e,sk:e,yk:e,gc:e,barsy:n,awdev:a,co:n,"no-ip":n,onid:n,myspreadshop:n,box:n}],cat:e,cc:[1,{cleverapps:n,"cloud-ip":n,cloudns:n,ftpaccess:n,"game-server":n,myphotos:n,scrapping:n,twmail:n,csx:n,fantasyleague:n,spawn:[0,{instances:n}]}],cd:i,cf:e,cg:e,ch:[1,{square7:n,cloudns:n,cloudscale:[0,{cust:n,lpg:k,rma:k}],objectstorage:[0,{lpg:n,rma:n}],flow:[0,{ae:[0,{alp1:n}],appengine:n}],"linkyard-cloud":n,gotdns:n,dnsking:n,"123website":n,myspreadshop:n,firenet:[0,{"*":n,svc:a}],"12hp":n,"2ix":n,"4lima":n,"lima-city":n}],ci:[1,{ac:e,"xn--aroport-bya":e,aéroport:e,asso:e,co:e,com:e,ed:e,edu:e,go:e,gouv:e,int:e,net:e,or:e,org:e}],ck:p,cl:[1,{co:e,gob:e,gov:e,mil:e,cloudns:n}],cm:[1,{co:e,com:e,gov:e,net:e}],cn:[1,{ac:e,com:[1,{amazonaws:[0,{"cn-north-1":[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,rds:a,dualstack:E,s3:n,"s3-accesspoint":n,"s3-deprecated":n,"s3-object-lambda":n,"s3-website":n}],"cn-northwest-1":[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,rds:a,dualstack:L,s3:n,"s3-accesspoint":n,"s3-object-lambda":n,"s3-website":n}],compute:a,airflow:[0,{"cn-north-1":a,"cn-northwest-1":a}],eb:[0,{"cn-north-1":n,"cn-northwest-1":n}],elb:a}],amazonwebservices:[0,{on:[0,{"cn-north-1":u,"cn-northwest-1":u}]}],sagemaker:[0,{"cn-north-1":g,"cn-northwest-1":g}]}],edu:e,gov:e,mil:e,net:e,org:e,"xn--55qx5d":e,公司:e,"xn--od0alg":e,網絡:e,"xn--io0a7i":e,网络:e,ah:e,bj:e,cq:e,fj:e,gd:e,gs:e,gx:e,gz:e,ha:e,hb:e,he:e,hi:e,hk:e,hl:e,hn:e,jl:e,js:e,jx:e,ln:e,mo:e,nm:e,nx:e,qh:e,sc:e,sd:e,sh:[1,{as:n}],sn:e,sx:e,tj:e,tw:e,xj:e,xz:e,yn:e,zj:e,"canva-apps":n,canvasite:j,myqnapcloud:n,quickconnect:C}],co:[1,{com:e,edu:e,gov:e,mil:e,net:e,nom:e,org:e,carrd:n,crd:n,otap:a,hidns:n,leadpages:n,lpages:n,mypi:n,xmit:a,firewalledreplit:c,repl:c,supabase:[2,{realtime:n,storage:n}],umso:n}],com:[1,{a2hosted:n,cpserver:n,adobeaemcloud:[2,{dev:a}],africa:n,aivencloud:n,alibabacloudcs:n,kasserver:n,amazonaws:[0,{"af-south-1":Y,"ap-east-1":$,"ap-northeast-1":ee,"ap-northeast-2":ee,"ap-northeast-3":Y,"ap-south-1":ee,"ap-south-2":ne,"ap-southeast-1":ee,"ap-southeast-2":ee,"ap-southeast-3":ne,"ap-southeast-4":ne,"ap-southeast-5":[0,{"execute-api":n,dualstack:E,s3:n,"s3-accesspoint":n,"s3-deprecated":n,"s3-object-lambda":n,"s3-website":n}],"ca-central-1":nn,"ca-west-1":[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:fe,s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-fips":n,"s3-object-lambda":n,"s3-website":n}],"eu-central-1":ee,"eu-central-2":ne,"eu-north-1":$,"eu-south-1":Y,"eu-south-2":ne,"eu-west-1":[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:E,s3:n,"s3-accesspoint":n,"s3-deprecated":n,"s3-object-lambda":n,"s3-website":n,"analytics-gateway":n,"aws-cloud9":A,cloud9:P}],"eu-west-2":$,"eu-west-3":Y,"il-central-1":[0,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:E,s3:n,"s3-accesspoint":n,"s3-object-lambda":n,"s3-website":n,"aws-cloud9":A,cloud9:[0,{vfs:n}]}],"me-central-1":ne,"me-south-1":$,"sa-east-1":Y,"us-east-1":[2,{"execute-api":n,"emrappui-prod":n,"emrnotebooks-prod":n,"emrstudio-prod":n,dualstack:fe,s3:n,"s3-accesspoint":n,"s3-accesspoint-fips":n,"s3-deprecated":n,"s3-fips":n,"s3-object-lambda":n,"s3-website":n,"analytics-gateway":n,"aws-cloud9":A,cloud9:P}],"us-east-2":tn,"us-gov-east-1":an,"us-gov-west-1":an,"us-west-1":nn,"us-west-2":tn,compute:a,"compute-1":a,airflow:[0,{"af-south-1":a,"ap-east-1":a,"ap-northeast-1":a,"ap-northeast-2":a,"ap-northeast-3":a,"ap-south-1":a,"ap-south-2":a,"ap-southeast-1":a,"ap-southeast-2":a,"ap-southeast-3":a,"ap-southeast-4":a,"ap-southeast-5":a,"ap-southeast-7":a,"ca-central-1":a,"ca-west-1":a,"eu-central-1":a,"eu-central-2":a,"eu-north-1":a,"eu-south-1":a,"eu-south-2":a,"eu-west-1":a,"eu-west-2":a,"eu-west-3":a,"il-central-1":a,"me-central-1":a,"me-south-1":a,"sa-east-1":a,"us-east-1":a,"us-east-2":a,"us-west-1":a,"us-west-2":a}],rds:[0,{"af-south-1":a,"ap-east-1":a,"ap-east-2":a,"ap-northeast-1":a,"ap-northeast-2":a,"ap-northeast-3":a,"ap-south-1":a,"ap-south-2":a,"ap-southeast-1":a,"ap-southeast-2":a,"ap-southeast-3":a,"ap-southeast-4":a,"ap-southeast-5":a,"ap-southeast-6":a,"ap-southeast-7":a,"ca-central-1":a,"ca-west-1":a,"eu-central-1":a,"eu-central-2":a,"eu-west-1":a,"eu-west-2":a,"eu-west-3":a,"il-central-1":a,"me-central-1":a,"me-south-1":a,"mx-central-1":a,"sa-east-1":a,"us-east-1":a,"us-east-2":a,"us-gov-east-1":a,"us-gov-west-1":a,"us-northeast-1":a,"us-west-1":a,"us-west-2":a}],s3:n,"s3-1":n,"s3-ap-east-1":n,"s3-ap-northeast-1":n,"s3-ap-northeast-2":n,"s3-ap-northeast-3":n,"s3-ap-south-1":n,"s3-ap-southeast-1":n,"s3-ap-southeast-2":n,"s3-ca-central-1":n,"s3-eu-central-1":n,"s3-eu-north-1":n,"s3-eu-west-1":n,"s3-eu-west-2":n,"s3-eu-west-3":n,"s3-external-1":n,"s3-fips-us-gov-east-1":n,"s3-fips-us-gov-west-1":n,"s3-global":[0,{accesspoint:[0,{mrap:n}]}],"s3-me-south-1":n,"s3-sa-east-1":n,"s3-us-east-2":n,"s3-us-gov-east-1":n,"s3-us-gov-west-1":n,"s3-us-west-1":n,"s3-us-west-2":n,"s3-website-ap-northeast-1":n,"s3-website-ap-southeast-1":n,"s3-website-ap-southeast-2":n,"s3-website-eu-west-1":n,"s3-website-sa-east-1":n,"s3-website-us-east-1":n,"s3-website-us-gov-west-1":n,"s3-website-us-west-1":n,"s3-website-us-west-2":n,elb:a}],amazoncognito:[0,{"af-south-1":v,"ap-east-1":v,"ap-northeast-1":v,"ap-northeast-2":v,"ap-northeast-3":v,"ap-south-1":v,"ap-south-2":v,"ap-southeast-1":v,"ap-southeast-2":v,"ap-southeast-3":v,"ap-southeast-4":v,"ap-southeast-5":v,"ap-southeast-7":v,"ca-central-1":v,"ca-west-1":v,"eu-central-1":v,"eu-central-2":v,"eu-north-1":v,"eu-south-1":v,"eu-south-2":v,"eu-west-1":v,"eu-west-2":v,"eu-west-3":v,"il-central-1":v,"me-central-1":v,"me-south-1":v,"mx-central-1":v,"sa-east-1":v,"us-east-1":he,"us-east-2":he,"us-gov-east-1":on,"us-gov-west-1":on,"us-west-1":he,"us-west-2":he}],amplifyapp:n,awsapprunner:a,awsapps:n,elasticbeanstalk:[2,{"af-south-1":n,"ap-east-1":n,"ap-northeast-1":n,"ap-northeast-2":n,"ap-northeast-3":n,"ap-south-1":n,"ap-southeast-1":n,"ap-southeast-2":n,"ap-southeast-3":n,"ap-southeast-5":n,"ap-southeast-7":n,"ca-central-1":n,"eu-central-1":n,"eu-north-1":n,"eu-south-1":n,"eu-south-2":n,"eu-west-1":n,"eu-west-2":n,"eu-west-3":n,"il-central-1":n,"me-central-1":n,"me-south-1":n,"sa-east-1":n,"us-east-1":n,"us-east-2":n,"us-gov-east-1":n,"us-gov-west-1":n,"us-west-1":n,"us-west-2":n}],awsglobalaccelerator:n,siiites:n,appspacehosted:n,appspaceusercontent:n,"on-aptible":n,myasustor:n,"balena-devices":n,boutir:n,bplaced:n,cafjs:n,"canva-apps":n,"canva-hosted-embed":n,canvacode:n,"rice-labs":n,"cdn77-storage":n,br:n,cn:n,de:n,eu:n,jpn:n,mex:n,ru:n,sa:n,uk:n,us:n,za:n,"clever-cloud":[0,{services:a}],abrdns:n,dnsabr:n,"ip-ddns":n,jdevcloud:n,wpdevcloud:n,"cf-ipfs":n,"cloudflare-ipfs":n,trycloudflare:n,co:n,devinapps:a,builtwithdark:n,datadetect:[0,{demo:n,instance:n}],dattolocal:n,dattorelay:n,dattoweb:n,mydatto:n,digitaloceanspaces:a,discordsays:n,discordsez:n,drayddns:n,dreamhosters:n,durumis:n,blogdns:n,cechire:n,dnsalias:n,dnsdojo:n,doesntexist:n,dontexist:n,doomdns:n,"dyn-o-saur":n,dynalias:n,"dyndns-at-home":n,"dyndns-at-work":n,"dyndns-blog":n,"dyndns-free":n,"dyndns-home":n,"dyndns-ip":n,"dyndns-mail":n,"dyndns-office":n,"dyndns-pics":n,"dyndns-remote":n,"dyndns-server":n,"dyndns-web":n,"dyndns-wiki":n,"dyndns-work":n,"est-a-la-maison":n,"est-a-la-masion":n,"est-le-patron":n,"est-mon-blogueur":n,"from-ak":n,"from-al":n,"from-ar":n,"from-ca":n,"from-ct":n,"from-dc":n,"from-de":n,"from-fl":n,"from-ga":n,"from-hi":n,"from-ia":n,"from-id":n,"from-il":n,"from-in":n,"from-ks":n,"from-ky":n,"from-ma":n,"from-md":n,"from-mi":n,"from-mn":n,"from-mo":n,"from-ms":n,"from-mt":n,"from-nc":n,"from-nd":n,"from-ne":n,"from-nh":n,"from-nj":n,"from-nm":n,"from-nv":n,"from-oh":n,"from-ok":n,"from-or":n,"from-pa":n,"from-pr":n,"from-ri":n,"from-sc":n,"from-sd":n,"from-tn":n,"from-tx":n,"from-ut":n,"from-va":n,"from-vt":n,"from-wa":n,"from-wi":n,"from-wv":n,"from-wy":n,getmyip:n,gotdns:n,"hobby-site":n,homelinux:n,homeunix:n,iamallama:n,"is-a-anarchist":n,"is-a-blogger":n,"is-a-bookkeeper":n,"is-a-bulls-fan":n,"is-a-caterer":n,"is-a-chef":n,"is-a-conservative":n,"is-a-cpa":n,"is-a-cubicle-slave":n,"is-a-democrat":n,"is-a-designer":n,"is-a-doctor":n,"is-a-financialadvisor":n,"is-a-geek":n,"is-a-green":n,"is-a-guru":n,"is-a-hard-worker":n,"is-a-hunter":n,"is-a-landscaper":n,"is-a-lawyer":n,"is-a-liberal":n,"is-a-libertarian":n,"is-a-llama":n,"is-a-musician":n,"is-a-nascarfan":n,"is-a-nurse":n,"is-a-painter":n,"is-a-personaltrainer":n,"is-a-photographer":n,"is-a-player":n,"is-a-republican":n,"is-a-rockstar":n,"is-a-socialist":n,"is-a-student":n,"is-a-teacher":n,"is-a-techie":n,"is-a-therapist":n,"is-an-accountant":n,"is-an-actor":n,"is-an-actress":n,"is-an-anarchist":n,"is-an-artist":n,"is-an-engineer":n,"is-an-entertainer":n,"is-certified":n,"is-gone":n,"is-into-anime":n,"is-into-cars":n,"is-into-cartoons":n,"is-into-games":n,"is-leet":n,"is-not-certified":n,"is-slick":n,"is-uberleet":n,"is-with-theband":n,"isa-geek":n,"isa-hockeynut":n,issmarterthanyou:n,"likes-pie":n,likescandy:n,"neat-url":n,"saves-the-whales":n,selfip:n,"sells-for-less":n,"sells-for-u":n,servebbs:n,"simple-url":n,"space-to-rent":n,"teaches-yoga":n,writesthisblog:n,ddnsfree:n,ddnsgeek:n,giize:n,gleeze:n,kozow:n,loseyourip:n,ooguy:n,theworkpc:n,mytuleap:n,"tuleap-partners":n,encoreapi:n,evennode:[0,{"eu-1":n,"eu-2":n,"eu-3":n,"eu-4":n,"us-1":n,"us-2":n,"us-3":n,"us-4":n}],onfabrica:n,"fastly-edge":n,"fastly-terrarium":n,"fastvps-server":n,mydobiss:n,firebaseapp:n,fldrv:n,forgeblocks:n,framercanvas:n,"freebox-os":n,freeboxos:n,freemyip:n,aliases121:n,gentapps:n,gentlentapis:n,githubusercontent:n,"0emm":a,appspot:[2,{r:a}],blogspot:n,codespot:n,googleapis:n,googlecode:n,pagespeedmobilizer:n,withgoogle:n,withyoutube:n,grayjayleagues:n,hatenablog:n,hatenadiary:n,herokuapp:n,gr:n,smushcdn:n,wphostedmail:n,wpmucdn:n,pixolino:n,"apps-1and1":n,"live-website":n,"webspace-host":n,dopaas:n,"hosted-by-previder":Ce,hosteur:[0,{"rag-cloud":n,"rag-cloud-ch":n}],"ik-server":[0,{jcloud:n,"jcloud-ver-jpc":n}],jelastic:[0,{demo:n}],massivegrid:Ce,wafaicloud:[0,{jed:n,ryd:n}],"eu1-plenit":n,"la1-plenit":n,"us1-plenit":n,webadorsite:n,joyent:[0,{cns:a}],"on-forge":n,"on-vapor":n,lpusercontent:n,linode:[0,{members:n,nodebalancer:a}],linodeobjects:a,linodeusercontent:[0,{ip:n}],localtonet:n,lovableproject:n,barsycenter:n,barsyonline:n,lutrausercontent:a,modelscape:n,mwcloudnonprod:n,polyspace:n,mazeplay:n,miniserver:n,atmeta:n,fbsbx:sn,meteorapp:rn,routingthecloud:n,"same-app":n,"same-preview":n,mydbserver:n,mochausercontent:n,hostedpi:n,"mythic-beasts":[0,{caracal:n,customer:n,fentiger:n,lynx:n,ocelot:n,oncilla:n,onza:n,sphinx:n,vs:n,x:n,yali:n}],nospamproxy:[0,{cloud:[2,{o365:n}]}],"4u":n,nfshost:n,"3utilities":n,blogsyte:n,ciscofreak:n,damnserver:n,ddnsking:n,ditchyourip:n,dnsiskinky:n,dynns:n,geekgalaxy:n,"health-carereform":n,homesecuritymac:n,homesecuritypc:n,myactivedirectory:n,mysecuritycamera:n,myvnc:n,"net-freaks":n,onthewifi:n,point2this:n,quicksytes:n,securitytactics:n,servebeer:n,servecounterstrike:n,serveexchange:n,serveftp:n,servegame:n,servehalflife:n,servehttp:n,servehumour:n,serveirc:n,servemp3:n,servep2p:n,servepics:n,servequake:n,servesarcasm:n,stufftoread:n,unusualperson:n,workisboring:n,myiphost:n,observableusercontent:[0,{static:n}],simplesite:n,oaiusercontent:a,orsites:n,operaunite:n,"customer-oci":[0,{"*":n,oci:a,ocp:a,ocs:a}],oraclecloudapps:a,oraclegovcloudapps:a,"authgear-staging":n,authgearapps:n,skygearapp:n,outsystemscloud:n,ownprovider:n,pgfog:n,pagexl:n,gotpantheon:n,paywhirl:a,upsunapp:n,"postman-echo":n,prgmr:[0,{xen:n}],"project-study":[0,{dev:n}],pythonanywhere:rn,qa2:n,"alpha-myqnapcloud":n,"dev-myqnapcloud":n,mycloudnas:n,mynascloud:n,myqnapcloud:n,qualifioapp:n,ladesk:n,qualyhqpartner:a,qualyhqportal:a,qbuser:n,quipelements:a,rackmaze:n,"readthedocs-hosted":n,rhcloud:n,onrender:n,render:Ie,"subsc-pay":n,"180r":n,dojin:n,sakuratan:n,sakuraweb:n,x0:n,code:[0,{builder:a,"dev-builder":a,"stg-builder":a}],salesforce:[0,{platform:[0,{"code-builder-stg":[0,{test:[0,{"001":a}]}]}]}],logoip:n,scrysec:n,"firewall-gateway":n,myshopblocks:n,myshopify:n,shopitsite:n,"1kapp":n,appchizi:n,applinzi:n,sinaapp:n,vipsinaapp:n,streamlitapp:n,"try-snowplow":n,"playstation-cloud":n,myspreadshop:n,"w-corp-staticblitz":n,"w-credentialless-staticblitz":n,"w-staticblitz":n,"stackhero-network":n,stdlib:[0,{api:n}],strapiapp:[2,{media:n}],"streak-link":n,streaklinks:n,streakusercontent:n,"temp-dns":n,dsmynas:n,familyds:n,mytabit:n,taveusercontent:n,"tb-hosting":Te,reservd:n,thingdustdata:n,"townnews-staging":n,typeform:[0,{pro:n}],hk:n,it:n,"deus-canvas":n,vultrobjects:a,wafflecell:n,hotelwithflight:n,"reserve-online":n,cprapid:n,pleskns:n,remotewd:n,wiardweb:[0,{pages:n}],wixsite:n,wixstudio:n,messwithdns:n,"woltlab-demo":n,wpenginepowered:[2,{js:n}],xnbay:[2,{u2:n,"u2-local":n}],yolasite:n}],coop:e,cr:[1,{ac:e,co:e,ed:e,fi:e,go:e,or:e,sa:e}],cu:[1,{com:e,edu:e,gob:e,inf:e,nat:e,net:e,org:e}],cv:[1,{com:e,edu:e,id:e,int:e,net:e,nome:e,org:e,publ:e}],cw:be,cx:[1,{gov:e,cloudns:n,ath:n,info:n,assessments:n,calculators:n,funnels:n,paynow:n,quizzes:n,researched:n,tests:n}],cy:[1,{ac:e,biz:e,com:[1,{scaleforce:Me}],ekloges:e,gov:e,ltd:e,mil:e,net:e,org:e,press:e,pro:e,tm:e}],cz:[1,{gov:e,contentproxy9:[0,{rsc:n}],realm:n,e4:n,co:n,metacentrum:[0,{cloud:a,custom:n}],muni:[0,{cloud:[0,{flt:n,usr:n}]}]}],de:[1,{bplaced:n,square7:n,com:n,cosidns:ln,dnsupdater:n,"dynamisches-dns":n,"internet-dns":n,"l-o-g-i-n":n,ddnss:[2,{dyn:n,dyndns:n}],"dyn-ip24":n,dyndns1:n,"home-webserver":[2,{dyn:n}],"myhome-server":n,dnshome:n,fuettertdasnetz:n,isteingeek:n,istmein:n,lebtimnetz:n,leitungsen:n,traeumtgerade:n,frusky:a,goip:n,"xn--gnstigbestellen-zvb":n,günstigbestellen:n,"xn--gnstigliefern-wob":n,günstigliefern:n,"hs-heilbronn":[0,{it:[0,{pages:n,"pages-research":n}]}],"dyn-berlin":n,"in-berlin":n,"in-brb":n,"in-butter":n,"in-dsl":n,"in-vpn":n,iservschule:n,"mein-iserv":n,schuldock:n,schulplattform:n,schulserver:n,"test-iserv":n,keymachine:n,co:n,"git-repos":n,"lcube-server":n,"svn-repos":n,barsy:n,webspaceconfig:n,"123webseite":n,rub:n,"ruhr-uni-bochum":[2,{noc:[0,{io:n}]}],logoip:n,"firewall-gateway":n,"my-gateway":n,"my-router":n,spdns:n,my:n,speedpartner:[0,{customer:n}],myspreadshop:n,"taifun-dns":n,"12hp":n,"2ix":n,"4lima":n,"lima-city":n,"dd-dns":n,"dray-dns":n,draydns:n,"dyn-vpn":n,dynvpn:n,"mein-vigor":n,"my-vigor":n,"my-wan":n,"syno-ds":n,"synology-diskstation":n,"synology-ds":n,"virtual-user":n,virtualuser:n,"community-pro":n,diskussionsbereich:n,xenonconnect:a}],dj:e,dk:[1,{biz:n,co:n,firm:n,reg:n,store:n,"123hjemmeside":n,myspreadshop:n}],dm:un,do:[1,{art:e,com:e,edu:e,gob:e,gov:e,mil:e,net:e,org:e,sld:e,web:e}],dz:[1,{art:e,asso:e,com:e,edu:e,gov:e,net:e,org:e,pol:e,soc:e,tm:e}],ec:[1,{abg:e,adm:e,agron:e,arqt:e,art:e,bar:e,chef:e,com:e,cont:e,cpa:e,cue:e,dent:e,dgn:e,disco:e,doc:e,edu:e,eng:e,esm:e,fin:e,fot:e,gal:e,gob:e,gov:e,gye:e,ibr:e,info:e,k12:e,lat:e,loj:e,med:e,mil:e,mktg:e,mon:e,net:e,ntr:e,odont:e,org:e,pro:e,prof:e,psic:e,psiq:e,pub:e,rio:e,rrpp:e,sal:e,tech:e,tul:e,tur:e,uio:e,vet:e,xxx:e,base:n,official:n}],edu:[1,{rit:[0,{"git-pages":n}]}],ee:[1,{aip:e,com:e,edu:e,fie:e,gov:e,lib:e,med:e,org:e,pri:e,riik:e}],eg:[1,{ac:e,com:e,edu:e,eun:e,gov:e,info:e,me:e,mil:e,name:e,net:e,org:e,sci:e,sport:e,tv:e}],er:p,es:[1,{com:e,edu:e,gob:e,nom:e,org:e,"123miweb":n,myspreadshop:n}],et:[1,{biz:e,com:e,edu:e,gov:e,info:e,name:e,net:e,org:e}],eu:[1,{cloudns:n,prvw:n,dogado:[0,{jelastic:n}],barsy:n,spdns:n,nxa:a,directwp:n,transurl:a,diskstation:n}],fi:[1,{aland:e,dy:n,"xn--hkkinen-5wa":n,häkkinen:n,iki:n,cloudplatform:[0,{fi:n}],datacenter:[0,{demo:n,paas:n}],kapsi:n,"123kotisivu":n,myspreadshop:n}],fj:[1,{ac:e,biz:e,com:e,edu:e,gov:e,id:e,info:e,mil:e,name:e,net:e,org:e,pro:e}],fk:p,fm:[1,{com:e,edu:e,net:e,org:e,radio:n,user:a}],fo:e,fr:[1,{asso:e,com:e,gouv:e,nom:e,prd:e,tm:e,avoues:e,cci:e,greta:e,"huissier-justice":e,"en-root":n,"fbx-os":n,fbxos:n,"freebox-os":n,freeboxos:n,goupile:n,"123siteweb":n,"on-web":n,"chirurgiens-dentistes-en-france":n,dedibox:n,aeroport:n,avocat:n,chambagri:n,"chirurgiens-dentistes":n,"experts-comptables":n,medecin:n,notaires:n,pharmacien:n,port:n,veterinaire:n,myspreadshop:n,ynh:n}],ga:e,gb:e,gd:[1,{edu:e,gov:e}],ge:[1,{com:e,edu:e,gov:e,net:e,org:e,pvt:e,school:e}],gf:e,gg:[1,{co:e,net:e,org:e,ply:[0,{at:a,d6:n}],botdash:n,kaas:n,stackit:n,panel:[2,{daemon:n}]}],gh:[1,{biz:e,com:e,edu:e,gov:e,mil:e,net:e,org:e}],gi:[1,{com:e,edu:e,gov:e,ltd:e,mod:e,org:e}],gl:[1,{co:e,com:e,edu:e,net:e,org:e}],gm:e,gn:[1,{ac:e,com:e,edu:e,gov:e,net:e,org:e}],gov:e,gp:[1,{asso:e,com:e,edu:e,mobi:e,net:e,org:e}],gq:e,gr:[1,{com:e,edu:e,gov:e,net:e,org:e,barsy:n,simplesite:n}],gs:e,gt:[1,{com:e,edu:e,gob:e,ind:e,mil:e,net:e,org:e}],gu:[1,{com:e,edu:e,gov:e,guam:e,info:e,net:e,org:e,web:e}],gw:[1,{nx:n}],gy:un,hk:[1,{com:e,edu:e,gov:e,idv:e,net:e,org:e,"xn--ciqpn":e,个人:e,"xn--gmqw5a":e,個人:e,"xn--55qx5d":e,公司:e,"xn--mxtq1m":e,政府:e,"xn--lcvr32d":e,敎育:e,"xn--wcvs22d":e,教育:e,"xn--gmq050i":e,箇人:e,"xn--uc0atv":e,組織:e,"xn--uc0ay4a":e,組织:e,"xn--od0alg":e,網絡:e,"xn--zf0avx":e,網络:e,"xn--mk0axi":e,组織:e,"xn--tn0ag":e,组织:e,"xn--od0aq3b":e,网絡:e,"xn--io0a7i":e,网络:e,inc:n,ltd:n}],hm:e,hn:[1,{com:e,edu:e,gob:e,mil:e,net:e,org:e}],hr:[1,{com:e,from:e,iz:e,name:e,brendly:m}],ht:[1,{adult:e,art:e,asso:e,com:e,coop:e,edu:e,firm:e,gouv:e,info:e,med:e,net:e,org:e,perso:e,pol:e,pro:e,rel:e,shop:e,rt:n}],hu:[1,{2e3:e,agrar:e,bolt:e,casino:e,city:e,co:e,erotica:e,erotika:e,film:e,forum:e,games:e,hotel:e,info:e,ingatlan:e,jogasz:e,konyvelo:e,lakas:e,media:e,news:e,org:e,priv:e,reklam:e,sex:e,shop:e,sport:e,suli:e,szex:e,tm:e,tozsde:e,utazas:e,video:e}],id:[1,{ac:e,biz:e,co:e,desa:e,go:e,kop:e,mil:e,my:e,net:e,or:e,ponpes:e,sch:e,web:e,e:n,zone:n}],ie:[1,{gov:e,myspreadshop:n}],il:[1,{ac:e,co:[1,{ravpage:n,mytabit:n,tabitorder:n}],gov:e,idf:e,k12:e,muni:e,net:e,org:e}],"xn--4dbrk0ce":[1,{"xn--4dbgdty6c":e,"xn--5dbhl8d":e,"xn--8dbq2a":e,"xn--hebda8b":e}],ישראל:[1,{אקדמיה:e,ישוב:e,צהל:e,ממשל:e}],im:[1,{ac:e,co:[1,{ltd:e,plc:e}],com:e,net:e,org:e,tt:e,tv:e}],in:[1,{"5g":e,"6g":e,ac:e,ai:e,am:e,bank:e,bihar:e,biz:e,business:e,ca:e,cn:e,co:e,com:e,coop:e,cs:e,delhi:e,dr:e,edu:e,er:e,fin:e,firm:e,gen:e,gov:e,gujarat:e,ind:e,info:e,int:e,internet:e,io:e,me:e,mil:e,net:e,nic:e,org:e,pg:e,post:e,pro:e,res:e,travel:e,tv:e,uk:e,up:e,us:e,cloudns:n,barsy:n,web:n,supabase:n}],info:[1,{cloudns:n,"dynamic-dns":n,"barrel-of-knowledge":n,"barrell-of-knowledge":n,dyndns:n,"for-our":n,"groks-the":n,"groks-this":n,"here-for-more":n,knowsitall:n,selfip:n,webhop:n,barsy:n,mayfirst:n,mittwald:n,mittwaldserver:n,typo3server:n,dvrcam:n,ilovecollege:n,"no-ip":n,forumz:n,nsupdate:n,dnsupdate:n,"v-info":n}],int:[1,{eu:e}],io:[1,{2038:n,co:e,com:e,edu:e,gov:e,mil:e,net:e,nom:e,org:e,"on-acorn":a,myaddr:n,apigee:n,"b-data":n,beagleboard:n,bitbucket:n,bluebite:n,boxfuse:n,brave:s,browsersafetymark:n,bubble:se,bubbleapps:n,bigv:[0,{uk0:n}],cleverapps:n,cloudbeesusercontent:n,dappnode:[0,{dyndns:n}],darklang:n,definima:n,dedyn:n,icp0:pn,icp1:pn,qzz:n,"fh-muenster":n,shw:n,forgerock:[0,{id:n}],gitbook:n,github:n,gitlab:n,lolipop:n,"hasura-app":n,hostyhosting:n,hypernode:n,moonscale:a,beebyte:Ce,beebyteapp:[0,{sekd1:n}],jele:n,webthings:n,loginline:n,barsy:n,azurecontainer:a,ngrok:[2,{ap:n,au:n,eu:n,in:n,jp:n,sa:n,us:n}],nodeart:[0,{stage:n}],pantheonsite:n,pstmn:[2,{mock:n}],protonet:n,qcx:[2,{sys:a}],qoto:n,vaporcloud:n,myrdbx:n,"rb-hosting":Te,"on-k3s":a,"on-rio":a,readthedocs:n,resindevice:n,resinstaging:[0,{devices:n}],hzc:n,sandcats:n,scrypted:[0,{client:n}],"mo-siemens":n,lair:sn,stolos:a,musician:n,utwente:n,edugit:n,telebit:n,thingdust:[0,{dev:Ee,disrec:Ee,prod:mn,testing:Ee}],tickets:n,webflow:n,webflowtest:n,editorx:n,wixstudio:n,basicserver:n,virtualserver:n}],iq:o,ir:[1,{ac:e,co:e,gov:e,id:e,net:e,org:e,sch:e,"xn--mgba3a4f16a":e,ایران:e,"xn--mgba3a4fra":e,ايران:e,arvanedge:n,vistablog:n}],is:e,it:[1,{edu:e,gov:e,abr:e,abruzzo:e,"aosta-valley":e,aostavalley:e,bas:e,basilicata:e,cal:e,calabria:e,cam:e,campania:e,"emilia-romagna":e,emiliaromagna:e,emr:e,"friuli-v-giulia":e,"friuli-ve-giulia":e,"friuli-vegiulia":e,"friuli-venezia-giulia":e,"friuli-veneziagiulia":e,"friuli-vgiulia":e,"friuliv-giulia":e,"friulive-giulia":e,friulivegiulia:e,"friulivenezia-giulia":e,friuliveneziagiulia:e,friulivgiulia:e,fvg:e,laz:e,lazio:e,lig:e,liguria:e,lom:e,lombardia:e,lombardy:e,lucania:e,mar:e,marche:e,mol:e,molise:e,piedmont:e,piemonte:e,pmn:e,pug:e,puglia:e,sar:e,sardegna:e,sardinia:e,sic:e,sicilia:e,sicily:e,taa:e,tos:e,toscana:e,"trentin-sud-tirol":e,"xn--trentin-sd-tirol-rzb":e,"trentin-süd-tirol":e,"trentin-sudtirol":e,"xn--trentin-sdtirol-7vb":e,"trentin-südtirol":e,"trentin-sued-tirol":e,"trentin-suedtirol":e,trentino:e,"trentino-a-adige":e,"trentino-aadige":e,"trentino-alto-adige":e,"trentino-altoadige":e,"trentino-s-tirol":e,"trentino-stirol":e,"trentino-sud-tirol":e,"xn--trentino-sd-tirol-c3b":e,"trentino-süd-tirol":e,"trentino-sudtirol":e,"xn--trentino-sdtirol-szb":e,"trentino-südtirol":e,"trentino-sued-tirol":e,"trentino-suedtirol":e,"trentinoa-adige":e,trentinoaadige:e,"trentinoalto-adige":e,trentinoaltoadige:e,"trentinos-tirol":e,trentinostirol:e,"trentinosud-tirol":e,"xn--trentinosd-tirol-rzb":e,"trentinosüd-tirol":e,trentinosudtirol:e,"xn--trentinosdtirol-7vb":e,trentinosüdtirol:e,"trentinosued-tirol":e,trentinosuedtirol:e,"trentinsud-tirol":e,"xn--trentinsd-tirol-6vb":e,"trentinsüd-tirol":e,trentinsudtirol:e,"xn--trentinsdtirol-nsb":e,trentinsüdtirol:e,"trentinsued-tirol":e,trentinsuedtirol:e,tuscany:e,umb:e,umbria:e,"val-d-aosta":e,"val-daosta":e,"vald-aosta":e,valdaosta:e,"valle-aosta":e,"valle-d-aosta":e,"valle-daosta":e,valleaosta:e,"valled-aosta":e,valledaosta:e,"vallee-aoste":e,"xn--valle-aoste-ebb":e,"vallée-aoste":e,"vallee-d-aoste":e,"xn--valle-d-aoste-ehb":e,"vallée-d-aoste":e,valleeaoste:e,"xn--valleaoste-e7a":e,valléeaoste:e,valleedaoste:e,"xn--valledaoste-ebb":e,valléedaoste:e,vao:e,vda:e,ven:e,veneto:e,ag:e,agrigento:e,al:e,alessandria:e,"alto-adige":e,altoadige:e,an:e,ancona:e,"andria-barletta-trani":e,"andria-trani-barletta":e,andriabarlettatrani:e,andriatranibarletta:e,ao:e,aosta:e,aoste:e,ap:e,aq:e,aquila:e,ar:e,arezzo:e,"ascoli-piceno":e,ascolipiceno:e,asti:e,at:e,av:e,avellino:e,ba:e,balsan:e,"balsan-sudtirol":e,"xn--balsan-sdtirol-nsb":e,"balsan-südtirol":e,"balsan-suedtirol":e,bari:e,"barletta-trani-andria":e,barlettatraniandria:e,belluno:e,benevento:e,bergamo:e,bg:e,bi:e,biella:e,bl:e,bn:e,bo:e,bologna:e,bolzano:e,"bolzano-altoadige":e,bozen:e,"bozen-sudtirol":e,"xn--bozen-sdtirol-2ob":e,"bozen-südtirol":e,"bozen-suedtirol":e,br:e,brescia:e,brindisi:e,bs:e,bt:e,bulsan:e,"bulsan-sudtirol":e,"xn--bulsan-sdtirol-nsb":e,"bulsan-südtirol":e,"bulsan-suedtirol":e,bz:e,ca:e,cagliari:e,caltanissetta:e,"campidano-medio":e,campidanomedio:e,campobasso:e,"carbonia-iglesias":e,carboniaiglesias:e,"carrara-massa":e,carraramassa:e,caserta:e,catania:e,catanzaro:e,cb:e,ce:e,"cesena-forli":e,"xn--cesena-forl-mcb":e,"cesena-forlì":e,cesenaforli:e,"xn--cesenaforl-i8a":e,cesenaforlì:e,ch:e,chieti:e,ci:e,cl:e,cn:e,co:e,como:e,cosenza:e,cr:e,cremona:e,crotone:e,cs:e,ct:e,cuneo:e,cz:e,"dell-ogliastra":e,dellogliastra:e,en:e,enna:e,fc:e,fe:e,fermo:e,ferrara:e,fg:e,fi:e,firenze:e,florence:e,fm:e,foggia:e,"forli-cesena":e,"xn--forl-cesena-fcb":e,"forlì-cesena":e,forlicesena:e,"xn--forlcesena-c8a":e,forlìcesena:e,fr:e,frosinone:e,ge:e,genoa:e,genova:e,go:e,gorizia:e,gr:e,grosseto:e,"iglesias-carbonia":e,iglesiascarbonia:e,im:e,imperia:e,is:e,isernia:e,kr:e,"la-spezia":e,laquila:e,laspezia:e,latina:e,lc:e,le:e,lecce:e,lecco:e,li:e,livorno:e,lo:e,lodi:e,lt:e,lu:e,lucca:e,macerata:e,mantova:e,"massa-carrara":e,massacarrara:e,matera:e,mb:e,mc:e,me:e,"medio-campidano":e,mediocampidano:e,messina:e,mi:e,milan:e,milano:e,mn:e,mo:e,modena:e,monza:e,"monza-brianza":e,"monza-e-della-brianza":e,monzabrianza:e,monzaebrianza:e,monzaedellabrianza:e,ms:e,mt:e,na:e,naples:e,napoli:e,no:e,novara:e,nu:e,nuoro:e,og:e,ogliastra:e,"olbia-tempio":e,olbiatempio:e,or:e,oristano:e,ot:e,pa:e,padova:e,padua:e,palermo:e,parma:e,pavia:e,pc:e,pd:e,pe:e,perugia:e,"pesaro-urbino":e,pesarourbino:e,pescara:e,pg:e,pi:e,piacenza:e,pisa:e,pistoia:e,pn:e,po:e,pordenone:e,potenza:e,pr:e,prato:e,pt:e,pu:e,pv:e,pz:e,ra:e,ragusa:e,ravenna:e,rc:e,re:e,"reggio-calabria":e,"reggio-emilia":e,reggiocalabria:e,reggioemilia:e,rg:e,ri:e,rieti:e,rimini:e,rm:e,rn:e,ro:e,roma:e,rome:e,rovigo:e,sa:e,salerno:e,sassari:e,savona:e,si:e,siena:e,siracusa:e,so:e,sondrio:e,sp:e,sr:e,ss:e,"xn--sdtirol-n2a":e,südtirol:e,suedtirol:e,sv:e,ta:e,taranto:e,te:e,"tempio-olbia":e,tempioolbia:e,teramo:e,terni:e,tn:e,to:e,torino:e,tp:e,tr:e,"trani-andria-barletta":e,"trani-barletta-andria":e,traniandriabarletta:e,tranibarlettaandria:e,trapani:e,trento:e,treviso:e,trieste:e,ts:e,turin:e,tv:e,ud:e,udine:e,"urbino-pesaro":e,urbinopesaro:e,va:e,varese:e,vb:e,vc:e,ve:e,venezia:e,venice:e,verbania:e,vercelli:e,verona:e,vi:e,"vibo-valentia":e,vibovalentia:e,vicenza:e,viterbo:e,vr:e,vs:e,vt:e,vv:e,"12chars":n,ibxos:n,iliadboxos:n,neen:[0,{jc:n}],"123homepage":n,"16-b":n,"32-b":n,"64-b":n,myspreadshop:n,syncloud:n}],je:[1,{co:e,net:e,org:e,of:n}],jm:p,jo:[1,{agri:e,ai:e,com:e,edu:e,eng:e,fm:e,gov:e,mil:e,net:e,org:e,per:e,phd:e,sch:e,tv:e}],jobs:e,jp:[1,{ac:e,ad:e,co:e,ed:e,go:e,gr:e,lg:e,ne:[1,{aseinet:gn,gehirn:n,ivory:n,"mail-box":n,mints:n,mokuren:n,opal:n,sakura:n,sumomo:n,topaz:n}],or:e,aichi:[1,{aisai:e,ama:e,anjo:e,asuke:e,chiryu:e,chita:e,fuso:e,gamagori:e,handa:e,hazu:e,hekinan:e,higashiura:e,ichinomiya:e,inazawa:e,inuyama:e,isshiki:e,iwakura:e,kanie:e,kariya:e,kasugai:e,kira:e,kiyosu:e,komaki:e,konan:e,kota:e,mihama:e,miyoshi:e,nishio:e,nisshin:e,obu:e,oguchi:e,oharu:e,okazaki:e,owariasahi:e,seto:e,shikatsu:e,shinshiro:e,shitara:e,tahara:e,takahama:e,tobishima:e,toei:e,togo:e,tokai:e,tokoname:e,toyoake:e,toyohashi:e,toyokawa:e,toyone:e,toyota:e,tsushima:e,yatomi:e}],akita:[1,{akita:e,daisen:e,fujisato:e,gojome:e,hachirogata:e,happou:e,higashinaruse:e,honjo:e,honjyo:e,ikawa:e,kamikoani:e,kamioka:e,katagami:e,kazuno:e,kitaakita:e,kosaka:e,kyowa:e,misato:e,mitane:e,moriyoshi:e,nikaho:e,noshiro:e,odate:e,oga:e,ogata:e,semboku:e,yokote:e,yurihonjo:e}],aomori:[1,{aomori:e,gonohe:e,hachinohe:e,hashikami:e,hiranai:e,hirosaki:e,itayanagi:e,kuroishi:e,misawa:e,mutsu:e,nakadomari:e,noheji:e,oirase:e,owani:e,rokunohe:e,sannohe:e,shichinohe:e,shingo:e,takko:e,towada:e,tsugaru:e,tsuruta:e}],chiba:[1,{abiko:e,asahi:e,chonan:e,chosei:e,choshi:e,chuo:e,funabashi:e,futtsu:e,hanamigawa:e,ichihara:e,ichikawa:e,ichinomiya:e,inzai:e,isumi:e,kamagaya:e,kamogawa:e,kashiwa:e,katori:e,katsuura:e,kimitsu:e,kisarazu:e,kozaki:e,kujukuri:e,kyonan:e,matsudo:e,midori:e,mihama:e,minamiboso:e,mobara:e,mutsuzawa:e,nagara:e,nagareyama:e,narashino:e,narita:e,noda:e,oamishirasato:e,omigawa:e,onjuku:e,otaki:e,sakae:e,sakura:e,shimofusa:e,shirako:e,shiroi:e,shisui:e,sodegaura:e,sosa:e,tako:e,tateyama:e,togane:e,tohnosho:e,tomisato:e,urayasu:e,yachimata:e,yachiyo:e,yokaichiba:e,yokoshibahikari:e,yotsukaido:e}],ehime:[1,{ainan:e,honai:e,ikata:e,imabari:e,iyo:e,kamijima:e,kihoku:e,kumakogen:e,masaki:e,matsuno:e,matsuyama:e,namikata:e,niihama:e,ozu:e,saijo:e,seiyo:e,shikokuchuo:e,tobe:e,toon:e,uchiko:e,uwajima:e,yawatahama:e}],fukui:[1,{echizen:e,eiheiji:e,fukui:e,ikeda:e,katsuyama:e,mihama:e,minamiechizen:e,obama:e,ohi:e,ono:e,sabae:e,sakai:e,takahama:e,tsuruga:e,wakasa:e}],fukuoka:[1,{ashiya:e,buzen:e,chikugo:e,chikuho:e,chikujo:e,chikushino:e,chikuzen:e,chuo:e,dazaifu:e,fukuchi:e,hakata:e,higashi:e,hirokawa:e,hisayama:e,iizuka:e,inatsuki:e,kaho:e,kasuga:e,kasuya:e,kawara:e,keisen:e,koga:e,kurate:e,kurogi:e,kurume:e,minami:e,miyako:e,miyama:e,miyawaka:e,mizumaki:e,munakata:e,nakagawa:e,nakama:e,nishi:e,nogata:e,ogori:e,okagaki:e,okawa:e,oki:e,omuta:e,onga:e,onojo:e,oto:e,saigawa:e,sasaguri:e,shingu:e,shinyoshitomi:e,shonai:e,soeda:e,sue:e,tachiarai:e,tagawa:e,takata:e,toho:e,toyotsu:e,tsuiki:e,ukiha:e,umi:e,usui:e,yamada:e,yame:e,yanagawa:e,yukuhashi:e}],fukushima:[1,{aizubange:e,aizumisato:e,aizuwakamatsu:e,asakawa:e,bandai:e,date:e,fukushima:e,furudono:e,futaba:e,hanawa:e,higashi:e,hirata:e,hirono:e,iitate:e,inawashiro:e,ishikawa:e,iwaki:e,izumizaki:e,kagamiishi:e,kaneyama:e,kawamata:e,kitakata:e,kitashiobara:e,koori:e,koriyama:e,kunimi:e,miharu:e,mishima:e,namie:e,nango:e,nishiaizu:e,nishigo:e,okuma:e,omotego:e,ono:e,otama:e,samegawa:e,shimogo:e,shirakawa:e,showa:e,soma:e,sukagawa:e,taishin:e,tamakawa:e,tanagura:e,tenei:e,yabuki:e,yamato:e,yamatsuri:e,yanaizu:e,yugawa:e}],gifu:[1,{anpachi:e,ena:e,gifu:e,ginan:e,godo:e,gujo:e,hashima:e,hichiso:e,hida:e,higashishirakawa:e,ibigawa:e,ikeda:e,kakamigahara:e,kani:e,kasahara:e,kasamatsu:e,kawaue:e,kitagata:e,mino:e,minokamo:e,mitake:e,mizunami:e,motosu:e,nakatsugawa:e,ogaki:e,sakahogi:e,seki:e,sekigahara:e,shirakawa:e,tajimi:e,takayama:e,tarui:e,toki:e,tomika:e,wanouchi:e,yamagata:e,yaotsu:e,yoro:e}],gunma:[1,{annaka:e,chiyoda:e,fujioka:e,higashiagatsuma:e,isesaki:e,itakura:e,kanna:e,kanra:e,katashina:e,kawaba:e,kiryu:e,kusatsu:e,maebashi:e,meiwa:e,midori:e,minakami:e,naganohara:e,nakanojo:e,nanmoku:e,numata:e,oizumi:e,ora:e,ota:e,shibukawa:e,shimonita:e,shinto:e,showa:e,takasaki:e,takayama:e,tamamura:e,tatebayashi:e,tomioka:e,tsukiyono:e,tsumagoi:e,ueno:e,yoshioka:e}],hiroshima:[1,{asaminami:e,daiwa:e,etajima:e,fuchu:e,fukuyama:e,hatsukaichi:e,higashihiroshima:e,hongo:e,jinsekikogen:e,kaita:e,kui:e,kumano:e,kure:e,mihara:e,miyoshi:e,naka:e,onomichi:e,osakikamijima:e,otake:e,saka:e,sera:e,seranishi:e,shinichi:e,shobara:e,takehara:e}],hokkaido:[1,{abashiri:e,abira:e,aibetsu:e,akabira:e,akkeshi:e,asahikawa:e,ashibetsu:e,ashoro:e,assabu:e,atsuma:e,bibai:e,biei:e,bifuka:e,bihoro:e,biratori:e,chippubetsu:e,chitose:e,date:e,ebetsu:e,embetsu:e,eniwa:e,erimo:e,esan:e,esashi:e,fukagawa:e,fukushima:e,furano:e,furubira:e,haboro:e,hakodate:e,hamatonbetsu:e,hidaka:e,higashikagura:e,higashikawa:e,hiroo:e,hokuryu:e,hokuto:e,honbetsu:e,horokanai:e,horonobe:e,ikeda:e,imakane:e,ishikari:e,iwamizawa:e,iwanai:e,kamifurano:e,kamikawa:e,kamishihoro:e,kamisunagawa:e,kamoenai:e,kayabe:e,kembuchi:e,kikonai:e,kimobetsu:e,kitahiroshima:e,kitami:e,kiyosato:e,koshimizu:e,kunneppu:e,kuriyama:e,kuromatsunai:e,kushiro:e,kutchan:e,kyowa:e,mashike:e,matsumae:e,mikasa:e,minamifurano:e,mombetsu:e,moseushi:e,mukawa:e,muroran:e,naie:e,nakagawa:e,nakasatsunai:e,nakatombetsu:e,nanae:e,nanporo:e,nayoro:e,nemuro:e,niikappu:e,niki:e,nishiokoppe:e,noboribetsu:e,numata:e,obihiro:e,obira:e,oketo:e,okoppe:e,otaru:e,otobe:e,otofuke:e,otoineppu:e,oumu:e,ozora:e,pippu:e,rankoshi:e,rebun:e,rikubetsu:e,rishiri:e,rishirifuji:e,saroma:e,sarufutsu:e,shakotan:e,shari:e,shibecha:e,shibetsu:e,shikabe:e,shikaoi:e,shimamaki:e,shimizu:e,shimokawa:e,shinshinotsu:e,shintoku:e,shiranuka:e,shiraoi:e,shiriuchi:e,sobetsu:e,sunagawa:e,taiki:e,takasu:e,takikawa:e,takinoue:e,teshikaga:e,tobetsu:e,tohma:e,tomakomai:e,tomari:e,toya:e,toyako:e,toyotomi:e,toyoura:e,tsubetsu:e,tsukigata:e,urakawa:e,urausu:e,uryu:e,utashinai:e,wakkanai:e,wassamu:e,yakumo:e,yoichi:e}],hyogo:[1,{aioi:e,akashi:e,ako:e,amagasaki:e,aogaki:e,asago:e,ashiya:e,awaji:e,fukusaki:e,goshiki:e,harima:e,himeji:e,ichikawa:e,inagawa:e,itami:e,kakogawa:e,kamigori:e,kamikawa:e,kasai:e,kasuga:e,kawanishi:e,miki:e,minamiawaji:e,nishinomiya:e,nishiwaki:e,ono:e,sanda:e,sannan:e,sasayama:e,sayo:e,shingu:e,shinonsen:e,shiso:e,sumoto:e,taishi:e,taka:e,takarazuka:e,takasago:e,takino:e,tamba:e,tatsuno:e,toyooka:e,yabu:e,yashiro:e,yoka:e,yokawa:e}],ibaraki:[1,{ami:e,asahi:e,bando:e,chikusei:e,daigo:e,fujishiro:e,hitachi:e,hitachinaka:e,hitachiomiya:e,hitachiota:e,ibaraki:e,ina:e,inashiki:e,itako:e,iwama:e,joso:e,kamisu:e,kasama:e,kashima:e,kasumigaura:e,koga:e,miho:e,mito:e,moriya:e,naka:e,namegata:e,oarai:e,ogawa:e,omitama:e,ryugasaki:e,sakai:e,sakuragawa:e,shimodate:e,shimotsuma:e,shirosato:e,sowa:e,suifu:e,takahagi:e,tamatsukuri:e,tokai:e,tomobe:e,tone:e,toride:e,tsuchiura:e,tsukuba:e,uchihara:e,ushiku:e,yachiyo:e,yamagata:e,yawara:e,yuki:e}],ishikawa:[1,{anamizu:e,hakui:e,hakusan:e,kaga:e,kahoku:e,kanazawa:e,kawakita:e,komatsu:e,nakanoto:e,nanao:e,nomi:e,nonoichi:e,noto:e,shika:e,suzu:e,tsubata:e,tsurugi:e,uchinada:e,wajima:e}],iwate:[1,{fudai:e,fujisawa:e,hanamaki:e,hiraizumi:e,hirono:e,ichinohe:e,ichinoseki:e,iwaizumi:e,iwate:e,joboji:e,kamaishi:e,kanegasaki:e,karumai:e,kawai:e,kitakami:e,kuji:e,kunohe:e,kuzumaki:e,miyako:e,mizusawa:e,morioka:e,ninohe:e,noda:e,ofunato:e,oshu:e,otsuchi:e,rikuzentakata:e,shiwa:e,shizukuishi:e,sumita:e,tanohata:e,tono:e,yahaba:e,yamada:e}],kagawa:[1,{ayagawa:e,higashikagawa:e,kanonji:e,kotohira:e,manno:e,marugame:e,mitoyo:e,naoshima:e,sanuki:e,tadotsu:e,takamatsu:e,tonosho:e,uchinomi:e,utazu:e,zentsuji:e}],kagoshima:[1,{akune:e,amami:e,hioki:e,isa:e,isen:e,izumi:e,kagoshima:e,kanoya:e,kawanabe:e,kinko:e,kouyama:e,makurazaki:e,matsumoto:e,minamitane:e,nakatane:e,nishinoomote:e,satsumasendai:e,soo:e,tarumizu:e,yusui:e}],kanagawa:[1,{aikawa:e,atsugi:e,ayase:e,chigasaki:e,ebina:e,fujisawa:e,hadano:e,hakone:e,hiratsuka:e,isehara:e,kaisei:e,kamakura:e,kiyokawa:e,matsuda:e,minamiashigara:e,miura:e,nakai:e,ninomiya:e,odawara:e,oi:e,oiso:e,sagamihara:e,samukawa:e,tsukui:e,yamakita:e,yamato:e,yokosuka:e,yugawara:e,zama:e,zushi:e}],kochi:[1,{aki:e,geisei:e,hidaka:e,higashitsuno:e,ino:e,kagami:e,kami:e,kitagawa:e,kochi:e,mihara:e,motoyama:e,muroto:e,nahari:e,nakamura:e,nankoku:e,nishitosa:e,niyodogawa:e,ochi:e,okawa:e,otoyo:e,otsuki:e,sakawa:e,sukumo:e,susaki:e,tosa:e,tosashimizu:e,toyo:e,tsuno:e,umaji:e,yasuda:e,yusuhara:e}],kumamoto:[1,{amakusa:e,arao:e,aso:e,choyo:e,gyokuto:e,kamiamakusa:e,kikuchi:e,kumamoto:e,mashiki:e,mifune:e,minamata:e,minamioguni:e,nagasu:e,nishihara:e,oguni:e,ozu:e,sumoto:e,takamori:e,uki:e,uto:e,yamaga:e,yamato:e,yatsushiro:e}],kyoto:[1,{ayabe:e,fukuchiyama:e,higashiyama:e,ide:e,ine:e,joyo:e,kameoka:e,kamo:e,kita:e,kizu:e,kumiyama:e,kyotamba:e,kyotanabe:e,kyotango:e,maizuru:e,minami:e,minamiyamashiro:e,miyazu:e,muko:e,nagaokakyo:e,nakagyo:e,nantan:e,oyamazaki:e,sakyo:e,seika:e,tanabe:e,uji:e,ujitawara:e,wazuka:e,yamashina:e,yawata:e}],mie:[1,{asahi:e,inabe:e,ise:e,kameyama:e,kawagoe:e,kiho:e,kisosaki:e,kiwa:e,komono:e,kumano:e,kuwana:e,matsusaka:e,meiwa:e,mihama:e,minamiise:e,misugi:e,miyama:e,nabari:e,shima:e,suzuka:e,tado:e,taiki:e,taki:e,tamaki:e,toba:e,tsu:e,udono:e,ureshino:e,watarai:e,yokkaichi:e}],miyagi:[1,{furukawa:e,higashimatsushima:e,ishinomaki:e,iwanuma:e,kakuda:e,kami:e,kawasaki:e,marumori:e,matsushima:e,minamisanriku:e,misato:e,murata:e,natori:e,ogawara:e,ohira:e,onagawa:e,osaki:e,rifu:e,semine:e,shibata:e,shichikashuku:e,shikama:e,shiogama:e,shiroishi:e,tagajo:e,taiwa:e,tome:e,tomiya:e,wakuya:e,watari:e,yamamoto:e,zao:e}],miyazaki:[1,{aya:e,ebino:e,gokase:e,hyuga:e,kadogawa:e,kawaminami:e,kijo:e,kitagawa:e,kitakata:e,kitaura:e,kobayashi:e,kunitomi:e,kushima:e,mimata:e,miyakonojo:e,miyazaki:e,morotsuka:e,nichinan:e,nishimera:e,nobeoka:e,saito:e,shiiba:e,shintomi:e,takaharu:e,takanabe:e,takazaki:e,tsuno:e}],nagano:[1,{achi:e,agematsu:e,anan:e,aoki:e,asahi:e,azumino:e,chikuhoku:e,chikuma:e,chino:e,fujimi:e,hakuba:e,hara:e,hiraya:e,iida:e,iijima:e,iiyama:e,iizuna:e,ikeda:e,ikusaka:e,ina:e,karuizawa:e,kawakami:e,kiso:e,kisofukushima:e,kitaaiki:e,komagane:e,komoro:e,matsukawa:e,matsumoto:e,miasa:e,minamiaiki:e,minamimaki:e,minamiminowa:e,minowa:e,miyada:e,miyota:e,mochizuki:e,nagano:e,nagawa:e,nagiso:e,nakagawa:e,nakano:e,nozawaonsen:e,obuse:e,ogawa:e,okaya:e,omachi:e,omi:e,ookuwa:e,ooshika:e,otaki:e,otari:e,sakae:e,sakaki:e,saku:e,sakuho:e,shimosuwa:e,shinanomachi:e,shiojiri:e,suwa:e,suzaka:e,takagi:e,takamori:e,takayama:e,tateshina:e,tatsuno:e,togakushi:e,togura:e,tomi:e,ueda:e,wada:e,yamagata:e,yamanouchi:e,yasaka:e,yasuoka:e}],nagasaki:[1,{chijiwa:e,futsu:e,goto:e,hasami:e,hirado:e,iki:e,isahaya:e,kawatana:e,kuchinotsu:e,matsuura:e,nagasaki:e,obama:e,omura:e,oseto:e,saikai:e,sasebo:e,seihi:e,shimabara:e,shinkamigoto:e,togitsu:e,tsushima:e,unzen:e}],nara:[1,{ando:e,gose:e,heguri:e,higashiyoshino:e,ikaruga:e,ikoma:e,kamikitayama:e,kanmaki:e,kashiba:e,kashihara:e,katsuragi:e,kawai:e,kawakami:e,kawanishi:e,koryo:e,kurotaki:e,mitsue:e,miyake:e,nara:e,nosegawa:e,oji:e,ouda:e,oyodo:e,sakurai:e,sango:e,shimoichi:e,shimokitayama:e,shinjo:e,soni:e,takatori:e,tawaramoto:e,tenkawa:e,tenri:e,uda:e,yamatokoriyama:e,yamatotakada:e,yamazoe:e,yoshino:e}],niigata:[1,{aga:e,agano:e,gosen:e,itoigawa:e,izumozaki:e,joetsu:e,kamo:e,kariwa:e,kashiwazaki:e,minamiuonuma:e,mitsuke:e,muika:e,murakami:e,myoko:e,nagaoka:e,niigata:e,ojiya:e,omi:e,sado:e,sanjo:e,seiro:e,seirou:e,sekikawa:e,shibata:e,tagami:e,tainai:e,tochio:e,tokamachi:e,tsubame:e,tsunan:e,uonuma:e,yahiko:e,yoita:e,yuzawa:e}],oita:[1,{beppu:e,bungoono:e,bungotakada:e,hasama:e,hiji:e,himeshima:e,hita:e,kamitsue:e,kokonoe:e,kuju:e,kunisaki:e,kusu:e,oita:e,saiki:e,taketa:e,tsukumi:e,usa:e,usuki:e,yufu:e}],okayama:[1,{akaiwa:e,asakuchi:e,bizen:e,hayashima:e,ibara:e,kagamino:e,kasaoka:e,kibichuo:e,kumenan:e,kurashiki:e,maniwa:e,misaki:e,nagi:e,niimi:e,nishiawakura:e,okayama:e,satosho:e,setouchi:e,shinjo:e,shoo:e,soja:e,takahashi:e,tamano:e,tsuyama:e,wake:e,yakage:e}],okinawa:[1,{aguni:e,ginowan:e,ginoza:e,gushikami:e,haebaru:e,higashi:e,hirara:e,iheya:e,ishigaki:e,ishikawa:e,itoman:e,izena:e,kadena:e,kin:e,kitadaito:e,kitanakagusuku:e,kumejima:e,kunigami:e,minamidaito:e,motobu:e,nago:e,naha:e,nakagusuku:e,nakijin:e,nanjo:e,nishihara:e,ogimi:e,okinawa:e,onna:e,shimoji:e,taketomi:e,tarama:e,tokashiki:e,tomigusuku:e,tonaki:e,urasoe:e,uruma:e,yaese:e,yomitan:e,yonabaru:e,yonaguni:e,zamami:e}],osaka:[1,{abeno:e,chihayaakasaka:e,chuo:e,daito:e,fujiidera:e,habikino:e,hannan:e,higashiosaka:e,higashisumiyoshi:e,higashiyodogawa:e,hirakata:e,ibaraki:e,ikeda:e,izumi:e,izumiotsu:e,izumisano:e,kadoma:e,kaizuka:e,kanan:e,kashiwara:e,katano:e,kawachinagano:e,kishiwada:e,kita:e,kumatori:e,matsubara:e,minato:e,minoh:e,misaki:e,moriguchi:e,neyagawa:e,nishi:e,nose:e,osakasayama:e,sakai:e,sayama:e,sennan:e,settsu:e,shijonawate:e,shimamoto:e,suita:e,tadaoka:e,taishi:e,tajiri:e,takaishi:e,takatsuki:e,tondabayashi:e,toyonaka:e,toyono:e,yao:e}],saga:[1,{ariake:e,arita:e,fukudomi:e,genkai:e,hamatama:e,hizen:e,imari:e,kamimine:e,kanzaki:e,karatsu:e,kashima:e,kitagata:e,kitahata:e,kiyama:e,kouhoku:e,kyuragi:e,nishiarita:e,ogi:e,omachi:e,ouchi:e,saga:e,shiroishi:e,taku:e,tara:e,tosu:e,yoshinogari:e}],saitama:[1,{arakawa:e,asaka:e,chichibu:e,fujimi:e,fujimino:e,fukaya:e,hanno:e,hanyu:e,hasuda:e,hatogaya:e,hatoyama:e,hidaka:e,higashichichibu:e,higashimatsuyama:e,honjo:e,ina:e,iruma:e,iwatsuki:e,kamiizumi:e,kamikawa:e,kamisato:e,kasukabe:e,kawagoe:e,kawaguchi:e,kawajima:e,kazo:e,kitamoto:e,koshigaya:e,kounosu:e,kuki:e,kumagaya:e,matsubushi:e,minano:e,misato:e,miyashiro:e,miyoshi:e,moroyama:e,nagatoro:e,namegawa:e,niiza:e,ogano:e,ogawa:e,ogose:e,okegawa:e,omiya:e,otaki:e,ranzan:e,ryokami:e,saitama:e,sakado:e,satte:e,sayama:e,shiki:e,shiraoka:e,soka:e,sugito:e,toda:e,tokigawa:e,tokorozawa:e,tsurugashima:e,urawa:e,warabi:e,yashio:e,yokoze:e,yono:e,yorii:e,yoshida:e,yoshikawa:e,yoshimi:e}],shiga:[1,{aisho:e,gamo:e,higashiomi:e,hikone:e,koka:e,konan:e,kosei:e,koto:e,kusatsu:e,maibara:e,moriyama:e,nagahama:e,nishiazai:e,notogawa:e,omihachiman:e,otsu:e,ritto:e,ryuoh:e,takashima:e,takatsuki:e,torahime:e,toyosato:e,yasu:e}],shimane:[1,{akagi:e,ama:e,gotsu:e,hamada:e,higashiizumo:e,hikawa:e,hikimi:e,izumo:e,kakinoki:e,masuda:e,matsue:e,misato:e,nishinoshima:e,ohda:e,okinoshima:e,okuizumo:e,shimane:e,tamayu:e,tsuwano:e,unnan:e,yakumo:e,yasugi:e,yatsuka:e}],shizuoka:[1,{arai:e,atami:e,fuji:e,fujieda:e,fujikawa:e,fujinomiya:e,fukuroi:e,gotemba:e,haibara:e,hamamatsu:e,higashiizu:e,ito:e,iwata:e,izu:e,izunokuni:e,kakegawa:e,kannami:e,kawanehon:e,kawazu:e,kikugawa:e,kosai:e,makinohara:e,matsuzaki:e,minamiizu:e,mishima:e,morimachi:e,nishiizu:e,numazu:e,omaezaki:e,shimada:e,shimizu:e,shimoda:e,shizuoka:e,susono:e,yaizu:e,yoshida:e}],tochigi:[1,{ashikaga:e,bato:e,haga:e,ichikai:e,iwafune:e,kaminokawa:e,kanuma:e,karasuyama:e,kuroiso:e,mashiko:e,mibu:e,moka:e,motegi:e,nasu:e,nasushiobara:e,nikko:e,nishikata:e,nogi:e,ohira:e,ohtawara:e,oyama:e,sakura:e,sano:e,shimotsuke:e,shioya:e,takanezawa:e,tochigi:e,tsuga:e,ujiie:e,utsunomiya:e,yaita:e}],tokushima:[1,{aizumi:e,anan:e,ichiba:e,itano:e,kainan:e,komatsushima:e,matsushige:e,mima:e,minami:e,miyoshi:e,mugi:e,nakagawa:e,naruto:e,sanagochi:e,shishikui:e,tokushima:e,wajiki:e}],tokyo:[1,{adachi:e,akiruno:e,akishima:e,aogashima:e,arakawa:e,bunkyo:e,chiyoda:e,chofu:e,chuo:e,edogawa:e,fuchu:e,fussa:e,hachijo:e,hachioji:e,hamura:e,higashikurume:e,higashimurayama:e,higashiyamato:e,hino:e,hinode:e,hinohara:e,inagi:e,itabashi:e,katsushika:e,kita:e,kiyose:e,kodaira:e,koganei:e,kokubunji:e,komae:e,koto:e,kouzushima:e,kunitachi:e,machida:e,meguro:e,minato:e,mitaka:e,mizuho:e,musashimurayama:e,musashino:e,nakano:e,nerima:e,ogasawara:e,okutama:e,ome:e,oshima:e,ota:e,setagaya:e,shibuya:e,shinagawa:e,shinjuku:e,suginami:e,sumida:e,tachikawa:e,taito:e,tama:e,toshima:e}],tottori:[1,{chizu:e,hino:e,kawahara:e,koge:e,kotoura:e,misasa:e,nanbu:e,nichinan:e,sakaiminato:e,tottori:e,wakasa:e,yazu:e,yonago:e}],toyama:[1,{asahi:e,fuchu:e,fukumitsu:e,funahashi:e,himi:e,imizu:e,inami:e,johana:e,kamiichi:e,kurobe:e,nakaniikawa:e,namerikawa:e,nanto:e,nyuzen:e,oyabe:e,taira:e,takaoka:e,tateyama:e,toga:e,tonami:e,toyama:e,unazuki:e,uozu:e,yamada:e}],wakayama:[1,{arida:e,aridagawa:e,gobo:e,hashimoto:e,hidaka:e,hirogawa:e,inami:e,iwade:e,kainan:e,kamitonda:e,katsuragi:e,kimino:e,kinokawa:e,kitayama:e,koya:e,koza:e,kozagawa:e,kudoyama:e,kushimoto:e,mihama:e,misato:e,nachikatsuura:e,shingu:e,shirahama:e,taiji:e,tanabe:e,wakayama:e,yuasa:e,yura:e}],yamagata:[1,{asahi:e,funagata:e,higashine:e,iide:e,kahoku:e,kaminoyama:e,kaneyama:e,kawanishi:e,mamurogawa:e,mikawa:e,murayama:e,nagai:e,nakayama:e,nanyo:e,nishikawa:e,obanazawa:e,oe:e,oguni:e,ohkura:e,oishida:e,sagae:e,sakata:e,sakegawa:e,shinjo:e,shirataka:e,shonai:e,takahata:e,tendo:e,tozawa:e,tsuruoka:e,yamagata:e,yamanobe:e,yonezawa:e,yuza:e}],yamaguchi:[1,{abu:e,hagi:e,hikari:e,hofu:e,iwakuni:e,kudamatsu:e,mitou:e,nagato:e,oshima:e,shimonoseki:e,shunan:e,tabuse:e,tokuyama:e,toyota:e,ube:e,yuu:e}],yamanashi:[1,{chuo:e,doshi:e,fuefuki:e,fujikawa:e,fujikawaguchiko:e,fujiyoshida:e,hayakawa:e,hokuto:e,ichikawamisato:e,kai:e,kofu:e,koshu:e,kosuge:e,"minami-alps":e,minobu:e,nakamichi:e,nanbu:e,narusawa:e,nirasaki:e,nishikatsura:e,oshino:e,otsuki:e,showa:e,tabayama:e,tsuru:e,uenohara:e,yamanakako:e,yamanashi:e}],"xn--ehqz56n":e,三重:e,"xn--1lqs03n":e,京都:e,"xn--qqqt11m":e,佐賀:e,"xn--f6qx53a":e,兵庫:e,"xn--djrs72d6uy":e,北海道:e,"xn--mkru45i":e,千葉:e,"xn--0trq7p7nn":e,和歌山:e,"xn--5js045d":e,埼玉:e,"xn--kbrq7o":e,大分:e,"xn--pssu33l":e,大阪:e,"xn--ntsq17g":e,奈良:e,"xn--uisz3g":e,宮城:e,"xn--6btw5a":e,宮崎:e,"xn--1ctwo":e,富山:e,"xn--6orx2r":e,山口:e,"xn--rht61e":e,山形:e,"xn--rht27z":e,山梨:e,"xn--nit225k":e,岐阜:e,"xn--rht3d":e,岡山:e,"xn--djty4k":e,岩手:e,"xn--klty5x":e,島根:e,"xn--kltx9a":e,広島:e,"xn--kltp7d":e,徳島:e,"xn--c3s14m":e,愛媛:e,"xn--vgu402c":e,愛知:e,"xn--efvn9s":e,新潟:e,"xn--1lqs71d":e,東京:e,"xn--4pvxs":e,栃木:e,"xn--uuwu58a":e,沖縄:e,"xn--zbx025d":e,滋賀:e,"xn--8pvr4u":e,熊本:e,"xn--5rtp49c":e,石川:e,"xn--ntso0iqx3a":e,神奈川:e,"xn--elqq16h":e,福井:e,"xn--4it168d":e,福岡:e,"xn--klt787d":e,福島:e,"xn--rny31h":e,秋田:e,"xn--7t0a264c":e,群馬:e,"xn--uist22h":e,茨城:e,"xn--8ltr62k":e,長崎:e,"xn--2m4a15e":e,長野:e,"xn--32vp30h":e,青森:e,"xn--4it797k":e,静岡:e,"xn--5rtq34k":e,香川:e,"xn--k7yn95e":e,高知:e,"xn--tor131o":e,鳥取:e,"xn--d5qv7z876c":e,鹿児島:e,kawasaki:p,kitakyushu:p,kobe:p,nagoya:p,sapporo:p,sendai:p,yokohama:p,buyshop:n,fashionstore:n,handcrafted:n,kawaiishop:n,supersale:n,theshop:n,"0am":n,"0g0":n,"0j0":n,"0t0":n,mydns:n,pgw:n,wjg:n,usercontent:n,angry:n,babyblue:n,babymilk:n,backdrop:n,bambina:n,bitter:n,blush:n,boo:n,boy:n,boyfriend:n,but:n,candypop:n,capoo:n,catfood:n,cheap:n,chicappa:n,chillout:n,chips:n,chowder:n,chu:n,ciao:n,cocotte:n,coolblog:n,cranky:n,cutegirl:n,daa:n,deca:n,deci:n,digick:n,egoism:n,fakefur:n,fem:n,flier:n,floppy:n,fool:n,frenchkiss:n,girlfriend:n,girly:n,gloomy:n,gonna:n,greater:n,hacca:n,heavy:n,her:n,hiho:n,hippy:n,holy:n,hungry:n,icurus:n,itigo:n,jellybean:n,kikirara:n,kill:n,kilo:n,kuron:n,littlestar:n,lolipopmc:n,lolitapunk:n,lomo:n,lovepop:n,lovesick:n,main:n,mods:n,mond:n,mongolian:n,moo:n,namaste:n,nikita:n,nobushi:n,noor:n,oops:n,parallel:n,parasite:n,pecori:n,peewee:n,penne:n,pepper:n,perma:n,pigboat:n,pinoko:n,punyu:n,pupu:n,pussycat:n,pya:n,raindrop:n,readymade:n,sadist:n,schoolbus:n,secret:n,staba:n,stripper:n,sub:n,sunnyday:n,thick:n,tonkotsu:n,under:n,upper:n,velvet:n,verse:n,versus:n,vivian:n,watson:n,weblike:n,whitesnow:n,zombie:n,hateblo:n,hatenablog:n,hatenadiary:n,"2-d":n,bona:n,crap:n,daynight:n,eek:n,flop:n,halfmoon:n,jeez:n,matrix:n,mimoza:n,netgamers:n,nyanta:n,o0o0:n,rdy:n,rgr:n,rulez:n,sakurastorage:[0,{isk01:Re,isk02:Re}],saloon:n,sblo:n,skr:n,tank:n,"uh-oh":n,undo:n,webaccel:[0,{rs:n,user:n}],websozai:n,xii:n}],ke:[1,{ac:e,co:e,go:e,info:e,me:e,mobi:e,ne:e,or:e,sc:e}],kg:[1,{com:e,edu:e,gov:e,mil:e,net:e,org:e,us:n,xx:n}],kh:p,ki:fn,km:[1,{ass:e,com:e,edu:e,gov:e,mil:e,nom:e,org:e,prd:e,tm:e,asso:e,coop:e,gouv:e,medecin:e,notaires:e,pharmaciens:e,presse:e,veterinaire:e}],kn:[1,{edu:e,gov:e,net:e,org:e}],kp:[1,{com:e,edu:e,gov:e,org:e,rep:e,tra:e}],kr:[1,{ac:e,ai:e,co:e,es:e,go:e,hs:e,io:e,it:e,kg:e,me:e,mil:e,ms:e,ne:e,or:e,pe:e,re:e,sc:e,busan:e,chungbuk:e,chungnam:e,daegu:e,daejeon:e,gangwon:e,gwangju:e,gyeongbuk:e,gyeonggi:e,gyeongnam:e,incheon:e,jeju:e,jeonbuk:e,jeonnam:e,seoul:e,ulsan:e,c01:n,"eliv-cdn":n,"eliv-dns":n,mmv:n,vki:n}],kw:[1,{com:e,edu:e,emb:e,gov:e,ind:e,net:e,org:e}],ky:be,kz:[1,{com:e,edu:e,gov:e,mil:e,net:e,org:e,jcloud:n}],la:[1,{com:e,edu:e,gov:e,info:e,int:e,net:e,org:e,per:e,bnr:n}],lb:t,lc:[1,{co:e,com:e,edu:e,gov:e,net:e,org:e,oy:n}],li:e,lk:[1,{ac:e,assn:e,com:e,edu:e,gov:e,grp:e,hotel:e,int:e,ltd:e,net:e,ngo:e,org:e,sch:e,soc:e,web:e}],lr:t,ls:[1,{ac:e,biz:e,co:e,edu:e,gov:e,info:e,net:e,org:e,sc:e}],lt:i,lu:[1,{"123website":n}],lv:[1,{asn:e,com:e,conf:e,edu:e,gov:e,id:e,mil:e,net:e,org:e}],ly:[1,{com:e,edu:e,gov:e,id:e,med:e,net:e,org:e,plc:e,sch:e}],ma:[1,{ac:e,co:e,gov:e,net:e,org:e,press:e}],mc:[1,{asso:e,tm:e}],md:[1,{ir:n}],me:[1,{ac:e,co:e,edu:e,gov:e,its:e,net:e,org:e,priv:e,c66:n,craft:n,edgestack:n,filegear:n,"filegear-sg":n,lohmus:n,barsy:n,mcdir:n,brasilia:n,ddns:n,dnsfor:n,hopto:n,loginto:n,noip:n,webhop:n,soundcast:n,tcp4:n,vp4:n,diskstation:n,dscloud:n,i234:n,myds:n,synology:n,transip:Te,nohost:n}],mg:[1,{co:e,com:e,edu:e,gov:e,mil:e,nom:e,org:e,prd:e}],mh:e,mil:e,mk:[1,{com:e,edu:e,gov:e,inf:e,name:e,net:e,org:e}],ml:[1,{ac:e,art:e,asso:e,com:e,edu:e,gouv:e,gov:e,info:e,inst:e,net:e,org:e,pr:e,presse:e}],mm:p,mn:[1,{edu:e,gov:e,org:e,nyc:n}],mo:t,mobi:[1,{barsy:n,dscloud:n}],mp:[1,{ju:n}],mq:e,mr:i,ms:[1,{com:e,edu:e,gov:e,net:e,org:e,minisite:n}],mt:be,mu:[1,{ac:e,co:e,com:e,gov:e,net:e,or:e,org:e}],museum:e,mv:[1,{aero:e,biz:e,com:e,coop:e,edu:e,gov:e,info:e,int:e,mil:e,museum:e,name:e,net:e,org:e,pro:e}],mw:[1,{ac:e,biz:e,co:e,com:e,coop:e,edu:e,gov:e,int:e,net:e,org:e}],mx:[1,{com:e,edu:e,gob:e,net:e,org:e}],my:[1,{biz:e,com:e,edu:e,gov:e,mil:e,name:e,net:e,org:e}],mz:[1,{ac:e,adv:e,co:e,edu:e,gov:e,mil:e,net:e,org:e}],na:[1,{alt:e,co:e,com:e,gov:e,net:e,org:e}],name:[1,{her:hn,his:hn,ispmanager:n}],nc:[1,{asso:e,nom:e}],ne:e,net:[1,{adobeaemcloud:n,"adobeio-static":n,adobeioruntime:n,akadns:n,akamai:n,"akamai-staging":n,akamaiedge:n,"akamaiedge-staging":n,akamaihd:n,"akamaihd-staging":n,akamaiorigin:n,"akamaiorigin-staging":n,akamaized:n,"akamaized-staging":n,edgekey:n,"edgekey-staging":n,edgesuite:n,"edgesuite-staging":n,alwaysdata:n,myamaze:n,cloudfront:n,appudo:n,"atlassian-dev":[0,{prod:se}],myfritz:n,onavstack:n,shopselect:n,blackbaudcdn:n,boomla:n,bplaced:n,square7:n,cdn77:[0,{r:n}],"cdn77-ssl":n,gb:n,hu:n,jp:n,se:n,uk:n,clickrising:n,"ddns-ip":n,"dns-cloud":n,"dns-dynamic":n,cloudaccess:n,cloudflare:[2,{cdn:n}],cloudflareanycast:se,cloudflarecn:se,cloudflareglobal:se,ctfcloud:n,"feste-ip":n,"knx-server":n,"static-access":n,cryptonomic:a,dattolocal:n,mydatto:n,debian:n,definima:n,deno:n,icp:a,de5:n,"at-band-camp":n,blogdns:n,"broke-it":n,buyshouses:n,dnsalias:n,dnsdojo:n,"does-it":n,dontexist:n,dynalias:n,dynathome:n,endofinternet:n,"from-az":n,"from-co":n,"from-la":n,"from-ny":n,"gets-it":n,"ham-radio-op":n,homeftp:n,homeip:n,homelinux:n,homeunix:n,"in-the-band":n,"is-a-chef":n,"is-a-geek":n,"isa-geek":n,"kicks-ass":n,"office-on-the":n,podzone:n,"scrapper-site":n,selfip:n,"sells-it":n,servebbs:n,serveftp:n,thruhere:n,webhop:n,casacam:n,dynu:n,dynv6:n,twmail:n,ru:n,channelsdvr:[2,{u:n}],fastly:[0,{freetls:n,map:n,prod:[0,{a:n,global:n}],ssl:[0,{a:n,b:n,global:n}]}],fastlylb:[2,{map:n}],edgeapp:n,"keyword-on":n,"live-on":n,"server-on":n,"cdn-edges":n,heteml:n,cloudfunctions:n,"grafana-dev":n,iobb:n,moonscale:n,"in-dsl":n,"in-vpn":n,oninferno:n,botdash:n,"apps-1and1":n,ipifony:n,cloudjiffy:[2,{"fra1-de":n,"west1-us":n}],elastx:[0,{"jls-sto1":n,"jls-sto2":n,"jls-sto3":n}],massivegrid:[0,{paas:[0,{"fr-1":n,"lon-1":n,"lon-2":n,"ny-1":n,"ny-2":n,"sg-1":n}]}],saveincloud:[0,{jelastic:n,"nordeste-idc":n}],scaleforce:Me,kinghost:n,uni5:n,krellian:n,ggff:n,localto:a,barsy:n,luyani:n,memset:n,"azure-api":n,"azure-mobile":n,azureedge:n,azurefd:n,azurestaticapps:[2,{1:n,2:n,3:n,4:n,5:n,6:n,7:n,centralus:n,eastasia:n,eastus2:n,westeurope:n,westus2:n}],azurewebsites:n,cloudapp:n,trafficmanager:n,windows:[0,{core:[0,{blob:n}],servicebus:n}],mynetname:[0,{sn:n}],routingthecloud:n,bounceme:n,ddns:n,"eating-organic":n,mydissent:n,myeffect:n,mymediapc:n,mypsx:n,mysecuritycamera:n,nhlfan:n,"no-ip":n,pgafan:n,privatizehealthinsurance:n,redirectme:n,serveblog:n,serveminecraft:n,sytes:n,dnsup:n,hicam:n,"now-dns":n,ownip:n,vpndns:n,cloudycluster:n,ovh:[0,{hosting:a,webpaas:a}],rackmaze:n,myradweb:n,in:n,"subsc-pay":n,squares:n,schokokeks:n,"firewall-gateway":n,seidat:n,senseering:n,siteleaf:n,mafelo:n,myspreadshop:n,"vps-host":[2,{jelastic:[0,{atl:n,njs:n,ric:n}]}],srcf:[0,{soc:n,user:n}],supabase:n,dsmynas:n,familyds:n,ts:[2,{c:a}],torproject:[2,{pages:n}],tunnelmole:n,vusercontent:n,"reserve-online":n,localcert:n,"community-pro":n,meinforum:n,yandexcloud:[2,{storage:n,website:n}],za:n,zabc:n}],nf:[1,{arts:e,com:e,firm:e,info:e,net:e,other:e,per:e,rec:e,store:e,web:e}],ng:[1,{com:e,edu:e,gov:e,i:e,mil:e,mobi:e,name:e,net:e,org:e,sch:e,biz:[2,{co:n,dl:n,go:n,lg:n,on:n}],col:n,firm:n,gen:n,ltd:n,ngo:n,plc:n}],ni:[1,{ac:e,biz:e,co:e,com:e,edu:e,gob:e,in:e,info:e,int:e,mil:e,net:e,nom:e,org:e,web:e}],nl:[1,{co:n,"hosting-cluster":n,gov:n,khplay:n,"123website":n,myspreadshop:n,transurl:a,cistron:n,demon:n}],no:[1,{fhs:e,folkebibl:e,fylkesbibl:e,idrett:e,museum:e,priv:e,vgs:e,dep:e,herad:e,kommune:e,mil:e,stat:e,aa:w,ah:w,bu:w,fm:w,hl:w,hm:w,"jan-mayen":w,mr:w,nl:w,nt:w,of:w,ol:w,oslo:w,rl:w,sf:w,st:w,svalbard:w,tm:w,tr:w,va:w,vf:w,akrehamn:e,"xn--krehamn-dxa":e,åkrehamn:e,algard:e,"xn--lgrd-poac":e,ålgård:e,arna:e,bronnoysund:e,"xn--brnnysund-m8ac":e,brønnøysund:e,brumunddal:e,bryne:e,drobak:e,"xn--drbak-wua":e,drøbak:e,egersund:e,fetsund:e,floro:e,"xn--flor-jra":e,florø:e,fredrikstad:e,hokksund:e,honefoss:e,"xn--hnefoss-q1a":e,hønefoss:e,jessheim:e,jorpeland:e,"xn--jrpeland-54a":e,jørpeland:e,kirkenes:e,kopervik:e,krokstadelva:e,langevag:e,"xn--langevg-jxa":e,langevåg:e,leirvik:e,mjondalen:e,"xn--mjndalen-64a":e,mjøndalen:e,"mo-i-rana":e,mosjoen:e,"xn--mosjen-eya":e,mosjøen:e,nesoddtangen:e,orkanger:e,osoyro:e,"xn--osyro-wua":e,osøyro:e,raholt:e,"xn--rholt-mra":e,råholt:e,sandnessjoen:e,"xn--sandnessjen-ogb":e,sandnessjøen:e,skedsmokorset:e,slattum:e,spjelkavik:e,stathelle:e,stavern:e,stjordalshalsen:e,"xn--stjrdalshalsen-sqb":e,stjørdalshalsen:e,tananger:e,tranby:e,vossevangen:e,aarborte:e,aejrie:e,afjord:e,"xn--fjord-lra":e,åfjord:e,agdenes:e,akershus:bn,aknoluokta:e,"xn--koluokta-7ya57h":e,ákŋoluokta:e,al:e,"xn--l-1fa":e,ål:e,alaheadju:e,"xn--laheadju-7ya":e,álaheadju:e,alesund:e,"xn--lesund-hua":e,ålesund:e,alstahaug:e,alta:e,"xn--lt-liac":e,áltá:e,alvdal:e,amli:e,"xn--mli-tla":e,åmli:e,amot:e,"xn--mot-tla":e,åmot:e,andasuolo:e,andebu:e,andoy:e,"xn--andy-ira":e,andøy:e,ardal:e,"xn--rdal-poa":e,årdal:e,aremark:e,arendal:e,"xn--s-1fa":e,ås:e,aseral:e,"xn--seral-lra":e,åseral:e,asker:e,askim:e,askoy:e,"xn--asky-ira":e,askøy:e,askvoll:e,asnes:e,"xn--snes-poa":e,åsnes:e,audnedaln:e,aukra:e,aure:e,aurland:e,"aurskog-holand":e,"xn--aurskog-hland-jnb":e,"aurskog-høland":e,austevoll:e,austrheim:e,averoy:e,"xn--avery-yua":e,averøy:e,badaddja:e,"xn--bdddj-mrabd":e,bådåddjå:e,"xn--brum-voa":e,bærum:e,bahcavuotna:e,"xn--bhcavuotna-s4a":e,báhcavuotna:e,bahccavuotna:e,"xn--bhccavuotna-k7a":e,báhccavuotna:e,baidar:e,"xn--bidr-5nac":e,báidár:e,bajddar:e,"xn--bjddar-pta":e,bájddar:e,balat:e,"xn--blt-elab":e,bálát:e,balestrand:e,ballangen:e,balsfjord:e,bamble:e,bardu:e,barum:e,batsfjord:e,"xn--btsfjord-9za":e,båtsfjord:e,bearalvahki:e,"xn--bearalvhki-y4a":e,bearalváhki:e,beardu:e,beiarn:e,berg:e,bergen:e,berlevag:e,"xn--berlevg-jxa":e,berlevåg:e,bievat:e,"xn--bievt-0qa":e,bievát:e,bindal:e,birkenes:e,bjerkreim:e,bjugn:e,bodo:e,"xn--bod-2na":e,bodø:e,bokn:e,bomlo:e,"xn--bmlo-gra":e,bømlo:e,bremanger:e,bronnoy:e,"xn--brnny-wuac":e,brønnøy:e,budejju:e,buskerud:bn,bygland:e,bykle:e,cahcesuolo:e,"xn--hcesuolo-7ya35b":e,čáhcesuolo:e,davvenjarga:e,"xn--davvenjrga-y4a":e,davvenjárga:e,davvesiida:e,deatnu:e,dielddanuorri:e,divtasvuodna:e,divttasvuotna:e,donna:e,"xn--dnna-gra":e,dønna:e,dovre:e,drammen:e,drangedal:e,dyroy:e,"xn--dyry-ira":e,dyrøy:e,eid:e,eidfjord:e,eidsberg:e,eidskog:e,eidsvoll:e,eigersund:e,elverum:e,enebakk:e,engerdal:e,etne:e,etnedal:e,evenassi:e,"xn--eveni-0qa01ga":e,evenášši:e,evenes:e,"evje-og-hornnes":e,farsund:e,fauske:e,fedje:e,fet:e,finnoy:e,"xn--finny-yua":e,finnøy:e,fitjar:e,fjaler:e,fjell:e,fla:e,"xn--fl-zia":e,flå:e,flakstad:e,flatanger:e,flekkefjord:e,flesberg:e,flora:e,folldal:e,forde:e,"xn--frde-gra":e,førde:e,forsand:e,fosnes:e,"xn--frna-woa":e,fræna:e,frana:e,frei:e,frogn:e,froland:e,frosta:e,froya:e,"xn--frya-hra":e,frøya:e,fuoisku:e,fuossko:e,fusa:e,fyresdal:e,gaivuotna:e,"xn--givuotna-8ya":e,gáivuotna:e,galsa:e,"xn--gls-elac":e,gálsá:e,gamvik:e,gangaviika:e,"xn--ggaviika-8ya47h":e,gáŋgaviika:e,gaular:e,gausdal:e,giehtavuoatna:e,gildeskal:e,"xn--gildeskl-g0a":e,gildeskål:e,giske:e,gjemnes:e,gjerdrum:e,gjerstad:e,gjesdal:e,gjovik:e,"xn--gjvik-wua":e,gjøvik:e,gloppen:e,gol:e,gran:e,grane:e,granvin:e,gratangen:e,grimstad:e,grong:e,grue:e,gulen:e,guovdageaidnu:e,ha:e,"xn--h-2fa":e,hå:e,habmer:e,"xn--hbmer-xqa":e,hábmer:e,hadsel:e,"xn--hgebostad-g3a":e,hægebostad:e,hagebostad:e,halden:e,halsa:e,hamar:e,hamaroy:e,hammarfeasta:e,"xn--hmmrfeasta-s4ac":e,hámmárfeasta:e,hammerfest:e,hapmir:e,"xn--hpmir-xqa":e,hápmir:e,haram:e,hareid:e,harstad:e,hasvik:e,hattfjelldal:e,haugesund:e,hedmark:[0,{os:e,valer:e,"xn--vler-qoa":e,våler:e}],hemne:e,hemnes:e,hemsedal:e,hitra:e,hjartdal:e,hjelmeland:e,hobol:e,"xn--hobl-ira":e,hobøl:e,hof:e,hol:e,hole:e,holmestrand:e,holtalen:e,"xn--holtlen-hxa":e,holtålen:e,hordaland:[0,{os:e}],hornindal:e,horten:e,hoyanger:e,"xn--hyanger-q1a":e,høyanger:e,hoylandet:e,"xn--hylandet-54a":e,høylandet:e,hurdal:e,hurum:e,hvaler:e,hyllestad:e,ibestad:e,inderoy:e,"xn--indery-fya":e,inderøy:e,iveland:e,ivgu:e,jevnaker:e,jolster:e,"xn--jlster-bya":e,jølster:e,jondal:e,kafjord:e,"xn--kfjord-iua":e,kåfjord:e,karasjohka:e,"xn--krjohka-hwab49j":e,kárášjohka:e,karasjok:e,karlsoy:e,karmoy:e,"xn--karmy-yua":e,karmøy:e,kautokeino:e,klabu:e,"xn--klbu-woa":e,klæbu:e,klepp:e,kongsberg:e,kongsvinger:e,kraanghke:e,"xn--kranghke-b0a":e,kråanghke:e,kragero:e,"xn--krager-gya":e,kragerø:e,kristiansand:e,kristiansund:e,krodsherad:e,"xn--krdsherad-m8a":e,krødsherad:e,"xn--kvfjord-nxa":e,kvæfjord:e,"xn--kvnangen-k0a":e,kvænangen:e,kvafjord:e,kvalsund:e,kvam:e,kvanangen:e,kvinesdal:e,kvinnherad:e,kviteseid:e,kvitsoy:e,"xn--kvitsy-fya":e,kvitsøy:e,laakesvuemie:e,"xn--lrdal-sra":e,lærdal:e,lahppi:e,"xn--lhppi-xqa":e,láhppi:e,lardal:e,larvik:e,lavagis:e,lavangen:e,leangaviika:e,"xn--leagaviika-52b":e,leaŋgaviika:e,lebesby:e,leikanger:e,leirfjord:e,leka:e,leksvik:e,lenvik:e,lerdal:e,lesja:e,levanger:e,lier:e,lierne:e,lillehammer:e,lillesand:e,lindas:e,"xn--linds-pra":e,lindås:e,lindesnes:e,loabat:e,"xn--loabt-0qa":e,loabát:e,lodingen:e,"xn--ldingen-q1a":e,lødingen:e,lom:e,loppa:e,lorenskog:e,"xn--lrenskog-54a":e,lørenskog:e,loten:e,"xn--lten-gra":e,løten:e,lund:e,lunner:e,luroy:e,"xn--lury-ira":e,lurøy:e,luster:e,lyngdal:e,lyngen:e,malatvuopmi:e,"xn--mlatvuopmi-s4a":e,málatvuopmi:e,malselv:e,"xn--mlselv-iua":e,målselv:e,malvik:e,mandal:e,marker:e,marnardal:e,masfjorden:e,masoy:e,"xn--msy-ula0h":e,måsøy:e,"matta-varjjat":e,"xn--mtta-vrjjat-k7af":e,"mátta-várjjat":e,meland:e,meldal:e,melhus:e,meloy:e,"xn--mely-ira":e,meløy:e,meraker:e,"xn--merker-kua":e,meråker:e,midsund:e,"midtre-gauldal":e,moareke:e,"xn--moreke-jua":e,moåreke:e,modalen:e,modum:e,molde:e,"more-og-romsdal":[0,{heroy:e,sande:e}],"xn--mre-og-romsdal-qqb":[0,{"xn--hery-ira":e,sande:e}],"møre-og-romsdal":[0,{herøy:e,sande:e}],moskenes:e,moss:e,muosat:e,"xn--muost-0qa":e,muosát:e,naamesjevuemie:e,"xn--nmesjevuemie-tcba":e,nååmesjevuemie:e,"xn--nry-yla5g":e,nærøy:e,namdalseid:e,namsos:e,namsskogan:e,nannestad:e,naroy:e,narviika:e,narvik:e,naustdal:e,navuotna:e,"xn--nvuotna-hwa":e,návuotna:e,"nedre-eiker":e,nesna:e,nesodden:e,nesseby:e,nesset:e,nissedal:e,nittedal:e,"nord-aurdal":e,"nord-fron":e,"nord-odal":e,norddal:e,nordkapp:e,nordland:[0,{bo:e,"xn--b-5ga":e,bø:e,heroy:e,"xn--hery-ira":e,herøy:e}],"nordre-land":e,nordreisa:e,"nore-og-uvdal":e,notodden:e,notteroy:e,"xn--nttery-byae":e,nøtterøy:e,odda:e,oksnes:e,"xn--ksnes-uua":e,øksnes:e,omasvuotna:e,oppdal:e,oppegard:e,"xn--oppegrd-ixa":e,oppegård:e,orkdal:e,orland:e,"xn--rland-uua":e,ørland:e,orskog:e,"xn--rskog-uua":e,ørskog:e,orsta:e,"xn--rsta-fra":e,ørsta:e,osen:e,osteroy:e,"xn--ostery-fya":e,osterøy:e,ostfold:[0,{valer:e}],"xn--stfold-9xa":[0,{"xn--vler-qoa":e}],østfold:[0,{våler:e}],"ostre-toten":e,"xn--stre-toten-zcb":e,"østre-toten":e,overhalla:e,"ovre-eiker":e,"xn--vre-eiker-k8a":e,"øvre-eiker":e,oyer:e,"xn--yer-zna":e,øyer:e,oygarden:e,"xn--ygarden-p1a":e,øygarden:e,"oystre-slidre":e,"xn--ystre-slidre-ujb":e,"øystre-slidre":e,porsanger:e,porsangu:e,"xn--porsgu-sta26f":e,porsáŋgu:e,porsgrunn:e,rade:e,"xn--rde-ula":e,råde:e,radoy:e,"xn--rady-ira":e,radøy:e,"xn--rlingen-mxa":e,rælingen:e,rahkkeravju:e,"xn--rhkkervju-01af":e,ráhkkerávju:e,raisa:e,"xn--risa-5na":e,ráisa:e,rakkestad:e,ralingen:e,rana:e,randaberg:e,rauma:e,rendalen:e,rennebu:e,rennesoy:e,"xn--rennesy-v1a":e,rennesøy:e,rindal:e,ringebu:e,ringerike:e,ringsaker:e,risor:e,"xn--risr-ira":e,risør:e,rissa:e,roan:e,rodoy:e,"xn--rdy-0nab":e,rødøy:e,rollag:e,romsa:e,romskog:e,"xn--rmskog-bya":e,rømskog:e,roros:e,"xn--rros-gra":e,røros:e,rost:e,"xn--rst-0na":e,røst:e,royken:e,"xn--ryken-vua":e,røyken:e,royrvik:e,"xn--ryrvik-bya":e,røyrvik:e,ruovat:e,rygge:e,salangen:e,salat:e,"xn--slat-5na":e,sálat:e,"xn--slt-elab":e,sálát:e,saltdal:e,samnanger:e,sandefjord:e,sandnes:e,sandoy:e,"xn--sandy-yua":e,sandøy:e,sarpsborg:e,sauda:e,sauherad:e,sel:e,selbu:e,selje:e,seljord:e,siellak:e,sigdal:e,siljan:e,sirdal:e,skanit:e,"xn--sknit-yqa":e,skánit:e,skanland:e,"xn--sknland-fxa":e,skånland:e,skaun:e,skedsmo:e,ski:e,skien:e,skierva:e,"xn--skierv-uta":e,skiervá:e,skiptvet:e,skjak:e,"xn--skjk-soa":e,skjåk:e,skjervoy:e,"xn--skjervy-v1a":e,skjervøy:e,skodje:e,smola:e,"xn--smla-hra":e,smøla:e,snaase:e,"xn--snase-nra":e,snåase:e,snasa:e,"xn--snsa-roa":e,snåsa:e,snillfjord:e,snoasa:e,sogndal:e,sogne:e,"xn--sgne-gra":e,søgne:e,sokndal:e,sola:e,solund:e,somna:e,"xn--smna-gra":e,sømna:e,"sondre-land":e,"xn--sndre-land-0cb":e,"søndre-land":e,songdalen:e,"sor-aurdal":e,"xn--sr-aurdal-l8a":e,"sør-aurdal":e,"sor-fron":e,"xn--sr-fron-q1a":e,"sør-fron":e,"sor-odal":e,"xn--sr-odal-q1a":e,"sør-odal":e,"sor-varanger":e,"xn--sr-varanger-ggb":e,"sør-varanger":e,sorfold:e,"xn--srfold-bya":e,sørfold:e,sorreisa:e,"xn--srreisa-q1a":e,sørreisa:e,sortland:e,sorum:e,"xn--srum-gra":e,sørum:e,spydeberg:e,stange:e,stavanger:e,steigen:e,steinkjer:e,stjordal:e,"xn--stjrdal-s1a":e,stjørdal:e,stokke:e,"stor-elvdal":e,stord:e,stordal:e,storfjord:e,strand:e,stranda:e,stryn:e,sula:e,suldal:e,sund:e,sunndal:e,surnadal:e,sveio:e,svelvik:e,sykkylven:e,tana:e,telemark:[0,{bo:e,"xn--b-5ga":e,bø:e}],time:e,tingvoll:e,tinn:e,tjeldsund:e,tjome:e,"xn--tjme-hra":e,tjøme:e,tokke:e,tolga:e,tonsberg:e,"xn--tnsberg-q1a":e,tønsberg:e,torsken:e,"xn--trna-woa":e,træna:e,trana:e,tranoy:e,"xn--trany-yua":e,tranøy:e,troandin:e,trogstad:e,"xn--trgstad-r1a":e,trøgstad:e,tromsa:e,tromso:e,"xn--troms-zua":e,tromsø:e,trondheim:e,trysil:e,tvedestrand:e,tydal:e,tynset:e,tysfjord:e,tysnes:e,"xn--tysvr-vra":e,tysvær:e,tysvar:e,ullensaker:e,ullensvang:e,ulvik:e,unjarga:e,"xn--unjrga-rta":e,unjárga:e,utsira:e,vaapste:e,vadso:e,"xn--vads-jra":e,vadsø:e,"xn--vry-yla5g":e,værøy:e,vaga:e,"xn--vg-yiab":e,vågå:e,vagan:e,"xn--vgan-qoa":e,vågan:e,vagsoy:e,"xn--vgsy-qoa0j":e,vågsøy:e,vaksdal:e,valle:e,vang:e,vanylven:e,vardo:e,"xn--vard-jra":e,vardø:e,varggat:e,"xn--vrggt-xqad":e,várggát:e,varoy:e,vefsn:e,vega:e,vegarshei:e,"xn--vegrshei-c0a":e,vegårshei:e,vennesla:e,verdal:e,verran:e,vestby:e,vestfold:[0,{sande:e}],vestnes:e,"vestre-slidre":e,"vestre-toten":e,vestvagoy:e,"xn--vestvgy-ixa6o":e,vestvågøy:e,vevelstad:e,vik:e,vikna:e,vindafjord:e,voagat:e,volda:e,voss:e,co:n,"123hjemmeside":n,myspreadshop:n}],np:p,nr:fn,nu:[1,{merseine:n,mine:n,shacknet:n,enterprisecloud:n}],nz:[1,{ac:e,co:e,cri:e,geek:e,gen:e,govt:e,health:e,iwi:e,kiwi:e,maori:e,"xn--mori-qsa":e,māori:e,mil:e,net:e,org:e,parliament:e,school:e,cloudns:n}],om:[1,{co:e,com:e,edu:e,gov:e,med:e,museum:e,net:e,org:e,pro:e}],onion:e,org:[1,{altervista:n,pimienta:n,poivron:n,potager:n,sweetpepper:n,cdn77:[0,{c:n,rsc:n}],"cdn77-secure":[0,{origin:[0,{ssl:n}]}],ae:n,cloudns:n,"ip-dynamic":n,ddnss:n,dpdns:n,duckdns:n,tunk:n,blogdns:n,blogsite:n,boldlygoingnowhere:n,dnsalias:n,dnsdojo:n,doesntexist:n,dontexist:n,doomdns:n,dvrdns:n,dynalias:n,dyndns:[2,{go:n,home:n}],endofinternet:n,endoftheinternet:n,"from-me":n,"game-host":n,gotdns:n,"hobby-site":n,homedns:n,homeftp:n,homelinux:n,homeunix:n,"is-a-bruinsfan":n,"is-a-candidate":n,"is-a-celticsfan":n,"is-a-chef":n,"is-a-geek":n,"is-a-knight":n,"is-a-linux-user":n,"is-a-patsfan":n,"is-a-soxfan":n,"is-found":n,"is-lost":n,"is-saved":n,"is-very-bad":n,"is-very-evil":n,"is-very-good":n,"is-very-nice":n,"is-very-sweet":n,"isa-geek":n,"kicks-ass":n,misconfused:n,podzone:n,readmyblog:n,selfip:n,sellsyourhome:n,servebbs:n,serveftp:n,servegame:n,"stuff-4-sale":n,webhop:n,accesscam:n,camdvr:n,freeddns:n,mywire:n,webredirect:n,twmail:n,eu:[2,{al:n,asso:n,at:n,au:n,be:n,bg:n,ca:n,cd:n,ch:n,cn:n,cy:n,cz:n,de:n,dk:n,edu:n,ee:n,es:n,fi:n,fr:n,gr:n,hr:n,hu:n,ie:n,il:n,in:n,int:n,is:n,it:n,jp:n,kr:n,lt:n,lu:n,lv:n,me:n,mk:n,mt:n,my:n,net:n,ng:n,nl:n,no:n,nz:n,pl:n,pt:n,ro:n,ru:n,se:n,si:n,sk:n,tr:n,uk:n,us:n}],fedorainfracloud:n,fedorapeople:n,fedoraproject:[0,{cloud:n,os:Ie,stg:[0,{os:Ie}]}],freedesktop:n,hatenadiary:n,hepforge:n,"in-dsl":n,"in-vpn":n,js:n,barsy:n,mayfirst:n,routingthecloud:n,bmoattachments:n,"cable-modem":n,collegefan:n,couchpotatofries:n,hopto:n,mlbfan:n,myftp:n,mysecuritycamera:n,nflfan:n,"no-ip":n,"read-books":n,ufcfan:n,zapto:n,dynserv:n,"now-dns":n,"is-local":n,httpbin:n,pubtls:n,jpn:n,"my-firewall":n,myfirewall:n,spdns:n,"small-web":n,dsmynas:n,familyds:n,teckids:Re,tuxfamily:n,diskstation:n,hk:n,us:n,toolforge:n,wmcloud:[2,{beta:n}],wmflabs:n,za:n}],pa:[1,{abo:e,ac:e,com:e,edu:e,gob:e,ing:e,med:e,net:e,nom:e,org:e,sld:e}],pe:[1,{com:e,edu:e,gob:e,mil:e,net:e,nom:e,org:e}],pf:[1,{com:e,edu:e,org:e}],pg:p,ph:[1,{com:e,edu:e,gov:e,i:e,mil:e,net:e,ngo:e,org:e,cloudns:n}],pk:[1,{ac:e,biz:e,com:e,edu:e,fam:e,gkp:e,gob:e,gog:e,gok:e,gop:e,gos:e,gov:e,net:e,org:e,web:e}],pl:[1,{com:e,net:e,org:e,agro:e,aid:e,atm:e,auto:e,biz:e,edu:e,gmina:e,gsm:e,info:e,mail:e,media:e,miasta:e,mil:e,nieruchomosci:e,nom:e,pc:e,powiat:e,priv:e,realestate:e,rel:e,sex:e,shop:e,sklep:e,sos:e,szkola:e,targi:e,tm:e,tourism:e,travel:e,turystyka:e,gov:[1,{ap:e,griw:e,ic:e,is:e,kmpsp:e,konsulat:e,kppsp:e,kwp:e,kwpsp:e,mup:e,mw:e,oia:e,oirm:e,oke:e,oow:e,oschr:e,oum:e,pa:e,pinb:e,piw:e,po:e,pr:e,psp:e,psse:e,pup:e,rzgw:e,sa:e,sdn:e,sko:e,so:e,sr:e,starostwo:e,ug:e,ugim:e,um:e,umig:e,upow:e,uppo:e,us:e,uw:e,uzs:e,wif:e,wiih:e,winb:e,wios:e,witd:e,wiw:e,wkz:e,wsa:e,wskr:e,wsse:e,wuoz:e,wzmiuw:e,zp:e,zpisdn:e}],augustow:e,"babia-gora":e,bedzin:e,beskidy:e,bialowieza:e,bialystok:e,bielawa:e,bieszczady:e,boleslawiec:e,bydgoszcz:e,bytom:e,cieszyn:e,czeladz:e,czest:e,dlugoleka:e,elblag:e,elk:e,glogow:e,gniezno:e,gorlice:e,grajewo:e,ilawa:e,jaworzno:e,"jelenia-gora":e,jgora:e,kalisz:e,karpacz:e,kartuzy:e,kaszuby:e,katowice:e,"kazimierz-dolny":e,kepno:e,ketrzyn:e,klodzko:e,kobierzyce:e,kolobrzeg:e,konin:e,konskowola:e,kutno:e,lapy:e,lebork:e,legnica:e,lezajsk:e,limanowa:e,lomza:e,lowicz:e,lubin:e,lukow:e,malbork:e,malopolska:e,mazowsze:e,mazury:e,mielec:e,mielno:e,mragowo:e,naklo:e,nowaruda:e,nysa:e,olawa:e,olecko:e,olkusz:e,olsztyn:e,opoczno:e,opole:e,ostroda:e,ostroleka:e,ostrowiec:e,ostrowwlkp:e,pila:e,pisz:e,podhale:e,podlasie:e,polkowice:e,pomorskie:e,pomorze:e,prochowice:e,pruszkow:e,przeworsk:e,pulawy:e,radom:e,"rawa-maz":e,rybnik:e,rzeszow:e,sanok:e,sejny:e,skoczow:e,slask:e,slupsk:e,sosnowiec:e,"stalowa-wola":e,starachowice:e,stargard:e,suwalki:e,swidnica:e,swiebodzin:e,swinoujscie:e,szczecin:e,szczytno:e,tarnobrzeg:e,tgory:e,turek:e,tychy:e,ustka:e,walbrzych:e,warmia:e,warszawa:e,waw:e,wegrow:e,wielun:e,wlocl:e,wloclawek:e,wodzislaw:e,wolomin:e,wroclaw:e,zachpomor:e,zagan:e,zarow:e,zgora:e,zgorzelec:e,art:n,gliwice:n,krakow:n,poznan:n,wroc:n,zakopane:n,beep:n,"ecommerce-shop":n,cfolks:n,dfirma:n,dkonto:n,you2:n,shoparena:n,homesklep:n,sdscloud:n,unicloud:n,lodz:n,pabianice:n,plock:n,sieradz:n,skierniewice:n,zgierz:n,krasnik:n,leczna:n,lubartow:n,lublin:n,poniatowa:n,swidnik:n,co:n,torun:n,simplesite:n,myspreadshop:n,gda:n,gdansk:n,gdynia:n,med:n,sopot:n,bielsko:n}],pm:[1,{own:n,name:n}],pn:[1,{co:e,edu:e,gov:e,net:e,org:e}],post:e,pr:[1,{biz:e,com:e,edu:e,gov:e,info:e,isla:e,name:e,net:e,org:e,pro:e,ac:e,est:e,prof:e}],pro:[1,{aaa:e,aca:e,acct:e,avocat:e,bar:e,cpa:e,eng:e,jur:e,law:e,med:e,recht:e,"12chars":n,cloudns:n,barsy:n,ngrok:n}],ps:[1,{com:e,edu:e,gov:e,net:e,org:e,plo:e,sec:e}],pt:[1,{com:e,edu:e,gov:e,int:e,net:e,nome:e,org:e,publ:e,"123paginaweb":n}],pw:[1,{gov:e,cloudns:n,x443:n}],py:[1,{com:e,coop:e,edu:e,gov:e,mil:e,net:e,org:e}],qa:[1,{com:e,edu:e,gov:e,mil:e,name:e,net:e,org:e,sch:e}],re:[1,{asso:e,com:e,netlib:n,can:n}],ro:[1,{arts:e,com:e,firm:e,info:e,nom:e,nt:e,org:e,rec:e,store:e,tm:e,www:e,co:n,shop:n,barsy:n}],rs:[1,{ac:e,co:e,edu:e,gov:e,in:e,org:e,brendly:m,barsy:n,ox:n}],ru:[1,{ac:n,edu:n,gov:n,int:n,mil:n,eurodir:n,adygeya:n,bashkiria:n,bir:n,cbg:n,com:n,dagestan:n,grozny:n,kalmykia:n,kustanai:n,marine:n,mordovia:n,msk:n,mytis:n,nalchik:n,nov:n,pyatigorsk:n,spb:n,vladikavkaz:n,vladimir:n,na4u:n,mircloud:n,myjino:[2,{hosting:a,landing:a,spectrum:a,vps:a}],cldmail:[0,{hb:n}],mcdir:[2,{vps:n}],mcpre:n,net:n,org:n,pp:n,lk3:n,ras:n}],rw:[1,{ac:e,co:e,coop:e,gov:e,mil:e,net:e,org:e}],sa:[1,{com:e,edu:e,gov:e,med:e,net:e,org:e,pub:e,sch:e}],sb:t,sc:t,sd:[1,{com:e,edu:e,gov:e,info:e,med:e,net:e,org:e,tv:e}],se:[1,{a:e,ac:e,b:e,bd:e,brand:e,c:e,d:e,e,f:e,fh:e,fhsk:e,fhv:e,g:e,h:e,i:e,k:e,komforb:e,kommunalforbund:e,komvux:e,l:e,lanbib:e,m:e,n:e,naturbruksgymn:e,o:e,org:e,p:e,parti:e,pp:e,press:e,r:e,s:e,t:e,tm:e,u:e,w:e,x:e,y:e,z:e,com:n,iopsys:n,"123minsida":n,itcouldbewor:n,myspreadshop:n}],sg:[1,{com:e,edu:e,gov:e,net:e,org:e,enscaled:n}],sh:[1,{com:e,gov:e,mil:e,net:e,org:e,hashbang:n,botda:n,lovable:n,platform:[0,{ent:n,eu:n,us:n}],teleport:n,now:n}],si:[1,{f5:n,gitapp:n,gitpage:n}],sj:e,sk:e,sl:t,sm:e,sn:[1,{art:e,com:e,edu:e,gouv:e,org:e,perso:e,univ:e}],so:[1,{com:e,edu:e,gov:e,me:e,net:e,org:e,surveys:n}],sr:e,ss:[1,{biz:e,co:e,com:e,edu:e,gov:e,me:e,net:e,org:e,sch:e}],st:[1,{co:e,com:e,consulado:e,edu:e,embaixada:e,mil:e,net:e,org:e,principe:e,saotome:e,store:e,helioho:n,kirara:n,noho:n}],su:[1,{abkhazia:n,adygeya:n,aktyubinsk:n,arkhangelsk:n,armenia:n,ashgabad:n,azerbaijan:n,balashov:n,bashkiria:n,bryansk:n,bukhara:n,chimkent:n,dagestan:n,"east-kazakhstan":n,exnet:n,georgia:n,grozny:n,ivanovo:n,jambyl:n,kalmykia:n,kaluga:n,karacol:n,karaganda:n,karelia:n,khakassia:n,krasnodar:n,kurgan:n,kustanai:n,lenug:n,mangyshlak:n,mordovia:n,msk:n,murmansk:n,nalchik:n,navoi:n,"north-kazakhstan":n,nov:n,obninsk:n,penza:n,pokrovsk:n,sochi:n,spb:n,tashkent:n,termez:n,togliatti:n,troitsk:n,tselinograd:n,tula:n,tuva:n,vladikavkaz:n,vladimir:n,vologda:n}],sv:[1,{com:e,edu:e,gob:e,org:e,red:e}],sx:i,sy:o,sz:[1,{ac:e,co:e,org:e}],tc:e,td:e,tel:e,tf:[1,{sch:n}],tg:e,th:[1,{ac:e,co:e,go:e,in:e,mi:e,net:e,or:e,online:n,shop:n}],tj:[1,{ac:e,biz:e,co:e,com:e,edu:e,go:e,gov:e,int:e,mil:e,name:e,net:e,nic:e,org:e,test:e,web:e}],tk:e,tl:i,tm:[1,{co:e,com:e,edu:e,gov:e,mil:e,net:e,nom:e,org:e}],tn:[1,{com:e,ens:e,fin:e,gov:e,ind:e,info:e,intl:e,mincom:e,nat:e,net:e,org:e,perso:e,tourism:e,orangecloud:n}],to:[1,{611:n,com:e,edu:e,gov:e,mil:e,net:e,org:e,oya:n,x0:n,quickconnect:C,vpnplus:n}],tr:[1,{av:e,bbs:e,bel:e,biz:e,com:e,dr:e,edu:e,gen:e,gov:e,info:e,k12:e,kep:e,mil:e,name:e,net:e,org:e,pol:e,tel:e,tsk:e,tv:e,web:e,nc:i}],tt:[1,{biz:e,co:e,com:e,edu:e,gov:e,info:e,mil:e,name:e,net:e,org:e,pro:e}],tv:[1,{"better-than":n,dyndns:n,"on-the-web":n,"worse-than":n,from:n,sakura:n}],tw:[1,{club:e,com:[1,{mymailer:n}],ebiz:e,edu:e,game:e,gov:e,idv:e,mil:e,net:e,org:e,url:n,mydns:n}],tz:[1,{ac:e,co:e,go:e,hotel:e,info:e,me:e,mil:e,mobi:e,ne:e,or:e,sc:e,tv:e}],ua:[1,{com:e,edu:e,gov:e,in:e,net:e,org:e,cherkassy:e,cherkasy:e,chernigov:e,chernihiv:e,chernivtsi:e,chernovtsy:e,ck:e,cn:e,cr:e,crimea:e,cv:e,dn:e,dnepropetrovsk:e,dnipropetrovsk:e,donetsk:e,dp:e,if:e,"ivano-frankivsk":e,kh:e,kharkiv:e,kharkov:e,kherson:e,khmelnitskiy:e,khmelnytskyi:e,kiev:e,kirovograd:e,km:e,kr:e,kropyvnytskyi:e,krym:e,ks:e,kv:e,kyiv:e,lg:e,lt:e,lugansk:e,luhansk:e,lutsk:e,lv:e,lviv:e,mk:e,mykolaiv:e,nikolaev:e,od:e,odesa:e,odessa:e,pl:e,poltava:e,rivne:e,rovno:e,rv:e,sb:e,sebastopol:e,sevastopol:e,sm:e,sumy:e,te:e,ternopil:e,uz:e,uzhgorod:e,uzhhorod:e,vinnica:e,vinnytsia:e,vn:e,volyn:e,yalta:e,zakarpattia:e,zaporizhzhe:e,zaporizhzhia:e,zhitomir:e,zhytomyr:e,zp:e,zt:e,cc:n,inf:n,ltd:n,cx:n,biz:n,co:n,pp:n,v:n}],ug:[1,{ac:e,co:e,com:e,edu:e,go:e,gov:e,mil:e,ne:e,or:e,org:e,sc:e,us:e}],uk:[1,{ac:e,co:[1,{bytemark:[0,{dh:n,vm:n}],layershift:Me,barsy:n,barsyonline:n,retrosnub:mn,"nh-serv":n,"no-ip":n,adimo:n,myspreadshop:n}],gov:[1,{api:n,campaign:n,service:n}],ltd:e,me:e,net:e,nhs:e,org:[1,{glug:n,lug:n,lugs:n,affinitylottery:n,raffleentry:n,weeklylottery:n}],plc:e,police:e,sch:p,conn:n,copro:n,hosp:n,"independent-commission":n,"independent-inquest":n,"independent-inquiry":n,"independent-panel":n,"independent-review":n,"public-inquiry":n,"royal-commission":n,pymnt:n,barsy:n,nimsite:n,oraclegovcloudapps:a}],us:[1,{dni:e,isa:e,nsn:e,ak:y,al:y,ar:y,as:y,az:y,ca:y,co:y,ct:y,dc:y,de:Sn,fl:y,ga:y,gu:y,hi:ye,ia:y,id:y,il:y,in:y,ks:y,ky:y,la:y,ma:[1,{k12:[1,{chtr:e,paroch:e,pvt:e}],cc:e,lib:e}],md:y,me:y,mi:[1,{k12:e,cc:e,lib:e,"ann-arbor":e,cog:e,dst:e,eaton:e,gen:e,mus:e,tec:e,washtenaw:e}],mn:y,mo:y,ms:[1,{k12:e,cc:e}],mt:y,nc:y,nd:ye,ne:y,nh:y,nj:y,nm:y,nv:y,ny:y,oh:y,ok:y,or:y,pa:y,pr:y,ri:ye,sc:y,sd:ye,tn:y,tx:y,ut:y,va:y,vi:y,vt:y,wa:y,wi:y,wv:Sn,wy:y,cloudns:n,"is-by":n,"land-4-sale":n,"stuff-4-sale":n,heliohost:n,enscaled:[0,{phx:n}],mircloud:n,ngo:n,golffan:n,noip:n,pointto:n,freeddns:n,srv:[2,{gh:n,gl:n}],platterp:n,servername:n}],uy:[1,{com:e,edu:e,gub:e,mil:e,net:e,org:e}],uz:[1,{co:e,com:e,net:e,org:e}],va:e,vc:[1,{com:e,edu:e,gov:e,mil:e,net:e,org:e,gv:[2,{d:n}],"0e":a,mydns:n}],ve:[1,{arts:e,bib:e,co:e,com:e,e12:e,edu:e,emprende:e,firm:e,gob:e,gov:e,ia:e,info:e,int:e,mil:e,net:e,nom:e,org:e,rar:e,rec:e,store:e,tec:e,web:e}],vg:[1,{edu:e}],vi:[1,{co:e,com:e,k12:e,net:e,org:e}],vn:[1,{ac:e,ai:e,biz:e,com:e,edu:e,gov:e,health:e,id:e,info:e,int:e,io:e,name:e,net:e,org:e,pro:e,angiang:e,bacgiang:e,backan:e,baclieu:e,bacninh:e,"baria-vungtau":e,bentre:e,binhdinh:e,binhduong:e,binhphuoc:e,binhthuan:e,camau:e,cantho:e,caobang:e,daklak:e,daknong:e,danang:e,dienbien:e,dongnai:e,dongthap:e,gialai:e,hagiang:e,haiduong:e,haiphong:e,hanam:e,hanoi:e,hatinh:e,haugiang:e,hoabinh:e,hungyen:e,khanhhoa:e,kiengiang:e,kontum:e,laichau:e,lamdong:e,langson:e,laocai:e,longan:e,namdinh:e,nghean:e,ninhbinh:e,ninhthuan:e,phutho:e,phuyen:e,quangbinh:e,quangnam:e,quangngai:e,quangninh:e,quangtri:e,soctrang:e,sonla:e,tayninh:e,thaibinh:e,thainguyen:e,thanhhoa:e,thanhphohochiminh:e,thuathienhue:e,tiengiang:e,travinh:e,tuyenquang:e,vinhlong:e,vinhphuc:e,yenbai:e}],vu:be,wf:[1,{biz:n,sch:n}],ws:[1,{com:e,edu:e,gov:e,net:e,org:e,advisor:a,cloud66:n,dyndns:n,mypets:n}],yt:[1,{org:n}],"xn--mgbaam7a8h":e,امارات:e,"xn--y9a3aq":e,հայ:e,"xn--54b7fta0cc":e,বাংলা:e,"xn--90ae":e,бг:e,"xn--mgbcpq6gpa1a":e,البحرين:e,"xn--90ais":e,бел:e,"xn--fiqs8s":e,中国:e,"xn--fiqz9s":e,中國:e,"xn--lgbbat1ad8j":e,الجزائر:e,"xn--wgbh1c":e,مصر:e,"xn--e1a4c":e,ею:e,"xn--qxa6a":e,ευ:e,"xn--mgbah1a3hjkrd":e,موريتانيا:e,"xn--node":e,გე:e,"xn--qxam":e,ελ:e,"xn--j6w193g":[1,{"xn--gmqw5a":e,"xn--55qx5d":e,"xn--mxtq1m":e,"xn--wcvs22d":e,"xn--uc0atv":e,"xn--od0alg":e}],香港:[1,{個人:e,公司:e,政府:e,教育:e,組織:e,網絡:e}],"xn--2scrj9c":e,ಭಾರತ:e,"xn--3hcrj9c":e,ଭାରତ:e,"xn--45br5cyl":e,ভাৰত:e,"xn--h2breg3eve":e,भारतम्:e,"xn--h2brj9c8c":e,भारोत:e,"xn--mgbgu82a":e,ڀارت:e,"xn--rvc1e0am3e":e,ഭാരതം:e,"xn--h2brj9c":e,भारत:e,"xn--mgbbh1a":e,بارت:e,"xn--mgbbh1a71e":e,بھارت:e,"xn--fpcrj9c3d":e,భారత్:e,"xn--gecrj9c":e,ભારત:e,"xn--s9brj9c":e,ਭਾਰਤ:e,"xn--45brj9c":e,ভারত:e,"xn--xkc2dl3a5ee0h":e,இந்தியா:e,"xn--mgba3a4f16a":e,ایران:e,"xn--mgba3a4fra":e,ايران:e,"xn--mgbtx2b":e,عراق:e,"xn--mgbayh7gpa":e,الاردن:e,"xn--3e0b707e":e,한국:e,"xn--80ao21a":e,қаз:e,"xn--q7ce6a":e,ລາວ:e,"xn--fzc2c9e2c":e,ලංකා:e,"xn--xkc2al3hye2a":e,இலங்கை:e,"xn--mgbc0a9azcg":e,المغرب:e,"xn--d1alf":e,мкд:e,"xn--l1acc":e,мон:e,"xn--mix891f":e,澳門:e,"xn--mix082f":e,澳门:e,"xn--mgbx4cd0ab":e,مليسيا:e,"xn--mgb9awbf":e,عمان:e,"xn--mgbai9azgqp6j":e,پاکستان:e,"xn--mgbai9a5eva00b":e,پاكستان:e,"xn--ygbi2ammx":e,فلسطين:e,"xn--90a3ac":[1,{"xn--80au":e,"xn--90azh":e,"xn--d1at":e,"xn--c1avg":e,"xn--o1ac":e,"xn--o1ach":e}],срб:[1,{ак:e,обр:e,од:e,орг:e,пр:e,упр:e}],"xn--p1ai":e,рф:e,"xn--wgbl6a":e,قطر:e,"xn--mgberp4a5d4ar":e,السعودية:e,"xn--mgberp4a5d4a87g":e,السعودیة:e,"xn--mgbqly7c0a67fbc":e,السعودیۃ:e,"xn--mgbqly7cvafr":e,السعوديه:e,"xn--mgbpl2fh":e,سودان:e,"xn--yfro4i67o":e,新加坡:e,"xn--clchc0ea0b2g2a9gcd":e,சிங்கப்பூர்:e,"xn--ogbpf8fl":e,سورية:e,"xn--mgbtf8fl":e,سوريا:e,"xn--o3cw4h":[1,{"xn--o3cyx2a":e,"xn--12co0c3b4eva":e,"xn--m3ch0j3a":e,"xn--h3cuzk1di":e,"xn--12c1fe0br":e,"xn--12cfi8ixb8l":e}],ไทย:[1,{ทหาร:e,ธุรกิจ:e,เน็ต:e,รัฐบาล:e,ศึกษา:e,องค์กร:e}],"xn--pgbs0dh":e,تونس:e,"xn--kpry57d":e,台灣:e,"xn--kprw13d":e,台湾:e,"xn--nnx388a":e,臺灣:e,"xn--j1amh":e,укр:e,"xn--mgb2ddes":e,اليمن:e,xxx:e,ye:o,za:[0,{ac:e,agric:e,alt:e,co:e,edu:e,gov:e,grondar:e,law:e,mil:e,net:e,ngo:e,nic:e,nis:e,nom:e,org:e,school:e,tm:e,web:e}],zm:[1,{ac:e,biz:e,co:e,com:e,edu:e,gov:e,info:e,mil:e,net:e,org:e,sch:e}],zw:[1,{ac:e,co:e,gov:e,mil:e,org:e}],aaa:e,aarp:e,abb:e,abbott:e,abbvie:e,abc:e,able:e,abogado:e,abudhabi:e,academy:[1,{official:n}],accenture:e,accountant:e,accountants:e,aco:e,actor:e,ads:e,adult:e,aeg:e,aetna:e,afl:e,africa:e,agakhan:e,agency:e,aig:e,airbus:e,airforce:e,airtel:e,akdn:e,alibaba:e,alipay:e,allfinanz:e,allstate:e,ally:e,alsace:e,alstom:e,amazon:e,americanexpress:e,americanfamily:e,amex:e,amfam:e,amica:e,amsterdam:e,analytics:e,android:e,anquan:e,anz:e,aol:e,apartments:e,app:[1,{adaptable:n,aiven:n,beget:a,brave:s,clerk:n,clerkstage:n,cloudflare:n,wnext:n,csb:[2,{preview:n}],convex:n,deta:n,ondigitalocean:n,easypanel:n,encr:[2,{frontend:n}],evervault:r,expo:[2,{staging:n}],edgecompute:n,"on-fleek":n,flutterflow:n,e2b:n,framer:n,github:n,hosted:a,run:[0,{"*":n,mtls:a}],web:n,hackclub:n,hasura:n,botdash:n,leapcell:n,loginline:n,lovable:n,luyani:n,medusajs:n,messerli:n,mocha:n,netlify:n,ngrok:n,"ngrok-free":n,developer:a,noop:n,northflank:a,upsun:a,railway:[0,{up:n}],replit:c,nyat:n,snowflake:[0,{"*":n,privatelink:a}],streamlit:n,storipress:n,telebit:n,typedream:n,vercel:n,wal:n,wasmer:n,bookonline:n,windsurf:n,zeabur:n,zerops:a}],apple:e,aquarelle:e,arab:e,aramco:e,archi:e,army:e,art:e,arte:e,asda:e,associates:e,athleta:e,attorney:e,auction:e,audi:e,audible:e,audio:e,auspost:e,author:e,auto:e,autos:e,aws:[1,{on:[0,{"af-south-1":l,"ap-east-1":l,"ap-northeast-1":l,"ap-northeast-2":l,"ap-northeast-3":l,"ap-south-1":l,"ap-south-2":u,"ap-southeast-1":l,"ap-southeast-2":l,"ap-southeast-3":l,"ap-southeast-4":u,"ap-southeast-5":u,"ca-central-1":l,"ca-west-1":u,"eu-central-1":l,"eu-central-2":u,"eu-north-1":l,"eu-south-1":l,"eu-south-2":u,"eu-west-1":l,"eu-west-2":l,"eu-west-3":l,"il-central-1":u,"me-central-1":u,"me-south-1":l,"sa-east-1":l,"us-east-1":l,"us-east-2":l,"us-west-1":l,"us-west-2":l,"us-gov-east-1":d,"us-gov-west-1":d}],sagemaker:[0,{"ap-northeast-1":h,"ap-northeast-2":h,"ap-south-1":h,"ap-southeast-1":h,"ap-southeast-2":h,"ca-central-1":f,"eu-central-1":h,"eu-west-1":h,"eu-west-2":h,"us-east-1":f,"us-east-2":f,"us-west-2":f,"af-south-1":g,"ap-east-1":g,"ap-northeast-3":g,"ap-south-2":S,"ap-southeast-3":g,"ap-southeast-4":S,"ca-west-1":[0,{notebook:n,"notebook-fips":n}],"eu-central-2":g,"eu-north-1":g,"eu-south-1":g,"eu-south-2":g,"eu-west-3":g,"il-central-1":g,"me-central-1":g,"me-south-1":g,"sa-east-1":g,"us-gov-east-1":b,"us-gov-west-1":b,"us-west-1":[0,{notebook:n,"notebook-fips":n,studio:n}],experiments:a}],repost:[0,{private:a}]}],axa:e,azure:e,baby:e,baidu:e,banamex:e,band:e,bank:e,bar:e,barcelona:e,barclaycard:e,barclays:e,barefoot:e,bargains:e,baseball:e,basketball:[1,{aus:n,nz:n}],bauhaus:e,bayern:e,bbc:e,bbt:e,bbva:e,bcg:e,bcn:e,beats:e,beauty:e,beer:e,berlin:e,best:e,bestbuy:e,bet:e,bharti:e,bible:e,bid:e,bike:e,bing:e,bingo:e,bio:e,black:e,blackfriday:e,blockbuster:e,blog:e,bloomberg:e,blue:e,bms:e,bmw:e,bnpparibas:e,boats:e,boehringer:e,bofa:e,bom:e,bond:e,boo:e,book:e,booking:e,bosch:e,bostik:e,boston:e,bot:e,boutique:e,box:e,bradesco:e,bridgestone:e,broadway:e,broker:e,brother:e,brussels:e,build:[1,{v0:n,windsurf:n}],builders:[1,{cloudsite:n}],business:D,buy:e,buzz:e,bzh:e,cab:e,cafe:e,cal:e,call:e,calvinklein:e,cam:e,camera:e,camp:[1,{emf:[0,{at:n}]}],canon:e,capetown:e,capital:e,capitalone:e,car:e,caravan:e,cards:e,care:e,career:e,careers:e,cars:e,casa:[1,{nabu:[0,{ui:n}]}],case:e,cash:e,casino:e,catering:e,catholic:e,cba:e,cbn:e,cbre:e,center:e,ceo:e,cern:e,cfa:e,cfd:e,chanel:e,channel:e,charity:e,chase:e,chat:e,cheap:e,chintai:e,christmas:e,chrome:e,church:e,cipriani:e,circle:e,cisco:e,citadel:e,citi:e,citic:e,city:e,claims:e,cleaning:e,click:e,clinic:e,clinique:e,clothing:e,cloud:[1,{convex:n,elementor:n,emergent:n,encoway:[0,{eu:n}],statics:a,ravendb:n,axarnet:[0,{"es-1":n}],diadem:n,jelastic:[0,{vip:n}],jele:n,"jenv-aruba":[0,{aruba:[0,{eur:[0,{it1:n}]}],it1:n}],keliweb:[2,{cs:n}],oxa:[2,{tn:n,uk:n}],primetel:[2,{uk:n}],reclaim:[0,{ca:n,uk:n,us:n}],trendhosting:[0,{ch:n,de:n}],jote:n,jotelulu:n,kuleuven:n,laravel:n,linkyard:n,magentosite:a,matlab:n,observablehq:n,perspecta:n,vapor:n,"on-rancher":a,scw:[0,{baremetal:[0,{"fr-par-1":n,"fr-par-2":n,"nl-ams-1":n}],"fr-par":[0,{cockpit:n,ddl:n,dtwh:n,fnc:[2,{functions:n}],ifr:n,k8s:M,kafk:n,mgdb:n,rdb:n,s3:n,"s3-website":n,scbl:n,whm:n}],instances:[0,{priv:n,pub:n}],k8s:n,"nl-ams":[0,{cockpit:n,ddl:n,dtwh:n,ifr:n,k8s:M,kafk:n,mgdb:n,rdb:n,s3:n,"s3-website":n,scbl:n,whm:n}],"pl-waw":[0,{cockpit:n,ddl:n,dtwh:n,ifr:n,k8s:M,kafk:n,mgdb:n,rdb:n,s3:n,"s3-website":n,scbl:n}],scalebook:n,smartlabeling:n}],servebolt:n,onstackit:[0,{runs:n}],trafficplex:n,"unison-services":n,urown:n,voorloper:n,zap:n}],club:[1,{cloudns:n,jele:n,barsy:n}],clubmed:e,coach:e,codes:[1,{owo:a}],coffee:e,college:e,cologne:e,commbank:e,community:[1,{nog:n,ravendb:n,myforum:n}],company:e,compare:e,computer:e,comsec:e,condos:e,construction:e,consulting:e,contact:e,contractors:e,cooking:e,cool:[1,{elementor:n,de:n}],corsica:e,country:e,coupon:e,coupons:e,courses:e,cpa:e,credit:e,creditcard:e,creditunion:e,cricket:e,crown:e,crs:e,cruise:e,cruises:e,cuisinella:e,cymru:e,cyou:e,dad:e,dance:e,data:e,date:e,dating:e,datsun:e,day:e,dclk:e,dds:e,deal:e,dealer:e,deals:e,degree:e,delivery:e,dell:e,deloitte:e,delta:e,democrat:e,dental:e,dentist:e,desi:e,design:[1,{graphic:n,bss:n}],dev:[1,{"12chars":n,myaddr:n,panel:n,bearblog:n,lcl:a,lclstage:a,stg:a,stgstage:a,pages:n,r2:n,workers:n,deno:n,"deno-staging":n,deta:n,lp:[2,{api:n,objects:n}],evervault:r,fly:n,githubpreview:n,gateway:a,botdash:n,inbrowser:a,"is-a-good":n,iserv:n,leapcell:n,runcontainers:n,localcert:[0,{user:a}],loginline:n,barsy:n,mediatech:n,"mocha-sandbox":n,modx:n,ngrok:n,"ngrok-free":n,"is-a-fullstack":n,"is-cool":n,"is-not-a":n,localplayer:n,xmit:n,"platter-app":n,replit:[2,{archer:n,bones:n,canary:n,global:n,hacker:n,id:n,janeway:n,kim:n,kira:n,kirk:n,odo:n,paris:n,picard:n,pike:n,prerelease:n,reed:n,riker:n,sisko:n,spock:n,staging:n,sulu:n,tarpit:n,teams:n,tucker:n,wesley:n,worf:n}],crm:[0,{d:a,w:a,wa:a,wb:a,wc:a,wd:a,we:a,wf:a}],erp:cn,vercel:n,webhare:a,hrsn:n,"is-a":n}],dhl:e,diamonds:e,diet:e,digital:[1,{cloudapps:[2,{london:n}]}],direct:[1,{libp2p:n}],directory:e,discount:e,discover:e,dish:e,diy:e,dnp:e,docs:e,doctor:e,dog:e,domains:e,dot:e,download:e,drive:e,dtv:e,dubai:e,dupont:e,durban:e,dvag:e,dvr:e,earth:e,eat:e,eco:e,edeka:e,education:D,email:[1,{crisp:[0,{on:n}],tawk:dn,tawkto:dn}],emerck:e,energy:e,engineer:e,engineering:e,enterprises:e,epson:e,equipment:e,ericsson:e,erni:e,esq:e,estate:[1,{compute:a}],eurovision:e,eus:[1,{party:gn}],events:[1,{koobin:n,co:n}],exchange:e,expert:e,exposed:e,express:e,extraspace:e,fage:e,fail:e,fairwinds:e,faith:e,family:e,fan:e,fans:e,farm:[1,{storj:n}],farmers:e,fashion:e,fast:e,fedex:e,feedback:e,ferrari:e,ferrero:e,fidelity:e,fido:e,film:e,final:e,finance:e,financial:D,fire:e,firestone:e,firmdale:e,fish:e,fishing:e,fit:e,fitness:e,flickr:e,flights:e,flir:e,florist:e,flowers:e,fly:e,foo:e,food:e,football:e,ford:e,forex:e,forsale:e,forum:e,foundation:e,fox:e,free:e,fresenius:e,frl:e,frogans:e,frontier:e,ftr:e,fujitsu:e,fun:e,fund:e,furniture:e,futbol:e,fyi:e,gal:e,gallery:e,gallo:e,gallup:e,game:e,games:[1,{pley:n,sheezy:n}],gap:e,garden:e,gay:[1,{pages:n}],gbiz:e,gdn:[1,{cnpy:n}],gea:e,gent:e,genting:e,george:e,ggee:e,gift:e,gifts:e,gives:e,giving:e,glass:e,gle:e,global:[1,{appwrite:n}],globo:e,gmail:e,gmbh:e,gmo:e,gmx:e,godaddy:e,gold:e,goldpoint:e,golf:e,goo:e,goodyear:e,goog:[1,{cloud:n,translate:n,usercontent:a}],google:e,gop:e,got:e,grainger:e,graphics:e,gratis:e,green:e,gripe:e,grocery:e,group:[1,{discourse:n}],gucci:e,guge:e,guide:e,guitars:e,guru:e,hair:e,hamburg:e,hangout:e,haus:e,hbo:e,hdfc:e,hdfcbank:e,health:[1,{hra:n}],healthcare:e,help:e,helsinki:e,here:e,hermes:e,hiphop:e,hisamitsu:e,hitachi:e,hiv:e,hkt:e,hockey:e,holdings:e,holiday:e,homedepot:e,homegoods:e,homes:e,homesense:e,honda:e,horse:e,hospital:e,host:[1,{cloudaccess:n,freesite:n,easypanel:n,emergent:n,fastvps:n,myfast:n,tempurl:n,wpmudev:n,iserv:n,jele:n,mircloud:n,bolt:n,wp2:n,half:n}],hosting:[1,{opencraft:n}],hot:e,hotel:e,hotels:e,hotmail:e,house:e,how:e,hsbc:e,hughes:e,hyatt:e,hyundai:e,ibm:e,icbc:e,ice:e,icu:e,ieee:e,ifm:e,ikano:e,imamat:e,imdb:e,immo:e,immobilien:e,inc:e,industries:e,infiniti:e,ing:e,ink:e,institute:e,insurance:e,insure:e,international:e,intuit:e,investments:e,ipiranga:e,irish:e,ismaili:e,ist:e,istanbul:e,itau:e,itv:e,jaguar:e,java:e,jcb:e,jeep:e,jetzt:e,jewelry:e,jio:e,jll:e,jmp:e,jnj:e,joburg:e,jot:e,joy:e,jpmorgan:e,jprs:e,juegos:e,juniper:e,kaufen:e,kddi:e,kerryhotels:e,kerryproperties:e,kfh:e,kia:e,kids:e,kim:e,kindle:e,kitchen:e,kiwi:e,koeln:e,komatsu:e,kosher:e,kpmg:e,kpn:e,krd:[1,{co:n,edu:n}],kred:e,kuokgroup:e,kyoto:e,lacaixa:e,lamborghini:e,lamer:e,land:e,landrover:e,lanxess:e,lasalle:e,lat:e,latino:e,latrobe:e,law:e,lawyer:e,lds:e,lease:e,leclerc:e,lefrak:e,legal:e,lego:e,lexus:e,lgbt:e,lidl:e,life:e,lifeinsurance:e,lifestyle:e,lighting:e,like:e,lilly:e,limited:e,limo:e,lincoln:e,link:[1,{myfritz:n,cyon:n,joinmc:n,dweb:a,inbrowser:a,nftstorage:Ne,mypep:n,storacha:Ne,w3s:Ne}],live:[1,{aem:n,hlx:n,ewp:a}],living:e,llc:e,llp:e,loan:e,loans:e,locker:e,locus:e,lol:[1,{omg:n}],london:e,lotte:e,lotto:e,love:e,lpl:e,lplfinancial:e,ltd:e,ltda:e,lundbeck:e,luxe:e,luxury:e,madrid:e,maif:e,maison:e,makeup:e,man:e,management:e,mango:e,map:e,market:e,marketing:e,markets:e,marriott:e,marshalls:e,mattel:e,mba:e,mckinsey:e,med:e,media:Se,meet:e,melbourne:e,meme:e,memorial:e,men:e,menu:[1,{barsy:n,barsyonline:n}],merck:e,merckmsd:e,miami:e,microsoft:e,mini:e,mint:e,mit:e,mitsubishi:e,mlb:e,mls:e,mma:e,mobile:e,moda:e,moe:e,moi:e,mom:e,monash:e,money:e,monster:e,mormon:e,mortgage:e,moscow:e,moto:e,motorcycles:e,mov:e,movie:e,msd:e,mtn:e,mtr:e,music:e,nab:e,nagoya:e,navy:e,nba:e,nec:e,netbank:e,netflix:e,network:[1,{aem:n,alces:a,co:n,arvo:n,azimuth:n,tlon:n}],neustar:e,new:e,news:[1,{noticeable:n}],next:e,nextdirect:e,nexus:e,nfl:e,ngo:e,nhk:e,nico:e,nike:e,nikon:e,ninja:e,nissan:e,nissay:e,nokia:e,norton:e,now:e,nowruz:e,nowtv:e,nra:e,nrw:e,ntt:e,nyc:e,obi:e,observer:e,office:e,okinawa:e,olayan:e,olayangroup:e,ollo:e,omega:e,one:[1,{kin:a,service:n,website:n}],ong:[1,{obl:n}],onl:e,online:[1,{eero:n,"eero-stage":n,websitebuilder:n,leapcell:n,barsy:n}],ooo:e,open:e,oracle:e,orange:[1,{tech:n}],organic:e,origins:e,osaka:e,otsuka:e,ott:e,ovh:[1,{nerdpol:n}],page:[1,{aem:n,hlx:n,translated:n,codeberg:n,heyflow:n,prvcy:n,rocky:n,statichost:n,pdns:n,plesk:n}],panasonic:e,paris:e,pars:e,partners:e,parts:e,party:e,pay:e,pccw:e,pet:e,pfizer:e,pharmacy:e,phd:e,philips:e,phone:e,photo:e,photography:e,photos:Se,physio:e,pics:e,pictet:e,pictures:[1,{1337:n}],pid:e,pin:e,ping:e,pink:e,pioneer:e,pizza:[1,{ngrok:n}],place:D,play:e,playstation:e,plumbing:e,plus:[1,{playit:[2,{at:a,with:n}]}],pnc:e,pohl:e,poker:e,politie:e,porn:e,praxi:e,press:e,prime:e,prod:e,productions:e,prof:e,progressive:e,promo:e,properties:e,property:e,protection:e,pru:e,prudential:e,pub:[1,{id:a,kin:a,barsy:n}],pwc:e,qpon:e,quebec:e,quest:e,racing:e,radio:e,read:e,realestate:e,realtor:e,realty:e,recipes:e,red:e,redumbrella:e,rehab:e,reise:e,reisen:e,reit:e,reliance:e,ren:e,rent:e,rentals:e,repair:e,report:e,republican:e,rest:e,restaurant:e,review:e,reviews:[1,{aem:n}],rexroth:e,rich:e,richardli:e,ricoh:e,ril:e,rio:e,rip:[1,{clan:n}],rocks:[1,{myddns:n,stackit:n,"lima-city":n,webspace:n}],rodeo:e,rogers:e,room:e,rsvp:e,rugby:e,ruhr:e,run:[1,{appwrite:a,canva:n,development:n,ravendb:n,liara:[2,{iran:n}],lovable:n,needle:n,build:a,code:a,database:a,migration:a,onporter:n,repl:n,stackit:n,val:cn,vercel:n,wix:n}],rwe:e,ryukyu:e,saarland:e,safe:e,safety:e,sakura:e,sale:e,salon:e,samsclub:e,samsung:e,sandvik:e,sandvikcoromant:e,sanofi:e,sap:e,sarl:e,sas:e,save:e,saxo:e,sbi:e,sbs:e,scb:e,schaeffler:e,schmidt:e,scholarships:e,school:e,schule:e,schwarz:e,science:e,scot:[1,{gov:[2,{service:n}]}],search:e,seat:e,secure:e,security:e,seek:e,select:e,sener:e,services:[1,{loginline:n}],seven:e,sew:e,sex:e,sexy:e,sfr:e,shangrila:e,sharp:e,shell:e,shia:e,shiksha:e,shoes:e,shop:[1,{base:n,hoplix:n,barsy:n,barsyonline:n,shopware:n}],shopping:e,shouji:e,show:e,silk:e,sina:e,singles:e,site:[1,{square:n,canva:j,cloudera:a,convex:n,cyon:n,caffeine:n,fastvps:n,figma:n,"figma-gov":n,preview:n,heyflow:n,jele:n,jouwweb:n,loginline:n,barsy:n,co:n,notion:n,omniwe:n,opensocial:n,madethis:n,support:n,platformsh:a,tst:a,byen:n,srht:n,novecore:n,cpanel:n,wpsquared:n,sourcecraft:n}],ski:e,skin:e,sky:e,skype:e,sling:e,smart:e,smile:e,sncf:e,soccer:e,social:e,softbank:e,software:e,sohu:e,solar:e,solutions:e,song:e,sony:e,soy:e,spa:e,space:[1,{myfast:n,heiyu:n,hf:[2,{static:n}],"app-ionos":n,project:n,uber:n,xs4all:n}],sport:e,spot:e,srl:e,stada:e,staples:e,star:e,statebank:e,statefarm:e,stc:e,stcgroup:e,stockholm:e,storage:e,store:[1,{barsy:n,sellfy:n,shopware:n,storebase:n}],stream:e,studio:e,study:e,style:e,sucks:e,supplies:e,supply:e,support:[1,{barsy:n}],surf:e,surgery:e,suzuki:e,swatch:e,swiss:e,sydney:e,systems:[1,{knightpoint:n}],tab:e,taipei:e,talk:e,taobao:e,target:e,tatamotors:e,tatar:e,tattoo:e,tax:e,taxi:e,tci:e,tdk:e,team:[1,{discourse:n,jelastic:n}],tech:[1,{cleverapps:n}],technology:D,temasek:e,tennis:e,teva:e,thd:e,theater:e,theatre:e,tiaa:e,tickets:e,tienda:e,tips:e,tires:e,tirol:e,tjmaxx:e,tjx:e,tkmaxx:e,tmall:e,today:[1,{prequalifyme:n}],tokyo:e,tools:[1,{addr:ln,myaddr:n}],top:[1,{ntdll:n,wadl:a}],toray:e,toshiba:e,total:e,tours:e,town:e,toyota:e,toys:e,trade:e,trading:e,training:e,travel:e,travelers:e,travelersinsurance:e,trust:e,trv:e,tube:e,tui:e,tunes:e,tushu:e,tvs:e,ubank:e,ubs:e,unicom:e,university:e,uno:e,uol:e,ups:e,vacations:e,vana:e,vanguard:e,vegas:e,ventures:e,verisign:e,versicherung:e,vet:e,viajes:e,video:e,vig:e,viking:e,villas:e,vin:e,vip:[1,{hidns:n}],virgin:e,visa:e,vision:e,viva:e,vivo:e,vlaanderen:e,vodka:e,volvo:e,vote:e,voting:e,voto:e,voyage:e,wales:e,walmart:e,walter:e,wang:e,wanggou:e,watch:e,watches:e,weather:e,weatherchannel:e,webcam:e,weber:e,website:Se,wed:e,wedding:e,weibo:e,weir:e,whoswho:e,wien:e,wiki:Se,williamhill:e,win:e,windows:e,wine:e,winners:e,wme:e,wolterskluwer:e,woodside:e,work:e,works:e,world:e,wow:e,wtc:e,wtf:e,xbox:e,xerox:e,xihuan:e,xin:e,"xn--11b4c3d":e,कॉम:e,"xn--1ck2e1b":e,セール:e,"xn--1qqw23a":e,佛山:e,"xn--30rr7y":e,慈善:e,"xn--3bst00m":e,集团:e,"xn--3ds443g":e,在线:e,"xn--3pxu8k":e,点看:e,"xn--42c2d9a":e,คอม:e,"xn--45q11c":e,八卦:e,"xn--4gbrim":e,موقع:e,"xn--55qw42g":e,公益:e,"xn--55qx5d":e,公司:e,"xn--5su34j936bgsg":e,香格里拉:e,"xn--5tzm5g":e,网站:e,"xn--6frz82g":e,移动:e,"xn--6qq986b3xl":e,我爱你:e,"xn--80adxhks":e,москва:e,"xn--80aqecdr1a":e,католик:e,"xn--80asehdb":e,онлайн:e,"xn--80aswg":e,сайт:e,"xn--8y0a063a":e,联通:e,"xn--9dbq2a":e,קום:e,"xn--9et52u":e,时尚:e,"xn--9krt00a":e,微博:e,"xn--b4w605ferd":e,淡马锡:e,"xn--bck1b9a5dre4c":e,ファッション:e,"xn--c1avg":e,орг:e,"xn--c2br7g":e,नेट:e,"xn--cck2b3b":e,ストア:e,"xn--cckwcxetd":e,アマゾン:e,"xn--cg4bki":e,삼성:e,"xn--czr694b":e,商标:e,"xn--czrs0t":e,商店:e,"xn--czru2d":e,商城:e,"xn--d1acj3b":e,дети:e,"xn--eckvdtc9d":e,ポイント:e,"xn--efvy88h":e,新闻:e,"xn--fct429k":e,家電:e,"xn--fhbei":e,كوم:e,"xn--fiq228c5hs":e,中文网:e,"xn--fiq64b":e,中信:e,"xn--fjq720a":e,娱乐:e,"xn--flw351e":e,谷歌:e,"xn--fzys8d69uvgm":e,電訊盈科:e,"xn--g2xx48c":e,购物:e,"xn--gckr3f0f":e,クラウド:e,"xn--gk3at1e":e,通販:e,"xn--hxt814e":e,网店:e,"xn--i1b6b1a6a2e":e,संगठन:e,"xn--imr513n":e,餐厅:e,"xn--io0a7i":e,网络:e,"xn--j1aef":e,ком:e,"xn--jlq480n2rg":e,亚马逊:e,"xn--jvr189m":e,食品:e,"xn--kcrx77d1x4a":e,飞利浦:e,"xn--kput3i":e,手机:e,"xn--mgba3a3ejt":e,ارامكو:e,"xn--mgba7c0bbn0a":e,العليان:e,"xn--mgbab2bd":e,بازار:e,"xn--mgbca7dzdo":e,ابوظبي:e,"xn--mgbi4ecexp":e,كاثوليك:e,"xn--mgbt3dhd":e,همراه:e,"xn--mk1bu44c":e,닷컴:e,"xn--mxtq1m":e,政府:e,"xn--ngbc5azd":e,شبكة:e,"xn--ngbe9e0a":e,بيتك:e,"xn--ngbrx":e,عرب:e,"xn--nqv7f":e,机构:e,"xn--nqv7fs00ema":e,组织机构:e,"xn--nyqy26a":e,健康:e,"xn--otu796d":e,招聘:e,"xn--p1acf":[1,{"xn--90amc":n,"xn--j1aef":n,"xn--j1ael8b":n,"xn--h1ahn":n,"xn--j1adp":n,"xn--c1avg":n,"xn--80aaa0cvac":n,"xn--h1aliz":n,"xn--90a1af":n,"xn--41a":n}],рус:[1,{биз:n,ком:n,крым:n,мир:n,мск:n,орг:n,самара:n,сочи:n,спб:n,я:n}],"xn--pssy2u":e,大拿:e,"xn--q9jyb4c":e,みんな:e,"xn--qcka1pmc":e,グーグル:e,"xn--rhqv96g":e,世界:e,"xn--rovu88b":e,書籍:e,"xn--ses554g":e,网址:e,"xn--t60b56a":e,닷넷:e,"xn--tckwe":e,コム:e,"xn--tiq49xqyj":e,天主教:e,"xn--unup4y":e,游戏:e,"xn--vermgensberater-ctb":e,vermögensberater:e,"xn--vermgensberatung-pwb":e,vermögensberatung:e,"xn--vhquv":e,企业:e,"xn--vuq861b":e,信息:e,"xn--w4r85el8fhu5dnra":e,嘉里大酒店:e,"xn--w4rs40l":e,嘉里:e,"xn--xhq521b":e,广东:e,"xn--zfr164b":e,政务:e,xyz:[1,{caffeine:n,botdash:n,telebit:a}],yachts:e,yahoo:e,yamaxun:e,yandex:e,yodobashi:e,yoga:e,yokohama:e,you:e,youtube:e,yun:e,zappos:e,zara:e,zero:e,zip:e,zone:[1,{triton:a,stackit:n,lima:n}],zuerich:e}]})();function Cn(e,n,t,o){let a=null,s=n;for(;s!==void 0&&((s[0]&o)!==0&&(a={index:t+1,isIcann:s[0]===1,isPrivate:s[0]===2}),t!==-1);){const r=s[1];s=Object.prototype.hasOwnProperty.call(r,e[t])?r[e[t]]:r["*"],t-=1}return a}function $a(e,n,t){var o;if(Ka(e,n,t))return;const a=e.split("."),s=(n.allowPrivateDomains?2:0)|(n.allowIcannDomains?1:0),r=Cn(a,Xa,a.length-1,s);if(r!==null){t.isIcann=r.isIcann,t.isPrivate=r.isPrivate,t.publicSuffix=a.slice(r.index+1).join(".");return}const c=Cn(a,_a,a.length-1,s);if(c!==null){t.isIcann=c.isIcann,t.isPrivate=c.isPrivate,t.publicSuffix=a.slice(c.index).join(".");return}t.isIcann=!1,t.isPrivate=!1,t.publicSuffix=(o=a[a.length-1])!==null&&o!==void 0?o:null}const In=Qa();function eo(e,n={}){return Ja(In),Fa(e,3,$a,n,In).domain}function dt(e,n){return!!(n===e||e.indexOf(n)===0&&(n[n.length-1]==="/"||e.startsWith(n)&&e[n.length]==="/"))}var Tn=["local","example","invalid","localhost","test"],no=["localhost","invalid"],to={allowSpecialUseDomain:!1,ignoreError:!1};function Xe(e,n={}){n={...to,...n};const t=e.split("."),o=t[t.length-1],a=!!n.allowSpecialUseDomain,s=!!n.ignoreError;if(a&&o!==void 0&&Tn.includes(o)){if(t.length>1)return`${t[t.length-2]}.${o}`;if(no.includes(o))return o}if(!s&&o!==void 0&&Tn.includes(o))throw new Error(`Cookie has domain set to the public suffix "${o}" which is a special use domain. To allow this, configure your CookieJar with {allowSpecialUseDomain: true, rejectPublicSuffixes: false}.`);const r=eo(e,{allowIcannDomains:!0,allowPrivateDomains:!0});if(r)return r}function ao(e,n){const t=Xe(e,{allowSpecialUseDomain:n});if(!t)return;if(t==e)return[e];e.slice(-1)=="."&&(e=e.slice(0,-1));const a=e.slice(0,-(t.length+1)).split(".").reverse();let s=t;const r=[s];for(;a.length;)s=`${a.shift()}.${s}`,r.push(s);return r}var gt=class{constructor(){this.synchronous=!1}findCookie(e,n,t,o){throw new Error("findCookie is not implemented")}findCookies(e,n,t=!1,o){throw new Error("findCookies is not implemented")}putCookie(e,n){throw new Error("putCookie is not implemented")}updateCookie(e,n,t){throw new Error("updateCookie is not implemented")}removeCookie(e,n,t,o){throw new Error("removeCookie is not implemented")}removeCookies(e,n,t){throw new Error("removeCookies is not implemented")}removeAllCookies(e){throw new Error("removeAllCookies is not implemented")}getAllCookies(e){throw new Error("getAllCookies is not implemented (therefore jar cannot be serialized)")}},_e=e=>Object.prototype.toString.call(e),oo=(e,n)=>typeof e.join!="function"?_e(e):(n.add(e),e.map(o=>o==null||n.has(o)?"":pt(o,n)).join()),pt=(e,n=new WeakSet)=>typeof e!="object"||e===null?String(e):typeof e.toString=="function"?Array.isArray(e)?oo(e,n):String(e):_e(e),Oe=e=>pt(e);function N(e){let n,t,o;const a=new Promise((s,r)=>{t=s,o=r});return typeof e=="function"?n=(s,r)=>{try{s?e(s):e(null,r)}catch(c){o(c instanceof Error?c:new Error)}}:n=(s,r)=>{try{s?o(s):t(r)}catch(c){o(c instanceof Error?c:new Error)}},{promise:a,callback:n,resolve:s=>(n(null,s),a),reject:s=>(n(s),a)}}function pe(e,n){return e in n}var mt=class extends gt{constructor(){super(),this.synchronous=!0,this.idx=Object.create(null)}findCookie(e,n,t,o){const a=N(o);if(e==null||n==null||t==null)return a.resolve(void 0);const s=this.idx[e]?.[n]?.[t];return a.resolve(s)}findCookies(e,n,t=!1,o){typeof t=="function"&&(o=t,t=!0);const a=[],s=N(o);if(!e)return s.resolve([]);let r;n?r=function(u){for(const d in u)if(dt(n,d)){const g=u[d];for(const h in g){const S=g[h];S&&a.push(S)}}}:r=function(u){for(const d in u){const g=u[d];for(const h in g){const S=g[h];S&&a.push(S)}}};const c=ao(e,t)||[e],i=this.idx;return c.forEach(l=>{const u=i[l];u&&r(u)}),s.resolve(a)}putCookie(e,n){const t=N(n),{domain:o,path:a,key:s}=e;if(o==null||a==null||s==null)return t.resolve(void 0);const r=this.idx[o]??Object.create(null);this.idx[o]=r;const c=r[a]??Object.create(null);return r[a]=c,c[s]=e,t.resolve(void 0)}updateCookie(e,n,t){if(t)this.putCookie(n,t);else return this.putCookie(n)}removeCookie(e,n,t,o){const a=N(o);return delete this.idx[e]?.[n]?.[t],a.resolve(void 0)}removeCookies(e,n,t){const o=N(t),a=this.idx[e];return a&&(n?delete a[n]:delete this.idx[e]),o.resolve(void 0)}removeAllCookies(e){const n=N(e);return this.idx=Object.create(null),n.resolve(void 0)}getAllCookies(e){const n=N(e),t=[],o=this.idx;return Object.keys(o).forEach(s=>{const r=o[s]??{};Object.keys(r).forEach(i=>{const l=r[i]??{};Object.keys(l).forEach(d=>{const g=l[d];g!=null&&t.push(g)})})}),t.sort((s,r)=>(s.creationIndex||0)-(r.creationIndex||0)),n.resolve(t)}};function je(e){return ft(e)&&e!==""}function $e(e){return e===""||e instanceof String&&e.toString()===""}function ft(e){return typeof e=="string"||e instanceof String}function ke(e){return _e(e)==="[object Object]"}function ie(e,n,t){if(e)return;const o=typeof n=="function"?n:void 0;let a=typeof n=="function"?t:n;ke(a)||(a="[object Object]");const s=new ht(Oe(a));if(o)o(s);else throw s}var ht=class extends Error{},so="6.0.0",X={SILENT:"silent",STRICT:"strict",DISABLED:"unsafe-disabled"};Object.freeze(X);var ro=`
\\[?(?:
(?:[a-fA-F\\d]{1,4}:){7}(?:[a-fA-F\\d]{1,4}|:)|
(?:[a-fA-F\\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|:[a-fA-F\\d]{1,4}|:)|
(?:[a-fA-F\\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,2}|:)|
(?:[a-fA-F\\d]{1,4}:){4}(?:(?::[a-fA-F\\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,3}|:)|
(?:[a-fA-F\\d]{1,4}:){3}(?:(?::[a-fA-F\\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,4}|:)|
(?:[a-fA-F\\d]{1,4}:){2}(?:(?::[a-fA-F\\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,5}|:)|
(?:[a-fA-F\\d]{1,4}:){1}(?:(?::[a-fA-F\\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,6}|:)|
(?::(?:(?::[a-fA-F\\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}|(?::[a-fA-F\\d]{1,4}){1,7}|:))
)(?:%[0-9a-zA-Z]{1,})?\\]?
`.replace(/\s*\/\/.*$/gm,"").replace(/\n/g,"").trim(),en=new RegExp(`^${ro}$`),io="(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])",lo=new RegExp(`^${io}$`);function Mn(e){return new URL(`http://${e}`).hostname}function ve(e){if(e==null)return;let n=e.trim().replace(/^\./,"");return en.test(n)?(n.startsWith("[")||(n="["+n),n.endsWith("]")||(n=n+"]"),Mn(n).slice(1,-1)):/[^\u0001-\u007f]/.test(n)?Mn(n):n.toLowerCase()}function co(e){return e.toUTCString()}var uo=/[\x09\x20-\x2F\x3B-\x40\x5B-\x60\x7B-\x7E]/,G={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};function Be(e,n,t,o){let a=0;for(;a<e.length;){const s=e.charCodeAt(a);if(s<=47||s>=58)break;a++}if(!(a<n||a>t)&&!(!o&&a!=e.length))return parseInt(e.slice(0,a),10)}function go(e){const n=e.split(":"),t=[0,0,0];if(n.length===3){for(let o=0;o<3;o++){const a=o==2,s=n[o];if(s===void 0)return;const r=Be(s,1,2,a);if(r===void 0)return;t[o]=r}return t}}function po(e){switch(e=String(e).slice(0,3).toLowerCase(),e){case"jan":return G.jan;case"feb":return G.feb;case"mar":return G.mar;case"apr":return G.apr;case"may":return G.may;case"jun":return G.jun;case"jul":return G.jul;case"aug":return G.aug;case"sep":return G.sep;case"oct":return G.oct;case"nov":return G.nov;case"dec":return G.dec;default:return}}function Ue(e){if(!e)return;const n=e.split(uo);let t,o,a,s,r,c;for(let i=0;i<n.length;i++){const l=(n[i]??"").trim();if(l.length){if(a===void 0){const u=go(l);if(u){t=u[0],o=u[1],a=u[2];continue}}if(s===void 0){const u=Be(l,1,2,!0);if(u!==void 0){s=u;continue}}if(r===void 0){const u=po(l);if(u!==void 0){r=u;continue}}if(c===void 0){const u=Be(l,2,4,!0);u!==void 0&&(c=u,c>=70&&c<=99?c+=1900:c>=0&&c<=69&&(c+=2e3))}}}if(!(s===void 0||r===void 0||c===void 0||t===void 0||o===void 0||a===void 0||s<1||s>31||c<1601||t>23||o>59||a>59))return new Date(Date.UTC(c,r,s,t,o,a))}var mo=/^[\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]+$/,fo=/[\x20-\x3A\x3C-\x7E]+/,En=/[\x00-\x1F]/,Rn=[`
`,"\r","\0"];function ho(e){if($e(e))return e;for(let n=0;n<Rn.length;n++){const t=Rn[n],o=t?e.indexOf(t):-1;o!==-1&&(e=e.slice(0,o))}return e}function bo(e,n){e=ho(e);let t=e.indexOf("=");if(n)t===0&&(e=e.substring(1),t=e.indexOf("="));else if(t<=0)return;let o,a;if(t<=0?(o="",a=e.trim()):(o=e.slice(0,t).trim(),a=e.slice(t+1).trim()),En.test(o)||En.test(a))return;const s=new q;return s.key=o,s.value=a,s}function So(e,n){if($e(e)||!ft(e))return;e=e.trim();const t=e.indexOf(";"),o=t===-1?e:e.slice(0,t),a=bo(o,n?.loose??!1);if(!a)return;if(t===-1)return a;const s=e.slice(t+1).trim();if(s.length===0)return a;const r=s.split(";");for(;r.length;){const c=(r.shift()??"").trim();if(c.length===0)continue;const i=c.indexOf("=");let l,u;switch(i===-1?(l=c,u=null):(l=c.slice(0,i),u=c.slice(i+1)),l=l.trim().toLowerCase(),u&&(u=u.trim()),l){case"expires":if(u){const d=Ue(u);d&&(a.expires=d)}break;case"max-age":if(u&&/^-?[0-9]+$/.test(u)){const d=parseInt(u,10);a.setMaxAge(d)}break;case"domain":if(u){const d=u.trim().replace(/^\./,"");d&&(a.domain=d.toLowerCase())}break;case"path":a.path=u&&u[0]==="/"?u:null;break;case"secure":a.secure=!0;break;case"httponly":a.httpOnly=!0;break;case"samesite":switch(u?u.toLowerCase():""){case"strict":a.sameSite="strict";break;case"lax":a.sameSite="lax";break;case"none":a.sameSite="none";break;default:a.sameSite=void 0;break}break;default:a.extensions=a.extensions||[],a.extensions.push(c);break}}return a}function Nn(e){if(!e||$e(e))return;let n;if(typeof e=="string")try{n=JSON.parse(e)}catch{return}else n=e;const t=new q;return q.serializableProperties.forEach(o=>{if(n&&typeof n=="object"&&pe(o,n)){const a=n[o];if(a===void 0||pe(o,I)&&a===I[o])return;switch(o){case"key":case"value":case"sameSite":typeof a=="string"&&(t[o]=a);break;case"expires":case"creation":case"lastAccessed":typeof a=="number"||typeof a=="string"||a instanceof Date?t[o]=n[o]=="Infinity"?"Infinity":new Date(a):a===null&&(t[o]=null);break;case"maxAge":(typeof a=="number"||a==="Infinity"||a==="-Infinity")&&(t[o]=a);break;case"domain":case"path":(typeof a=="string"||a===null)&&(t[o]=a);break;case"secure":case"httpOnly":typeof a=="boolean"&&(t[o]=a);break;case"extensions":Array.isArray(a)&&a.every(s=>typeof s=="string")&&(t[o]=a);break;case"hostOnly":case"pathIsDefault":(typeof a=="boolean"||a===null)&&(t[o]=a);break}}}),t}var I={key:"",value:"",expires:"Infinity",maxAge:null,domain:null,path:null,secure:!1,httpOnly:!1,extensions:null,hostOnly:null,pathIsDefault:null,creation:null,lastAccessed:null,sameSite:void 0},me=class U{constructor(n={}){this.key=n.key??I.key,this.value=n.value??I.value,this.expires=n.expires??I.expires,this.maxAge=n.maxAge??I.maxAge,this.domain=n.domain??I.domain,this.path=n.path??I.path,this.secure=n.secure??I.secure,this.httpOnly=n.httpOnly??I.httpOnly,this.extensions=n.extensions??I.extensions,this.creation=n.creation??I.creation,this.hostOnly=n.hostOnly??I.hostOnly,this.pathIsDefault=n.pathIsDefault??I.pathIsDefault,this.lastAccessed=n.lastAccessed??I.lastAccessed,this.sameSite=n.sameSite??I.sameSite,this.creation=n.creation??new Date,Object.defineProperty(this,"creationIndex",{configurable:!1,enumerable:!1,writable:!0,value:++U.cookiesCreated}),this.creationIndex=U.cookiesCreated}[Symbol.for("nodejs.util.inspect.custom")](){const n=Date.now(),t=this.hostOnly!=null?this.hostOnly.toString():"?",o=this.creation&&this.creation!=="Infinity"?`${String(n-this.creation.getTime())}ms`:"?",a=this.lastAccessed&&this.lastAccessed!=="Infinity"?`${String(n-this.lastAccessed.getTime())}ms`:"?";return`Cookie="${this.toString()}; hostOnly=${t}; aAge=${a}; cAge=${o}"`}toJSON(){const n={};for(const t of U.serializableProperties){const o=this[t];if(o!==I[t])switch(t){case"key":case"value":case"sameSite":typeof o=="string"&&(n[t]=o);break;case"expires":case"creation":case"lastAccessed":typeof o=="number"||typeof o=="string"||o instanceof Date?n[t]=o=="Infinity"?"Infinity":new Date(o).toISOString():o===null&&(n[t]=null);break;case"maxAge":(typeof o=="number"||o==="Infinity"||o==="-Infinity")&&(n[t]=o);break;case"domain":case"path":(typeof o=="string"||o===null)&&(n[t]=o);break;case"secure":case"httpOnly":typeof o=="boolean"&&(n[t]=o);break;case"extensions":Array.isArray(o)&&(n[t]=o);break;case"hostOnly":case"pathIsDefault":(typeof o=="boolean"||o===null)&&(n[t]=o);break}}return n}clone(){return Nn(this.toJSON())}validate(){if(!this.value||!mo.test(this.value)||this.expires!="Infinity"&&!(this.expires instanceof Date)&&!Ue(this.expires)||this.maxAge!=null&&this.maxAge!=="Infinity"&&(this.maxAge==="-Infinity"||this.maxAge<=0)||this.path!=null&&!fo.test(this.path))return!1;const n=this.cdomain();return!(n&&(n.match(/\.$/)||Xe(n)==null))}setExpires(n){n instanceof Date?this.expires=n:this.expires=Ue(n)||"Infinity"}setMaxAge(n){n===1/0?this.maxAge="Infinity":n===-1/0?this.maxAge="-Infinity":this.maxAge=n}cookieString(){const n=this.value||"";return this.key?`${this.key}=${n}`:n}toString(){let n=this.cookieString();return this.expires!="Infinity"&&this.expires instanceof Date&&(n+=`; Expires=${co(this.expires)}`),this.maxAge!=null&&this.maxAge!=1/0&&(n+=`; Max-Age=${String(this.maxAge)}`),this.domain&&!this.hostOnly&&(n+=`; Domain=${this.domain}`),this.path&&(n+=`; Path=${this.path}`),this.secure&&(n+="; Secure"),this.httpOnly&&(n+="; HttpOnly"),this.sameSite&&this.sameSite!=="none"&&(this.sameSite.toLowerCase()===U.sameSiteCanonical.lax.toLowerCase()?n+=`; SameSite=${U.sameSiteCanonical.lax}`:this.sameSite.toLowerCase()===U.sameSiteCanonical.strict.toLowerCase()?n+=`; SameSite=${U.sameSiteCanonical.strict}`:n+=`; SameSite=${this.sameSite}`),this.extensions&&this.extensions.forEach(t=>{n+=`; ${t}`}),n}TTL(n=Date.now()){if(this.maxAge!=null&&typeof this.maxAge=="number")return this.maxAge<=0?0:this.maxAge*1e3;const t=this.expires;return t==="Infinity"?1/0:(t?.getTime()??n)-(n||Date.now())}expiryTime(n){if(this.maxAge!=null){const t=n||this.lastAccessed||new Date,o=typeof this.maxAge=="number"?this.maxAge:-1/0,a=o<=0?-1/0:o*1e3;return t==="Infinity"?1/0:t.getTime()+a}return this.expires=="Infinity"?1/0:this.expires?this.expires.getTime():void 0}expiryDate(n){const t=this.expiryTime(n);return t==1/0?new Date(2147483647e3):t==-1/0?new Date(0):t==null?void 0:new Date(t)}isPersistent(){return this.maxAge!=null||this.expires!="Infinity"}canonicalizedDomain(){return ve(this.domain)}cdomain(){return ve(this.domain)}static parse(n,t){return So(n,t)}static fromJSON(n){return Nn(n)}};me.cookiesCreated=0;me.sameSiteLevel={strict:3,lax:2,none:1};me.sameSiteCanonical={strict:"Strict",lax:"Lax"};me.serializableProperties=["key","value","expires","maxAge","domain","path","secure","httpOnly","extensions","hostOnly","pathIsDefault","creation","lastAccessed","sameSite"];var q=me,jn=2147483647e3;function zn(e,n){let t;const o=e.path?e.path.length:0;if(t=(n.path?n.path.length:0)-o,t!==0)return t;const s=e.creation&&e.creation instanceof Date?e.creation.getTime():jn,r=n.creation&&n.creation instanceof Date?n.creation.getTime():jn;return t=s-r,t!==0||(t=(e.creationIndex||0)-(n.creationIndex||0)),t}function yo(e){if(!e||e.slice(0,1)!=="/")return"/";if(e==="/")return e;const n=e.lastIndexOf("/");return n===0?"/":e.slice(0,n)}var Do=/(?:^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$)|(?:^(?:(?:[a-f\d]{1,4}:){7}(?:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){6}(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|:[a-f\d]{1,4}|:)|(?:[a-f\d]{1,4}:){5}(?::(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,2}|:)|(?:[a-f\d]{1,4}:){4}(?:(?::[a-f\d]{1,4}){0,1}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,3}|:)|(?:[a-f\d]{1,4}:){3}(?:(?::[a-f\d]{1,4}){0,2}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,4}|:)|(?:[a-f\d]{1,4}:){2}(?:(?::[a-f\d]{1,4}){0,3}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,5}|:)|(?:[a-f\d]{1,4}:){1}(?:(?::[a-f\d]{1,4}){0,4}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,6}|:)|(?::(?:(?::[a-f\d]{1,4}){0,5}:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}|(?::[a-f\d]{1,4}){1,7}|:)))$)/;function qn(e,n,t){if(e==null||n==null)return;let o,a;if(o=e,a=n,o==null||a==null)return;if(o==a)return!0;const s=o.lastIndexOf(a);return s<=0||o.length!==a.length+s||o.substring(s-1,s)!=="."?!1:!Do.test(o)}function ko(e){const n=e.split(".");return n.length===4&&n[0]!==void 0&&parseInt(n[0],10)===127}function Ao(e){return e==="::1"}function vo(e){return e.endsWith(".localhost")}function wo(e){const n=e.toLowerCase();return n==="localhost"||vo(n)}function xo(e){return e.length>=2&&e.startsWith("[")&&e.endsWith("]")?e.substring(1,e.length-1):e}function Po(e,n=!0){let t;if(typeof e=="string")try{t=new URL(e)}catch{return!1}else t=e;const o=t.protocol.replace(":","").toLowerCase(),a=xo(t.hostname).replace(/\.+$/,"");return o==="https"||o==="wss"?!0:n?lo.test(a)?ko(a):en.test(a)?Ao(a):wo(a):!1}var Co={loose:!1,sameSiteContext:void 0,ignoreError:!1,http:!0},Ln={http:!0,expire:!0,allPaths:!1,sameSiteContext:void 0,sort:void 0},ze='Invalid sameSiteContext option for getCookies(); expected one of "strict", "lax", or "none"';function Gn(e){if(e&&typeof e=="object"&&"hostname"in e&&typeof e.hostname=="string"&&"pathname"in e&&typeof e.pathname=="string"&&"protocol"in e&&typeof e.protocol=="string")return{hostname:e.hostname,pathname:e.pathname,protocol:e.protocol};if(typeof e=="string")try{return new URL(decodeURI(e))}catch{return new URL(e)}else throw new ht("`url` argument is not a string or URL.")}function Vn(e){const n=String(e).toLowerCase();if(n==="none"||n==="lax"||n==="strict")return n}function Io(e){return!(typeof e.key=="string"&&e.key.startsWith("__Secure-"))||e.secure}function To(e){return!(typeof e.key=="string"&&e.key.startsWith("__Host-"))||!!(e.secure&&e.hostOnly&&e.path!=null&&e.path==="/")}function De(e){const n=e.toLowerCase();switch(n){case X.STRICT:case X.SILENT:case X.DISABLED:return n;default:return X.SILENT}}var Mo=class ge{constructor(n,t){typeof t=="boolean"&&(t={rejectPublicSuffixes:t}),this.rejectPublicSuffixes=t?.rejectPublicSuffixes??!0,this.enableLooseMode=t?.looseMode??!1,this.allowSpecialUseDomain=t?.allowSpecialUseDomain??!0,this.allowSecureOnLocal=t?.allowSecureOnLocal??!0,this.prefixSecurity=De(t?.prefixSecurity??"silent"),this.store=n??new mt}callSync(n){if(!this.store.synchronous)throw new Error("CookieJar store is not synchronous; use async API instead.");let t=null,o;try{n.call(this,(a,s)=>{t=a,o=s})}catch(a){t=a}if(t)throw t;return o}setCookie(n,t,o,a){typeof o=="function"&&(a=o,o=void 0);const s=N(a),r=s.callback;let c;try{if(typeof t=="string"&&ie(je(t),a,Oe(o)),c=Gn(t),typeof t=="function")return s.reject(new Error("No URL was specified"));if(typeof o=="function"&&(o=Co),ie(typeof r=="function",r),!je(n)&&!ke(n)&&n instanceof String&&n.length==0)return s.resolve(void 0)}catch(b){return s.reject(b)}const i=ve(c.hostname)??null,l=o?.loose||this.enableLooseMode;let u=null;if(o?.sameSiteContext&&(u=Vn(o.sameSiteContext),!u))return s.reject(new Error(ze));if(typeof n=="string"||n instanceof String){const b=q.parse(n.toString(),{loose:l});if(!b){const m=new Error("Cookie failed to parse");return o?.ignoreError?s.resolve(void 0):s.reject(m)}n=b}else if(!(n instanceof q)){const b=new Error("First argument to setCookie must be a Cookie object or string");return o?.ignoreError?s.resolve(void 0):s.reject(b)}const d=o?.now||new Date;if(this.rejectPublicSuffixes&&n.domain)try{const b=n.cdomain();if((typeof b=="string"?Xe(b,{allowSpecialUseDomain:this.allowSpecialUseDomain,ignoreError:o?.ignoreError}):null)==null&&!en.test(n.domain)){const p=new Error("Cookie has domain set to a public suffix");return o?.ignoreError?s.resolve(void 0):s.reject(p)}}catch(b){return o?.ignoreError?s.resolve(void 0):s.reject(b)}if(n.domain){if(!qn(i??void 0,n.cdomain()??void 0)){const b=new Error(`Cookie not in this host's domain. Cookie:${n.cdomain()??"null"} Request:${i??"null"}`);return o?.ignoreError?s.resolve(void 0):s.reject(b)}n.hostOnly==null&&(n.hostOnly=!1)}else n.hostOnly=!0,n.domain=i;if((!n.path||n.path[0]!=="/")&&(n.path=yo(c.pathname),n.pathIsDefault=!0),o?.http===!1&&n.httpOnly){const b=new Error("Cookie is HttpOnly and this isn't an HTTP API");return o.ignoreError?s.resolve(void 0):s.reject(b)}if(n.sameSite!=="none"&&n.sameSite!==void 0&&u&&u==="none"){const b=new Error("Cookie is SameSite but this is a cross-origin request");return o?.ignoreError?s.resolve(void 0):s.reject(b)}const g=this.prefixSecurity===X.SILENT;if(!(this.prefixSecurity===X.DISABLED)){let b=!1,m;if(Io(n)?To(n)||(b=!0,m="Cookie has __Host prefix but either Secure or HostOnly attribute is not set or Path is not '/'"):(b=!0,m="Cookie has __Secure prefix but Secure attribute is not set"),b)return o?.ignoreError||g?s.resolve(void 0):s.reject(new Error(m))}const S=this.store;S.updateCookie||(S.updateCookie=async function(b,m,p){return this.putCookie(m).then(()=>p?.(null),D=>p?.(D))});const f=function(m,p){if(m){r(m);return}const D=function(k){k?r(k):typeof n=="string"?r(null,void 0):r(null,n)};if(p){if(o&&"http"in o&&o.http===!1&&p.httpOnly){m=new Error("old Cookie is HttpOnly and this isn't an HTTP API"),o.ignoreError?r(null,void 0):r(m);return}n instanceof q&&(n.creation=p.creation,n.creationIndex=p.creationIndex,n.lastAccessed=d,S.updateCookie(p,n,D))}else n instanceof q&&(n.creation=n.lastAccessed=d,S.putCookie(n,D))};return S.findCookie(n.domain,n.path,n.key,f),s.promise}setCookieSync(n,t,o){const a=o?this.setCookie.bind(this,n,t,o):this.setCookie.bind(this,n,t);return this.callSync(a)}getCookies(n,t,o){typeof t=="function"?(o=t,t=Ln):t===void 0&&(t=Ln);const a=N(o),s=a.callback;let r;try{typeof n=="string"&&ie(je(n),s,n),r=Gn(n),ie(ke(t),s,Oe(t)),ie(typeof s=="function",s)}catch(m){return a.reject(m)}const c=ve(r.hostname),i=r.pathname||"/",l=Po(n,this.allowSecureOnLocal);let u=0;if(t.sameSiteContext){const m=Vn(t.sameSiteContext);if(m==null)return a.reject(new Error(ze));if(u=q.sameSiteLevel[m],!u)return a.reject(new Error(ze))}const d=t.http??!0,g=Date.now(),h=t.expire??!0,S=t.allPaths??!1,f=this.store;function b(m){if(m.hostOnly){if(m.domain!=c)return!1}else if(!qn(c??void 0,m.domain??void 0))return!1;if(!S&&typeof m.path=="string"&&!dt(i,m.path)||m.secure&&!l||m.httpOnly&&!d)return!1;if(u){let D;if(m.sameSite==="lax"?D=q.sameSiteLevel.lax:m.sameSite==="strict"?D=q.sameSiteLevel.strict:D=q.sameSiteLevel.none,D>u)return!1}const p=m.expiryTime();return h&&p!=null&&p<=g?(f.removeCookie(m.domain,m.path,m.key,()=>{}),!1):!0}return f.findCookies(c,S?null:i,this.allowSpecialUseDomain,(m,p)=>{if(m){s(m);return}if(p==null){s(null,[]);return}p=p.filter(b),"sort"in t&&t.sort!==!1&&(p=p.sort(zn));const D=new Date;for(const k of p)k.lastAccessed=D;s(null,p)}),a.promise}getCookiesSync(n,t){return this.callSync(this.getCookies.bind(this,n,t))??[]}getCookieString(n,t,o){typeof t=="function"&&(o=t,t=void 0);const a=N(o),s=function(r,c){r?a.callback(r):a.callback(null,c?.sort(zn).map(i=>i.cookieString()).join("; "))};return this.getCookies(n,t,s),a.promise}getCookieStringSync(n,t){return this.callSync(t?this.getCookieString.bind(this,n,t):this.getCookieString.bind(this,n))??""}getSetCookieStrings(n,t,o){typeof t=="function"&&(o=t,t=void 0);const a=N(o),s=function(r,c){r?a.callback(r):a.callback(null,c?.map(i=>i.toString()))};return this.getCookies(n,t,s),a.promise}getSetCookieStringsSync(n,t={}){return this.callSync(this.getSetCookieStrings.bind(this,n,t))??[]}serialize(n){const t=N(n);let o=this.store.constructor.name;ke(o)&&(o=null);const a={version:`tough-cookie@${so}`,storeType:o,rejectPublicSuffixes:this.rejectPublicSuffixes,enableLooseMode:this.enableLooseMode,allowSpecialUseDomain:this.allowSpecialUseDomain,prefixSecurity:De(this.prefixSecurity),cookies:[]};return typeof this.store.getAllCookies!="function"?t.reject(new Error("store does not support getAllCookies and cannot be serialized")):(this.store.getAllCookies((s,r)=>{if(s){t.callback(s);return}if(r==null){t.callback(null,a);return}a.cookies=r.map(c=>{const i=c.toJSON();return delete i.creationIndex,i}),t.callback(null,a)}),t.promise)}serializeSync(){return this.callSync(n=>{this.serialize(n)})}toJSON(){return this.serializeSync()}_importCookies(n,t){let o;if(n&&typeof n=="object"&&pe("cookies",n)&&Array.isArray(n.cookies)&&(o=n.cookies),!o){t(new Error("serialized jar has no cookies array"),void 0);return}o=o.slice();const a=s=>{if(s){t(s,void 0);return}if(Array.isArray(o)){if(!o.length){t(s,this);return}let r;try{r=q.fromJSON(o.shift())}catch(c){t(c instanceof Error?c:new Error,void 0);return}if(r===void 0){a(null);return}this.store.putCookie(r,a)}};a(null)}_importCookiesSync(n){this.callSync(this._importCookies.bind(this,n))}clone(n,t){typeof n=="function"&&(t=n,n=void 0);const o=N(t),a=o.callback;return this.serialize((s,r)=>s?o.reject(s):ge.deserialize(r??"",n,a)),o.promise}_cloneSync(n){const t=n&&typeof n!="function"?this.clone.bind(this,n):this.clone.bind(this);return this.callSync(o=>{t(o)})}cloneSync(n){if(!n)return this._cloneSync();if(!n.synchronous)throw new Error("CookieJar clone destination store is not synchronous; use async API instead.");return this._cloneSync(n)}removeAllCookies(n){const t=N(n),o=t.callback,a=this.store;return typeof a.removeAllCookies=="function"&&a.removeAllCookies!==gt.prototype.removeAllCookies?(a.removeAllCookies(o),t.promise):(a.getAllCookies((s,r)=>{if(s){o(s);return}if(r||(r=[]),r.length===0){o(null,void 0);return}let c=0;const i=[],l=function(d){if(d&&i.push(d),c++,c===r.length){i[0]?o(i[0]):o(null,void 0);return}};r.forEach(u=>{a.removeCookie(u.domain,u.path,u.key,l)})}),t.promise)}removeAllCookiesSync(){this.callSync(n=>{this.removeAllCookies(n)})}static deserialize(n,t,o){typeof t=="function"&&(o=t,t=void 0);const a=N(o);let s;if(typeof n=="string")try{s=JSON.parse(n)}catch(u){return a.reject(u instanceof Error?u:new Error)}else s=n;const r=u=>s&&typeof s=="object"&&pe(u,s)?s[u]:void 0,c=u=>{const d=r(u);return typeof d=="boolean"?d:void 0},i=u=>{const d=r(u);return typeof d=="string"?d:void 0},l=new ge(t,{rejectPublicSuffixes:c("rejectPublicSuffixes"),looseMode:c("enableLooseMode"),allowSpecialUseDomain:c("allowSpecialUseDomain"),prefixSecurity:De(i("prefixSecurity")??"silent")});return l._importCookies(s,u=>{if(u){a.callback(u);return}a.callback(null,l)}),a.promise}static deserializeSync(n,t){const o=typeof n=="string"?JSON.parse(n):n,a=i=>o&&typeof o=="object"&&pe(i,o)?o[i]:void 0,s=i=>{const l=a(i);return typeof l=="boolean"?l:void 0},r=i=>{const l=a(i);return typeof l=="string"?l:void 0},c=new ge(t,{rejectPublicSuffixes:s("rejectPublicSuffixes"),looseMode:s("enableLooseMode"),allowSpecialUseDomain:s("allowSpecialUseDomain"),prefixSecurity:De(r("prefixSecurity")??"silent")});if(!c.store.synchronous)throw new Error("CookieJar store is not synchronous; use async API instead.");return c._importCookiesSync(o),c}static fromJSON(n,t){return ge.deserializeSync(n,t)}};function Eo(e){try{return JSON.parse(e)}catch{return}}class Ro{#t="__msw-cookie-store__";#n;#e;constructor(){st()||Je(typeof localStorage<"u","Failed to create a CookieStore: `localStorage` is not available in this environment. This is likely an issue with your environment, which has been detected as browser (or browser-like) environment and must implement global browser APIs correctly."),this.#e=new mt,this.#e.idx=this.getCookieStoreIndex(),this.#n=new Mo(this.#e)}getCookies(n){return this.#n.getCookiesSync(n)}async setCookie(n,t){await this.#n.setCookie(n,t),this.persist()}getCookieStoreIndex(){if(typeof localStorage>"u"||typeof localStorage.getItem!="function")return{};const n=localStorage.getItem(this.#t);if(n==null)return{};const t=Eo(n);if(t==null)return{};const o={};for(const a of t){const s=q.fromJSON(a);s!=null&&s.domain!=null&&s.path!=null&&(o[s.domain]||={},o[s.domain][s.path]||={},o[s.domain][s.path][s.key]=s)}return o}persist(){if(typeof localStorage>"u"||typeof localStorage.setItem!="function")return;const n=[],{idx:t}=this.#e;for(const o in t)for(const a in t[o])for(const s in t[o][a])n.push(t[o][a][s].toJSON());localStorage.setItem(this.#t,JSON.stringify(n))}}const No=new Ro;function bt(e){const n=La(e),t={};for(const o in n)typeof n[o]<"u"&&(t[o]=n[o]);return t}function Yn(){return bt(document.cookie)}function jo(e){if(typeof document>"u"||typeof location>"u")return{};switch(e.credentials){case"same-origin":{const n=new URL(e.url);return location.origin===n.origin?Yn():{}}case"include":return Yn();default:return{}}}function zo(e){const n=e.headers.get("cookie"),t=n?bt(n):{},o=jo(e);for(const r in o)e.headers.append("cookie",Ga(r,o[r]));const a=No.getCookies(e.url),s=Object.fromEntries(a.map(r=>[r.key,r.value]));for(const r of a)e.headers.append("cookie",r.toString());return{...o,...s,...t}}var W=(e=>(e.HEAD="HEAD",e.GET="GET",e.POST="POST",e.PUT="PUT",e.PATCH="PATCH",e.OPTIONS="OPTIONS",e.DELETE="DELETE",e))(W||{});class qo extends Ae{constructor(n,t,o,a){const s=typeof t=="function"?"[custom predicate]":t;super({info:{header:`${n}${s?` ${s}`:""}`,path:t,method:n},resolver:o,options:a}),this.checkRedundantQueryParameters()}checkRedundantQueryParameters(){const{method:n,path:t}=this.info;!t||t instanceof RegExp||typeof t=="function"||rt(t)===t||Ve.warn(`Found a redundant usage of query parameters in the request handler URL for "${n} ${t}". Please match against a path instead and access query parameters using "new URL(request.url).searchParams" instead. Learn more: https://mswjs.io/docs/http/intercepting-requests#querysearch-parameters`)}async parse(n){const t=new URL(n.request.url),o=zo(n.request);if(typeof this.info.path=="function"){const s=await this.info.path({request:n.request,cookies:o});return{match:typeof s=="boolean"?{matches:s,params:{}}:s,cookies:o}}return{match:this.info.path?Ca(t,this.info.path,n.resolutionContext?.baseUrl):{matches:!1,params:{}},cookies:o}}async predicate(n){const t=this.matchMethod(n.request.method),o=n.parsedResult.match.matches;return t&&o}matchMethod(n){return this.info.method instanceof RegExp?this.info.method.test(n):Yt(this.info.method,n)}extendResolverArgs(n){return{params:n.parsedResult.match?.params||{},cookies:n.parsedResult.cookies}}async log(n){const t=Ia(n.request.url),o=await Bt(n.request),a=await $t(n.response),s=Zt(a.status);console.groupCollapsed(Ve.formatMessage(`${Ot()} ${n.request.method} ${t} (%c${a.status} ${a.statusText}%c)`),`color:${s}`,"color:inherit"),console.log("Request",o),console.log("Handler:",this),console.log("Response",a),console.groupEnd()}}function B(e){return(n,t,o={})=>new qo(e,n,t,o)}const Z={all:B(/.+/),head:B(W.HEAD),get:B(W.GET),post:B(W.POST),put:B(W.PUT),delete:B(W.DELETE),patch:B(W.PATCH),options:B(W.OPTIONS)};var Lo=Object.create,St=Object.defineProperty,Go=Object.getOwnPropertyDescriptor,yt=Object.getOwnPropertyNames,Vo=Object.getPrototypeOf,Yo=Object.prototype.hasOwnProperty,Zo=(e,n)=>function(){return n||(0,e[yt(e)[0]])((n={exports:{}}).exports,n),n.exports},Oo=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of yt(n))!Yo.call(e,a)&&a!==t&&St(e,a,{get:()=>n[a],enumerable:!(o=Go(n,a))||o.enumerable});return e},Bo=(e,n,t)=>(t=e!=null?Lo(Vo(e)):{},Oo(!e||!e.__esModule?St(t,"default",{value:e,enumerable:!0}):t,e)),Uo=Zo({"node_modules/set-cookie-parser/lib/set-cookie.js"(e,n){var t={decodeValues:!0,map:!1,silent:!1};function o(i){return typeof i=="string"&&!!i.trim()}function a(i,l){var u=i.split(";").filter(o),d=u.shift(),g=s(d),h=g.name,S=g.value;l=l?Object.assign({},t,l):t;try{S=l.decodeValues?decodeURIComponent(S):S}catch(b){console.error("set-cookie-parser encountered an error while decoding a cookie with value '"+S+"'. Set options.decodeValues to false to disable this feature.",b)}var f={name:h,value:S};return u.forEach(function(b){var m=b.split("="),p=m.shift().trimLeft().toLowerCase(),D=m.join("=");p==="expires"?f.expires=new Date(D):p==="max-age"?f.maxAge=parseInt(D,10):p==="secure"?f.secure=!0:p==="httponly"?f.httpOnly=!0:p==="samesite"?f.sameSite=D:f[p]=D}),f}function s(i){var l="",u="",d=i.split("=");return d.length>1?(l=d.shift(),u=d.join("=")):u=i,{name:l,value:u}}function r(i,l){if(l=l?Object.assign({},t,l):t,!i)return l.map?{}:[];if(i.headers)if(typeof i.headers.getSetCookie=="function")i=i.headers.getSetCookie();else if(i.headers["set-cookie"])i=i.headers["set-cookie"];else{var u=i.headers[Object.keys(i.headers).find(function(g){return g.toLowerCase()==="set-cookie"})];!u&&i.headers.cookie&&!l.silent&&console.warn("Warning: set-cookie-parser appears to have been called on a request object. It is designed to parse Set-Cookie headers from responses, not Cookie headers from requests. Set the option {silent: true} to suppress this warning."),i=u}if(Array.isArray(i)||(i=[i]),l=l?Object.assign({},t,l):t,l.map){var d={};return i.filter(o).reduce(function(g,h){var S=a(h,l);return g[S.name]=S,g},d)}else return i.filter(o).map(function(g){return a(g,l)})}function c(i){if(Array.isArray(i))return i;if(typeof i!="string")return[];var l=[],u=0,d,g,h,S,f;function b(){for(;u<i.length&&/\s/.test(i.charAt(u));)u+=1;return u<i.length}function m(){return g=i.charAt(u),g!=="="&&g!==";"&&g!==","}for(;u<i.length;){for(d=u,f=!1;b();)if(g=i.charAt(u),g===","){for(h=u,u+=1,b(),S=u;u<i.length&&m();)u+=1;u<i.length&&i.charAt(u)==="="?(f=!0,u=S,l.push(i.substring(d,h)),d=u):u=h+1}else u+=1;(!f||u>=i.length)&&l.push(i.substring(d,i.length))}return l}n.exports=r,n.exports.parse=r,n.exports.parseString=a,n.exports.splitCookiesString=c}}),Wo=Bo(Uo()),Ho=/[^a-z0-9\-#$%&'*+.^_`|~]/i;function le(e){if(Ho.test(e)||e.trim()==="")throw new TypeError("Invalid character in header field name");return e.trim().toLowerCase()}var Zn=[`
`,"\r","	"," "],Qo=new RegExp(`(^[${Zn.join("")}]|$[${Zn.join("")}])`,"g");function qe(e){return e.replace(Qo,"")}function ce(e){if(typeof e!="string"||e.length===0)return!1;for(let n=0;n<e.length;n++){const t=e.charCodeAt(n);if(t>127||!Jo(t))return!1}return!0}function Jo(e){return![127,32,"(",")","<",">","@",",",";",":","\\",'"',"/","[","]","?","=","{","}"].includes(e)}function On(e){if(typeof e!="string"||e.trim()!==e)return!1;for(let n=0;n<e.length;n++){const t=e.charCodeAt(n);if(t===0||t===10||t===13)return!1}return!0}var te=Symbol("normalizedHeaders"),Le=Symbol("rawHeaderNames"),Bn=", ",Un,Wn,Hn,Fo=class Dt{constructor(n){this[Un]={},this[Wn]=new Map,this[Hn]="Headers",["Headers","HeadersPolyfill"].includes(n?.constructor.name)||n instanceof Dt||typeof globalThis.Headers<"u"&&n instanceof globalThis.Headers?n.forEach((o,a)=>{this.append(a,o)},this):Array.isArray(n)?n.forEach(([t,o])=>{this.append(t,Array.isArray(o)?o.join(Bn):o)}):n&&Object.getOwnPropertyNames(n).forEach(t=>{const o=n[t];this.append(t,Array.isArray(o)?o.join(Bn):o)})}[(Un=te,Wn=Le,Hn=Symbol.toStringTag,Symbol.iterator)](){return this.entries()}*keys(){for(const[n]of this.entries())yield n}*values(){for(const[,n]of this.entries())yield n}*entries(){let n=Object.keys(this[te]).sort((t,o)=>t.localeCompare(o));for(const t of n)if(t==="set-cookie")for(const o of this.getSetCookie())yield[t,o];else yield[t,this.get(t)]}has(n){if(!ce(n))throw new TypeError(`Invalid header name "${n}"`);return this[te].hasOwnProperty(le(n))}get(n){if(!ce(n))throw TypeError(`Invalid header name "${n}"`);return this[te][le(n)]??null}set(n,t){if(!ce(n)||!On(t))return;const o=le(n),a=qe(t);this[te][o]=qe(a),this[Le].set(o,n)}append(n,t){if(!ce(n)||!On(t))return;const o=le(n),a=qe(t);let s=this.has(o)?`${this.get(o)}, ${a}`:a;this.set(n,s)}delete(n){if(!ce(n)||!this.has(n))return;const t=le(n);delete this[te][t],this[Le].delete(t)}forEach(n,t){for(const[o,a]of this.entries())n.call(t,a,o,this)}getSetCookie(){const n=this.get("set-cookie");return n===null?[]:n===""?[""]:(0,Wo.splitCookiesString)(n)}};const{message:Ko}=tt,Xo=Symbol("kSetCookie");function Q(e={}){const n=e?.status||200,t=e?.statusText||Ko[n]||"",o=new Headers(e?.headers);return{...e,headers:o,status:n,statusText:t}}function _o(e,n){n.type&&Object.defineProperty(e,"type",{value:n.type,enumerable:!0,writable:!1});const t=n.headers.get("set-cookie");if(t&&(Object.defineProperty(e,Xo,{value:t,enumerable:!1,writable:!1}),typeof document<"u")){const o=Fo.prototype.getSetCookie.call(n.headers);for(const a of o)document.cookie=a}return e}const $o=Symbol("bodyType");class T extends Ke{[$o]=null;constructor(n,t){const o=Q(t);super(n,o),_o(this,o)}static error(){return super.error()}static text(n,t){const o=Q(t);return o.headers.has("Content-Type")||o.headers.set("Content-Type","text/plain"),o.headers.has("Content-Length")||o.headers.set("Content-Length",n?new Blob([n]).size.toString():"0"),new T(n,o)}static json(n,t){const o=Q(t);o.headers.has("Content-Type")||o.headers.set("Content-Type","application/json");const a=JSON.stringify(n);return o.headers.has("Content-Length")||o.headers.set("Content-Length",a?new Blob([a]).size.toString():"0"),new T(a,o)}static xml(n,t){const o=Q(t);return o.headers.has("Content-Type")||o.headers.set("Content-Type","text/xml"),new T(n,o)}static html(n,t){const o=Q(t);return o.headers.has("Content-Type")||o.headers.set("Content-Type","text/html"),new T(n,o)}static arrayBuffer(n,t){const o=Q(t);return o.headers.has("Content-Type")||o.headers.set("Content-Type","application/octet-stream"),n&&!o.headers.has("Content-Length")&&o.headers.set("Content-Length",n.byteLength.toString()),new T(n,o)}static formData(n,t){return new T(n,Q(t))}}Nt();const kt=":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD",es=kt+"\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040",ns="["+kt+"]["+es+"]*",ts=new RegExp("^"+ns+"$");function At(e,n){const t=[];let o=n.exec(e);for(;o;){const a=[];a.startIndex=n.lastIndex-o[0].length;const s=o.length;for(let r=0;r<s;r++)a.push(o[r]);t.push(a),o=n.exec(e)}return t}const Pe=function(e){const n=ts.exec(e);return!(n===null||typeof n>"u")};function as(e){return typeof e<"u"}const os={allowBooleanAttributes:!1,unpairedTags:[]};function ss(e,n){n=Object.assign({},os,n);const t=[];let o=!1,a=!1;e[0]==="\uFEFF"&&(e=e.substr(1));for(let s=0;s<e.length;s++)if(e[s]==="<"&&e[s+1]==="?"){if(s+=2,s=Jn(e,s),s.err)return s}else if(e[s]==="<"){let r=s;if(s++,e[s]==="!"){s=Fn(e,s);continue}else{let c=!1;e[s]==="/"&&(c=!0,s++);let i="";for(;s<e.length&&e[s]!==">"&&e[s]!==" "&&e[s]!=="	"&&e[s]!==`
`&&e[s]!=="\r";s++)i+=e[s];if(i=i.trim(),i[i.length-1]==="/"&&(i=i.substring(0,i.length-1),s--),!ps(i)){let d;return i.trim().length===0?d="Invalid space after '<'.":d="Tag '"+i+"' is an invalid name.",x("InvalidTag",d,R(e,s))}const l=ls(e,s);if(l===!1)return x("InvalidAttr","Attributes for '"+i+"' have open quote.",R(e,s));let u=l.value;if(s=l.index,u[u.length-1]==="/"){const d=s-u.length;u=u.substring(0,u.length-1);const g=Kn(u,n);if(g===!0)o=!0;else return x(g.err.code,g.err.msg,R(e,d+g.err.line))}else if(c)if(l.tagClosed){if(u.trim().length>0)return x("InvalidTag","Closing tag '"+i+"' can't have attributes or invalid starting.",R(e,r));if(t.length===0)return x("InvalidTag","Closing tag '"+i+"' has not been opened.",R(e,r));{const d=t.pop();if(i!==d.tagName){let g=R(e,d.tagStartPos);return x("InvalidTag","Expected closing tag '"+d.tagName+"' (opened in line "+g.line+", col "+g.col+") instead of closing tag '"+i+"'.",R(e,r))}t.length==0&&(a=!0)}}else return x("InvalidTag","Closing tag '"+i+"' doesn't have proper closing.",R(e,s));else{const d=Kn(u,n);if(d!==!0)return x(d.err.code,d.err.msg,R(e,s-u.length+d.err.line));if(a===!0)return x("InvalidXml","Multiple possible root nodes found.",R(e,s));n.unpairedTags.indexOf(i)!==-1||t.push({tagName:i,tagStartPos:r}),o=!0}for(s++;s<e.length;s++)if(e[s]==="<")if(e[s+1]==="!"){s++,s=Fn(e,s);continue}else if(e[s+1]==="?"){if(s=Jn(e,++s),s.err)return s}else break;else if(e[s]==="&"){const d=ds(e,s);if(d==-1)return x("InvalidChar","char '&' is not expected.",R(e,s));s=d}else if(a===!0&&!Qn(e[s]))return x("InvalidXml","Extra text at the end",R(e,s));e[s]==="<"&&s--}}else{if(Qn(e[s]))continue;return x("InvalidChar","char '"+e[s]+"' is not expected.",R(e,s))}if(o){if(t.length==1)return x("InvalidTag","Unclosed tag '"+t[0].tagName+"'.",R(e,t[0].tagStartPos));if(t.length>0)return x("InvalidXml","Invalid '"+JSON.stringify(t.map(s=>s.tagName),null,4).replace(/\r?\n/g,"")+"' found.",{line:1,col:1})}else return x("InvalidXml","Start tag expected.",1);return!0}function Qn(e){return e===" "||e==="	"||e===`
`||e==="\r"}function Jn(e,n){const t=n;for(;n<e.length;n++)if(e[n]=="?"||e[n]==" "){const o=e.substr(t,n-t);if(n>5&&o==="xml")return x("InvalidXml","XML declaration allowed only at the start of the document.",R(e,n));if(e[n]=="?"&&e[n+1]==">"){n++;break}else continue}return n}function Fn(e,n){if(e.length>n+5&&e[n+1]==="-"&&e[n+2]==="-"){for(n+=3;n<e.length;n++)if(e[n]==="-"&&e[n+1]==="-"&&e[n+2]===">"){n+=2;break}}else if(e.length>n+8&&e[n+1]==="D"&&e[n+2]==="O"&&e[n+3]==="C"&&e[n+4]==="T"&&e[n+5]==="Y"&&e[n+6]==="P"&&e[n+7]==="E"){let t=1;for(n+=8;n<e.length;n++)if(e[n]==="<")t++;else if(e[n]===">"&&(t--,t===0))break}else if(e.length>n+9&&e[n+1]==="["&&e[n+2]==="C"&&e[n+3]==="D"&&e[n+4]==="A"&&e[n+5]==="T"&&e[n+6]==="A"&&e[n+7]==="["){for(n+=8;n<e.length;n++)if(e[n]==="]"&&e[n+1]==="]"&&e[n+2]===">"){n+=2;break}}return n}const rs='"',is="'";function ls(e,n){let t="",o="",a=!1;for(;n<e.length;n++){if(e[n]===rs||e[n]===is)o===""?o=e[n]:o!==e[n]||(o="");else if(e[n]===">"&&o===""){a=!0;break}t+=e[n]}return o!==""?!1:{value:t,index:n,tagClosed:a}}const cs=new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`,"g");function Kn(e,n){const t=At(e,cs),o={};for(let a=0;a<t.length;a++){if(t[a][1].length===0)return x("InvalidAttr","Attribute '"+t[a][2]+"' has no space in starting.",ue(t[a]));if(t[a][3]!==void 0&&t[a][4]===void 0)return x("InvalidAttr","Attribute '"+t[a][2]+"' is without value.",ue(t[a]));if(t[a][3]===void 0&&!n.allowBooleanAttributes)return x("InvalidAttr","boolean attribute '"+t[a][2]+"' is not allowed.",ue(t[a]));const s=t[a][2];if(!gs(s))return x("InvalidAttr","Attribute '"+s+"' is an invalid name.",ue(t[a]));if(!o.hasOwnProperty(s))o[s]=1;else return x("InvalidAttr","Attribute '"+s+"' is repeated.",ue(t[a]))}return!0}function us(e,n){let t=/\d/;for(e[n]==="x"&&(n++,t=/[\da-fA-F]/);n<e.length;n++){if(e[n]===";")return n;if(!e[n].match(t))break}return-1}function ds(e,n){if(n++,e[n]===";")return-1;if(e[n]==="#")return n++,us(e,n);let t=0;for(;n<e.length;n++,t++)if(!(e[n].match(/\w/)&&t<20)){if(e[n]===";")break;return-1}return n}function x(e,n,t){return{err:{code:e,msg:n,line:t.line||t,col:t.col}}}function gs(e){return Pe(e)}function ps(e){return Pe(e)}function R(e,n){const t=e.substring(0,n).split(/\r?\n/);return{line:t.length,col:t[t.length-1].length+1}}function ue(e){return e.startIndex+e[1].length}const ms={preserveOrder:!1,attributeNamePrefix:"@_",attributesGroupName:!1,textNodeName:"#text",ignoreAttributes:!0,removeNSPrefix:!1,allowBooleanAttributes:!1,parseTagValue:!0,parseAttributeValue:!1,trimValues:!0,cdataPropName:!1,numberParseOptions:{hex:!0,leadingZeros:!0,eNotation:!0},tagValueProcessor:function(e,n){return n},attributeValueProcessor:function(e,n){return n},stopNodes:[],alwaysCreateTextNode:!1,isArray:()=>!1,commentPropName:!1,unpairedTags:[],processEntities:!0,htmlEntities:!1,ignoreDeclaration:!1,ignorePiTags:!1,transformTagName:!1,transformAttributeName:!1,updateTag:function(e,n,t){return e},captureMetaData:!1},fs=function(e){return Object.assign({},ms,e)};let we;typeof Symbol!="function"?we="@@xmlMetadata":we=Symbol("XML Node Metadata");class K{constructor(n){this.tagname=n,this.child=[],this[":@"]={}}add(n,t){n==="__proto__"&&(n="#__proto__"),this.child.push({[n]:t})}addChild(n,t){n.tagname==="__proto__"&&(n.tagname="#__proto__"),n[":@"]&&Object.keys(n[":@"]).length>0?this.child.push({[n.tagname]:n.child,":@":n[":@"]}):this.child.push({[n.tagname]:n.child}),t!==void 0&&(this.child[this.child.length-1][we]={startIndex:t})}static getMetaDataSymbol(){return we}}class hs{constructor(n){this.suppressValidationErr=!n}readDocType(n,t){const o={};if(n[t+3]==="O"&&n[t+4]==="C"&&n[t+5]==="T"&&n[t+6]==="Y"&&n[t+7]==="P"&&n[t+8]==="E"){t=t+9;let a=1,s=!1,r=!1,c="";for(;t<n.length;t++)if(n[t]==="<"&&!r){if(s&&J(n,"!ENTITY",t)){t+=7;let i,l;[i,l,t]=this.readEntityExp(n,t+1,this.suppressValidationErr),l.indexOf("&")===-1&&(o[i]={regx:RegExp(`&${i};`,"g"),val:l})}else if(s&&J(n,"!ELEMENT",t)){t+=8;const{index:i}=this.readElementExp(n,t+1);t=i}else if(s&&J(n,"!ATTLIST",t))t+=8;else if(s&&J(n,"!NOTATION",t)){t+=9;const{index:i}=this.readNotationExp(n,t+1,this.suppressValidationErr);t=i}else if(J(n,"!--",t))r=!0;else throw new Error("Invalid DOCTYPE");a++,c=""}else if(n[t]===">"){if(r?n[t-1]==="-"&&n[t-2]==="-"&&(r=!1,a--):a--,a===0)break}else n[t]==="["?s=!0:c+=n[t];if(a!==0)throw new Error("Unclosed DOCTYPE")}else throw new Error("Invalid Tag instead of DOCTYPE");return{entities:o,i:t}}readEntityExp(n,t){t=z(n,t);let o="";for(;t<n.length&&!/\s/.test(n[t])&&n[t]!=='"'&&n[t]!=="'";)o+=n[t],t++;if(de(o),t=z(n,t),!this.suppressValidationErr){if(n.substring(t,t+6).toUpperCase()==="SYSTEM")throw new Error("External entities are not supported");if(n[t]==="%")throw new Error("Parameter entities are not supported")}let a="";return[t,a]=this.readIdentifierVal(n,t,"entity"),t--,[o,a,t]}readNotationExp(n,t){t=z(n,t);let o="";for(;t<n.length&&!/\s/.test(n[t]);)o+=n[t],t++;!this.suppressValidationErr&&de(o),t=z(n,t);const a=n.substring(t,t+6).toUpperCase();if(!this.suppressValidationErr&&a!=="SYSTEM"&&a!=="PUBLIC")throw new Error(`Expected SYSTEM or PUBLIC, found "${a}"`);t+=a.length,t=z(n,t);let s=null,r=null;if(a==="PUBLIC")[t,s]=this.readIdentifierVal(n,t,"publicIdentifier"),t=z(n,t),(n[t]==='"'||n[t]==="'")&&([t,r]=this.readIdentifierVal(n,t,"systemIdentifier"));else if(a==="SYSTEM"&&([t,r]=this.readIdentifierVal(n,t,"systemIdentifier"),!this.suppressValidationErr&&!r))throw new Error("Missing mandatory system identifier for SYSTEM notation");return{notationName:o,publicIdentifier:s,systemIdentifier:r,index:--t}}readIdentifierVal(n,t,o){let a="";const s=n[t];if(s!=='"'&&s!=="'")throw new Error(`Expected quoted string, found "${s}"`);for(t++;t<n.length&&n[t]!==s;)a+=n[t],t++;if(n[t]!==s)throw new Error(`Unterminated ${o} value`);return t++,[t,a]}readElementExp(n,t){t=z(n,t);let o="";for(;t<n.length&&!/\s/.test(n[t]);)o+=n[t],t++;if(!this.suppressValidationErr&&!Pe(o))throw new Error(`Invalid element name: "${o}"`);t=z(n,t);let a="";if(n[t]==="E"&&J(n,"MPTY",t))t+=4;else if(n[t]==="A"&&J(n,"NY",t))t+=2;else if(n[t]==="("){for(t++;t<n.length&&n[t]!==")";)a+=n[t],t++;if(n[t]!==")")throw new Error("Unterminated content model")}else if(!this.suppressValidationErr)throw new Error(`Invalid Element Expression, found "${n[t]}"`);return{elementName:o,contentModel:a.trim(),index:t}}readAttlistExp(n,t){t=z(n,t);let o="";for(;t<n.length&&!/\s/.test(n[t]);)o+=n[t],t++;de(o),t=z(n,t);let a="";for(;t<n.length&&!/\s/.test(n[t]);)a+=n[t],t++;if(!de(a))throw new Error(`Invalid attribute name: "${a}"`);t=z(n,t);let s="";if(n.substring(t,t+8).toUpperCase()==="NOTATION"){if(s="NOTATION",t+=8,t=z(n,t),n[t]!=="(")throw new Error(`Expected '(', found "${n[t]}"`);t++;let c=[];for(;t<n.length&&n[t]!==")";){let i="";for(;t<n.length&&n[t]!=="|"&&n[t]!==")";)i+=n[t],t++;if(i=i.trim(),!de(i))throw new Error(`Invalid notation name: "${i}"`);c.push(i),n[t]==="|"&&(t++,t=z(n,t))}if(n[t]!==")")throw new Error("Unterminated list of notations");t++,s+=" ("+c.join("|")+")"}else{for(;t<n.length&&!/\s/.test(n[t]);)s+=n[t],t++;const c=["CDATA","ID","IDREF","IDREFS","ENTITY","ENTITIES","NMTOKEN","NMTOKENS"];if(!this.suppressValidationErr&&!c.includes(s.toUpperCase()))throw new Error(`Invalid attribute type: "${s}"`)}t=z(n,t);let r="";return n.substring(t,t+8).toUpperCase()==="#REQUIRED"?(r="#REQUIRED",t+=8):n.substring(t,t+7).toUpperCase()==="#IMPLIED"?(r="#IMPLIED",t+=7):[t,r]=this.readIdentifierVal(n,t,"ATTLIST"),{elementName:o,attributeName:a,attributeType:s,defaultValue:r,index:t}}}const z=(e,n)=>{for(;n<e.length&&/\s/.test(e[n]);)n++;return n};function J(e,n,t){for(let o=0;o<n.length;o++)if(n[o]!==e[t+o+1])return!1;return!0}function de(e){if(Pe(e))return e;throw new Error(`Invalid entity name ${e}`)}const bs=/^[-+]?0x[a-fA-F0-9]+$/,Ss=/^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/,ys={hex:!0,leadingZeros:!0,decimalPoint:".",eNotation:!0};function Ds(e,n={}){if(n=Object.assign({},ys,n),!e||typeof e!="string")return e;let t=e.trim();if(n.skipLike!==void 0&&n.skipLike.test(t))return e;if(e==="0")return 0;if(n.hex&&bs.test(t))return ws(t,16);if(t.includes("e")||t.includes("E"))return As(e,t,n);{const o=Ss.exec(t);if(o){const a=o[1]||"",s=o[2];let r=vs(o[3]);const c=a?e[s.length+1]===".":e[s.length]===".";if(!n.leadingZeros&&(s.length>1||s.length===1&&!c))return e;{const i=Number(t),l=String(i);if(i===0)return i;if(l.search(/[eE]/)!==-1)return n.eNotation?i:e;if(t.indexOf(".")!==-1)return l==="0"||l===r||l===`${a}${r}`?i:e;let u=s?r:t;return s?u===l||a+u===l?i:e:u===l||u===a+l?i:e}}else return e}}const ks=/^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;function As(e,n,t){if(!t.eNotation)return e;const o=n.match(ks);if(o){let a=o[1]||"";const s=o[3].indexOf("e")===-1?"E":"e",r=o[2],c=a?e[r.length+1]===s:e[r.length]===s;return r.length>1&&c?e:r.length===1&&(o[3].startsWith(`.${s}`)||o[3][0]===s)?Number(n):t.leadingZeros&&!c?(n=(o[1]||"")+o[3],Number(n)):e}else return e}function vs(e){return e&&e.indexOf(".")!==-1&&(e=e.replace(/0+$/,""),e==="."?e="0":e[0]==="."?e="0"+e:e[e.length-1]==="."&&(e=e.substring(0,e.length-1))),e}function ws(e,n){if(parseInt)return parseInt(e,n);if(Number.parseInt)return Number.parseInt(e,n);if(window&&window.parseInt)return window.parseInt(e,n);throw new Error("parseInt, Number.parseInt, window.parseInt are not supported")}function xs(e){return typeof e=="function"?e:Array.isArray(e)?n=>{for(const t of e)if(typeof t=="string"&&n===t||t instanceof RegExp&&t.test(n))return!0}:()=>!1}class Ps{constructor(n){if(this.options=n,this.currentNode=null,this.tagsNodeStack=[],this.docTypeEntities={},this.lastEntities={apos:{regex:/&(apos|#39|#x27);/g,val:"'"},gt:{regex:/&(gt|#62|#x3E);/g,val:">"},lt:{regex:/&(lt|#60|#x3C);/g,val:"<"},quot:{regex:/&(quot|#34|#x22);/g,val:'"'}},this.ampEntity={regex:/&(amp|#38|#x26);/g,val:"&"},this.htmlEntities={space:{regex:/&(nbsp|#160);/g,val:" "},cent:{regex:/&(cent|#162);/g,val:"¢"},pound:{regex:/&(pound|#163);/g,val:"£"},yen:{regex:/&(yen|#165);/g,val:"¥"},euro:{regex:/&(euro|#8364);/g,val:"€"},copyright:{regex:/&(copy|#169);/g,val:"©"},reg:{regex:/&(reg|#174);/g,val:"®"},inr:{regex:/&(inr|#8377);/g,val:"₹"},num_dec:{regex:/&#([0-9]{1,7});/g,val:(t,o)=>String.fromCodePoint(Number.parseInt(o,10))},num_hex:{regex:/&#x([0-9a-fA-F]{1,6});/g,val:(t,o)=>String.fromCodePoint(Number.parseInt(o,16))}},this.addExternalEntities=Cs,this.parseXml=Rs,this.parseTextData=Is,this.resolveNameSpace=Ts,this.buildAttributesMap=Es,this.isItStopNode=qs,this.replaceEntitiesValue=js,this.readStopNodeData=Gs,this.saveTextToParentTag=zs,this.addChild=Ns,this.ignoreAttributesFn=xs(this.options.ignoreAttributes),this.options.stopNodes&&this.options.stopNodes.length>0){this.stopNodesExact=new Set,this.stopNodesWildcard=new Set;for(let t=0;t<this.options.stopNodes.length;t++){const o=this.options.stopNodes[t];typeof o=="string"&&(o.startsWith("*.")?this.stopNodesWildcard.add(o.substring(2)):this.stopNodesExact.add(o))}}}}function Cs(e){const n=Object.keys(e);for(let t=0;t<n.length;t++){const o=n[t];this.lastEntities[o]={regex:new RegExp("&"+o+";","g"),val:e[o]}}}function Is(e,n,t,o,a,s,r){if(e!==void 0&&(this.options.trimValues&&!o&&(e=e.trim()),e.length>0)){r||(e=this.replaceEntitiesValue(e));const c=this.options.tagValueProcessor(n,e,t,a,s);return c==null?e:typeof c!=typeof e||c!==e?c:this.options.trimValues?He(e,this.options.parseTagValue,this.options.numberParseOptions):e.trim()===e?He(e,this.options.parseTagValue,this.options.numberParseOptions):e}}function Ts(e){if(this.options.removeNSPrefix){const n=e.split(":"),t=e.charAt(0)==="/"?"/":"";if(n[0]==="xmlns")return"";n.length===2&&(e=t+n[1])}return e}const Ms=new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`,"gm");function Es(e,n){if(this.options.ignoreAttributes!==!0&&typeof e=="string"){const t=At(e,Ms),o=t.length,a={};for(let s=0;s<o;s++){const r=this.resolveNameSpace(t[s][1]);if(this.ignoreAttributesFn(r,n))continue;let c=t[s][4],i=this.options.attributeNamePrefix+r;if(r.length)if(this.options.transformAttributeName&&(i=this.options.transformAttributeName(i)),i==="__proto__"&&(i="#__proto__"),c!==void 0){this.options.trimValues&&(c=c.trim()),c=this.replaceEntitiesValue(c);const l=this.options.attributeValueProcessor(r,c,n);l==null?a[i]=c:typeof l!=typeof c||l!==c?a[i]=l:a[i]=He(c,this.options.parseAttributeValue,this.options.numberParseOptions)}else this.options.allowBooleanAttributes&&(a[i]=!0)}if(!Object.keys(a).length)return;if(this.options.attributesGroupName){const s={};return s[this.options.attributesGroupName]=a,s}return a}}const Rs=function(e){e=e.replace(/\r\n?/g,`
`);const n=new K("!xml");let t=n,o="",a="";const s=new hs(this.options.processEntities);for(let r=0;r<e.length;r++)if(e[r]==="<")if(e[r+1]==="/"){const i=_(e,">",r,"Closing Tag is not closed.");let l=e.substring(r+2,i).trim();if(this.options.removeNSPrefix){const g=l.indexOf(":");g!==-1&&(l=l.substr(g+1))}this.options.transformTagName&&(l=this.options.transformTagName(l)),t&&(o=this.saveTextToParentTag(o,t,a));const u=a.substring(a.lastIndexOf(".")+1);if(l&&this.options.unpairedTags.indexOf(l)!==-1)throw new Error(`Unpaired tag can not be used as closing tag: </${l}>`);let d=0;u&&this.options.unpairedTags.indexOf(u)!==-1?(d=a.lastIndexOf(".",a.lastIndexOf(".")-1),this.tagsNodeStack.pop()):d=a.lastIndexOf("."),a=a.substring(0,d),t=this.tagsNodeStack.pop(),o="",r=i}else if(e[r+1]==="?"){let i=We(e,r,!1,"?>");if(!i)throw new Error("Pi Tag is not closed.");if(o=this.saveTextToParentTag(o,t,a),!(this.options.ignoreDeclaration&&i.tagName==="?xml"||this.options.ignorePiTags)){const l=new K(i.tagName);l.add(this.options.textNodeName,""),i.tagName!==i.tagExp&&i.attrExpPresent&&(l[":@"]=this.buildAttributesMap(i.tagExp,a)),this.addChild(t,l,a,r)}r=i.closeIndex+1}else if(e.substr(r+1,3)==="!--"){const i=_(e,"-->",r+4,"Comment is not closed.");if(this.options.commentPropName){const l=e.substring(r+4,i-2);o=this.saveTextToParentTag(o,t,a),t.add(this.options.commentPropName,[{[this.options.textNodeName]:l}])}r=i}else if(e.substr(r+1,2)==="!D"){const i=s.readDocType(e,r);this.docTypeEntities=i.entities,r=i.i}else if(e.substr(r+1,2)==="!["){const i=_(e,"]]>",r,"CDATA is not closed.")-2,l=e.substring(r+9,i);o=this.saveTextToParentTag(o,t,a);let u=this.parseTextData(l,t.tagname,a,!0,!1,!0,!0);u==null&&(u=""),this.options.cdataPropName?t.add(this.options.cdataPropName,[{[this.options.textNodeName]:l}]):t.add(this.options.textNodeName,u),r=i+2}else{let i=We(e,r,this.options.removeNSPrefix),l=i.tagName;const u=i.rawTagName;let d=i.tagExp,g=i.attrExpPresent,h=i.closeIndex;if(this.options.transformTagName){const b=this.options.transformTagName(l);d===l&&(d=b),l=b}t&&o&&t.tagname!=="!xml"&&(o=this.saveTextToParentTag(o,t,a,!1));const S=t;S&&this.options.unpairedTags.indexOf(S.tagname)!==-1&&(t=this.tagsNodeStack.pop(),a=a.substring(0,a.lastIndexOf("."))),l!==n.tagname&&(a+=a?"."+l:l);const f=r;if(this.isItStopNode(this.stopNodesExact,this.stopNodesWildcard,a,l)){let b="";if(d.length>0&&d.lastIndexOf("/")===d.length-1)l[l.length-1]==="/"?(l=l.substr(0,l.length-1),a=a.substr(0,a.length-1),d=l):d=d.substr(0,d.length-1),r=i.closeIndex;else if(this.options.unpairedTags.indexOf(l)!==-1)r=i.closeIndex;else{const p=this.readStopNodeData(e,u,h+1);if(!p)throw new Error(`Unexpected end of ${u}`);r=p.i,b=p.tagContent}const m=new K(l);l!==d&&g&&(m[":@"]=this.buildAttributesMap(d,a)),b&&(b=this.parseTextData(b,l,a,!0,g,!0,!0)),a=a.substr(0,a.lastIndexOf(".")),m.add(this.options.textNodeName,b),this.addChild(t,m,a,f)}else{if(d.length>0&&d.lastIndexOf("/")===d.length-1){if(l[l.length-1]==="/"?(l=l.substr(0,l.length-1),a=a.substr(0,a.length-1),d=l):d=d.substr(0,d.length-1),this.options.transformTagName){const m=this.options.transformTagName(l);d===l&&(d=m),l=m}const b=new K(l);l!==d&&g&&(b[":@"]=this.buildAttributesMap(d,a)),this.addChild(t,b,a,f),a=a.substr(0,a.lastIndexOf("."))}else{const b=new K(l);this.tagsNodeStack.push(t),l!==d&&g&&(b[":@"]=this.buildAttributesMap(d,a)),this.addChild(t,b,a,f),t=b}o="",r=h}}else o+=e[r];return n.child};function Ns(e,n,t,o){this.options.captureMetaData||(o=void 0);const a=this.options.updateTag(n.tagname,t,n[":@"]);a===!1||(typeof a=="string"&&(n.tagname=a),e.addChild(n,o))}const js=function(e){if(this.options.processEntities){for(let n in this.docTypeEntities){const t=this.docTypeEntities[n];e=e.replace(t.regx,t.val)}for(let n in this.lastEntities){const t=this.lastEntities[n];e=e.replace(t.regex,t.val)}if(this.options.htmlEntities)for(let n in this.htmlEntities){const t=this.htmlEntities[n];e=e.replace(t.regex,t.val)}e=e.replace(this.ampEntity.regex,this.ampEntity.val)}return e};function zs(e,n,t,o){return e&&(o===void 0&&(o=n.child.length===0),e=this.parseTextData(e,n.tagname,t,!1,n[":@"]?Object.keys(n[":@"]).length!==0:!1,o),e!==void 0&&e!==""&&n.add(this.options.textNodeName,e),e=""),e}function qs(e,n,t,o){return!!(n&&n.has(o)||e&&e.has(t))}function Ls(e,n,t=">"){let o,a="";for(let s=n;s<e.length;s++){let r=e[s];if(o)r===o&&(o="");else if(r==='"'||r==="'")o=r;else if(r===t[0])if(t[1]){if(e[s+1]===t[1])return{data:a,index:s}}else return{data:a,index:s};else r==="	"&&(r=" ");a+=r}}function _(e,n,t,o){const a=e.indexOf(n,t);if(a===-1)throw new Error(o);return a+n.length-1}function We(e,n,t,o=">"){const a=Ls(e,n+1,o);if(!a)return;let s=a.data;const r=a.index,c=s.search(/\s/);let i=s,l=!0;c!==-1&&(i=s.substring(0,c),s=s.substring(c+1).trimStart());const u=i;if(t){const d=i.indexOf(":");d!==-1&&(i=i.substr(d+1),l=i!==a.data.substr(d+1))}return{tagName:i,tagExp:s,closeIndex:r,attrExpPresent:l,rawTagName:u}}function Gs(e,n,t){const o=t;let a=1;for(;t<e.length;t++)if(e[t]==="<")if(e[t+1]==="/"){const s=_(e,">",t,`${n} is not closed`);if(e.substring(t+2,s).trim()===n&&(a--,a===0))return{tagContent:e.substring(o,t),i:s};t=s}else if(e[t+1]==="?")t=_(e,"?>",t+1,"StopNode is not closed.");else if(e.substr(t+1,3)==="!--")t=_(e,"-->",t+3,"StopNode is not closed.");else if(e.substr(t+1,2)==="![")t=_(e,"]]>",t,"StopNode is not closed.")-2;else{const s=We(e,t,">");s&&((s&&s.tagName)===n&&s.tagExp[s.tagExp.length-1]!=="/"&&a++,t=s.closeIndex)}}function He(e,n,t){if(n&&typeof e=="string"){const o=e.trim();return o==="true"?!0:o==="false"?!1:Ds(e,t)}else return as(e)?e:""}const Ge=K.getMetaDataSymbol();function Vs(e,n){return vt(e,n)}function vt(e,n,t){let o;const a={};for(let s=0;s<e.length;s++){const r=e[s],c=Ys(r);let i="";if(t===void 0?i=c:i=t+"."+c,c===n.textNodeName)o===void 0?o=r[c]:o+=""+r[c];else{if(c===void 0)continue;if(r[c]){let l=vt(r[c],n,i);const u=Os(l,n);r[Ge]!==void 0&&(l[Ge]=r[Ge]),r[":@"]?Zs(l,r[":@"],i,n):Object.keys(l).length===1&&l[n.textNodeName]!==void 0&&!n.alwaysCreateTextNode?l=l[n.textNodeName]:Object.keys(l).length===0&&(n.alwaysCreateTextNode?l[n.textNodeName]="":l=""),a[c]!==void 0&&a.hasOwnProperty(c)?(Array.isArray(a[c])||(a[c]=[a[c]]),a[c].push(l)):n.isArray(c,i,u)?a[c]=[l]:a[c]=l}}}return typeof o=="string"?o.length>0&&(a[n.textNodeName]=o):o!==void 0&&(a[n.textNodeName]=o),a}function Ys(e){const n=Object.keys(e);for(let t=0;t<n.length;t++){const o=n[t];if(o!==":@")return o}}function Zs(e,n,t,o){if(n){const a=Object.keys(n),s=a.length;for(let r=0;r<s;r++){const c=a[r];o.isArray(c,t+"."+c,!0,!0)?e[c]=[n[c]]:e[c]=n[c]}}}function Os(e,n){const{textNodeName:t}=n,o=Object.keys(e).length;return!!(o===0||o===1&&(e[t]||typeof e[t]=="boolean"||e[t]===0))}class Bs{constructor(n){this.externalEntities={},this.options=fs(n)}parse(n,t){if(typeof n!="string"&&n.toString)n=n.toString();else if(typeof n!="string")throw new Error("XML data is accepted in String or Bytes[] form.");if(t){t===!0&&(t={});const s=ss(n,t);if(s!==!0)throw Error(`${s.err.msg}:${s.err.line}:${s.err.col}`)}const o=new Ps(this.options);o.addExternalEntities(this.externalEntities);const a=o.parseXml(n);return this.options.preserveOrder||a===void 0?a:Vs(a,this.options)}addEntity(n,t){if(t.indexOf("&")!==-1)throw new Error("Entity value can't have '&'");if(n.indexOf("&")!==-1||n.indexOf(";")!==-1)throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");if(t==="&")throw new Error("An entity with value '&' is not permitted");this.externalEntities[n]=t}static getMetaDataSymbol(){return K.getMetaDataSymbol()}}const Us=["Gradebook.Courses.Course","Gradebook.Courses.Course.Marks.Mark","Gradebook.Courses.Course.Marks.Mark.Assignments.Assignment","Gradebook.Courses.Course.Marks.Mark.Assignments.Assignment.Resources.Resource","Gradebook.ReportingPeriods.ReportPeriod","Attendance.Absences.Absence","SynergyMailDataXML.InboxItemListings.MessageXML","StudentDocuments.StudentDocumentDatas.StudentDocumentData"],Ws=new Bs({ignoreAttributes:!1,ignoreDeclaration:!0,attributeNamePrefix:"_",isArray:(e,n)=>typeof n=="string"&&Us.includes(n),attributeValueProcessor:(e,n)=>n==="true"?!0:n==="false"?!1:n});function Qe(e){if(typeof e!="object"||e===null)return e;if(Array.isArray(e))return e.map(Qe);const n={};for(const[t,o]of Object.entries(e))o===""&&!t.startsWith("_")?n[t]=null:n[t]=Qe(o);return n}function F(e){const n=Ws.parse(e);if(n.RT_ERROR)throw new Error(n.RT_ERROR._ERROR_MESSAGE);return Qe(n)}const Hs=`<Attendance xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" Type="Period" StartPeriod="0"
     EndPeriod="10" PeriodCount="11" SchoolName="GradeCompass High School">
     <Absences>
          <Absence AbsenceDate="11/18/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Med. all day/period" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_excused.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="" Reason="" Course="Algebra 2 (P)" Staff="Teacher Two"
                         StaffEMail="teachertwo@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="11/07/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Med. all day/period" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_excused.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="" Reason="" Course="Algebra 2 (P)" Staff="Teacher Two"
                         StaffEMail="teachertwo@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="10/31/2025" Reason="" Note="Competition" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Field Trip" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="Field Trip" Reason="" Course="Algebra 2 (P)"
                         Staff="Teacher Two" StaffEMail="teachertwo@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="Field Trip" Reason="" Course="Biology (P)"
                         Staff="Teacher Three" StaffEMail="teacherthree@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="Field Trip" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="Field Trip" Reason="" Course="English (P)"
                         Staff="Teacher Five" StaffEMail="teacherfive@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="Field Trip" Reason="" Course="PE Course 1"
                         Staff="Teacher Six" StaffEMail="teachersix@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="10/27/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Med. all day/period" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_excused.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="" Reason="" Course="Algebra 2 (P)" Staff="Teacher Two"
                         StaffEMail="teachertwo@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="10/24/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Unex Tardy less 30" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_unxtardy.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="" Reason="" Course="Algebra 2 (P)" Staff="Teacher Two"
                         StaffEMail="teachertwo@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="10/21/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Unex Tardy less 30" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_unxtardy.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="" Reason="" Course="Algebra 2 (P)" Staff="Teacher Two"
                         StaffEMail="teachertwo@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="10/13/2025" Reason="" Note="Field Trip" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Field Trip" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="Field Trip" Reason="" Course="Algebra 2 (P)"
                         Staff="Teacher Two" StaffEMail="teachertwo@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="Field Trip" Reason="" Course="Biology (P)"
                         Staff="Teacher Three" StaffEMail="teacherthree@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="Field Trip" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="Field Trip" Reason="" Course="English (P)"
                         Staff="Teacher Five" StaffEMail="teacherfive@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="Field Trip" Reason="" Course="PE Course 1"
                         Staff="Teacher Six" StaffEMail="teachersix@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="09/15/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Absent" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_unexcused.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="Unex Tardy less 30" Reason="" Course="Algebra 2 (P)"
                         Staff="Teacher Two" StaffEMail="teachertwo@demo.gradecompass.org"
                         IconName="icon_unxtardy.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="09/09/2025" Reason="" Note="" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Unex Tardy less 30" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_unxtardy.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="" Reason="" Course="Algebra 2 (P)" Staff="Teacher Two"
                         StaffEMail="teachertwo@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="" Reason="" Course="Biology (P)" Staff="Teacher Three"
                         StaffEMail="teacherthree@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="" Reason="" Course="English (P)" Staff="Teacher Five"
                         StaffEMail="teacherfive@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="" Reason="" Course="PE Course 1" Staff="Teacher Six"
                         StaffEMail="teachersix@demo.gradecompass.org" IconName=""
                         SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
          <Absence AbsenceDate="09/05/2025" Reason="" Note="Performance" DailyIconName=""
               CodeAllDayReasonType="" CodeAllDayDescription="">
               <Periods>
                    <Period Number="1" Name="Field Trip" Reason="" Course="Spanish 1 (P)"
                         Staff="Teacher One" StaffEMail="teacherone@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="2" Name="Field Trip" Reason="" Course="Algebra 2 (P)"
                         Staff="Teacher Two" StaffEMail="teachertwo@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="3" Name="Field Trip" Reason="" Course="Biology (P)"
                         Staff="Teacher Three" StaffEMail="teacherthree@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="4" Name="Field Trip" Reason="" Course="World History (P)"
                         Staff="Teacher Four" StaffEMail="teacherfour@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="5" Name="Field Trip" Reason="" Course="English (P)"
                         Staff="Teacher Five" StaffEMail="teacherfive@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
                    <Period Number="6" Name="Field Trip" Reason="" Course="PE Course 1"
                         Staff="Teacher Six" StaffEMail="teachersix@demo.gradecompass.org"
                         IconName="icon_activity.gif" SchoolName="GradeCompass High School"
                         StaffGU="00000000-0000-0000-0000-000000000000"
                         OrgYearGU="00000000-0000-0000-0000-000000000000" />
               </Periods>
          </Absence>
     </Absences>
     <TotalExcused>
          <PeriodTotal Number="1" Total="3" />
          <PeriodTotal Number="2" Total="0" />
          <PeriodTotal Number="3" Total="0" />
          <PeriodTotal Number="4" Total="0" />
          <PeriodTotal Number="5" Total="0" />
          <PeriodTotal Number="6" Total="0" />
     </TotalExcused>
     <TotalTardies>
          <PeriodTotal Number="1" Total="0" />
          <PeriodTotal Number="2" Total="0" />
          <PeriodTotal Number="3" Total="0" />
          <PeriodTotal Number="4" Total="0" />
          <PeriodTotal Number="5" Total="0" />
          <PeriodTotal Number="6" Total="0" />
     </TotalTardies>
     <TotalUnexcused>
          <PeriodTotal Number="1" Total="1" />
          <PeriodTotal Number="2" Total="0" />
          <PeriodTotal Number="3" Total="0" />
          <PeriodTotal Number="4" Total="0" />
          <PeriodTotal Number="5" Total="0" />
          <PeriodTotal Number="6" Total="0" />
     </TotalUnexcused>
     <TotalActivities>
          <PeriodTotal Number="1" Total="3" />
          <PeriodTotal Number="2" Total="3" />
          <PeriodTotal Number="3" Total="3" />
          <PeriodTotal Number="4" Total="3" />
          <PeriodTotal Number="5" Total="3" />
          <PeriodTotal Number="6" Total="3" />
     </TotalActivities>
     <TotalUnexcusedTardies>
          <PeriodTotal Number="1" Total="3" />
          <PeriodTotal Number="2" Total="1" />
          <PeriodTotal Number="3" Total="0" />
          <PeriodTotal Number="4" Total="0" />
          <PeriodTotal Number="5" Total="0" />
          <PeriodTotal Number="6" Total="0" />
     </TotalUnexcusedTardies>
     <ConcurrentSchoolsLists />
</Attendance>`,Qs=`<Gradebook xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" Type="Traditional" ErrorMessage=""
     HideStandardGraphInd="false" HideMarksColumnElementary="false"
     HidePointsColumnElementary="false" HidePercentSecondary="false" DisplayStandardsData="false"
     GBStandardsTabDefault="false">
     <ReportingPeriods>
          <ReportPeriod Index="0" GradePeriod="Progress 1" StartDate="8/7/2025" EndDate="9/9/2025" />
          <ReportPeriod Index="1" GradePeriod="Quarter 1" StartDate="8/7/2025" EndDate="10/9/2025" />
          <ReportPeriod Index="2" GradePeriod="Progress 2" StartDate="9/10/2025"
               EndDate="11/13/2025" />
          <ReportPeriod Index="3" GradePeriod="Semester 1" StartDate="10/13/2025"
               EndDate="12/19/2025" />
          <ReportPeriod Index="4" GradePeriod="Progress 3" StartDate="11/14/2025"
               EndDate="2/10/2026" />
          <ReportPeriod Index="5" GradePeriod="Quarter 3" StartDate="1/7/2026" EndDate="3/12/2026" />
          <ReportPeriod Index="6" GradePeriod="Progress 4" StartDate="2/11/2026" EndDate="4/28/2026" />
          <ReportPeriod Index="7" GradePeriod="Semester 2" StartDate="3/17/2026" EndDate="5/29/2026" />
     </ReportingPeriods>
     <ReportingPeriod Index="3" GradePeriod="Semester 1" StartDate="10/13/2025" EndDate="12/19/2025" />
     <Courses>
          <Course Period="1" Title="Spanish 1 (P) (704570)"
               CourseName="Spanish 1 (P)" CourseID="704570" Room="F-4"
               Staff="Teacher One" StaffEMail="teacherone@gradecompass.org"
               StaffGU="00000000-0000-0000-0000-000000000000" ImageType="arts"
               HighlightPercentageCutOffForProgressBar="50" UsesRichContent="true">
               <Marks>
                    <Mark MarkName="S1" ShortMarkName="S1" CalculatedScoreString="B"
                         CalculatedScoreRaw="83.6">
                         <StandardViews />
                         <GradeCalculationSummary />
                         <Assignments>
                              <Assignment
                                   GradebookID="412857"
                                   Measure="Vocab Quiz 1"
                                   Type="Vocabulary Quizzes"
                                   Date="08/18/2025"
                                   DueDate="08/18/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="136d"
                                   TotalSecondsSincePost="11750400.3821094"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="08/18/2025"
                                   DropEndDate="08/18/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="298034"
                                   Measure="Ser vs Estar wksht"
                                   Type="Grammar Practice"
                                   Date="08/20/2025"
                                   DueDate="08/20/2025"
                                   Score="13"
                                   DisplayScore="13 out of 15"
                                   ScoreCalValue="13"
                                   TimeSincePost="134d"
                                   TotalSecondsSincePost="11577600.7745213"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="13 / 15"
                                   Point="13"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="08/20/2025"
                                   DropEndDate="08/20/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="551129"
                                   Measure="Intro Dialogue"
                                   Type="Speaking &amp; Participation"
                                   Date="08/25/2025"
                                   DueDate="08/25/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="129d"
                                   TotalSecondsSincePost="11145600.1129485"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Partner activity, graded on effort not accuracy"
                                   HasDropBox="false"
                                   DropStartDate="08/25/2025"
                                   DropEndDate="08/25/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="673402"
                                   Measure="vocab quiz 2"
                                   Type="Vocabulary Quizzes"
                                   Date="08/27/2025"
                                   DueDate="08/27/2025"
                                   Score="8"
                                   DisplayScore="8 out of 10"
                                   ScoreCalValue="8"
                                   TimeSincePost="127d"
                                   TotalSecondsSincePost="10972800.6734021"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="8 / 10"
                                   Point="8"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="08/27/2025"
                                   DropEndDate="08/27/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="129485"
                                   Measure="Regular -AR Verbs"
                                   Type="Grammar Practice"
                                   Date="09/03/2025"
                                   DueDate="09/03/2025"
                                   Score="12"
                                   DisplayScore="12 out of 15"
                                   ScoreCalValue="12"
                                   TimeSincePost="120d"
                                   TotalSecondsSincePost="10368000.2948510"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="12 / 15"
                                   Point="12"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/03/2025"
                                   DropEndDate="09/03/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="804517"
                                   Measure="Unit 1 Test"
                                   Type="Unit Tests"
                                   Date="09/08/2025"
                                   DueDate="09/08/2025"
                                   Score="88"
                                   DisplayScore="88 out of 100"
                                   ScoreCalValue="88"
                                   TimeSincePost="115d"
                                   TotalSecondsSincePost="9936000.8045170"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="88 / 100"
                                   Point="88"
                                   PointPossible="100"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/08/2025"
                                   DropEndDate="09/08/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="236690"
                                   Measure="Vocab Quiz 3"
                                   Type="Vocabulary Quizzes"
                                   Date="09/10/2025"
                                   DueDate="09/10/2025"
                                   Score="11"
                                   DisplayScore="11 out of 10"
                                   ScoreCalValue="11"
                                   TimeSincePost="113d"
                                   TotalSecondsSincePost="9763200.2366900"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="11 / 10"
                                   Point="11"
                                   PointPossible="10"
                                   Notes="Bonus pt for correct accent marks"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/10/2025"
                                   DropEndDate="09/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="918273"
                                   Measure="Family Tree Project"
                                   Type="Projects &amp; Presentations"
                                   Date="09/15/2025"
                                   DueDate="09/15/2025"
                                   Score="47"
                                   DisplayScore="47 out of 50"
                                   ScoreCalValue="47"
                                   TimeSincePost="108d"
                                   TotalSecondsSincePost="9331200.9182730"
                                   ScoreMaxValue="50"
                                   ScoreType="Raw Score"
                                   Points="47 / 50"
                                   Point="47"
                                   PointPossible="50"
                                   Notes="Great detail, minor grammar errors in captions"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/15/2025"
                                   DropEndDate="09/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="345612"
                                   Measure="-ER/-IR Verb Practice"
                                   Type="Grammar Practice"
                                   Date="09/17/2025"
                                   DueDate="09/17/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="106d"
                                   TotalSecondsSincePost="9158400.3456120"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="15 Points Possible"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/17/2025"
                                   DropEndDate="09/17/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="762390"
                                   Measure="Class Participation Wk 4"
                                   Type="Speaking &amp; Participation"
                                   Date="09/22/2025"
                                   DueDate="09/22/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="101d"
                                   TotalSecondsSincePost="8726400.7623900"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/22/2025"
                                   DropEndDate="09/22/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="184527"
                                   Measure="Vocab quiz #4"
                                   Type="Vocabulary Quizzes"
                                   Date="09/24/2025"
                                   DueDate="09/24/2025"
                                   Score="6"
                                   DisplayScore="6 out of 10"
                                   ScoreCalValue="6"
                                   TimeSincePost="99d"
                                   TotalSecondsSincePost="8553600.1845270"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="6 / 10"
                                   Point="6"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/24/2025"
                                   DropEndDate="09/24/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="509138"
                                   Measure="Duolingo Practice"
                                   Type="Grammar Practice"
                                   Date="09/29/2025"
                                   DueDate="09/29/2025"
                                   Score="0"
                                   DisplayScore="0 out of 5"
                                   ScoreCalValue="0"
                                   TimeSincePost="94d"
                                   TotalSecondsSincePost="8121600.5091380"
                                   ScoreMaxValue="5"
                                   ScoreType="Raw Score"
                                   Points="0 / 5"
                                   Point="0"
                                   PointPossible="5"
                                   Notes="Missing — never submitted"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Extra practice — screenshot of streak for credit"
                                   HasDropBox="false"
                                   DropStartDate="09/29/2025"
                                   DropEndDate="09/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="627845"
                                   Measure="Adjective Agreement"
                                   Type="Grammar Practice"
                                   Date="10/01/2025"
                                   DueDate="10/01/2025"
                                   Score="10"
                                   DisplayScore="10 out of 15"
                                   ScoreCalValue="10"
                                   TimeSincePost="92d"
                                   TotalSecondsSincePost="7948800.6278450"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="10 / 15"
                                   Point="10"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/01/2025"
                                   DropEndDate="10/01/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="390761"
                                   Measure="Unit 2 Test"
                                   Type="Unit Tests"
                                   Date="10/06/2025"
                                   DueDate="10/06/2025"
                                   Score="75"
                                   DisplayScore="75 out of 100"
                                   ScoreCalValue="75"
                                   TimeSincePost="87d"
                                   TotalSecondsSincePost="7516800.3907610"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="75 / 100"
                                   Point="75"
                                   PointPossible="100"
                                   Notes="Retake — original attempt scored 55/100"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/06/2025"
                                   DropEndDate="10/06/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="845213"
                                   Measure="Cultural Presentation"
                                   Type="Projects &amp; Presentations"
                                   Date="10/13/2025"
                                   DueDate="10/13/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="80d"
                                   TotalSecondsSincePost="6912000.8452130"
                                   ScoreMaxValue="60"
                                   ScoreType="Raw Score"
                                   Points="60 Points Possible"
                                   Notes="Excused (medical absence)"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/13/2025"
                                   DropEndDate="10/13/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="172958"
                                   Measure="Vocab Quiz 5"
                                   Type="Vocabulary Quizzes"
                                   Date="10/15/2025"
                                   DueDate="10/15/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="78d"
                                   TotalSecondsSincePost="6739200.1729580"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/15/2025"
                                   DropEndDate="10/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="634820"
                                   Measure="Ir + a + infinitive"
                                   Type="Grammar Practice"
                                   Date="10/20/2025"
                                   DueDate="10/20/2025"
                                   Score="12"
                                   DisplayScore="12 out of 15"
                                   ScoreCalValue="12"
                                   TimeSincePost="73d"
                                   TotalSecondsSincePost="6307200.6348200"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="12 / 15"
                                   Point="12"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Covered before Unit 3 due to schedule change"
                                   HasDropBox="false"
                                   DropStartDate="10/20/2025"
                                   DropEndDate="10/20/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="298475"
                                   Measure="Speaking Check-In"
                                   Type="Speaking &amp; Participation"
                                   Date="10/22/2025"
                                   DueDate="10/22/2025"
                                   Score="23"
                                   DisplayScore="23 out of 25"
                                   ScoreCalValue="23"
                                   TimeSincePost="71d"
                                   TotalSecondsSincePost="6134400.2984750"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="23 / 25"
                                   Point="23"
                                   PointPossible="25"
                                   Notes="Big improvement, fully engaged"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="1-on-1 conversation w/ teacher, 3 min"
                                   HasDropBox="false"
                                   DropStartDate="10/22/2025"
                                   DropEndDate="10/22/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="751603"
                                   Measure="EXTRA CREDIT: Movie Reflection"
                                   Type="Projects &amp; Presentations"
                                   Date="10/29/2025"
                                   DueDate="10/29/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="64d"
                                   TotalSecondsSincePost="5529600.7516030"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / "
                                   Point="10"
                                   PointPossible=""
                                   Notes="Thoughtful reflection, well written"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Watch a Spanish-language film, 1 pg reflection"
                                   HasDropBox="false"
                                   DropStartDate="10/29/2025"
                                   DropEndDate="10/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="463129"
                                   Measure="Vocab Quiz 6"
                                   Type="Vocabulary Quizzes"
                                   Date="11/03/2025"
                                   DueDate="11/03/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="59d"
                                   TotalSecondsSincePost="5097600.4631290"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/03/2025"
                                   DropEndDate="11/03/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="817350"
                                   Measure="Stem-Changing Verbs"
                                   Type="Grammar Practice"
                                   Date="11/05/2025"
                                   DueDate="11/05/2025"
                                   Score="15"
                                   DisplayScore="15 out of 20"
                                   ScoreCalValue="15"
                                   TimeSincePost="57d"
                                   TotalSecondsSincePost="4924800.8173500"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="15 / 20"
                                   Point="15"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/05/2025"
                                   DropEndDate="11/05/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="239684"
                                   Measure="Unit 3 Test"
                                   Type="Unit Tests"
                                   Date="11/12/2025"
                                   DueDate="11/12/2025"
                                   Score="78"
                                   DisplayScore="78 out of 100"
                                   ScoreCalValue="78"
                                   TimeSincePost="50d"
                                   TotalSecondsSincePost="4320000.2396840"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="78 / 100"
                                   Point="78"
                                   PointPossible="100"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/12/2025"
                                   DropEndDate="11/12/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="592047"
                                   Measure="Group Skit"
                                   Type="Speaking &amp; Participation"
                                   Date="11/17/2025"
                                   DueDate="11/17/2025"
                                   Score="27"
                                   DisplayScore="27 out of 30"
                                   ScoreCalValue="27"
                                   TimeSincePost="45d"
                                   TotalSecondsSincePost="3888000.5920470"
                                   ScoreMaxValue="30"
                                   ScoreType="Raw Score"
                                   Points="27 / 30"
                                   Point="27"
                                   PointPossible="30"
                                   Notes="Strong group performance"
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Groups of 3-4, 2 min minimum"
                                   HasDropBox="false"
                                   DropStartDate="11/17/2025"
                                   DropEndDate="11/17/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="104738"
                                   Measure="vocab Quiz 7"
                                   Type="Vocabulary Quizzes"
                                   Date="11/19/2025"
                                   DueDate="11/19/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="43d"
                                   TotalSecondsSincePost="3715200.1047380"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/19/2025"
                                   DropEndDate="11/19/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="687215"
                                   Measure="Holiday Vocabulary"
                                   Type="Vocabulary Quizzes"
                                   Date="12/01/2025"
                                   DueDate="12/01/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="31d"
                                   TotalSecondsSincePost="2678400.6872150"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/01/2025"
                                   DropEndDate="12/01/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="340952"
                                   Measure="Preterite Tense Intro"
                                   Type="Grammar Practice"
                                   Date="12/03/2025"
                                   DueDate="12/03/2025"
                                   Score="11"
                                   DisplayScore="11 out of 15"
                                   ScoreCalValue="11"
                                   TimeSincePost="29d"
                                   TotalSecondsSincePost="2505600.3409520"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="11 / 15"
                                   Point="11"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/03/2025"
                                   DropEndDate="12/03/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="915468"
                                   Measure="Participation - Semester"
                                   Type="Speaking &amp; Participation"
                                   Date="12/08/2025"
                                   DueDate="12/08/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="24d"
                                   TotalSecondsSincePost="2073600.9154680"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Cumulative effort grade for Nov-Dec"
                                   HasDropBox="false"
                                   DropStartDate="12/08/2025"
                                   DropEndDate="12/08/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="273801"
                                   Measure="Semester Final"
                                   Type="Unit Tests"
                                   Date="12/15/2025"
                                   DueDate="12/15/2025"
                                   Score="118"
                                   DisplayScore="118 out of 150"
                                   ScoreCalValue="118"
                                   TimeSincePost="17d"
                                   TotalSecondsSincePost="1468800.2738010"
                                   ScoreMaxValue="150"
                                   ScoreType="Raw Score"
                                   Points="118 / 150"
                                   Point="118"
                                   PointPossible="150"
                                   Notes=""
                                   TeacherID="68213"
                                   StudentID="41927"
                                   MeasureDescription="Cumulative; Unit 4 test skipped and folded in here"
                                   HasDropBox="false"
                                   DropStartDate="12/15/2025"
                                   DropEndDate="12/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                         </Assignments>
                         <AssignmentsSinceLastAccess />
                    </Mark>
               </Marks>
          </Course>
          <Course Period="2" Title="Algebra 2 (P) (697240)" CourseName="Algebra 2 (P)"
               CourseID="697240" Room="B-1" Staff="Teacher Two"
               StaffEMail="teachertwo@gradecompass.org"
               StaffGU="00000000-0000-0000-0000-000000000000"
               ImageType="math" HighlightPercentageCutOffForProgressBar="50" UsesRichContent="true">
               <Marks>
                    <Mark MarkName="S1" ShortMarkName="S1" CalculatedScoreString="A-"
                         CalculatedScoreRaw="90.0">
                         <StandardViews />
                         <GradeCalculationSummary>
                              <AssignmentGradeCalc Type="Homework &amp; Practice" Weight="15%"
                                   Points="126.00"
                                   PointsPossible="140.00" WeightedPct="14.04%" CalculatedMark="A" />
                              <AssignmentGradeCalc Type="Quizzes" Weight="20%" Points="121.00"
                                   PointsPossible="140.00" WeightedPct="17.29%" CalculatedMark="B" />
                              <AssignmentGradeCalc Type="Tests/Unit Exams" Weight="35%"
                                   Points="268.00"
                                   PointsPossible="300.00" WeightedPct="31.27%" CalculatedMark="B+" />
                              <AssignmentGradeCalc Type="Semester Project" Weight="10%"
                                   Points="57.00"
                                   PointsPossible="60.00" WeightedPct="9.50%" CalculatedMark="A" />
                              <AssignmentGradeCalc Type="Final Exam" Weight="20%" Points="184.00"
                                   PointsPossible="200.00" WeightedPct="18.40%" CalculatedMark="A-" />
                         </GradeCalculationSummary>
                         <Assignments>
                              <Assignment
                                   GradebookID="402911"
                                   Measure="HW 1.1 Solving Equations"
                                   Type="Homework &amp; Practice"
                                   Date="8/18/2025"
                                   DueDate="8/18/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="136d"
                                   TotalSecondsSincePost="11783745.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/18/2025"
                                   DropEndDate="8/18/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="518273"
                                   Measure="HW 1.2 Graphing Lines"
                                   Type="Homework &amp; Practice"
                                   Date="8/20/2025"
                                   DueDate="8/20/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="134d"
                                   TotalSecondsSincePost="11610945.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/20/2025"
                                   DropEndDate="8/20/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="629104"
                                   Measure="Quiz: Slope &amp; Intercepts"
                                   Type="Quizzes"
                                   Date="8/25/2025"
                                   DueDate="8/25/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="129d"
                                   TotalSecondsSincePost="11178945.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/25/2025"
                                   DropEndDate="8/25/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="371958"
                                   Measure="hw 1.3 word problems"
                                   Type="Homework &amp; Practice"
                                   Date="8/27/2025"
                                   DueDate="8/27/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="127d"
                                   TotalSecondsSincePost="11006145.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/27/2025"
                                   DropEndDate="8/27/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="845620"
                                   Measure="Unit 1 Test - Linear Eqns"
                                   Type="Tests/Unit Exams"
                                   Date="8/29/2025"
                                   DueDate="8/29/2025"
                                   Score="94"
                                   DisplayScore="94 out of 100"
                                   ScoreCalValue="94"
                                   TimeSincePost="125d"
                                   TotalSecondsSincePost="10833345.2217039"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="94 / 100"
                                   Point="94"
                                   PointPossible="100"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/29/2025"
                                   DropEndDate="8/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="193847"
                                   Measure="HW 2.1 Systems Graphing"
                                   Type="Homework &amp; Practice"
                                   Date="9/3/2025"
                                   DueDate="9/3/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="120d"
                                   TotalSecondsSincePost="10401345.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/3/2025"
                                   DropEndDate="9/3/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="726510"
                                   Measure="HW 2.2 Substitution"
                                   Type="Homework &amp; Practice"
                                   Date="9/5/2025"
                                   DueDate="9/5/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="118d"
                                   TotalSecondsSincePost="10228545.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes="-1 late"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/5/2025"
                                   DropEndDate="9/5/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="384291"
                                   Measure="Quiz: Systems Methods"
                                   Type="Quizzes"
                                   Date="9/10/2025"
                                   DueDate="9/10/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="113d"
                                   TotalSecondsSincePost="9796545.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes="Retaken - original score 14/20, retake grade recorded"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Retake available if below 70%"
                                   HasDropBox="false"
                                   DropStartDate="9/10/2025"
                                   DropEndDate="9/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="957102"
                                   Measure="HW 2.3 Elimination Method"
                                   Type="Homework &amp; Practice"
                                   Date="9/12/2025"
                                   DueDate="9/12/2025"
                                   Score="6"
                                   DisplayScore="6 out of 10"
                                   ScoreCalValue="6"
                                   TimeSincePost="111d"
                                   TotalSecondsSincePost="9623745.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="6 / 10"
                                   Point="6"
                                   PointPossible="10"
                                   Notes="Turned in 3 days late"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/12/2025"
                                   DropEndDate="9/12/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="612483"
                                   Measure="Desmos Systems Activity"
                                   Type="Homework &amp; Practice"
                                   Date="9/15/2025"
                                   DueDate="9/15/2025"
                                   Score="15"
                                   DisplayScore="15 out of 15"
                                   ScoreCalValue="15"
                                   TimeSincePost="108d"
                                   TotalSecondsSincePost="9364545.2217039"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="15 / 15"
                                   Point="15"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Completed via Desmos Classroom - link in Canvas"
                                   HasDropBox="false"
                                   DropStartDate="9/15/2025"
                                   DropEndDate="9/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="248975"
                                   Measure="Unit 2 Test: Systems"
                                   Type="Tests/Unit Exams"
                                   Date="9/19/2025"
                                   DueDate="9/19/2025"
                                   Score="90"
                                   DisplayScore="90 out of 100"
                                   ScoreCalValue="90"
                                   TimeSincePost="104d"
                                   TotalSecondsSincePost="9018945.2217039"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="90 / 100"
                                   Point="90"
                                   PointPossible="100"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/19/2025"
                                   DropEndDate="9/19/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="761309"
                                   Measure="Extra Credit: Khan Academy"
                                   Type="Extra Credit"
                                   Date="9/22/2025"
                                   DueDate="9/22/2025"
                                   Score="5"
                                   DisplayScore="5 out of 5"
                                   ScoreCalValue="5"
                                   TimeSincePost="101d"
                                   TotalSecondsSincePost="8759745.2217039"
                                   ScoreMaxValue="5"
                                   ScoreType="Raw Score"
                                   Points="5 / "
                                   Point="5"
                                   PointPossible=""
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Complete any 3 practice sets on systems"
                                   HasDropBox="false"
                                   DropStartDate="9/22/2025"
                                   DropEndDate="9/22/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="890234"
                                   Measure="HW 3.1 Intro to Parabolas"
                                   Type="Homework &amp; Practice"
                                   Date="9/26/2025"
                                   DueDate="9/26/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="97d"
                                   TotalSecondsSincePost="8414145.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/26/2025"
                                   DropEndDate="9/26/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="435671"
                                   Measure="Quiz: Vertex Form"
                                   Type="Quizzes"
                                   Date="10/1/2025"
                                   DueDate="10/1/2025"
                                   Score="16"
                                   DisplayScore="16 out of 20"
                                   ScoreCalValue="16"
                                   TimeSincePost="92d"
                                   TotalSecondsSincePost="7982145.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="16 / 20"
                                   Point="16"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/1/2025"
                                   DropEndDate="10/1/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="102958"
                                   Measure="HW 3.2 factoring review"
                                   Type="Homework &amp; Practice"
                                   Date="10/3/2025"
                                   DueDate="10/3/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="90d"
                                   TotalSecondsSincePost="7809345.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/3/2025"
                                   DropEndDate="10/3/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="678342"
                                   Measure="Quadratics Worksheet Packet"
                                   Type="Homework &amp; Practice"
                                   Date="10/6/2025"
                                   DueDate="10/6/2025"
                                   Score="20"
                                   DisplayScore="20 out of 25"
                                   ScoreCalValue="20"
                                   TimeSincePost="87d"
                                   TotalSecondsSincePost="7550145.2217039"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="20 / 25"
                                   Point="20"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Combines sections 3.3-3.4, due at start of class"
                                   HasDropBox="false"
                                   DropStartDate="10/6/2025"
                                   DropEndDate="10/6/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="349871"
                                   Measure="Quiz: Factoring &amp; Roots"
                                   Type="Quizzes"
                                   Date="10/10/2025"
                                   DueDate="10/10/2025"
                                   Score="15"
                                   DisplayScore="15 out of 20"
                                   ScoreCalValue="15"
                                   TimeSincePost="83d"
                                   TotalSecondsSincePost="7204545.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="15 / 20"
                                   Point="15"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/10/2025"
                                   DropEndDate="10/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="825016"
                                   Measure="Study Guide"
                                   Type="Tests/Unit Exams"
                                   Date="10/15/2025"
                                   DueDate="10/15/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="78d"
                                   TotalSecondsSincePost="6772545.2217039"
                                   ScoreType="Raw Score"
                                   Points="Points Possible"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Not included in grade - completion only, for practice"
                                   HasDropBox="false"
                                   DropStartDate="10/15/2025"
                                   DropEndDate="10/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="517293"
                                   Measure="Unit 3 Test: Quadratics"
                                   Type="Tests/Unit Exams"
                                   Date="10/17/2025"
                                   DueDate="10/17/2025"
                                   Score="84"
                                   DisplayScore="84 out of 100"
                                   ScoreCalValue="84"
                                   TimeSincePost="76d"
                                   TotalSecondsSincePost="6599745.2217039"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="84 / 100"
                                   Point="84"
                                   PointPossible="100"
                                   Notes="Original 79/100; earned 5 pts back via test corrections"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/17/2025"
                                   DropEndDate="10/17/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="964082"
                                   Measure="HW 4.1 Polynomial Ops"
                                   Type="Homework &amp; Practice"
                                   Date="10/24/2025"
                                   DueDate="10/24/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="69d"
                                   TotalSecondsSincePost="5994945.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/24/2025"
                                   DropEndDate="10/24/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="238157"
                                   Measure="Quiz: Adding/Subtracting Polys"
                                   Type="Quizzes"
                                   Date="10/29/2025"
                                   DueDate="10/29/2025"
                                   Score="19"
                                   DisplayScore="19 out of 20"
                                   ScoreCalValue="19"
                                   TimeSincePost="64d"
                                   TotalSecondsSincePost="5562945.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="19 / 20"
                                   Point="19"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/29/2025"
                                   DropEndDate="10/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="741609"
                                   Measure="Semester Project Proposal"
                                   Type="Semester Project"
                                   Date="11/3/2025"
                                   DueDate="11/3/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="59d"
                                   TotalSecondsSincePost="5130945.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/3/2025"
                                   DropEndDate="11/3/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="386052"
                                   Measure="HW 4.2 Multiplying Polynomials"
                                   Type="Homework &amp; Practice"
                                   Date="11/5/2025"
                                   DueDate="11/5/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="57d"
                                   TotalSecondsSincePost="4958145.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/5/2025"
                                   DropEndDate="11/5/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="619734"
                                   Measure="Unit 4 Quiz - Division"
                                   Type="Quizzes"
                                   Date="11/12/2025"
                                   DueDate="11/12/2025"
                                   Score="17"
                                   DisplayScore="17 out of 20"
                                   ScoreCalValue="17"
                                   TimeSincePost="50d"
                                   TotalSecondsSincePost="4353345.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="17 / 20"
                                   Point="17"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Synthetic division only, no long division"
                                   HasDropBox="false"
                                   DropStartDate="11/12/2025"
                                   DropEndDate="11/12/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="204891"
                                   Measure="Semester Project: Modeling Data"
                                   Type="Semester Project"
                                   Date="11/21/2025"
                                   DueDate="11/21/2025"
                                   Score="47"
                                   DisplayScore="47 out of 50"
                                   ScoreCalValue="47"
                                   TimeSincePost="41d"
                                   TotalSecondsSincePost="3575745.2217039"
                                   ScoreMaxValue="50"
                                   ScoreType="Raw Score"
                                   Points="47 / 50"
                                   Point="47"
                                   PointPossible="50"
                                   Notes="Strong real-world application, clean presentation"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Presentations begin Dec 1st"
                                   HasDropBox="false"
                                   DropStartDate="11/21/2025"
                                   DropEndDate="11/21/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="573268"
                                   Measure="HW 5.1 intro exponential growth"
                                   Type="Homework &amp; Practice"
                                   Date="12/1/2025"
                                   DueDate="12/1/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="31d"
                                   TotalSecondsSincePost="2711745.2217039"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 Points Possible"
                                   Notes="Excused - absent"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/1/2025"
                                   DropEndDate="12/1/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="918405"
                                   Measure="Quiz: Exponential Functions"
                                   Type="Quizzes"
                                   Date="12/5/2025"
                                   DueDate="12/5/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="27d"
                                   TotalSecondsSincePost="2366145.2217039"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/5/2025"
                                   DropEndDate="12/5/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="462137"
                                   Measure="Extra Credit: Math Pun Contest"
                                   Type="Extra Credit"
                                   Date="12/8/2025"
                                   DueDate="12/8/2025"
                                   Score="0"
                                   DisplayScore="0 out of 0"
                                   ScoreCalValue="0"
                                   TimeSincePost="24d"
                                   TotalSecondsSincePost="2106945.2217039"
                                   ScoreMaxValue="0"
                                   ScoreType="Raw Score"
                                   Points="0 / "
                                   Point="0"
                                   PointPossible=""
                                   Notes="Submitted, no points awarded - teacher: &quot;close, but no candy&quot;"
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="For fun - winner gets candy, no grade impact"
                                   HasDropBox="false"
                                   DropStartDate="12/8/2025"
                                   DropEndDate="12/8/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="750981"
                                   Measure="Final Exam"
                                   Type="Final Exam"
                                   Date="12/16/2025"
                                   DueDate="12/16/2025"
                                   Score="184"
                                   DisplayScore="184 out of 200"
                                   ScoreCalValue="184"
                                   TimeSincePost="16d"
                                   TotalSecondsSincePost="1415745.2217039"
                                   ScoreMaxValue="200"
                                   ScoreType="Raw Score"
                                   Points="184 / 200"
                                   Point="184"
                                   PointPossible="200"
                                   Notes=""
                                   TeacherID="61829"
                                   StudentID="24713"
                                   MeasureDescription="Cumulative - covers Units 1-5"
                                   HasDropBox="false"
                                   DropStartDate="12/16/2025"
                                   DropEndDate="12/16/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                         </Assignments>
                         <AssignmentsSinceLastAccess />
                    </Mark>
               </Marks>
          </Course>
          <Course Period="3" Title="Biology (P) (737690)"
               CourseName="Biology (P)" CourseID="737690" Room="E-7"
               Staff="Teacher Three" StaffEMail="teacherthree@gradecompass.org"
               StaffGU="00000000-0000-0000-0000-000000000000" ImageType="science"
               HighlightPercentageCutOffForProgressBar="50" UsesRichContent="true">
               <Marks>
                    <Mark MarkName="S1" ShortMarkName="S1" CalculatedScoreString="C+"
                         CalculatedScoreRaw="78.89">
                         <StandardViews />
                         <GradeCalculationSummary>
                              <AssignmentGradeCalc Type="Unit Exams" Weight="30%" Points="347.00"
                                   PointsPossible="450.00" WeightedPct="23.13%" CalculatedMark="C+" />
                              <AssignmentGradeCalc Type="Labs &amp; Field Studies" Weight="25%"
                                   Points="172.00" PointsPossible="230.00" WeightedPct="18.70%"
                                   CalculatedMark="C" />
                              <AssignmentGradeCalc Type="Reading Checks (Quizzes)" Weight="15%"
                                   Points="67.00" PointsPossible="85.00" WeightedPct="11.82%"
                                   CalculatedMark="C+" />
                              <AssignmentGradeCalc Type="Interactive Notebook" Weight="15%"
                                   Points="134.00" PointsPossible="150.00" WeightedPct="13.40%"
                                   CalculatedMark="B+" />
                              <AssignmentGradeCalc Type="Semester Project"
                                   Weight="15%" Points="0.00" PointsPossible="0.00"
                                   WeightedPct="0.00%" CalculatedMark="N/A" />
                         </GradeCalculationSummary>
                         <Assignments>
                              <Assignment
                                   GradebookID="483920"
                                   Measure="Cell Structure Quiz"
                                   Type="Reading Checks (Quizzes)"
                                   Date="08/25/2025"
                                   DueDate="08/25/2025"
                                   Score="14"
                                   DisplayScore="14 out of 15"
                                   ScoreCalValue="14"
                                   TimeSincePost="129d"
                                   TotalSecondsSincePost="11198819.1234567"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="14 / 15"
                                   Point="14"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="08/25/2025"
                                   DropEndDate="08/25/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="192837"
                                   Measure="Microscope Lab"
                                   Type="Labs &amp; Field Studies"
                                   Date="08/25/2025"
                                   DueDate="08/25/2025"
                                   Score="28"
                                   DisplayScore="28 out of 30"
                                   ScoreCalValue="28"
                                   TimeSincePost="129d"
                                   TotalSecondsSincePost="11165638.2469134"
                                   ScoreMaxValue="30"
                                   ScoreType="Raw Score"
                                   Points="28 / 30"
                                   Point="28"
                                   PointPossible="30"
                                   Notes="&quot;Great lab technique&quot;"
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Bring lab notebook + safety goggles required"
                                   HasDropBox="false"
                                   DropStartDate="08/25/2025"
                                   DropEndDate="08/25/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="710294"
                                   Measure="Notebook Check #1"
                                   Type="Interactive Notebook"
                                   Date="08/29/2025"
                                   DueDate="08/29/2025"
                                   Score="23"
                                   DisplayScore="23 out of 25"
                                   ScoreCalValue="23"
                                   TimeSincePost="125d"
                                   TotalSecondsSincePost="10873257.3703701"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="23 / 25"
                                   Point="23"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="08/29/2025"
                                   DropEndDate="08/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="558102"
                                   Measure="Scientific Method Ws"
                                   Type="Reading Checks (Quizzes)"
                                   Date="08/29/2025"
                                   DueDate="08/29/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="125d"
                                   TotalSecondsSincePost="10840076.4938268"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="08/29/2025"
                                   DropEndDate="08/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="330119"
                                   Measure="Unit 1 Test: Cell Biology"
                                   Type="Unit Exams"
                                   Date="09/08/2025"
                                   DueDate="09/08/2025"
                                   Score="88"
                                   DisplayScore="88 out of 100"
                                   ScoreCalValue="88"
                                   TimeSincePost="115d"
                                   TotalSecondsSincePost="9942895.6172835"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="88 / 100"
                                   Point="88"
                                   PointPossible="100"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/08/2025"
                                   DropEndDate="09/08/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="874603"
                                   Measure="Osmosis Lab"
                                   Type="Labs &amp; Field Studies"
                                   Date="09/12/2025"
                                   DueDate="09/12/2025"
                                   Score="33"
                                   DisplayScore="33 out of 40"
                                   ScoreCalValue="33"
                                   TimeSincePost="111d"
                                   TotalSecondsSincePost="9650514.7407402"
                                   ScoreMaxValue="40"
                                   ScoreType="Raw Score"
                                   Points="33 / 40"
                                   Point="33"
                                   PointPossible="40"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Data pulled from an online simulation"
                                   HasDropBox="false"
                                   DropStartDate="09/12/2025"
                                   DropEndDate="09/12/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="209457"
                                   Measure="notebook check 2"
                                   Type="Interactive Notebook"
                                   Date="09/15/2025"
                                   DueDate="09/15/2025"
                                   Score="20"
                                   DisplayScore="20 out of 25"
                                   ScoreCalValue="20"
                                   TimeSincePost="108d"
                                   TotalSecondsSincePost="9358133.8641969"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="20 / 25"
                                   Point="20"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/15/2025"
                                   DropEndDate="09/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="647281"
                                   Measure="DNA Extraction Lab"
                                   Type="Labs &amp; Field Studies"
                                   Date="09/19/2025"
                                   DueDate="09/19/2025"
                                   Score="30"
                                   DisplayScore="30 out of 35"
                                   ScoreCalValue="30"
                                   TimeSincePost="104d"
                                   TotalSecondsSincePost="9065752.9876536"
                                   ScoreMaxValue="35"
                                   ScoreType="Raw Score"
                                   Points="30 / 35"
                                   Point="30"
                                   PointPossible="35"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/19/2025"
                                   DropEndDate="09/19/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="391027"
                                   Measure="Genetics reading quiz"
                                   Type="Reading Checks (Quizzes)"
                                   Date="09/22/2025"
                                   DueDate="09/22/2025"
                                   Score="10"
                                   DisplayScore="10 out of 15"
                                   ScoreCalValue="10"
                                   TimeSincePost="101d"
                                   TotalSecondsSincePost="8773371.1111103"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="10 / 15"
                                   Point="10"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="09/22/2025"
                                   DropEndDate="09/22/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="762045"
                                   Measure="Punnett Square Practice"
                                   Type="Reading Checks (Quizzes)"
                                   Date="09/22/2025"
                                   DueDate="09/22/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="101d"
                                   TotalSecondsSincePost="8740190.2345670"
                                   ScoreType="Raw Score"
                                   Points="Points Possible"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Practice only — not included in grade"
                                   HasDropBox="false"
                                   DropStartDate="09/22/2025"
                                   DropEndDate="09/22/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="118293"
                                   Measure="Unit 2 Test: Genetics"
                                   Type="Unit Exams"
                                   Date="10/06/2025"
                                   DueDate="10/06/2025"
                                   Score="62"
                                   DisplayScore="62 out of 100"
                                   ScoreCalValue="62"
                                   TimeSincePost="87d"
                                   TotalSecondsSincePost="7583809.3580237"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="62 / 100"
                                   Point="62"
                                   PointPossible="100"
                                   Notes="Struggled with dihybrid crosses — retake offered, not completed"
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/06/2025"
                                   DropEndDate="10/06/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="503920"
                                   Measure="Pedigree Analysis Lab"
                                   Type="Labs &amp; Field Studies"
                                   Date="10/10/2025"
                                   DueDate="10/10/2025"
                                   Score="0"
                                   DisplayScore="0 out of 30"
                                   ScoreCalValue="0"
                                   TimeSincePost="83d"
                                   TotalSecondsSincePost="7205028.4814804"
                                   ScoreMaxValue="30"
                                   ScoreType="Raw Score"
                                   Points="0 / 30"
                                   Point="0"
                                   PointPossible="30"
                                   Notes="Missing — never submitted"
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/10/2025"
                                   DropEndDate="10/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="284710"
                                   Measure="Notebook Check #3"
                                   Type="Interactive Notebook"
                                   Date="10/13/2025"
                                   DueDate="10/13/2025"
                                   Score="18"
                                   DisplayScore="18 out of 25"
                                   ScoreCalValue="18"
                                   TimeSincePost="80d"
                                   TotalSecondsSincePost="6912647.6049371"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="18 / 25"
                                   Point="18"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/13/2025"
                                   DropEndDate="10/13/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="937201"
                                   Measure="Evolution Reading Quiz"
                                   Type="Reading Checks (Quizzes)"
                                   Date="10/17/2025"
                                   DueDate="10/17/2025"
                                   Score="12"
                                   DisplayScore="12 out of 15"
                                   ScoreCalValue="12"
                                   TimeSincePost="76d"
                                   TotalSecondsSincePost="6620266.7283938"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="12 / 15"
                                   Point="12"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/17/2025"
                                   DropEndDate="10/17/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="601827"
                                   Measure="Natural Selection Sim"
                                   Type="Labs &amp; Field Studies"
                                   Date="10/20/2025"
                                   DueDate="10/20/2025"
                                   Score="34"
                                   DisplayScore="34 out of 40"
                                   ScoreCalValue="34"
                                   TimeSincePost="73d"
                                   TotalSecondsSincePost="6327885.8518505"
                                   ScoreMaxValue="40"
                                   ScoreType="Raw Score"
                                   Points="34 / 40"
                                   Point="34"
                                   PointPossible="40"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Completed via an online simulation"
                                   HasDropBox="false"
                                   DropStartDate="10/20/2025"
                                   DropEndDate="10/20/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="450918"
                                   Measure="Extra Credit: Nature Doc"
                                   Type="Interactive Notebook"
                                   Date="10/24/2025"
                                   DueDate="10/24/2025"
                                   Score="8"
                                   DisplayScore="8 out of 10"
                                   ScoreCalValue="8"
                                   TimeSincePost="69d"
                                   TotalSecondsSincePost="6035504.9753072"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="8 / "
                                   Point="8"
                                   PointPossible=""
                                   Notes="Bonus points added to Notebook category"
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Optional — 1 pg reflection, extra credit"
                                   HasDropBox="false"
                                   DropStartDate="10/24/2025"
                                   DropEndDate="10/24/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="672103"
                                   Measure="Taxonomy Sorting Activity"
                                   Type="Labs &amp; Field Studies"
                                   Date="10/27/2025"
                                   DueDate="10/27/2025"
                                   Score="17"
                                   DisplayScore="17 out of 20"
                                   ScoreCalValue="17"
                                   TimeSincePost="66d"
                                   TotalSecondsSincePost="5743123.0987639"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="17 / 20"
                                   Point="17"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/27/2025"
                                   DropEndDate="10/27/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="815492"
                                   Measure="Ecosystems Field Notes"
                                   Type="Labs &amp; Field Studies"
                                   Date="11/03/2025"
                                   DueDate="11/03/2025"
                                   Score="30"
                                   DisplayScore="30 out of 35"
                                   ScoreCalValue="30"
                                   TimeSincePost="59d"
                                   TotalSecondsSincePost="5105142.2222206"
                                   ScoreMaxValue="35"
                                   ScoreType="Raw Score"
                                   Points="30 / 35"
                                   Point="30"
                                   PointPossible="35"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Collected during pond field study"
                                   HasDropBox="false"
                                   DropStartDate="11/03/2025"
                                   DropEndDate="11/03/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="264810"
                                   Measure="food web worksheet"
                                   Type="Reading Checks (Quizzes)"
                                   Date="11/03/2025"
                                   DueDate="11/03/2025"
                                   Score="7"
                                   DisplayScore="7 out of 10"
                                   ScoreCalValue="7"
                                   TimeSincePost="59d"
                                   TotalSecondsSincePost="5158361.3456773"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="7 / 10"
                                   Point="7"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/03/2025"
                                   DropEndDate="11/03/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="983172"
                                   Measure="Notebook Check #4"
                                   Type="Interactive Notebook"
                                   Date="11/07/2025"
                                   DueDate="11/07/2025"
                                   Score="21"
                                   DisplayScore="21 out of 25"
                                   ScoreCalValue="21"
                                   TimeSincePost="55d"
                                   TotalSecondsSincePost="4779580.4691340"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="21 / 25"
                                   Point="21"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/07/2025"
                                   DropEndDate="11/07/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="407291"
                                   Measure="Photosynthesis &amp; Respiration Quiz"
                                   Type="Reading Checks (Quizzes)"
                                   Date="11/14/2025"
                                   DueDate="11/14/2025"
                                   Score="15"
                                   DisplayScore="15 out of 20"
                                   ScoreCalValue="15"
                                   TimeSincePost="48d"
                                   TotalSecondsSincePost="4227999.5925907"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="15 / 20"
                                   Point="15"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/14/2025"
                                   DropEndDate="11/14/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="650183"
                                   Measure="Enzyme Lab"
                                   Type="Labs &amp; Field Studies"
                                   Date="11/17/2025"
                                   DueDate="11/17/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="45d"
                                   TotalSecondsSincePost="3935618.7160474"
                                   ScoreMaxValue="30"
                                   ScoreType="Raw Score"
                                   Points="30 Points Possible"
                                   Notes="Excused — absent (illness), not counted"
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Make-up available until 11/21"
                                   HasDropBox="false"
                                   DropStartDate="11/17/2025"
                                   DropEndDate="11/17/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="729048"
                                   Measure="Unit 4 Test: Ecology"
                                   Type="Unit Exams"
                                   Date="12/01/2025"
                                   DueDate="12/01/2025"
                                   Score="79"
                                   DisplayScore="79 out of 100"
                                   ScoreCalValue="79"
                                   TimeSincePost="31d"
                                   TotalSecondsSincePost="2692837.8395041"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="79 / 100"
                                   Point="79"
                                   PointPossible="100"
                                   Notes="Solid improvement — good use of vocab"
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/01/2025"
                                   DropEndDate="12/01/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="360172"
                                   Measure="Final Notebook Check"
                                   Type="Interactive Notebook"
                                   Date="12/08/2025"
                                   DueDate="12/08/2025"
                                   Score="44"
                                   DisplayScore="44 out of 50"
                                   ScoreCalValue="44"
                                   TimeSincePost="24d"
                                   TotalSecondsSincePost="2141256.9629608"
                                   ScoreMaxValue="50"
                                   ScoreType="Raw Score"
                                   Points="44 / 50"
                                   Point="44"
                                   PointPossible="50"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/08/2025"
                                   DropEndDate="12/08/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="847210"
                                   Measure="Semester Review Packet"
                                   Type="Reading Checks (Quizzes)"
                                   Date="12/10/2025"
                                   DueDate="12/10/2025"
                                   DisplayScore="Not Graded"
                                   TimeSincePost="22d"
                                   TotalSecondsSincePost="1935275.0864175"
                                   ScoreType="Raw Score"
                                   Points="Points Possible"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Not included in grade — review only"
                                   HasDropBox="false"
                                   DropStartDate="12/10/2025"
                                   DropEndDate="12/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="192834"
                                   Measure="Final Exam: Biology"
                                   Type="Unit Exams"
                                   Date="12/15/2025"
                                   DueDate="12/15/2025"
                                   Score="118"
                                   DisplayScore="118 out of 150"
                                   ScoreCalValue="118"
                                   TimeSincePost="17d"
                                   TotalSecondsSincePost="1470094.2098742"
                                   ScoreMaxValue="150"
                                   ScoreType="Raw Score"
                                   Points="118 / 150"
                                   Point="118"
                                   PointPossible="150"
                                   Notes=""
                                   TeacherID="57448"
                                   StudentID="24193"
                                   MeasureDescription="Cumulative — covers all units"
                                   HasDropBox="false"
                                   DropStartDate="12/15/2025"
                                   DropEndDate="12/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>
                         </Assignments>
                         <AssignmentsSinceLastAccess />
                    </Mark>
               </Marks>
          </Course>
          <Course Period="4" Title="World History (P) (653425)" CourseName="World History (P)"
               CourseID="653425" Room="Q101" Staff="Teacher Four"
               StaffEMail="teacherfour@gradecompass.org"
               StaffGU="00000000-0000-0000-0000-000000000000" ImageType="language"
               HighlightPercentageCutOffForProgressBar="50" UsesRichContent="true">
               <Marks>
                    <Mark MarkName="S1" ShortMarkName="S1" CalculatedScoreString="B+"
                         CalculatedScoreRaw="87">
                         <StandardViews />
                         <GradeCalculationSummary />
                         <Assignments>
                              <Assignment
                                   GradebookID="391827"
                                   Measure="Syllabus Acknowledgement"
                                   Type="Notebook Checks"
                                   Date="8/18/2025"
                                   DueDate="8/18/2025"
                                   TimeSincePost="136d"
                                   TotalSecondsSincePost="11793600.0000000"
                                   DisplayScore="Not Graded"
                                   ScoreType="Raw Score"
                                   Points="Points Possible"
                                   Notes="(Not For Grading) Completed"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/18/2025"
                                   DropEndDate="8/18/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="392055"
                                   Measure="Mesopotamia Map Labeling"
                                   Type="Map &amp; Timeline Work"
                                   Date="8/20/2025"
                                   DueDate="8/20/2025"
                                   Score="14"
                                   DisplayScore="14 out of 15"
                                   ScoreCalValue="14"
                                   TimeSincePost="134d"
                                   TotalSecondsSincePost="11620800.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="14 / 15"
                                   Point="14"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/20/2025"
                                   DropEndDate="8/20/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="392198"
                                   Measure="Cradle of Civilization DBQ"
                                   Type="Primary Source Analysis"
                                   Date="8/25/2025"
                                   DueDate="8/25/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="129d"
                                   TotalSecondsSincePost="11188800.0000000"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/25/2025"
                                   DropEndDate="8/25/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="392201"
                                   Measure="Hammurabi's Code Discussion"
                                   Type="Discussion &amp; Debate"
                                   Date="8/25/2025"
                                   DueDate="8/25/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="129d"
                                   TotalSecondsSincePost="11188800.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/25/2025"
                                   DropEndDate="8/25/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="392450"
                                   Measure="Unit 1 Test"
                                   Type="Unit Exams"
                                   Date="8/29/2025"
                                   DueDate="8/29/2025"
                                   Score="91"
                                   DisplayScore="91 out of 100"
                                   ScoreCalValue="91"
                                   TimeSincePost="125d"
                                   TotalSecondsSincePost="10843200.0000000"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="91 / 100"
                                   Point="91"
                                   PointPossible="100"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="8/29/2025"
                                   DropEndDate="8/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="392877"
                                   Measure="Egypt Timeline Sequencing"
                                   Type="Map &amp; Timeline Work"
                                   Date="9/3/2025"
                                   DueDate="9/3/2025"
                                   Score="13"
                                   DisplayScore="13 out of 15"
                                   ScoreCalValue="13"
                                   TimeSincePost="120d"
                                   TotalSecondsSincePost="10411200.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="13 / 15"
                                   Point="13"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/3/2025"
                                   DropEndDate="9/3/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="393102"
                                   Measure="Rosetta Stone source analysis"
                                   Type="Primary Source Analysis"
                                   Date="9/8/2025"
                                   DueDate="9/8/2025"
                                   Score="17"
                                   DisplayScore="17 out of 20"
                                   ScoreCalValue="17"
                                   TimeSincePost="115d"
                                   TotalSecondsSincePost="9979200.0000000"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="17 / 20"
                                   Point="17"
                                   PointPossible="20"
                                   Notes="resubmitted after initial draft; grade reflects revision"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription="use the translated excerpt packet, not the textbook version"
                                   HasDropBox="false"
                                   DropStartDate="9/8/2025"
                                   DropEndDate="9/8/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="393305"
                                   Measure="Notebook Check #2"
                                   Type="Notebook Checks"
                                   Date="9/10/2025"
                                   DueDate="9/10/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="113d"
                                   TotalSecondsSincePost="9806400.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/10/2025"
                                   DropEndDate="9/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="393306"
                                   Measure="pyramids video reflection"
                                   Type="Primary Source Analysis"
                                   Date="9/10/2025"
                                   DueDate="9/10/2025"
                                   Score="12"
                                   DisplayScore="12 out of 15"
                                   ScoreCalValue="12"
                                   TimeSincePost="113d"
                                   TotalSecondsSincePost="9806400.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="12 / 15"
                                   Point="12"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription="response to the linked documentary clip (see class site)"
                                   HasDropBox="false"
                                   DropStartDate="9/10/2025"
                                   DropEndDate="9/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="393540"
                                   Measure="Egypt/Mesopotamia Quiz"
                                   Type="Unit Exams"
                                   Date="9/15/2025"
                                   DueDate="9/15/2025"
                                   Score="22"
                                   DisplayScore="22 out of 25"
                                   ScoreCalValue="22"
                                   TimeSincePost="108d"
                                   TotalSecondsSincePost="9374400.0000000"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="22 / 25"
                                   Point="22"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/15/2025"
                                   DropEndDate="9/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="393781"
                                   Measure="Greek City-States Map"
                                   Type="Map &amp; Timeline Work"
                                   Date="9/19/2025"
                                   DueDate="9/19/2025"
                                   Score="13"
                                   DisplayScore="13 out of 15"
                                   ScoreCalValue="13"
                                   TimeSincePost="104d"
                                   TotalSecondsSincePost="9028800.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="13 / 15"
                                   Point="13"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/19/2025"
                                   DropEndDate="9/19/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="394022"
                                   Measure="Socratic Seminar: Democracy"
                                   Type="Discussion &amp; Debate"
                                   Date="9/24/2025"
                                   DueDate="9/24/2025"
                                   Score="27"
                                   DisplayScore="27 out of 30"
                                   ScoreCalValue="27"
                                   TimeSincePost="99d"
                                   TotalSecondsSincePost="8596800.0000000"
                                   ScoreMaxValue="30"
                                   ScoreType="Raw Score"
                                   Points="27 / 30"
                                   Point="27"
                                   PointPossible="30"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/24/2025"
                                   DropEndDate="9/24/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="394025"
                                   Measure="Persian Wars Timeline"
                                   Type="Map &amp; Timeline Work"
                                   Date="9/24/2025"
                                   DueDate="9/24/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="99d"
                                   TotalSecondsSincePost="8596800.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/24/2025"
                                   DropEndDate="9/24/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="394260"
                                   Measure="Unit 2 Exam"
                                   Type="Unit Exams"
                                   Date="9/29/2025"
                                   DueDate="9/29/2025"
                                   Score="64"
                                   DisplayScore="64 out of 100"
                                   ScoreCalValue="64"
                                   TimeSincePost="94d"
                                   TotalSecondsSincePost="8164800.0000000"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="64 / 100"
                                   Point="64"
                                   PointPossible="100"
                                   Notes="struggled with essay section; retake offered, not completed"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="9/29/2025"
                                   DropEndDate="9/29/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="394502"
                                   Measure="Extra Credit: Myth Presentation"
                                   Type="Discussion &amp; Debate"
                                   Date="10/1/2025"
                                   DueDate="10/1/2025"
                                   Score="8"
                                   DisplayScore="8 out of 10"
                                   ScoreCalValue="8"
                                   TimeSincePost="92d"
                                   TotalSecondsSincePost="7992000.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="8 / "
                                   Point="8"
                                   PointPossible=""
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/1/2025"
                                   DropEndDate="10/1/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="394745"
                                   Measure="Roman Republic Notebook Check"
                                   Type="Notebook Checks"
                                   Date="10/6/2025"
                                   DueDate="10/6/2025"
                                   Score="0"
                                   DisplayScore="0 out of 10"
                                   ScoreCalValue="0"
                                   TimeSincePost="87d"
                                   TotalSecondsSincePost="7560000.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="0 / 10"
                                   Point="0"
                                   PointPossible="10"
                                   Notes="missing — not submitted"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/6/2025"
                                   DropEndDate="10/6/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="394980"
                                   Measure="Punic Wars source packet"
                                   Type="Primary Source Analysis"
                                   Date="10/8/2025"
                                   DueDate="10/8/2025"
                                   Score="15"
                                   DisplayScore="15 out of 20"
                                   ScoreCalValue="15"
                                   TimeSincePost="85d"
                                   TotalSecondsSincePost="7387200.0000000"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="15 / 20"
                                   Point="15"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/8/2025"
                                   DropEndDate="10/8/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="395221"
                                   Measure="Roman Engineering Debate"
                                   Type="Discussion &amp; Debate"
                                   Date="10/13/2025"
                                   DueDate="10/13/2025"
                                   Score="20"
                                   DisplayScore="20 out of 25"
                                   ScoreCalValue="20"
                                   TimeSincePost="80d"
                                   TotalSecondsSincePost="6955200.0000000"
                                   ScoreMaxValue="25"
                                   ScoreType="Raw Score"
                                   Points="20 / 25"
                                   Point="20"
                                   PointPossible="25"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/13/2025"
                                   DropEndDate="10/13/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="395460"
                                   Measure="Fall of Rome DBQ"
                                   Type="Primary Source Analysis"
                                   Date="10/15/2025"
                                   DueDate="10/15/2025"
                                   Score="16"
                                   DisplayScore="16 out of 20"
                                   ScoreCalValue="16"
                                   TimeSincePost="78d"
                                   TotalSecondsSincePost="6782400.0000000"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="16 / 20"
                                   Point="16"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/15/2025"
                                   DropEndDate="10/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="395700"
                                   Measure="unit 3 test"
                                   Type="Unit Exams"
                                   Date="10/20/2025"
                                   DueDate="10/20/2025"
                                   TimeSincePost="73d"
                                   TotalSecondsSincePost="6350400.0000000"
                                   DisplayScore="Not Graded"
                                   ScoreType="Raw Score"
                                   Points="Points Possible"
                                   Notes="Postponed, not yet assigned"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription="postponed, will be added as take-home"
                                   HasDropBox="false"
                                   DropStartDate="10/20/2025"
                                   DropEndDate="10/20/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="395940"
                                   Measure="Medieval Europe Map"
                                   Type="Map &amp; Timeline Work"
                                   Date="10/27/2025"
                                   DueDate="10/27/2025"
                                   Score="14"
                                   DisplayScore="14 out of 15"
                                   ScoreCalValue="14"
                                   TimeSincePost="66d"
                                   TotalSecondsSincePost="5745600.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="14 / 15"
                                   Point="14"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/27/2025"
                                   DropEndDate="10/27/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="395941"
                                   Measure="Feudalism Chart"
                                   Type="Notebook Checks"
                                   Date="10/27/2025"
                                   DueDate="10/27/2025"
                                   Score="9"
                                   DisplayScore="9 out of 10"
                                   ScoreCalValue="9"
                                   TimeSincePost="66d"
                                   TotalSecondsSincePost="5745600.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="9 / 10"
                                   Point="9"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="10/27/2025"
                                   DropEndDate="10/27/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="396180"
                                   Measure="Black Death Primary Sources"
                                   Type="Primary Source Analysis"
                                   Date="11/5/2025"
                                   DueDate="11/5/2025"
                                   Score="19"
                                   DisplayScore="19 out of 20"
                                   ScoreCalValue="19"
                                   TimeSincePost="57d"
                                   TotalSecondsSincePost="4968000.0000000"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="19 / 20"
                                   Point="19"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/5/2025"
                                   DropEndDate="11/5/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="396420"
                                   Measure="Crusades Debate"
                                   Type="Discussion &amp; Debate"
                                   Date="11/10/2025"
                                   DueDate="11/10/2025"
                                   Score="18"
                                   DisplayScore="18 out of 20"
                                   ScoreCalValue="18"
                                   TimeSincePost="52d"
                                   TotalSecondsSincePost="4536000.0000000"
                                   ScoreMaxValue="20"
                                   ScoreType="Raw Score"
                                   Points="18 / 20"
                                   Point="18"
                                   PointPossible="20"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/10/2025"
                                   DropEndDate="11/10/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="396660"
                                   Measure="Notebook Check #4"
                                   Type="Notebook Checks"
                                   Date="11/12/2025"
                                   DueDate="11/12/2025"
                                   Score="10"
                                   DisplayScore="10 out of 10"
                                   ScoreCalValue="10"
                                   TimeSincePost="50d"
                                   TotalSecondsSincePost="4363200.0000000"
                                   ScoreMaxValue="10"
                                   ScoreType="Raw Score"
                                   Points="10 / 10"
                                   Point="10"
                                   PointPossible="10"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/12/2025"
                                   DropEndDate="11/12/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="396900"
                                   Measure="Early Renaissance Reading Log"
                                   Type="Notebook Checks"
                                   Date="11/17/2025"
                                   DueDate="11/17/2025"
                                   TimeSincePost="45d"
                                   TotalSecondsSincePost="3931200.0000000"
                                   DisplayScore="Not Graded"
                                   ScoreType="Raw Score"
                                   Points="Points Possible"
                                   Notes="(Not For Grading) Completed"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/17/2025"
                                   DropEndDate="11/17/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="397140"
                                   Measure="Renaissance Timeline"
                                   Type="Map &amp; Timeline Work"
                                   Date="11/19/2025"
                                   DueDate="11/19/2025"
                                   Score="15"
                                   DisplayScore="15 out of 15"
                                   ScoreCalValue="15"
                                   TimeSincePost="43d"
                                   TotalSecondsSincePost="3758400.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="15 / 15"
                                   Point="15"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="11/19/2025"
                                   DropEndDate="11/19/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="397380"
                                   Measure="Unit 4 Exam"
                                   Type="Unit Exams"
                                   Date="12/1/2025"
                                   DueDate="12/1/2025"
                                   Score="93"
                                   DisplayScore="93 out of 100"
                                   ScoreCalValue="93"
                                   TimeSincePost="31d"
                                   TotalSecondsSincePost="2721600.0000000"
                                   ScoreMaxValue="100"
                                   ScoreType="Raw Score"
                                   Points="93 / 100"
                                   Point="93"
                                   PointPossible="100"
                                   Notes="noticeable improvement; reviewed with teacher before test"
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/1/2025"
                                   DropEndDate="12/1/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="397620"
                                   Measure="Semester Reflection"
                                   Type="Discussion &amp; Debate"
                                   Date="12/15/2025"
                                   DueDate="12/15/2025"
                                   Score="14"
                                   DisplayScore="14 out of 15"
                                   ScoreCalValue="14"
                                   TimeSincePost="17d"
                                   TotalSecondsSincePost="1512000.0000000"
                                   ScoreMaxValue="15"
                                   ScoreType="Raw Score"
                                   Points="14 / 15"
                                   Point="14"
                                   PointPossible="15"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/15/2025"
                                   DropEndDate="12/15/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>

                              <Assignment
                                   GradebookID="397860"
                                   Measure="Semester 1 Final"
                                   Type="Unit Exams"
                                   Date="12/19/2025"
                                   DueDate="12/19/2025"
                                   Score="138"
                                   DisplayScore="138 out of 150"
                                   ScoreCalValue="138"
                                   TimeSincePost="13d"
                                   TotalSecondsSincePost="1166400.0000000"
                                   ScoreMaxValue="150"
                                   ScoreType="Raw Score"
                                   Points="138 / 150"
                                   Point="138"
                                   PointPossible="150"
                                   Notes=""
                                   TeacherID="61792"
                                   StudentID="48213"
                                   MeasureDescription=""
                                   HasDropBox="false"
                                   DropStartDate="12/19/2025"
                                   DropEndDate="12/19/2025"
                              >
                                   <Resources />
                                   <Standards />
                              </Assignment>
                         </Assignments>
                         <AssignmentsSinceLastAccess />
                    </Mark>
               </Marks>
          </Course>
          <Course Period="5" Title="English (P) (748240)"
               CourseName="English (P)" CourseID="748240" Room="E-4"
               Staff="Teacher Five" StaffEMail="teacherfive@gradecompass.org"
               StaffGU="00000000-0000-0000-0000-000000000000" ImageType="social"
               HighlightPercentageCutOffForProgressBar="69" UsesRichContent="true">
               <Marks>
                    <Mark MarkName="S1" ShortMarkName="S1" CalculatedScoreString="A-"
                         CalculatedScoreRaw="91.6">
                         <StandardViews />
                         <GradeCalculationSummary />
                         <Assignments>
                              <Assignment GradebookID="840272" Measure="Six-Word Memoir"
                                   Type="Writing Workshop" Date="08/22/2025" DueDate="08/22/2025"
                                   Score="9" DisplayScore="9 out of 10" ScoreCalValue="9"
                                   ScoreMaxValue="10" ScoreType="Raw Score" Points="9 / 10"
                                   Point="9" PointPossible="10" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="08/22/2025" DropEndDate="08/22/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840273" Measure="Syllabus Check"
                                   Type="Quizzes / Checks" Date="08/27/2025" DueDate="08/27/2025"
                                   Score="5" DisplayScore="5 out of 5" ScoreCalValue="5"
                                   ScoreMaxValue="5" ScoreType="Raw Score" Points="5 / 5" Point="5"
                                   PointPossible="5" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="08/27/2025" DropEndDate="08/27/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840274" Measure="Short Story Notes"
                                   Type="Reading Responses" Date="08/29/2025" DueDate="08/29/2025"
                                   Score="10" DisplayScore="10 out of 12" ScoreCalValue="10"
                                   ScoreMaxValue="12" ScoreType="Raw Score" Points="10 / 12"
                                   Point="10" PointPossible="12" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="08/29/2025" DropEndDate="08/29/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840275" Measure="Character Map"
                                   Type="Reading Responses" Date="09/03/2025" DueDate="09/03/2025"
                                   Score="14" DisplayScore="14 out of 15" ScoreCalValue="14"
                                   ScoreMaxValue="15" ScoreType="Raw Score" Points="14 / 15"
                                   Point="14" PointPossible="15" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/03/2025" DropEndDate="09/03/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840276" Measure="Grammar Warm-Up #1"
                                   Type="Quizzes / Checks" Date="09/05/2025" DueDate="09/05/2025"
                                   Score="6" DisplayScore="6 out of 8" ScoreCalValue="6"
                                   ScoreMaxValue="8" ScoreType="Raw Score" Points="6 / 8" Point="6"
                                   PointPossible="8" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/05/2025" DropEndDate="09/05/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840277" Measure="Partner Dialogue"
                                   Type="Seminar &amp; Discussion" Date="09/05/2025"
                                   DueDate="09/05/2025" Score="10" DisplayScore="10 out of 10"
                                   ScoreCalValue="10" ScoreMaxValue="10" ScoreType="Raw Score"
                                   Points="10 / 10" Point="10" PointPossible="10" Notes=""
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="09/05/2025"
                                   DropEndDate="09/05/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840278" Measure="Narrative Draft"
                                   Type="Writing Workshop" Date="09/10/2025" DueDate="09/10/2025"
                                   Score="18" DisplayScore="18 out of 20" ScoreCalValue="18"
                                   ScoreMaxValue="20" ScoreType="Raw Score" Points="18 / 20"
                                   Point="18" PointPossible="20"
                                   Notes="Added missing conclusion after conference."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="09/10/2025"
                                   DropEndDate="09/10/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840279" Measure="Peer Review Form"
                                   Type="Writing Workshop" Date="09/12/2025" DueDate="09/12/2025"
                                   Score="10" DisplayScore="10 out of 10" ScoreCalValue="10"
                                   ScoreMaxValue="10" ScoreType="Raw Score" Points="10 / 10"
                                   Point="10" PointPossible="10" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/12/2025" DropEndDate="09/12/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840280" Measure="Final Narrative"
                                   Type="Essays &amp; Compositions" Date="09/17/2025"
                                   DueDate="09/17/2025" Score="47" DisplayScore="47 out of 50"
                                   ScoreCalValue="47" ScoreMaxValue="50" ScoreType="Raw Score"
                                   Points="47 / 50" Point="47" PointPossible="50"
                                   Notes="Strong revision from first draft." TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/17/2025" DropEndDate="09/17/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840281" Measure="Vocab Quiz 1"
                                   Type="Quizzes / Checks" Date="09/24/2025" DueDate="09/24/2025"
                                   Score="11" DisplayScore="11 out of 15" ScoreCalValue="11"
                                   ScoreMaxValue="15" ScoreType="Raw Score" Points="11 / 15"
                                   Point="11" PointPossible="15" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/24/2025" DropEndDate="09/24/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840282" Measure="Seminar: Theme"
                                   Type="Seminar &amp; Discussion" Date="10/01/2025"
                                   DueDate="10/01/2025" Score="19" DisplayScore="19 out of 20"
                                   ScoreCalValue="19" ScoreMaxValue="20" ScoreType="Raw Score"
                                   Points="19 / 20" Point="19" PointPossible="20" Notes=""
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="10/01/2025"
                                   DropEndDate="10/01/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840283" Measure="Article Margin Notes"
                                   Type="Reading Responses" Date="10/03/2025" DueDate="10/03/2025"
                                   Score="12" DisplayScore="12 out of 12" ScoreCalValue="12"
                                   ScoreMaxValue="12" ScoreType="Raw Score" Points="12 / 12"
                                   Point="12" PointPossible="12" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="10/03/2025" DropEndDate="10/03/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840284" Measure="Library Source Hunt"
                                   Type="Writing Workshop" Date="10/08/2025" DueDate="10/08/2025"
                                   Score="" DisplayScore="Not Graded" ScoreCalValue=""
                                   ScoreMaxValue="10" ScoreType="Raw Score"
                                   Points="10 Points Possible" Point="" PointPossible=""
                                   Notes="Excused - absent for school-sponsored field trip."
                                   TeacherID="57448" StudentID="18280"
                                   MeasureDescription="Completed during media center visit."
                                   HasDropBox="false" DropStartDate="10/08/2025"
                                   DropEndDate="10/08/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840285" Measure="Grammar Warm-Up #2"
                                   Type="Quizzes / Checks" Date="10/10/2025" DueDate="10/10/2025"
                                   Score="8" DisplayScore="8 out of 8" ScoreCalValue="8"
                                   ScoreMaxValue="8" ScoreType="Raw Score" Points="8 / 8" Point="8"
                                   PointPossible="8" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="10/10/2025" DropEndDate="10/10/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840286" Measure="Lit Analysis Draft"
                                   Type="Writing Workshop" Date="10/15/2025" DueDate="10/15/2025"
                                   Score="24" DisplayScore="24 out of 25" ScoreCalValue="24"
                                   ScoreMaxValue="25" ScoreType="Raw Score" Points="24 / 25"
                                   Point="24" PointPossible="25" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="10/15/2025" DropEndDate="10/15/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840287" Measure="Lit Analysis Essay"
                                   Type="Essays &amp; Compositions" Date="10/22/2025"
                                   DueDate="10/22/2025" Score="58" DisplayScore="58 out of 60"
                                   ScoreCalValue="58" ScoreMaxValue="60" ScoreType="Raw Score"
                                   Points="58 / 60" Point="58" PointPossible="60"
                                   Notes="Excellent thesis and textual evidence." TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="10/22/2025" DropEndDate="10/22/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840288" Measure="Kahoot Review"
                                   Type="Quizzes / Checks" Date="10/29/2025" DueDate="10/29/2025"
                                   Score="3" DisplayScore="3 out of 0" ScoreCalValue="3"
                                   ScoreMaxValue="0" ScoreType="Raw Score" Points="3 / " Point="3"
                                   PointPossible="" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="Up to 3 bonus points earned from class review game."
                                   HasDropBox="false" DropStartDate="10/29/2025"
                                   DropEndDate="10/29/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840289" Measure="Poetry Annotation"
                                   Type="Reading Responses" Date="11/04/2025" DueDate="11/04/2025"
                                   Score="18" DisplayScore="18 out of 18" ScoreCalValue="18"
                                   ScoreMaxValue="18" ScoreType="Raw Score" Points="18 / 18"
                                   Point="18" PointPossible="18" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="11/04/2025" DropEndDate="11/04/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840290" Measure="Poetry Performance"
                                   Type="Seminar &amp; Discussion" Date="11/04/2025"
                                   DueDate="11/04/2025" Score="18" DisplayScore="18 out of 20"
                                   ScoreCalValue="18" ScoreMaxValue="20" ScoreType="Raw Score"
                                   Points="18 / 20" Point="18" PointPossible="20" Notes=""
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="11/04/2025"
                                   DropEndDate="11/04/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840291" Measure="Reading Quiz 3"
                                   Type="Quizzes / Checks" Date="11/12/2025" DueDate="11/12/2025"
                                   Score="27" DisplayScore="27 out of 30" ScoreCalValue="27"
                                   ScoreMaxValue="30" ScoreType="Raw Score" Points="27 / 30"
                                   Point="27" PointPossible="30"
                                   Notes="Retook two missed questions after tutoring."
                                   TeacherID="57448" StudentID="18280"
                                   MeasureDescription="20 questions; score scaled to 30 points."
                                   HasDropBox="false" DropStartDate="11/12/2025"
                                   DropEndDate="11/12/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840292" Measure="TED Talk Response"
                                   Type="Reading Responses" Date="11/19/2025" DueDate="11/19/2025"
                                   Score="15" DisplayScore="15 out of 15" ScoreCalValue="15"
                                   ScoreMaxValue="15" ScoreType="Raw Score" Points="15 / 15"
                                   Point="15" PointPossible="15" Notes="" TeacherID="57448"
                                   StudentID="18280"
                                   MeasureDescription="Used an external video instead of the current novel."
                                   HasDropBox="false" DropStartDate="11/19/2025"
                                   DropEndDate="11/19/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840293" Measure="Research Outline"
                                   Type="Writing Workshop" Date="12/02/2025" DueDate="12/02/2025"
                                   Score="0" DisplayScore="0 out of 20" ScoreCalValue="0"
                                   ScoreMaxValue="20" ScoreType="Raw Score" Points="0 / 20"
                                   Point="0" PointPossible="20" Notes="Not turned in."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="12/02/2025"
                                   DropEndDate="12/02/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840294" Measure="Research Paper"
                                   Type="Essays &amp; Compositions" Date="12/09/2025"
                                   DueDate="12/09/2025" Score="79" DisplayScore="79 out of 80"
                                   ScoreCalValue="79" ScoreMaxValue="80" ScoreType="Raw Score"
                                   Points="79 / 80" Point="79" PointPossible="80"
                                   Notes="Outstanding organization; one citation error."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="12/09/2025"
                                   DropEndDate="12/09/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840295" Measure="Semester Reflection"
                                   Type="Writing Workshop" Date="12/14/2025" DueDate="12/14/2025"
                                   Score="10" DisplayScore="10 out of 10" ScoreCalValue="10"
                                   ScoreMaxValue="10" ScoreType="Raw Score" Points="10 / 10"
                                   Point="10" PointPossible="10" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="12/14/2025" DropEndDate="12/14/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840296" Measure="Final Reading Check"
                                   Type="Quizzes / Checks" Date="12/16/2025" DueDate="12/16/2025"
                                   Score="39" DisplayScore="39 out of 40" ScoreCalValue="39"
                                   ScoreMaxValue="40" ScoreType="Raw Score" Points="39 / 40"
                                   Point="39" PointPossible="40" Notes="" TeacherID="57448"
                                   StudentID="18280"
                                   MeasureDescription="Included cumulative comprehension and vocabulary."
                                   HasDropBox="false" DropStartDate="12/16/2025"
                                   DropEndDate="12/16/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="840297" Measure="Book Fair Visit"
                                   Type="Seminar &amp; Discussion" Date="12/17/2025"
                                   DueDate="12/17/2025" Score="5" DisplayScore="5 out of 5"
                                   ScoreCalValue="5" ScoreMaxValue="5" ScoreType="Raw Score"
                                   Points="5 / 5" Point="5" PointPossible="5"
                                   Notes="(Not For Grading) Participation recorded only."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="12/17/2025"
                                   DropEndDate="12/17/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                         </Assignments>
                         <AssignmentsSinceLastAccess />
                    </Mark>
               </Marks>
          </Course>
          <Course Period="6" Title="PE Course 1 (234886)" CourseName="PE Course 1"
               CourseID="234886" Room="GYM" Staff="Teacher Six"
               StaffEMail="teachersix@gradecompass.org"
               StaffGU="00000000-0000-0000-0000-000000000000" ImageType="arts"
               HighlightPercentageCutOffForProgressBar="50" UsesRichContent="true">
               <Marks>
                    <Mark MarkName="S1" ShortMarkName="S1" CalculatedScoreString="A"
                         CalculatedScoreRaw="96.2">
                         <StandardViews />
                         <GradeCalculationSummary>
                              <AssignmentGradeCalc Type="Skill Assessments" Weight="35%"
                                   Points="145.00" PointsPossible="155.00" WeightedPct="32.74%"
                                   CalculatedMark="A" />
                              <AssignmentGradeCalc Type="Participation &amp; Effort" Weight="25%"
                                   Points="59.00" PointsPossible="60.00" WeightedPct="24.58%"
                                   CalculatedMark="A+" />
                              <AssignmentGradeCalc Type="Fitness Progress Checks" Weight="20%"
                                   Points="136.00" PointsPossible="135.00" WeightedPct="19.70%"
                                   CalculatedMark="A+" />
                              <AssignmentGradeCalc Type="Rules, Safety &amp; Sportsmanship"
                                   Weight="10%" Points="57.00" PointsPossible="65.00"
                                   WeightedPct="8.77%" CalculatedMark="B+" />
                              <AssignmentGradeCalc Type="Reflection Journals / Exit Notes"
                                   Weight="10%" Points="25.00" PointsPossible="25.00"
                                   WeightedPct="10.00%" CalculatedMark="A+" />
                         </GradeCalculationSummary>
                         <Assignments>
                              <Assignment GradebookID="481920" Measure="Fitness Baseline Check"
                                   Type="Fitness Progress Checks" Date="08/18/2025"
                                   DueDate="08/18/2025" Score="28" DisplayScore="28 out of 30"
                                   ScoreCalValue="28" TimeSincePost="136d"
                                   TotalSecondsSincePost="11750400" ScoreMaxValue="30"
                                   ScoreType="Raw Score" Points="28 / 30" Point="28"
                                   PointPossible="30"
                                   Notes="Student was unsure on pacing during the first assessment."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="08/18/2025"
                                   DropEndDate="08/18/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481921"
                                   Measure="Locker Room &amp; Safety Quiz"
                                   Type="Rules, Safety &amp; Sportsmanship" Date="08/22/2025"
                                   DueDate="08/22/2025" Score="20" DisplayScore="20 out of 20"
                                   ScoreCalValue="20" TimeSincePost="132d"
                                   TotalSecondsSincePost="11404800" ScoreMaxValue="20"
                                   ScoreType="Raw Score" Points="20 / 20" Point="20"
                                   PointPossible="20" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="08/22/2025" DropEndDate="08/22/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481922" Measure="Teamwork Challenge Day"
                                   Type="Participation &amp; Effort" Date="08/29/2025"
                                   DueDate="08/29/2025" Score="24" DisplayScore="24 out of 25"
                                   ScoreCalValue="24" TimeSincePost="125d"
                                   TotalSecondsSincePost="10800000" ScoreMaxValue="25"
                                   ScoreType="Raw Score" Points="24 / 25" Point="24"
                                   PointPossible="25"
                                   Notes="Teacher noted strong leadership during group activities."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="08/29/2025"
                                   DropEndDate="08/29/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481923" Measure="Volleyball Skills Test"
                                   Type="Skill Assessments" Date="09/05/2025" DueDate="09/05/2025"
                                   Score="36" DisplayScore="18 out of 20" ScoreCalValue="18"
                                   TimeSincePost="118d" TotalSecondsSincePost="10195200"
                                   ScoreMaxValue="20" ScoreType="Raw Score" Points="36 / 40"
                                   Point="36" PointPossible="40" Notes="" TeacherID="57448"
                                   StudentID="18280"
                                   MeasureDescription="Scored out of 20 skills; scaled to 40 points."
                                   HasDropBox="false" DropStartDate="09/05/2025"
                                   DropEndDate="09/05/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481924" Measure="Daily Effort Log #1"
                                   Type="Participation &amp; Effort" Date="09/12/2025"
                                   DueDate="09/12/2025" Score="15" DisplayScore="15 out of 15"
                                   ScoreCalValue="15" TimeSincePost="111d"
                                   TotalSecondsSincePost="9590400" ScoreMaxValue="15"
                                   ScoreType="Raw Score" Points="15 / 15" Point="15"
                                   PointPossible="15" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/12/2025" DropEndDate="09/12/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481925" Measure="Heart Rate Lab"
                                   Type="Fitness Progress Checks" Date="09/12/2025"
                                   DueDate="09/12/2025" Score="25" DisplayScore="25 out of 25"
                                   ScoreCalValue="25" TimeSincePost="111d"
                                   TotalSecondsSincePost="9590400" ScoreMaxValue="25"
                                   ScoreType="Raw Score" Points="25 / 25" Point="25"
                                   PointPossible="25" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="External resource: students used a heart-rate tracking worksheet."
                                   HasDropBox="false" DropStartDate="09/12/2025"
                                   DropEndDate="09/12/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481926" Measure="Sportsmanship Reflection"
                                   Type="Reflection Journals / Exit Notes" Date="09/19/2025"
                                   DueDate="09/19/2025" Score="10" DisplayScore="10 out of 10"
                                   ScoreCalValue="10" TimeSincePost="104d"
                                   TotalSecondsSincePost="8985600" ScoreMaxValue="10"
                                   ScoreType="Raw Score" Points="10 / 10" Point="10"
                                   PointPossible="10" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="09/19/2025" DropEndDate="09/19/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481927" Measure="Soccer Passing Eval"
                                   Type="Skill Assessments" Date="09/26/2025" DueDate="09/26/2025"
                                   Score="31" DisplayScore="31 out of 35" ScoreCalValue="31"
                                   TimeSincePost="97d" TotalSecondsSincePost="8380800"
                                   ScoreMaxValue="35" ScoreType="Raw Score" Points="31 / 35"
                                   Point="31" PointPossible="35"
                                   Notes="Student struggled with accuracy but showed improvement by the end of the activity."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="09/26/2025"
                                   DropEndDate="09/26/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481928" Measure="Midterm Fitness Review"
                                   Type="Fitness Progress Checks" Date="10/03/2025"
                                   DueDate="10/03/2025" Score="29" DisplayScore="29 out of 30"
                                   ScoreCalValue="29" TimeSincePost="90d"
                                   TotalSecondsSincePost="7776000" ScoreMaxValue="30"
                                   ScoreType="Raw Score" Points="29 / 30" Point="29"
                                   PointPossible="30" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="10/03/2025" DropEndDate="10/03/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481930" Measure="Basketball Skills Test"
                                   Type="Skill Assessments" Date="10/17/2025" DueDate="10/17/2025"
                                   Score="48" DisplayScore="24 out of 25" ScoreCalValue="24"
                                   TimeSincePost="76d" TotalSecondsSincePost="6566400"
                                   ScoreMaxValue="25" ScoreType="Raw Score" Points="48 / 50"
                                   Point="48" PointPossible="50"
                                   Notes="Initial score was 40/50; student completed a retake after practicing form."
                                   TeacherID="57448" StudentID="18280"
                                   MeasureDescription="Scored out of 25 attempts; scaled to 50 points."
                                   HasDropBox="false" DropStartDate="10/17/2025"
                                   DropEndDate="10/17/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481931" Measure="Unit 2 Game Rules Quiz"
                                   Type="Rules, Safety &amp; Sportsmanship" Date="10/24/2025"
                                   DueDate="10/24/2025" Score="12" DisplayScore="12 out of 20"
                                   ScoreCalValue="12" TimeSincePost="69d"
                                   TotalSecondsSincePost="5961600" ScoreMaxValue="20"
                                   ScoreType="Raw Score" Points="12 / 20" Point="12"
                                   PointPossible="20"
                                   Notes="Student missed several rules questions. Retake opportunity offered."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="10/24/2025"
                                   DropEndDate="10/24/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481932" Measure="Participation Check-In"
                                   Type="Participation &amp; Effort" Date="10/31/2025"
                                   DueDate="10/31/2025" Score="20" DisplayScore="20 out of 20"
                                   ScoreCalValue="20" TimeSincePost="62d"
                                   TotalSecondsSincePost="5356800" ScoreMaxValue="20"
                                   ScoreType="Raw Score" Points="20 / 20" Point="20"
                                   PointPossible="20" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="10/31/2025" DropEndDate="10/31/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481933" Measure="Fitness Challenge Bonus"
                                   Type="Fitness Progress Checks" Date="11/07/2025"
                                   DueDate="11/07/2025" Score="5" DisplayScore="5 out of 5"
                                   ScoreCalValue="5" TimeSincePost="55d"
                                   TotalSecondsSincePost="4752000" ScoreMaxValue="5"
                                   ScoreType="Raw Score" Points="5 / " Point="5" PointPossible=""
                                   Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="Optional extra credit for completing additional fitness rounds."
                                   HasDropBox="false" DropStartDate="11/07/2025"
                                   DropEndDate="11/07/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481934" Measure="Badminton Serve Test"
                                   Type="Skill Assessments" Date="11/14/2025" DueDate="11/14/2025"
                                   Score="30" DisplayScore="30 out of 30" ScoreCalValue="30"
                                   TimeSincePost="48d" TotalSecondsSincePost="4147200"
                                   ScoreMaxValue="30" ScoreType="Raw Score" Points="30 / 30"
                                   Point="30" PointPossible="30" Notes="" TeacherID="57448"
                                   StudentID="18280" MeasureDescription="" HasDropBox="false"
                                   DropStartDate="11/14/2025" DropEndDate="11/14/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481935" Measure="End of Unit Reflection"
                                   Type="Reflection Journals / Exit Notes" Date="11/21/2025"
                                   DueDate="11/21/2025" Score="15" DisplayScore="15 out of 15"
                                   ScoreCalValue="15" TimeSincePost="41d"
                                   TotalSecondsSincePost="3542400" ScoreMaxValue="15"
                                   ScoreType="Raw Score" Points="15 / 15" Point="15"
                                   PointPossible="15" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="11/21/2025" DropEndDate="11/21/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481937" Measure="Final Fitness Assessment"
                                   Type="Fitness Progress Checks" Date="12/05/2025"
                                   DueDate="12/05/2025" Score="49" DisplayScore="49 out of 50"
                                   ScoreCalValue="49" TimeSincePost="27d"
                                   TotalSecondsSincePost="2332800" ScoreMaxValue="50"
                                   ScoreType="Raw Score" Points="49 / 50" Point="49"
                                   PointPossible="50"
                                   Notes="Strong improvement compared with baseline assessment."
                                   TeacherID="57448" StudentID="18280" MeasureDescription=""
                                   HasDropBox="false" DropStartDate="12/05/2025"
                                   DropEndDate="12/05/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                              <Assignment GradebookID="481938" Measure="Sports Safety Scenarios"
                                   Type="Rules, Safety &amp; Sportsmanship" Date="12/12/2025"
                                   DueDate="12/12/2025" Score="25" DisplayScore="25 out of 25"
                                   ScoreCalValue="25" TimeSincePost="20d"
                                   TotalSecondsSincePost="1728000" ScoreMaxValue="25"
                                   ScoreType="Raw Score" Points="25 / 25" Point="25"
                                   PointPossible="25" Notes="" TeacherID="57448" StudentID="18280"
                                   MeasureDescription="" HasDropBox="false"
                                   DropStartDate="12/12/2025" DropEndDate="12/12/2025">
                                   <Resources />
                                   <Standards />
                              </Assignment>
                         </Assignments>
                         <AssignmentsSinceLastAccess />
                    </Mark>
               </Marks>
          </Course>
     </Courses>
</Gradebook>`,Js=`<StudentDocuments xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" showDateColumn="true"
     showDocNameColumn="true" showDocCatColumn="true"
     StudentGU="00000000-0000-0000-0000-000000000000"
     StudentSSY="00000000-0000-0000-0000-000000000000" ChangesPending="false"
     documentsDiv="&lt;a name=&quot;documents&quot;&gt;&lt;/a&gt;&lt;h3&gt;Upload Documents&lt;/h3&gt;Files must be less than 20MB and be an Image, PDF or Word document.&lt;hr&gt;"
     directions="Files must be less than 20MB and be an Image, PDF or Word document.">
     <StudentDocumentDatas>
          <StudentDocumentData DocumentGU="00000000-0000-0000-0000-63861389a803"
               DocumentFileName="GradeCompass_web_analytics_May_2026.pdf" DocumentDate="6/01/2026"
               DocumentType="Analytics Report" StudentGU="00000000-0000-0000-0000-000000000000"
               DocumentComment="GradeCompass Web Analytics (May 2026)" />
          <StudentDocumentData DocumentGU="00000000-0000-0000-0000-45b97a766e5c"
               DocumentFileName="search_console.webp" DocumentDate="6/01/2026"
               DocumentType="Search Console" StudentGU="00000000-0000-0000-0000-000000000000"
               DocumentComment="Search performance for gradecompass.org" />
     </StudentDocumentDatas>
     <DocumentSetupDatas />
</StudentDocuments>`,Fs=`<StudentInfo xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" Type="Short"
     ShowPhysicianAndDentistInfo="false">
     <FormattedName>You</FormattedName>
     <PermID>12345</PermID>
     <Gender></Gender>
     <Grade>12</Grade>
     <Photo>
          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</Photo>
</StudentInfo>`,Ks=`<SynergyMailDataXML xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
     PersonGU="00000000-0000-0000-0000-000000000000"
     SMUserOptionGU="00000000-0000-0000-0000-000000000000" NewSignature="" ReplySignature=""
     EnableForwarding="true" emailAddresses="hello@gradecompass.org"
     ParentRecipientAccessValue="SchoolStaff" StudentRecipientAccessValue="SchoolStaff"
     StaffRecipientAccessValue="Focus" UserGroupsTabAllowed="false" MassEmailTabAllowed="false"
     StudentGroupsTabAllowed="true" ContactListsTabAllowed="false" StaffTabAllowed="true"
     ParentsTabAllowed="true" StudentsTabAllowed="true" ClassesTabAllowed="true"
     TeachersTabAllowed="true" CounselorsTabAllowed="true" ShowBCC="true"
     SynergyMailForwardingEnabled="true" SM_CheckUnreadMessagesTimeout="60000"
     SM_MaxAttachmentSizeMB="20" SM_JobTitleColumnVisible="true" SM_TypeColumnVisible="true"
     SM_ContactLogOption="AlwaysLog" SM_SupportingClassesDropDown="true"
     SM_SupportingMessageSubjectAsElement="true">
     <FolderListViews>
          <FolderListViewXML FolderType="Inbox" SmFolderGU="" FolderName="Inbox"
               Icon="glyphicon-inbox" UnreadMessages="1" />
          <FolderListViewXML FolderType="Sent" SmFolderGU="" FolderName="Sent" Icon="glyphicon-send"
               UnreadMessages="0" />
          <FolderListViewXML FolderType="Draft" SmFolderGU="" FolderName="Draft"
               Icon="glyphicon-pencil" UnreadMessages="2" />
          <FolderListViewXML FolderType="Archive" SmFolderGU="" FolderName="Archive"
               Icon="glyphicon-trash" UnreadMessages="0" />
          <FolderListViewXML FolderType="Outbox" SmFolderGU="" FolderName="Outbox"
               Icon="glyphicon-send" UnreadMessages="0" />
     </FolderListViews>
     <InboxItemListings>
          <MessageXML SMMessageGU="00000000-0000-0000-0000-23425d424629"
               SMMsgPersonGU="00000000-0000-0000-0000-8e4d193e55f7"
               SendDateTime="6/04/2026 09:28:00"
               Subject="Your May Search performance for gradecompass.org"
               MessageText="&lt;!doctype html&gt;&lt;html lang=&quot;en&quot;&gt;&lt;meta charset=&quot;UTF-8&quot;&gt;&lt;title&gt;Your Search performance on Google Search&lt;/title&gt;&lt;div style=&quot;background: white; box-sizing: border-box; color: #3c4043; font-family: Roboto, Arial, sans-serif; margin: 0 auto; min-width: 320px; max-width: 458px; text-align: center;&quot;&gt;&lt;div style=&quot;border: 1px solid #dadce0; border-radius: 8px; margin-bottom: 8px&quot;&gt;&lt;div style=&quot;padding: 24px 8px&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/sc_logo_lockup-color.png&quot; style=&quot;display: block; height: 20px; margin: 0 auto; padding-bottom: 50px; width: 187px&quot;&gt;&lt;div style=&quot;font-size: 22px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-weight: 500; line-height: 28px; padding: 0 8px 20px;&quot;&gt;Your May performance&lt;br&gt;on Google Search&lt;/div&gt;&lt;div style=&quot;background-image: url(&apos;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/grail.png&apos;); background-size: cover; height: 88px; margin: 0 auto; width: 76px;&quot;&gt;&lt;img src=&quot;https://www.google.com/s2/favicons?sz=32&amp;domain=gradecompass.org&quot; style=&quot;height: 24px; margin-top: 14px; width: 24px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;font-size: 16px; font-weight: 500; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding: 4px 0 38px;&quot;&gt;&lt;a href=&quot;https://gradecompass.org/&quot; style=&quot;color: inherit&quot;&gt;gradecompass.org&lt;/a&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding-bottom: 16px&quot;&gt;&lt;div style=&quot;width: 136px; margin: 0 7px 0 auto&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/clicks_icon.png&quot; style=&quot;border-radius: 50%; height: 24px; padding: 8px; width: 24px; background: #4285f4;&quot;&gt;&lt;div style=&quot;font-size: 22px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; line-height: 28px;&quot;&gt;7.74K&lt;/div&gt;&lt;div style=&quot;color: #80868b; font: 400 12px Roboto; letter-spacing: 0.3px; line-height: 16px;&quot;&gt;Clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;width: 136px; margin: 0 auto 0 7px&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/impressions_icon.png&quot; style=&quot;border-radius: 50%; height: 24px; padding: 8px; width: 24px; background: #34a853;&quot;&gt;&lt;div style=&quot;font-size: 22px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; line-height: 28px;&quot;&gt;20.9K&lt;/div&gt;&lt;div style=&quot;color: #80868b; font: 400 12px Roboto; letter-spacing: 0.3px; line-height: 16px;&quot;&gt;Impressions (web)&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border: 1px solid #dadce0; border-radius: 8px; margin-bottom: 8px&quot;&gt;&lt;div style=&quot;padding: 24px 16px 32px&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/content_flag.png&quot; style=&quot;border-radius: 50%; height: 24px; padding: 8px; width: 24px; background: #e8f0fe; margin: 4px auto 6px;&quot;&gt;&lt;div style=&quot;font-size: 22px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; line-height: 28px; padding: 0 8px;&quot;&gt;Your content achievements&lt;/div&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Top growing pages&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; color: #80868b; padding-bottom: 16px;&quot;&gt;Compared to previous month&lt;/div&gt;&lt;div style=&quot;border: 1px solid #dadce0; border-radius: 8px; box-sizing: border-box; margin: 0 auto 28px; max-width: 378px; padding: 16px;&quot;&gt;&lt;div style=&quot;color: #9aa0a6; display: flex; font-size: 12px; letter-spacing: 0.3px; line-height: 16px;&quot;&gt;&lt;div style=&quot;margin-right: auto&quot;&gt;Page&lt;/div&gt;&lt;div&gt;Clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;padding-top: 12px&quot;&gt;&lt;div style=&quot;display: flex; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-size: 14px; font-weight: 500; letter-spacing: 0.25px; line-height: 18px; min-height: 56px;&quot;&gt;&lt;div style=&quot;margin: auto; margin-left: 0; padding-right: 14px; text-align: left; word-break: break-all;&quot;&gt;&lt;div&gt;&lt;a href=&quot;https://gradecompass.org/&quot; style=&quot;color: inherit&quot;&gt;https://gradecompass.org/&lt;/a&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border-radius: 8px; color: #202124; height: 56px; line-height: 56px; margin: auto 0; min-width: 56px; background: #8ab4f8;&quot;&gt;+3K&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px; margin: 13px 0 14px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-size: 14px; font-weight: 500; letter-spacing: 0.25px; line-height: 18px; min-height: 56px;&quot;&gt;&lt;div style=&quot;margin: auto; margin-left: 0; padding-right: 14px; text-align: left; word-break: break-all;&quot;&gt;&lt;div&gt;&lt;a href=&quot;https://gradecompass.org/login&quot; style=&quot;color: inherit&quot;&gt;https://gradecompass.org/login&lt;/a&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border-radius: 8px; color: #202124; height: 56px; line-height: 56px; margin: auto 0; min-width: 56px; background: #c9ddff;&quot;&gt;+125&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px; margin: 13px 0 14px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-size: 14px; font-weight: 500; letter-spacing: 0.25px; line-height: 18px; min-height: 56px;&quot;&gt;&lt;div style=&quot;margin: auto; margin-left: 0; padding-right: 14px; text-align: left; word-break: break-all;&quot;&gt;&lt;div&gt;&lt;a href=&quot;https://gradecompass.org/signup&quot; style=&quot;color: inherit&quot;&gt;https://gradecompass.org/signup&lt;/a&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border-radius: 8px; color: #202124; height: 56px; line-height: 56px; margin: auto 0; min-width: 56px; background: #e8f0fe;&quot;&gt;+26&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Top performing pages&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; box-sizing: border-box; margin: 0 auto; max-width: 346px; padding: 16px 8px 0;&quot;&gt;&lt;div style=&quot;color: #9aa0a6; display: flex; font-size: 12px; letter-spacing: 0.3px; line-height: 16px;&quot;&gt;&lt;div style=&quot;margin-right: auto&quot;&gt;Page&lt;/div&gt;&lt;div&gt;Clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 8px 0&quot;&gt;&lt;div style=&quot;margin-right: auto; text-align: left; width: 226px; word-break: break-all&quot;&gt;&lt;a href=&quot;https://gradecompass.org/&quot; style=&quot;color: inherit&quot;&gt;https://gradecompass.org/&lt;/a&gt;&lt;/div&gt;&lt;div style=&quot;font-weight: 500&quot;&gt;7.15K&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 8px 0&quot;&gt;&lt;div style=&quot;margin-right: auto; text-align: left; width: 226px; word-break: break-all&quot;&gt;&lt;a href=&quot;https://gradecompass.org/login&quot; style=&quot;color: inherit&quot;&gt;https://gradecompass.org/login&lt;/a&gt;&lt;/div&gt;&lt;div style=&quot;font-weight: 500&quot;&gt;584&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 8px 0&quot;&gt;&lt;div style=&quot;margin-right: auto; text-align: left; width: 226px; word-break: break-all&quot;&gt;&lt;a href=&quot;https://gradecompass.org/signup&quot; style=&quot;color: inherit&quot;&gt;https://gradecompass.org/signup&lt;/a&gt;&lt;/div&gt;&lt;div style=&quot;font-weight: 500&quot;&gt;58&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border: 1px solid #dadce0; border-radius: 8px; margin-bottom: 8px&quot;&gt;&lt;div style=&quot;padding: 24px 16px 32px&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/search_blue_icon.png&quot; style=&quot;border-radius: 50%; height: 24px; padding: 8px; width: 24px; background: #e8f0fe; margin: 4px auto 6px;&quot;&gt;&lt;div style=&quot;font-size: 22px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; line-height: 28px; padding: 0 8px;&quot;&gt;How do people find you?&lt;/div&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Top growing queries&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; color: #80868b; padding-bottom: 16px;&quot;&gt;Compared to previous month&lt;/div&gt;&lt;div style=&quot;border-radius: 8px; color: #202124; max-width: 346px; padding: 18px 16px 22px; background: #8ab4f8; margin: 0 auto;&quot;&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; word-break: break-word;&quot;&gt;&lt;i&gt;gradecompass&lt;/i&gt;&lt;/div&gt;&lt;div style=&quot;font-size: 12px; line-height: 16px&quot;&gt;+1.11K clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border-radius: 8px; color: #202124; max-width: 346px; padding: 18px 16px 22px; background: #c9ddff; margin: 4px auto 0;&quot;&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; word-break: break-word;&quot;&gt;&lt;i&gt;grade compass&lt;/i&gt;&lt;/div&gt;&lt;div style=&quot;font-size: 12px; line-height: 16px&quot;&gt;+1.01K clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border-radius: 8px; color: #202124; max-width: 346px; padding: 18px 16px 22px; background: #e8f0fe; margin: 4px auto 28px;&quot;&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; word-break: break-word;&quot;&gt;&lt;i&gt;gradevue&lt;/i&gt;&lt;/div&gt;&lt;div style=&quot;font-size: 12px; line-height: 16px&quot;&gt;+363 clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Top performing queries&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; box-sizing: border-box; margin: 0 auto; max-width: 346px; padding: 16px 8px 0;&quot;&gt;&lt;div style=&quot;color: #9aa0a6; display: flex; font-size: 12px; letter-spacing: 0.3px; line-height: 16px;&quot;&gt;&lt;div style=&quot;margin-right: auto&quot;&gt;Query&lt;/div&gt;&lt;div&gt;Clicks (web)&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 8px 0&quot;&gt;&lt;div style=&quot;margin-right: auto; text-align: left; width: 226px; word-break: break-all&quot;&gt;&lt;span style=&quot;color: inherit&quot;&gt;gradecompass&lt;/span&gt;&lt;/div&gt;&lt;div style=&quot;font-weight: 500&quot;&gt;2.75K&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 8px 0&quot;&gt;&lt;div style=&quot;margin-right: auto; text-align: left; width: 226px; word-break: break-all&quot;&gt;&lt;span style=&quot;color: inherit&quot;&gt;grade compass&lt;/span&gt;&lt;/div&gt;&lt;div style=&quot;font-weight: 500&quot;&gt;2.31K&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 8px 0&quot;&gt;&lt;div style=&quot;margin-right: auto; text-align: left; width: 226px; word-break: break-all&quot;&gt;&lt;span style=&quot;color: inherit&quot;&gt;gradevue&lt;/span&gt;&lt;/div&gt;&lt;div style=&quot;font-weight: 500&quot;&gt;1.03K&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;border: 1px solid #dadce0; border-radius: 8px; margin-bottom: 8px&quot;&gt;&lt;div style=&quot;padding: 24px 16px&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/people_icon.png&quot; style=&quot;border-radius: 50%; height: 24px; padding: 8px; width: 24px; background: #e8f0fe; margin: 4px auto 6px;&quot;&gt;&lt;div style=&quot;font-size: 22px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; line-height: 28px; padding: 0 8px;&quot;&gt;Learn about your audience&lt;/div&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Devices&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; color: #80868b; padding-bottom: 16px;&quot;&gt;By clicks (web)&lt;/div&gt;&lt;div style=&quot;display: inline-flex; padding: 24px 6px 16px&quot;&gt;&lt;div style=&quot;border-bottom: 1px solid #dadce0; display: inline-flex; padding: 0 12px&quot;&gt;&lt;span style=&quot;background: #4285f4; border-radius: 4px 4px 0 0; height: 68px; margin-top: auto; width: 32px;&quot;&gt;&lt;/span&gt; &lt;span style=&quot;background: #ea4335; border-radius: 4px 4px 0 0; height: 50px; margin: auto 2px 0; width: 32px;&quot;&gt;&lt;/span&gt; &lt;span style=&quot;background: #fbbc04; border-radius: 4px 4px 0 0; height: 2px; margin-top: auto; width: 32px;&quot;&gt;&lt;/span&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;margin: 0 auto; width: 256px&quot;&gt;&lt;div style=&quot;color: #3c4043; font-size: 12px; letter-spacing: 0.3px; line-height: 16px; padding: 20px 0 6px;&quot;&gt;&lt;div style=&quot;display: flex; margin-bottom: 8px&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/desktop_icon.png&quot; style=&quot;height: 24px; width: 24px; padding: 0 24px&quot;&gt; &lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/smartphone.png&quot; style=&quot;height: 24px; width: 24px; padding: 0 44px&quot;&gt; &lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/tablet.png&quot; style=&quot;height: 24px; width: 24px; padding: 0 24px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;display: flex&quot;&gt;&lt;span style=&quot;width: 72px; word-break: break-word&quot;&gt;Desktop&lt;/span&gt; &lt;span style=&quot;width: 72px; word-break: break-word; padding: 0 20px&quot;&gt;Mobile&lt;/span&gt; &lt;span style=&quot;width: 72px; word-break: break-word&quot;&gt;Tablet&lt;/span&gt;&lt;/div&gt;&lt;div style=&quot;display: flex&quot;&gt;&lt;span style=&quot;width: 72px&quot;&gt;4.4K&lt;/span&gt; &lt;span style=&quot;width: 72px; padding: 0 20px&quot;&gt;3.28K&lt;/span&gt; &lt;span style=&quot;width: 72px&quot;&gt;68&lt;/span&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px; margin-bottom: 12px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;margin: 0 auto; width: 256px&quot;&gt;&lt;div style=&quot;padding-bottom: 24px&quot;&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Top countries&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; color: #80868b; padding-bottom: 16px;&quot;&gt;By clicks (web)&lt;/div&gt;&lt;div style=&quot;margin: 0 auto; width: 256px&quot;&gt;&lt;div style=&quot;color: #3c4043; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-weight: 500; letter-spacing: 0.25px; line-height: 20px; padding-top: 2px;&quot;&gt;&lt;div style=&quot;display: flex; padding: 6px 0&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/country_flags/flag-for-united-states_1f1fa-1f1f8.png&quot; style=&quot;height: 22.5px; width: 24px&quot;&gt;&lt;div style=&quot;margin-right: auto; padding: 2px 6px 2px 10px; text-align: left; width: 144px; word-break: break-word;&quot;&gt;United States&lt;/div&gt;&lt;div style=&quot;padding: 2px 0; text-align: right&quot;&gt;7.72K&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 6px 0&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/country_flags/flag-for-india_1f1ee-1f1f3.png&quot; style=&quot;height: 22.5px; width: 24px&quot;&gt;&lt;div style=&quot;margin-right: auto; padding: 2px 6px 2px 10px; text-align: left; width: 144px; word-break: break-word;&quot;&gt;India&lt;/div&gt;&lt;div style=&quot;padding: 2px 0; text-align: right&quot;&gt;4&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 6px 0&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/country_flags/flag-for-canada_1f1e8-1f1e6.png&quot; style=&quot;height: 22.5px; width: 24px&quot;&gt;&lt;div style=&quot;margin-right: auto; padding: 2px 6px 2px 10px; text-align: left; width: 144px; word-break: break-word;&quot;&gt;Canada&lt;/div&gt;&lt;div style=&quot;padding: 2px 0; text-align: right&quot;&gt;4&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;background: #dadce0; height: 1px; margin-bottom: 12px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;padding: 0 24px 48px&quot;&gt;&lt;div style=&quot;font-size: 16px; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; letter-spacing: 0.1px; line-height: 24px; padding-top: 36px;&quot;&gt;Google search type&lt;/div&gt;&lt;div style=&quot;font-size: 12px; letter-spacing: 0.3px; line-height: 16px; color: #80868b; padding-bottom: 16px;&quot;&gt;By clicks&lt;/div&gt;&lt;div style=&quot;margin: 0 auto; width: 256px&quot;&gt;&lt;div style=&quot;color: #3c4043; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-weight: 500; letter-spacing: 0.25px; line-height: 20px; padding-top: 2px;&quot;&gt;&lt;div style=&quot;display: flex; padding: 6px 0&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/search_colored_icon.png&quot; style=&quot;height: 24px; width: 24px&quot;&gt;&lt;div style=&quot;margin-right: auto; padding: 2px 6px 2px 10px; text-align: left; width: 144px; word-break: break-word;&quot;&gt;Web&lt;/div&gt;&lt;div style=&quot;padding: 2px 0; text-align: right&quot;&gt;7.74K&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 6px 0&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/image_icon.png&quot; style=&quot;height: 24px; width: 24px&quot;&gt;&lt;div style=&quot;margin-right: auto; padding: 2px 6px 2px 10px; text-align: left; width: 144px; word-break: break-word;&quot;&gt;Image&lt;/div&gt;&lt;div style=&quot;padding: 2px 0; text-align: right&quot;&gt;0&lt;/div&gt;&lt;/div&gt;&lt;div style=&quot;display: flex; padding: 6px 0&quot;&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/video.png&quot; style=&quot;height: 24px; width: 24px&quot;&gt;&lt;div style=&quot;margin-right: auto; padding: 2px 6px 2px 10px; text-align: left; width: 144px; word-break: break-word;&quot;&gt;Video&lt;/div&gt;&lt;div style=&quot;padding: 2px 0; text-align: right&quot;&gt;0&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;div&gt;&lt;div style=&quot;padding: 34px 24px 64px&quot;&gt;&lt;div style=&quot;margin: 0 auto; width: 304px&quot;&gt;&lt;div style=&quot;border: 2px solid #dadce0; border-radius: 4px; height: 32px; margin: 0 auto; width: 32px;&quot;&gt;&lt;img src=&quot;https://www.google.com/s2/favicons?sz=32&amp;domain=gradecompass.org&quot; style=&quot;height: 24px; margin: 4px; width: 24px&quot;&gt;&lt;/div&gt;&lt;div style=&quot;color: #5f6368; font-family: &apos;Roboto&apos;; letter-spacing: 0.2px; line-height: 20px; margin-top: 4px;&quot;&gt;&lt;a href=&quot;https://gradecompass.org/&quot; style=&quot;color: inherit&quot;&gt;gradecompass.org&lt;/a&gt;&lt;/div&gt;&lt;div style=&quot;color: #3c4043; font-family: &apos;Google Sans&apos;, Roboto, Arial, sans-serif; font-size: 16px; font-weight: 500; letter-spacing: 0.1px; line-height: 24px; padding: 24px 0 28px;&quot;&gt;Keep exploring your data to identify new opportunities&lt;/div&gt;&lt;div&gt;&lt;a href=&quot;https://support.google.com/webmasters/answer/9337910?hl=en&quot; style=&quot;color: #4285f4; font-family: &apos;Roboto&apos;; letter-spacing: 0.2px; line-height: 20px; text-decoration: none;&quot; target=&quot;_blank&quot;&gt;Learn more about this email&lt;/a&gt;&lt;/div&gt;&lt;/div&gt;&lt;img src=&quot;https://ssl.gstatic.com/search-console/scfe/content/sanmonthlyemail/google_logo_grey.png&quot; style=&quot;height: 24px; padding: 24px 0 12px; width: 75px&quot;&gt;&lt;div style=&quot;color: #3c4043; font-family: &apos;Roboto&apos;; font-size: 12px; letter-spacing: 0.3px; line-height: 16px;&quot;&gt;Google LLC, 1600 Amphitheatre Parkway Mountain View, CA 94043&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;"
               FolderType="Inbox" Priority="None" IsItDraft="false" MailRead="false"
               OriginalLanguageCode="" Translated="false"
               SendDateTimeFormattedLong="June 4, 2026  at 9:28 AM"
               SendDateTimeFormattedShort="June 4, 2026  at 9:28 AM"
               ReadCount="0" PersonCount="0"
               UpdateContactLog="true" TranslationComplete="true" ContactCategory=""
               AssociatedStudentGU="" IsMeeting="false" VidConfGU="" MeetingStartDate=""
               Deleted="false" NoReply="false" EnforceSecurity="false" MessageStatus="Sent"
               MeetingEndDate="" CanJoinMeeting="false" MeetingDateString="" MeetingHost="false"
               Recurrence="" RecurrenceText="">
               <From>
                    <RecipientXML RecipientType="From" GU="00000000-0000-0000-0000-000000000000"
                         RecipientList="Staff" GroupUserTypes="0"
                         Details1="Google Search Console Team"
                         Details2="sc-noreply@google.com" ReadCount="0" PersonCount="0" />
               </From>
               <To>
                    <RecipientXML RecipientType="To" GU="00000000-0000-0000-0000-000000000000"
                         RecipientList="Students" GroupUserTypes="0" Details1="GradeCompass"
                         Details2="hello@gradecompass.org"
                         OrganizationYearGU="00000000-0000-0000-0000-000000000000" ReadCount="0"
                         PersonCount="0">
                         <RecipientSectionList />
                    </RecipientXML>
               </To>
               <CC />
               <BCC />
               <Attachments>
                    <AttachmentXML SmAttachmentGU="00000000-0000-0000-0000-35b345b07a63"
                         DocumentName="search_console.webp" />
               </Attachments>
          </MessageXML>

     </InboxItemListings>
     <SentItemListings />
     <DraftItemListings />
     <ArchiveItemListings />
     <OutboxItemListings />
     <AllOtherFolderMessages />
</SynergyMailDataXML>`,Xs=`<AttachmentXML xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
     SmAttachmentGU="00000000-0000-0000-0000-97e9e9d5a07d" DocumentName="search_console.webp">
     <Base64Code>
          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</Base64Code>
</AttachmentXML>`,_s=`<DocumentData xmlns:xsd="http://www.w3.org/2001/XMLSchema"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    DocumentGU="00000000-0000-0000-0000-63861389a803"
    FileName="GradeCompass_web_analytics_May_2026.pdf"
    DocFileName="GradeCompass_web_analytics_May_2026.pdf" DocType="PDF">
    <Base64Code>
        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</Base64Code>
</DocumentData>`,$s=`<DocumentData xmlns:xsd="http://www.w3.org/2001/XMLSchema"
     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
     DocumentGU="00000000-0000-0000-0000-45b97a766e5c" FileName="search_console.webp"
     DocFileName="search_console.webp" DocType="WEBP">
     <Base64Code>
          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</Base64Code>
</DocumentData>`,er="/api/pxp2",O=e=>`${er}/${e}`,ar=[Z.post(O("login"),()=>T.json({ok:!0})),Z.post(O("gradebook"),()=>T.json({gradebook:F(Qs).Gradebook})),Z.post(O("coursehistory"),()=>T.json({courseHistory:{terms:[{name:"2025-2026 · Semester 2",courses:[{name:"Spanish 1",mark:"B",percent:"83.6",period:"1",credit:"0.5"},{name:"Algebra 2",mark:"A-",percent:"90",period:"2",credit:"0.5"},{name:"Biology",mark:"B+",percent:"88.2",period:"3",credit:"0.5"},{name:"World History",mark:"A",percent:"95.1",period:"4",credit:"0.5"}]},{name:"2025-2026 · Semester 1",courses:[{name:"Spanish 1",mark:"B+",percent:"87.4",period:"1",credit:"0.5"},{name:"Algebra 2",mark:"A",percent:"94",period:"2",credit:"0.5"}]}]}})),Z.post(O("attendance"),()=>T.json({attendance:F(Hs).Attendance})),Z.post(O("studentinfo"),()=>T.json({studentInfo:F(Fs).StudentInfo})),Z.post(O("documents"),()=>T.json({documents:F(Js).StudentDocuments})),Z.post(O("document"),async({request:e})=>{const{documentGU:n}=await e.json(),t=n==="00000000-0000-0000-0000-63861389a803"?_s:n==="00000000-0000-0000-0000-45b97a766e5c"?$s:void 0;return t?T.json({document:F(t).DocumentData}):T.json({error:`Document ${n} not found`},{status:404})}),Z.post(O("mail"),()=>T.json({mailData:F(Ks).SynergyMailDataXML})),Z.post(O("attachment"),()=>T.json({attachment:F(Xs).AttachmentXML}))];export{zt as E,tr as I,fa as L,Ae as R,Ve as a,No as c,er as d,Ot as g,ar as h,Je as i,Xo as k,Ia as t};
