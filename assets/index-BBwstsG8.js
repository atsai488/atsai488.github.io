(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Od={exports:{}},Yo={};var Mv;function dM(){if(Mv)return Yo;Mv=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(a,l,u){var f=null;if(u!==void 0&&(f=""+u),l.key!==void 0&&(f=""+l.key),"key"in l){u={};for(var m in l)m!=="key"&&(u[m]=l[m])}else u=l;return l=u.ref,{$$typeof:r,type:a,key:f,ref:l!==void 0?l:null,props:u}}return Yo.Fragment=e,Yo.jsx=i,Yo.jsxs=i,Yo}var bv;function hM(){return bv||(bv=1,Od.exports=dM()),Od.exports}var G=hM(),Pd={exports:{}},ut={};var Ev;function pM(){if(Ev)return ut;Ev=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.iterator;function b(F){return F===null||typeof F!="object"?null:(F=_&&F[_]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,S={};function M(F,ee,xe){this.props=F,this.context=ee,this.refs=S,this.updater=xe||E}M.prototype.isReactComponent={},M.prototype.setState=function(F,ee){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,ee,"setState")},M.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function C(){}C.prototype=M.prototype;function I(F,ee,xe){this.props=F,this.context=ee,this.refs=S,this.updater=xe||E}var O=I.prototype=new C;O.constructor=I,R(O,M.prototype),O.isPureReactComponent=!0;var B=Array.isArray;function L(){}var x={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function V(F,ee,xe){var J=xe.ref;return{$$typeof:r,type:F,key:ee,ref:J!==void 0?J:null,props:xe}}function z(F,ee){return V(F.type,ee,F.props)}function W(F){return typeof F=="object"&&F!==null&&F.$$typeof===r}function Q(F){var ee={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(xe){return ee[xe]})}var Z=/\/+/g;function re(F,ee){return typeof F=="object"&&F!==null&&F.key!=null?Q(""+F.key):ee.toString(36)}function ae(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(L,L):(F.status="pending",F.then(function(ee){F.status==="pending"&&(F.status="fulfilled",F.value=ee)},function(ee){F.status==="pending"&&(F.status="rejected",F.reason=ee)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function N(F,ee,xe,J,ye){var Ae=typeof F;(Ae==="undefined"||Ae==="boolean")&&(F=null);var Oe=!1;if(F===null)Oe=!0;else switch(Ae){case"bigint":case"string":case"number":Oe=!0;break;case"object":switch(F.$$typeof){case r:case e:Oe=!0;break;case g:return Oe=F._init,N(Oe(F._payload),ee,xe,J,ye)}}if(Oe)return ye=ye(F),Oe=J===""?"."+re(F,0):J,B(ye)?(xe="",Oe!=null&&(xe=Oe.replace(Z,"$&/")+"/"),N(ye,ee,xe,"",function(Xt){return Xt})):ye!=null&&(W(ye)&&(ye=z(ye,xe+(ye.key==null||F&&F.key===ye.key?"":(""+ye.key).replace(Z,"$&/")+"/")+Oe)),ee.push(ye)),1;Oe=0;var Ce=J===""?".":J+":";if(B(F))for(var We=0;We<F.length;We++)J=F[We],Ae=Ce+re(J,We),Oe+=N(J,ee,xe,Ae,ye);else if(We=b(F),typeof We=="function")for(F=We.call(F),We=0;!(J=F.next()).done;)J=J.value,Ae=Ce+re(J,We++),Oe+=N(J,ee,xe,Ae,ye);else if(Ae==="object"){if(typeof F.then=="function")return N(ae(F),ee,xe,J,ye);throw ee=String(F),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return Oe}function U(F,ee,xe){if(F==null)return F;var J=[],ye=0;return N(F,J,"","",function(Ae){return ee.call(xe,Ae,ye++)}),J}function q(F){if(F._status===-1){var ee=F._result;ee=ee(),ee.then(function(xe){(F._status===0||F._status===-1)&&(F._status=1,F._result=xe)},function(xe){(F._status===0||F._status===-1)&&(F._status=2,F._result=xe)}),F._status===-1&&(F._status=0,F._result=ee)}if(F._status===1)return F._result.default;throw F._result}var $=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)},fe={map:U,forEach:function(F,ee,xe){U(F,function(){ee.apply(this,arguments)},xe)},count:function(F){var ee=0;return U(F,function(){ee++}),ee},toArray:function(F){return U(F,function(ee){return ee})||[]},only:function(F){if(!W(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ut.Activity=v,ut.Children=fe,ut.Component=M,ut.Fragment=i,ut.Profiler=l,ut.PureComponent=I,ut.StrictMode=a,ut.Suspense=h,ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,ut.__COMPILER_RUNTIME={__proto__:null,c:function(F){return x.H.useMemoCache(F)}},ut.cache=function(F){return function(){return F.apply(null,arguments)}},ut.cacheSignal=function(){return null},ut.cloneElement=function(F,ee,xe){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var J=R({},F.props),ye=F.key;if(ee!=null)for(Ae in ee.key!==void 0&&(ye=""+ee.key),ee)!D.call(ee,Ae)||Ae==="key"||Ae==="__self"||Ae==="__source"||Ae==="ref"&&ee.ref===void 0||(J[Ae]=ee[Ae]);var Ae=arguments.length-2;if(Ae===1)J.children=xe;else if(1<Ae){for(var Oe=Array(Ae),Ce=0;Ce<Ae;Ce++)Oe[Ce]=arguments[Ce+2];J.children=Oe}return V(F.type,ye,J)},ut.createContext=function(F){return F={$$typeof:f,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:u,_context:F},F},ut.createElement=function(F,ee,xe){var J,ye={},Ae=null;if(ee!=null)for(J in ee.key!==void 0&&(Ae=""+ee.key),ee)D.call(ee,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(ye[J]=ee[J]);var Oe=arguments.length-2;if(Oe===1)ye.children=xe;else if(1<Oe){for(var Ce=Array(Oe),We=0;We<Oe;We++)Ce[We]=arguments[We+2];ye.children=Ce}if(F&&F.defaultProps)for(J in Oe=F.defaultProps,Oe)ye[J]===void 0&&(ye[J]=Oe[J]);return V(F,Ae,ye)},ut.createRef=function(){return{current:null}},ut.forwardRef=function(F){return{$$typeof:m,render:F}},ut.isValidElement=W,ut.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:q}},ut.memo=function(F,ee){return{$$typeof:p,type:F,compare:ee===void 0?null:ee}},ut.startTransition=function(F){var ee=x.T,xe={};x.T=xe;try{var J=F(),ye=x.S;ye!==null&&ye(xe,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(L,$)}catch(Ae){$(Ae)}finally{ee!==null&&xe.types!==null&&(ee.types=xe.types),x.T=ee}},ut.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},ut.use=function(F){return x.H.use(F)},ut.useActionState=function(F,ee,xe){return x.H.useActionState(F,ee,xe)},ut.useCallback=function(F,ee){return x.H.useCallback(F,ee)},ut.useContext=function(F){return x.H.useContext(F)},ut.useDebugValue=function(){},ut.useDeferredValue=function(F,ee){return x.H.useDeferredValue(F,ee)},ut.useEffect=function(F,ee){return x.H.useEffect(F,ee)},ut.useEffectEvent=function(F){return x.H.useEffectEvent(F)},ut.useId=function(){return x.H.useId()},ut.useImperativeHandle=function(F,ee,xe){return x.H.useImperativeHandle(F,ee,xe)},ut.useInsertionEffect=function(F,ee){return x.H.useInsertionEffect(F,ee)},ut.useLayoutEffect=function(F,ee){return x.H.useLayoutEffect(F,ee)},ut.useMemo=function(F,ee){return x.H.useMemo(F,ee)},ut.useOptimistic=function(F,ee){return x.H.useOptimistic(F,ee)},ut.useReducer=function(F,ee,xe){return x.H.useReducer(F,ee,xe)},ut.useRef=function(F){return x.H.useRef(F)},ut.useState=function(F){return x.H.useState(F)},ut.useSyncExternalStore=function(F,ee,xe){return x.H.useSyncExternalStore(F,ee,xe)},ut.useTransition=function(){return x.H.useTransition()},ut.version="19.2.0",ut}var Tv;function mp(){return Tv||(Tv=1,Pd.exports=pM()),Pd.exports}var ue=mp();var Av="popstate";function mM(r={}){function e(a,l){let{pathname:u,search:f,hash:m}=a.location;return Mh("",{pathname:u,search:f,hash:m},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function i(a,l){return typeof l=="string"?l:ol(l)}return vM(e,i,null,r)}function en(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function zi(r,e){if(!r){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function gM(){return Math.random().toString(36).substring(2,10)}function wv(r,e){return{usr:r.state,key:r.key,idx:e}}function Mh(r,e,i=null,a){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof e=="string"?Kr(e):e,state:i,key:e&&e.key||a||gM()}}function ol({pathname:r="/",search:e="",hash:i=""}){return e&&e!=="?"&&(r+=e.charAt(0)==="?"?e:"?"+e),i&&i!=="#"&&(r+=i.charAt(0)==="#"?i:"#"+i),r}function Kr(r){let e={};if(r){let i=r.indexOf("#");i>=0&&(e.hash=r.substring(i),r=r.substring(0,i));let a=r.indexOf("?");a>=0&&(e.search=r.substring(a),r=r.substring(0,a)),r&&(e.pathname=r)}return e}function vM(r,e,i,a={}){let{window:l=document.defaultView,v5Compat:u=!1}=a,f=l.history,m="POP",h=null,p=g();p==null&&(p=0,f.replaceState({...f.state,idx:p},""));function g(){return(f.state||{idx:null}).idx}function v(){m="POP";let S=g(),M=S==null?null:S-p;p=S,h&&h({action:m,location:R.location,delta:M})}function _(S,M){m="PUSH";let C=Mh(R.location,S,M);p=g()+1;let I=wv(C,p),O=R.createHref(C);try{f.pushState(I,"",O)}catch(B){if(B instanceof DOMException&&B.name==="DataCloneError")throw B;l.location.assign(O)}u&&h&&h({action:m,location:R.location,delta:1})}function b(S,M){m="REPLACE";let C=Mh(R.location,S,M);p=g();let I=wv(C,p),O=R.createHref(C);f.replaceState(I,"",O),u&&h&&h({action:m,location:R.location,delta:0})}function E(S){return _M(S)}let R={get action(){return m},get location(){return r(l,f)},listen(S){if(h)throw new Error("A history only accepts one active listener");return l.addEventListener(Av,v),h=S,()=>{l.removeEventListener(Av,v),h=null}},createHref(S){return e(l,S)},createURL:E,encodeLocation(S){let M=E(S);return{pathname:M.pathname,search:M.search,hash:M.hash}},push:_,replace:b,go(S){return f.go(S)}};return R}function _M(r,e=!1){let i="http://localhost";typeof window<"u"&&(i=window.location.origin!=="null"?window.location.origin:window.location.href),en(i,"No window.location.(origin|href) available to create URL");let a=typeof r=="string"?r:ol(r);return a=a.replace(/ $/,"%20"),!e&&a.startsWith("//")&&(a=i+a),new URL(a,i)}function Z_(r,e,i="/"){return xM(r,e,i,!1)}function xM(r,e,i,a){let l=typeof e=="string"?Kr(e):e,u=Fa(l.pathname||"/",i);if(u==null)return null;let f=j_(r);yM(f);let m=null;for(let h=0;m==null&&h<f.length;++h){let p=NM(u);m=CM(f[h],p,a)}return m}function j_(r,e=[],i=[],a="",l=!1){let u=(f,m,h=l,p)=>{let g={relativePath:p===void 0?f.path||"":p,caseSensitive:f.caseSensitive===!0,childrenIndex:m,route:f};if(g.relativePath.startsWith("/")){if(!g.relativePath.startsWith(a)&&h)return;en(g.relativePath.startsWith(a),`Absolute route path "${g.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),g.relativePath=g.relativePath.slice(a.length)}let v=Ua([a,g.relativePath]),_=i.concat(g);f.children&&f.children.length>0&&(en(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${v}".`),j_(f.children,e,_,v,h)),!(f.path==null&&!f.index)&&e.push({path:v,score:wM(v,f.index),routesMeta:_})};return r.forEach((f,m)=>{if(f.path===""||!f.path?.includes("?"))u(f,m);else for(let h of J_(f.path))u(f,m,!0,h)}),e}function J_(r){let e=r.split("/");if(e.length===0)return[];let[i,...a]=e,l=i.endsWith("?"),u=i.replace(/\?$/,"");if(a.length===0)return l?[u,""]:[u];let f=J_(a.join("/")),m=[];return m.push(...f.map(h=>h===""?u:[u,h].join("/"))),l&&m.push(...f),m.map(h=>r.startsWith("/")&&h===""?"/":h)}function yM(r){r.sort((e,i)=>e.score!==i.score?i.score-e.score:RM(e.routesMeta.map(a=>a.childrenIndex),i.routesMeta.map(a=>a.childrenIndex)))}var SM=/^:[\w-]+$/,MM=3,bM=2,EM=1,TM=10,AM=-2,Rv=r=>r==="*";function wM(r,e){let i=r.split("/"),a=i.length;return i.some(Rv)&&(a+=AM),e&&(a+=bM),i.filter(l=>!Rv(l)).reduce((l,u)=>l+(SM.test(u)?MM:u===""?EM:TM),a)}function RM(r,e){return r.length===e.length&&r.slice(0,-1).every((a,l)=>a===e[l])?r[r.length-1]-e[e.length-1]:0}function CM(r,e,i=!1){let{routesMeta:a}=r,l={},u="/",f=[];for(let m=0;m<a.length;++m){let h=a[m],p=m===a.length-1,g=u==="/"?e:e.slice(u.length)||"/",v=mc({path:h.relativePath,caseSensitive:h.caseSensitive,end:p},g),_=h.route;if(!v&&p&&i&&!a[a.length-1].route.index&&(v=mc({path:h.relativePath,caseSensitive:h.caseSensitive,end:!1},g)),!v)return null;Object.assign(l,v.params),f.push({params:l,pathname:Ua([u,v.pathname]),pathnameBase:IM(Ua([u,v.pathnameBase])),route:_}),v.pathnameBase!=="/"&&(u=Ua([u,v.pathnameBase]))}return f}function mc(r,e){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[i,a]=DM(r.path,r.caseSensitive,r.end),l=e.match(i);if(!l)return null;let u=l[0],f=u.replace(/(.)\/+$/,"$1"),m=l.slice(1);return{params:a.reduce((p,{paramName:g,isOptional:v},_)=>{if(g==="*"){let E=m[_]||"";f=u.slice(0,u.length-E.length).replace(/(.)\/+$/,"$1")}const b=m[_];return v&&!b?p[g]=void 0:p[g]=(b||"").replace(/%2F/g,"/"),p},{}),pathname:u,pathnameBase:f,pattern:r}}function DM(r,e=!1,i=!0){zi(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let a=[],l="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,m,h)=>(a.push({paramName:m,isOptional:h!=null}),h?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(a.push({paramName:"*"}),l+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":r!==""&&r!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),a]}function NM(r){try{return r.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return zi(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),r}}function Fa(r,e){if(e==="/")return r;if(!r.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,a=r.charAt(i);return a&&a!=="/"?null:r.slice(i)||"/"}var LM=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,UM=r=>LM.test(r);function OM(r,e="/"){let{pathname:i,search:a="",hash:l=""}=typeof r=="string"?Kr(r):r,u;if(i)if(UM(i))u=i;else{if(i.includes("//")){let f=i;i=i.replace(/\/\/+/g,"/"),zi(!1,`Pathnames cannot have embedded double slashes - normalizing ${f} -> ${i}`)}i.startsWith("/")?u=Cv(i.substring(1),"/"):u=Cv(i,e)}else u=e;return{pathname:u,search:FM(a),hash:BM(l)}}function Cv(r,e){let i=e.replace(/\/+$/,"").split("/");return r.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function Id(r,e,i,a){return`Cannot include a '${r}' character in a manually specified \`to.${e}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function PM(r){return r.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function K_(r){let e=PM(r);return e.map((i,a)=>a===e.length-1?i.pathname:i.pathnameBase)}function Q_(r,e,i,a=!1){let l;typeof r=="string"?l=Kr(r):(l={...r},en(!l.pathname||!l.pathname.includes("?"),Id("?","pathname","search",l)),en(!l.pathname||!l.pathname.includes("#"),Id("#","pathname","hash",l)),en(!l.search||!l.search.includes("#"),Id("#","search","hash",l)));let u=r===""||l.pathname==="",f=u?"/":l.pathname,m;if(f==null)m=i;else{let v=e.length-1;if(!a&&f.startsWith("..")){let _=f.split("/");for(;_[0]==="..";)_.shift(),v-=1;l.pathname=_.join("/")}m=v>=0?e[v]:"/"}let h=OM(l,m),p=f&&f!=="/"&&f.endsWith("/"),g=(u||f===".")&&i.endsWith("/");return!h.pathname.endsWith("/")&&(p||g)&&(h.pathname+="/"),h}var Ua=r=>r.join("/").replace(/\/\/+/g,"/"),IM=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),FM=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,BM=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function zM(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var $_=["POST","PUT","PATCH","DELETE"];new Set($_);var HM=["GET",...$_];new Set(HM);var Qr=ue.createContext(null);Qr.displayName="DataRouter";var Ec=ue.createContext(null);Ec.displayName="DataRouterState";ue.createContext(!1);var ex=ue.createContext({isTransitioning:!1});ex.displayName="ViewTransition";var GM=ue.createContext(new Map);GM.displayName="Fetchers";var kM=ue.createContext(null);kM.displayName="Await";var $i=ue.createContext(null);$i.displayName="Navigation";var dl=ue.createContext(null);dl.displayName="Location";var ea=ue.createContext({outlet:null,matches:[],isDataRoute:!1});ea.displayName="Route";var gp=ue.createContext(null);gp.displayName="RouteError";function VM(r,{relative:e}={}){en(hl(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:a}=ue.useContext($i),{hash:l,pathname:u,search:f}=pl(r,{relative:e}),m=u;return i!=="/"&&(m=u==="/"?i:Ua([i,u])),a.createHref({pathname:m,search:f,hash:l})}function hl(){return ue.useContext(dl)!=null}function Ms(){return en(hl(),"useLocation() may be used only in the context of a <Router> component."),ue.useContext(dl).location}var tx="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function nx(r){ue.useContext($i).static||ue.useLayoutEffect(r)}function ix(){let{isDataRoute:r}=ue.useContext(ea);return r?ib():WM()}function WM(){en(hl(),"useNavigate() may be used only in the context of a <Router> component.");let r=ue.useContext(Qr),{basename:e,navigator:i}=ue.useContext($i),{matches:a}=ue.useContext(ea),{pathname:l}=Ms(),u=JSON.stringify(K_(a)),f=ue.useRef(!1);return nx(()=>{f.current=!0}),ue.useCallback((h,p={})=>{if(zi(f.current,tx),!f.current)return;if(typeof h=="number"){i.go(h);return}let g=Q_(h,JSON.parse(u),l,p.relative==="path");r==null&&e!=="/"&&(g.pathname=g.pathname==="/"?e:Ua([e,g.pathname])),(p.replace?i.replace:i.push)(g,p.state,p)},[e,i,u,l,r])}ue.createContext(null);function XM(){let{matches:r}=ue.useContext(ea),e=r[r.length-1];return e?e.params:{}}function pl(r,{relative:e}={}){let{matches:i}=ue.useContext(ea),{pathname:a}=Ms(),l=JSON.stringify(K_(i));return ue.useMemo(()=>Q_(r,JSON.parse(l),a,e==="path"),[r,l,a,e])}function qM(r,e){return ax(r,e)}function ax(r,e,i,a,l){en(hl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=ue.useContext($i),{matches:f}=ue.useContext(ea),m=f[f.length-1],h=m?m.params:{},p=m?m.pathname:"/",g=m?m.pathnameBase:"/",v=m&&m.route;{let C=v&&v.path||"";sx(p,!v||C.endsWith("*")||C.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${C}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${C}"> to <Route path="${C==="/"?"*":`${C}/*`}">.`)}let _=Ms(),b;if(e){let C=typeof e=="string"?Kr(e):e;en(g==="/"||C.pathname?.startsWith(g),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${g}" but pathname "${C.pathname}" was given in the \`location\` prop.`),b=C}else b=_;let E=b.pathname||"/",R=E;if(g!=="/"){let C=g.replace(/^\//,"").split("/");R="/"+E.replace(/^\//,"").split("/").slice(C.length).join("/")}let S=Z_(r,{pathname:R});zi(v||S!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),zi(S==null||S[S.length-1].route.element!==void 0||S[S.length-1].route.Component!==void 0||S[S.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let M=KM(S&&S.map(C=>Object.assign({},C,{params:Object.assign({},h,C.params),pathname:Ua([g,u.encodeLocation?u.encodeLocation(C.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:C.pathname]),pathnameBase:C.pathnameBase==="/"?g:Ua([g,u.encodeLocation?u.encodeLocation(C.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:C.pathnameBase])})),f,i,a,l);return e&&M?ue.createElement(dl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},M):M}function YM(){let r=nb(),e=zM(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),i=r instanceof Error?r.stack:null,a="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},f=null;return console.error("Error handled by React Router default ErrorBoundary:",r),f=ue.createElement(ue.Fragment,null,ue.createElement("p",null,"💿 Hey developer 👋"),ue.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",ue.createElement("code",{style:u},"ErrorBoundary")," or"," ",ue.createElement("code",{style:u},"errorElement")," prop on your route.")),ue.createElement(ue.Fragment,null,ue.createElement("h2",null,"Unexpected Application Error!"),ue.createElement("h3",{style:{fontStyle:"italic"}},e),i?ue.createElement("pre",{style:l},i):null,f)}var ZM=ue.createElement(YM,null),jM=class extends ue.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,e){return e.location!==r.location||e.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:e.error,location:e.location,revalidation:r.revalidation||e.revalidation}}componentDidCatch(r,e){this.props.onError?this.props.onError(r,e):console.error("React Router caught the following error during render",r)}render(){return this.state.error!==void 0?ue.createElement(ea.Provider,{value:this.props.routeContext},ue.createElement(gp.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function JM({routeContext:r,match:e,children:i}){let a=ue.useContext(Qr);return a&&a.static&&a.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=e.route.id),ue.createElement(ea.Provider,{value:r},i)}function KM(r,e=[],i=null,a=null,l=null){if(r==null){if(!i)return null;if(i.errors)r=i.matches;else if(e.length===0&&!i.initialized&&i.matches.length>0)r=i.matches;else return null}let u=r,f=i?.errors;if(f!=null){let g=u.findIndex(v=>v.route.id&&f?.[v.route.id]!==void 0);en(g>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(f).join(",")}`),u=u.slice(0,Math.min(u.length,g+1))}let m=!1,h=-1;if(i)for(let g=0;g<u.length;g++){let v=u[g];if((v.route.HydrateFallback||v.route.hydrateFallbackElement)&&(h=g),v.route.id){let{loaderData:_,errors:b}=i,E=v.route.loader&&!_.hasOwnProperty(v.route.id)&&(!b||b[v.route.id]===void 0);if(v.route.lazy||E){m=!0,h>=0?u=u.slice(0,h+1):u=[u[0]];break}}}let p=i&&a?(g,v)=>{a(g,{location:i.location,params:i.matches?.[0]?.params??{},errorInfo:v})}:void 0;return u.reduceRight((g,v,_)=>{let b,E=!1,R=null,S=null;i&&(b=f&&v.route.id?f[v.route.id]:void 0,R=v.route.errorElement||ZM,m&&(h<0&&_===0?(sx("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,S=null):h===_&&(E=!0,S=v.route.hydrateFallbackElement||null)));let M=e.concat(u.slice(0,_+1)),C=()=>{let I;return b?I=R:E?I=S:v.route.Component?I=ue.createElement(v.route.Component,null):v.route.element?I=v.route.element:I=g,ue.createElement(JM,{match:v,routeContext:{outlet:g,matches:M,isDataRoute:i!=null},children:I})};return i&&(v.route.ErrorBoundary||v.route.errorElement||_===0)?ue.createElement(jM,{location:i.location,revalidation:i.revalidation,component:R,error:b,children:C(),routeContext:{outlet:null,matches:M,isDataRoute:!0},onError:p}):C()},null)}function vp(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function QM(r){let e=ue.useContext(Qr);return en(e,vp(r)),e}function $M(r){let e=ue.useContext(Ec);return en(e,vp(r)),e}function eb(r){let e=ue.useContext(ea);return en(e,vp(r)),e}function _p(r){let e=eb(r),i=e.matches[e.matches.length-1];return en(i.route.id,`${r} can only be used on routes that contain a unique "id"`),i.route.id}function tb(){return _p("useRouteId")}function nb(){let r=ue.useContext(gp),e=$M("useRouteError"),i=_p("useRouteError");return r!==void 0?r:e.errors?.[i]}function ib(){let{router:r}=QM("useNavigate"),e=_p("useNavigate"),i=ue.useRef(!1);return nx(()=>{i.current=!0}),ue.useCallback(async(l,u={})=>{zi(i.current,tx),i.current&&(typeof l=="number"?r.navigate(l):await r.navigate(l,{fromRouteId:e,...u}))},[r,e])}var Dv={};function sx(r,e,i){!e&&!Dv[r]&&(Dv[r]=!0,zi(!1,i))}ue.memo(ab);function ab({routes:r,future:e,state:i,unstable_onError:a}){return ax(r,void 0,i,a,e)}function hs(r){en(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function sb({basename:r="/",children:e=null,location:i,navigationType:a="POP",navigator:l,static:u=!1}){en(!hl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let f=r.replace(/^\/*/,"/"),m=ue.useMemo(()=>({basename:f,navigator:l,static:u,future:{}}),[f,l,u]);typeof i=="string"&&(i=Kr(i));let{pathname:h="/",search:p="",hash:g="",state:v=null,key:_="default"}=i,b=ue.useMemo(()=>{let E=Fa(h,f);return E==null?null:{location:{pathname:E,search:p,hash:g,state:v,key:_},navigationType:a}},[f,h,p,g,v,_,a]);return zi(b!=null,`<Router basename="${f}"> is not able to match the URL "${h}${p}${g}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:ue.createElement($i.Provider,{value:m},ue.createElement(dl.Provider,{children:e,value:b}))}function rb({children:r,location:e}){return qM(bh(r),e)}function bh(r,e=[]){let i=[];return ue.Children.forEach(r,(a,l)=>{if(!ue.isValidElement(a))return;let u=[...e,l];if(a.type===ue.Fragment){i.push.apply(i,bh(a.props.children,u));return}en(a.type===hs,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),en(!a.props.index||!a.props.children,"An index route cannot have child routes.");let f={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(f.children=bh(a.props.children,u)),i.push(f)}),i}var ac="get",sc="application/x-www-form-urlencoded";function Tc(r){return r!=null&&typeof r.tagName=="string"}function ob(r){return Tc(r)&&r.tagName.toLowerCase()==="button"}function lb(r){return Tc(r)&&r.tagName.toLowerCase()==="form"}function ub(r){return Tc(r)&&r.tagName.toLowerCase()==="input"}function cb(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function fb(r,e){return r.button===0&&(!e||e==="_self")&&!cb(r)}var Nu=null;function db(){if(Nu===null)try{new FormData(document.createElement("form"),0),Nu=!1}catch{Nu=!0}return Nu}var hb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Fd(r){return r!=null&&!hb.has(r)?(zi(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${sc}"`),null):r}function pb(r,e){let i,a,l,u,f;if(lb(r)){let m=r.getAttribute("action");a=m?Fa(m,e):null,i=r.getAttribute("method")||ac,l=Fd(r.getAttribute("enctype"))||sc,u=new FormData(r)}else if(ob(r)||ub(r)&&(r.type==="submit"||r.type==="image")){let m=r.form;if(m==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let h=r.getAttribute("formaction")||m.getAttribute("action");if(a=h?Fa(h,e):null,i=r.getAttribute("formmethod")||m.getAttribute("method")||ac,l=Fd(r.getAttribute("formenctype"))||Fd(m.getAttribute("enctype"))||sc,u=new FormData(m,r),!db()){let{name:p,type:g,value:v}=r;if(g==="image"){let _=p?`${p}.`:"";u.append(`${_}x`,"0"),u.append(`${_}y`,"0")}else p&&u.append(p,v)}}else{if(Tc(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=ac,a=null,l=sc,f=r}return u&&l==="text/plain"&&(f=u,u=void 0),{action:a,method:i.toLowerCase(),encType:l,formData:u,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function xp(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function mb(r,e,i){let a=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return a.pathname==="/"?a.pathname=`_root.${i}`:e&&Fa(a.pathname,e)==="/"?a.pathname=`${e.replace(/\/$/,"")}/_root.${i}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${i}`,a}async function gb(r,e){if(r.id in e)return e[r.id];try{let i=await import(r.module);return e[r.id]=i,i}catch(i){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function vb(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function _b(r,e,i){let a=await Promise.all(r.map(async l=>{let u=e.routes[l.route.id];if(u){let f=await gb(u,i);return f.links?f.links():[]}return[]}));return Mb(a.flat(1).filter(vb).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function Nv(r,e,i,a,l,u){let f=(h,p)=>i[p]?h.route.id!==i[p].route.id:!0,m=(h,p)=>i[p].pathname!==h.pathname||i[p].route.path?.endsWith("*")&&i[p].params["*"]!==h.params["*"];return u==="assets"?e.filter((h,p)=>f(h,p)||m(h,p)):u==="data"?e.filter((h,p)=>{let g=a.routes[h.route.id];if(!g||!g.hasLoader)return!1;if(f(h,p)||m(h,p))return!0;if(h.route.shouldRevalidate){let v=h.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:i[0]?.params||{},nextUrl:new URL(r,window.origin),nextParams:h.params,defaultShouldRevalidate:!0});if(typeof v=="boolean")return v}return!0}):[]}function xb(r,e,{includeHydrateFallback:i}={}){return yb(r.map(a=>{let l=e.routes[a.route.id];if(!l)return[];let u=[l.module];return l.clientActionModule&&(u=u.concat(l.clientActionModule)),l.clientLoaderModule&&(u=u.concat(l.clientLoaderModule)),i&&l.hydrateFallbackModule&&(u=u.concat(l.hydrateFallbackModule)),l.imports&&(u=u.concat(l.imports)),u}).flat(1))}function yb(r){return[...new Set(r)]}function Sb(r){let e={},i=Object.keys(r).sort();for(let a of i)e[a]=r[a];return e}function Mb(r,e){let i=new Set;return new Set(e),r.reduce((a,l)=>{let u=JSON.stringify(Sb(l));return i.has(u)||(i.add(u),a.push({key:u,link:l})),a},[])}function rx(){let r=ue.useContext(Qr);return xp(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function bb(){let r=ue.useContext(Ec);return xp(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var yp=ue.createContext(void 0);yp.displayName="FrameworkContext";function ox(){let r=ue.useContext(yp);return xp(r,"You must render this element inside a <HydratedRouter> element"),r}function Eb(r,e){let i=ue.useContext(yp),[a,l]=ue.useState(!1),[u,f]=ue.useState(!1),{onFocus:m,onBlur:h,onMouseEnter:p,onMouseLeave:g,onTouchStart:v}=e,_=ue.useRef(null);ue.useEffect(()=>{if(r==="render"&&f(!0),r==="viewport"){let R=M=>{M.forEach(C=>{f(C.isIntersecting)})},S=new IntersectionObserver(R,{threshold:.5});return _.current&&S.observe(_.current),()=>{S.disconnect()}}},[r]),ue.useEffect(()=>{if(a){let R=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(R)}}},[a]);let b=()=>{l(!0)},E=()=>{l(!1),f(!1)};return i?r!=="intent"?[u,_,{}]:[u,_,{onFocus:Zo(m,b),onBlur:Zo(h,E),onMouseEnter:Zo(p,b),onMouseLeave:Zo(g,E),onTouchStart:Zo(v,b)}]:[!1,_,{}]}function Zo(r,e){return i=>{r&&r(i),i.defaultPrevented||e(i)}}function Tb({page:r,...e}){let{router:i}=rx(),a=ue.useMemo(()=>Z_(i.routes,r,i.basename),[i.routes,r,i.basename]);return a?ue.createElement(wb,{page:r,matches:a,...e}):null}function Ab(r){let{manifest:e,routeModules:i}=ox(),[a,l]=ue.useState([]);return ue.useEffect(()=>{let u=!1;return _b(r,e,i).then(f=>{u||l(f)}),()=>{u=!0}},[r,e,i]),a}function wb({page:r,matches:e,...i}){let a=Ms(),{manifest:l,routeModules:u}=ox(),{basename:f}=rx(),{loaderData:m,matches:h}=bb(),p=ue.useMemo(()=>Nv(r,e,h,l,a,"data"),[r,e,h,l,a]),g=ue.useMemo(()=>Nv(r,e,h,l,a,"assets"),[r,e,h,l,a]),v=ue.useMemo(()=>{if(r===a.pathname+a.search+a.hash)return[];let E=new Set,R=!1;if(e.forEach(M=>{let C=l.routes[M.route.id];!C||!C.hasLoader||(!p.some(I=>I.route.id===M.route.id)&&M.route.id in m&&u[M.route.id]?.shouldRevalidate||C.hasClientLoader?R=!0:E.add(M.route.id))}),E.size===0)return[];let S=mb(r,f,"data");return R&&E.size>0&&S.searchParams.set("_routes",e.filter(M=>E.has(M.route.id)).map(M=>M.route.id).join(",")),[S.pathname+S.search]},[f,m,a,l,p,e,r,u]),_=ue.useMemo(()=>xb(g,l),[g,l]),b=Ab(g);return ue.createElement(ue.Fragment,null,v.map(E=>ue.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...i})),_.map(E=>ue.createElement("link",{key:E,rel:"modulepreload",href:E,...i})),b.map(({key:E,link:R})=>ue.createElement("link",{key:E,nonce:i.nonce,...R})))}function Rb(...r){return e=>{r.forEach(i=>{typeof i=="function"?i(e):i!=null&&(i.current=e)})}}var lx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{lx&&(window.__reactRouterVersion="7.9.6")}catch{}function Cb({basename:r,children:e,window:i}){let a=ue.useRef();a.current==null&&(a.current=mM({window:i,v5Compat:!0}));let l=a.current,[u,f]=ue.useState({action:l.action,location:l.location}),m=ue.useCallback(h=>{ue.startTransition(()=>f(h))},[f]);return ue.useLayoutEffect(()=>l.listen(m),[l,m]),ue.createElement(sb,{basename:r,children:e,location:u.location,navigationType:u.action,navigator:l})}var ux=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Oa=ue.forwardRef(function({onClick:e,discover:i="render",prefetch:a="none",relative:l,reloadDocument:u,replace:f,state:m,target:h,to:p,preventScrollReset:g,viewTransition:v,..._},b){let{basename:E}=ue.useContext($i),R=typeof p=="string"&&ux.test(p),S,M=!1;if(typeof p=="string"&&R&&(S=p,lx))try{let V=new URL(window.location.href),z=p.startsWith("//")?new URL(V.protocol+p):new URL(p),W=Fa(z.pathname,E);z.origin===V.origin&&W!=null?p=W+z.search+z.hash:M=!0}catch{zi(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let C=VM(p,{relative:l}),[I,O,B]=Eb(a,_),L=Ub(p,{replace:f,state:m,target:h,preventScrollReset:g,relative:l,viewTransition:v});function x(V){e&&e(V),V.defaultPrevented||L(V)}let D=ue.createElement("a",{..._,...B,href:S||C,onClick:M||u?e:x,ref:Rb(b,O),target:h,"data-discover":!R&&i==="render"?"true":void 0});return I&&!R?ue.createElement(ue.Fragment,null,D,ue.createElement(Tb,{page:C})):D});Oa.displayName="Link";var Db=ue.forwardRef(function({"aria-current":e="page",caseSensitive:i=!1,className:a="",end:l=!1,style:u,to:f,viewTransition:m,children:h,...p},g){let v=pl(f,{relative:p.relative}),_=Ms(),b=ue.useContext(Ec),{navigator:E,basename:R}=ue.useContext($i),S=b!=null&&Bb(v)&&m===!0,M=E.encodeLocation?E.encodeLocation(v).pathname:v.pathname,C=_.pathname,I=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;i||(C=C.toLowerCase(),I=I?I.toLowerCase():null,M=M.toLowerCase()),I&&R&&(I=Fa(I,R)||I);const O=M!=="/"&&M.endsWith("/")?M.length-1:M.length;let B=C===M||!l&&C.startsWith(M)&&C.charAt(O)==="/",L=I!=null&&(I===M||!l&&I.startsWith(M)&&I.charAt(M.length)==="/"),x={isActive:B,isPending:L,isTransitioning:S},D=B?e:void 0,V;typeof a=="function"?V=a(x):V=[a,B?"active":null,L?"pending":null,S?"transitioning":null].filter(Boolean).join(" ");let z=typeof u=="function"?u(x):u;return ue.createElement(Oa,{...p,"aria-current":D,className:V,ref:g,style:z,to:f,viewTransition:m},typeof h=="function"?h(x):h)});Db.displayName="NavLink";var Nb=ue.forwardRef(({discover:r="render",fetcherKey:e,navigate:i,reloadDocument:a,replace:l,state:u,method:f=ac,action:m,onSubmit:h,relative:p,preventScrollReset:g,viewTransition:v,..._},b)=>{let E=Ib(),R=Fb(m,{relative:p}),S=f.toLowerCase()==="get"?"get":"post",M=typeof m=="string"&&ux.test(m),C=I=>{if(h&&h(I),I.defaultPrevented)return;I.preventDefault();let O=I.nativeEvent.submitter,B=O?.getAttribute("formmethod")||f;E(O||I.currentTarget,{fetcherKey:e,method:B,navigate:i,replace:l,state:u,relative:p,preventScrollReset:g,viewTransition:v})};return ue.createElement("form",{ref:b,method:S,action:R,onSubmit:a?h:C,..._,"data-discover":!M&&r==="render"?"true":void 0})});Nb.displayName="Form";function Lb(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function cx(r){let e=ue.useContext(Qr);return en(e,Lb(r)),e}function Ub(r,{target:e,replace:i,state:a,preventScrollReset:l,relative:u,viewTransition:f}={}){let m=ix(),h=Ms(),p=pl(r,{relative:u});return ue.useCallback(g=>{if(fb(g,e)){g.preventDefault();let v=i!==void 0?i:ol(h)===ol(p);m(r,{replace:v,state:a,preventScrollReset:l,relative:u,viewTransition:f})}},[h,m,p,i,a,e,r,l,u,f])}var Ob=0,Pb=()=>`__${String(++Ob)}__`;function Ib(){let{router:r}=cx("useSubmit"),{basename:e}=ue.useContext($i),i=tb();return ue.useCallback(async(a,l={})=>{let{action:u,method:f,encType:m,formData:h,body:p}=pb(a,e);if(l.navigate===!1){let g=l.fetcherKey||Pb();await r.fetch(g,i,l.action||u,{preventScrollReset:l.preventScrollReset,formData:h,body:p,formMethod:l.method||f,formEncType:l.encType||m,flushSync:l.flushSync})}else await r.navigate(l.action||u,{preventScrollReset:l.preventScrollReset,formData:h,body:p,formMethod:l.method||f,formEncType:l.encType||m,replace:l.replace,state:l.state,fromRouteId:i,flushSync:l.flushSync,viewTransition:l.viewTransition})},[r,e,i])}function Fb(r,{relative:e}={}){let{basename:i}=ue.useContext($i),a=ue.useContext(ea);en(a,"useFormAction must be used inside a RouteContext");let[l]=a.matches.slice(-1),u={...pl(r||".",{relative:e})},f=Ms();if(r==null){u.search=f.search;let m=new URLSearchParams(u.search),h=m.getAll("index");if(h.some(g=>g==="")){m.delete("index"),h.filter(v=>v).forEach(v=>m.append("index",v));let g=m.toString();u.search=g?`?${g}`:""}}return(!r||r===".")&&l.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(u.pathname=u.pathname==="/"?i:Ua([i,u.pathname])),ol(u)}function Bb(r,{relative:e}={}){let i=ue.useContext(ex);en(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=cx("useViewTransitionState"),l=pl(r,{relative:e});if(!i.isTransitioning)return!1;let u=Fa(i.currentLocation.pathname,a)||i.currentLocation.pathname,f=Fa(i.nextLocation.pathname,a)||i.nextLocation.pathname;return mc(l.pathname,f)!=null||mc(l.pathname,u)!=null}var Bd={exports:{}},On={};var Lv;function zb(){if(Lv)return On;Lv=1;var r=mp();function e(h){var p="https://react.dev/errors/"+h;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+h+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(h,p,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:h,containerInfo:p,implementation:g}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(h,p){if(h==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,On.createPortal=function(h,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return u(h,p,null,g)},On.flushSync=function(h){var p=f.T,g=a.p;try{if(f.T=null,a.p=2,h)return h()}finally{f.T=p,a.p=g,a.d.f()}},On.preconnect=function(h,p){typeof h=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(h,p))},On.prefetchDNS=function(h){typeof h=="string"&&a.d.D(h)},On.preinit=function(h,p){if(typeof h=="string"&&p&&typeof p.as=="string"){var g=p.as,v=m(g,p.crossOrigin),_=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?a.d.S(h,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:b}):g==="script"&&a.d.X(h,{crossOrigin:v,integrity:_,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(h,p){if(typeof h=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=m(p.as,p.crossOrigin);a.d.M(h,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(h)},On.preload=function(h,p){if(typeof h=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,v=m(g,p.crossOrigin);a.d.L(h,g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(h,p){if(typeof h=="string")if(p){var g=m(p.as,p.crossOrigin);a.d.m(h,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(h)},On.requestFormReset=function(h){a.d.r(h)},On.unstable_batchedUpdates=function(h,p){return h(p)},On.useFormState=function(h,p,g){return f.H.useFormState(h,p,g)},On.useFormStatus=function(){return f.H.useHostTransitionStatus()},On.version="19.2.0",On}var Uv;function Hb(){if(Uv)return Bd.exports;Uv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Bd.exports=zb(),Bd.exports}var zd={exports:{}},jo={},Hd={exports:{}},Gd={};var Ov;function Gb(){return Ov||(Ov=1,(function(r){function e(N,U){var q=N.length;N.push(U);e:for(;0<q;){var $=q-1>>>1,fe=N[$];if(0<l(fe,U))N[$]=U,N[q]=fe,q=$;else break e}}function i(N){return N.length===0?null:N[0]}function a(N){if(N.length===0)return null;var U=N[0],q=N.pop();if(q!==U){N[0]=q;e:for(var $=0,fe=N.length,F=fe>>>1;$<F;){var ee=2*($+1)-1,xe=N[ee],J=ee+1,ye=N[J];if(0>l(xe,q))J<fe&&0>l(ye,xe)?(N[$]=ye,N[J]=q,$=J):(N[$]=xe,N[ee]=q,$=ee);else if(J<fe&&0>l(ye,q))N[$]=ye,N[J]=q,$=J;else break e}}return U}function l(N,U){var q=N.sortIndex-U.sortIndex;return q!==0?q:N.id-U.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var f=Date,m=f.now();r.unstable_now=function(){return f.now()-m}}var h=[],p=[],g=1,v=null,_=3,b=!1,E=!1,R=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function O(N){for(var U=i(p);U!==null;){if(U.callback===null)a(p);else if(U.startTime<=N)a(p),U.sortIndex=U.expirationTime,e(h,U);else break;U=i(p)}}function B(N){if(R=!1,O(N),!E)if(i(h)!==null)E=!0,L||(L=!0,Q());else{var U=i(p);U!==null&&ae(B,U.startTime-N)}}var L=!1,x=-1,D=5,V=-1;function z(){return S?!0:!(r.unstable_now()-V<D)}function W(){if(S=!1,L){var N=r.unstable_now();V=N;var U=!0;try{e:{E=!1,R&&(R=!1,C(x),x=-1),b=!0;var q=_;try{t:{for(O(N),v=i(h);v!==null&&!(v.expirationTime>N&&z());){var $=v.callback;if(typeof $=="function"){v.callback=null,_=v.priorityLevel;var fe=$(v.expirationTime<=N);if(N=r.unstable_now(),typeof fe=="function"){v.callback=fe,O(N),U=!0;break t}v===i(h)&&a(h),O(N)}else a(h);v=i(h)}if(v!==null)U=!0;else{var F=i(p);F!==null&&ae(B,F.startTime-N),U=!1}}break e}finally{v=null,_=q,b=!1}U=void 0}}finally{U?Q():L=!1}}}var Q;if(typeof I=="function")Q=function(){I(W)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,re=Z.port2;Z.port1.onmessage=W,Q=function(){re.postMessage(null)}}else Q=function(){M(W,0)};function ae(N,U){x=M(function(){N(r.unstable_now())},U)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(N){N.callback=null},r.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<N?Math.floor(1e3/N):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(N){switch(_){case 1:case 2:case 3:var U=3;break;default:U=_}var q=_;_=U;try{return N()}finally{_=q}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(N,U){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var q=_;_=N;try{return U()}finally{_=q}},r.unstable_scheduleCallback=function(N,U,q){var $=r.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?$+q:$):q=$,N){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=q+fe,N={id:g++,callback:U,priorityLevel:N,startTime:q,expirationTime:fe,sortIndex:-1},q>$?(N.sortIndex=q,e(p,N),i(h)===null&&N===i(p)&&(R?(C(x),x=-1):R=!0,ae(B,q-$))):(N.sortIndex=fe,e(h,N),E||b||(E=!0,L||(L=!0,Q()))),N},r.unstable_shouldYield=z,r.unstable_wrapCallback=function(N){var U=_;return function(){var q=_;_=U;try{return N.apply(this,arguments)}finally{_=q}}}})(Gd)),Gd}var Pv;function kb(){return Pv||(Pv=1,Hd.exports=Gb()),Hd.exports}var Iv;function Vb(){if(Iv)return jo;Iv=1;var r=kb(),e=mp(),i=Hb();function a(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){var n=t,s=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(s=n.return),t=n.return;while(t)}return n.tag===3?s:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(u(t)!==t)throw Error(a(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(a(188));return n!==t?null:t}for(var s=t,o=n;;){var c=s.return;if(c===null)break;var d=c.alternate;if(d===null){if(o=c.return,o!==null){s=o;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===s)return h(c),t;if(d===o)return h(c),n;d=d.sibling}throw Error(a(188))}if(s.return!==o.return)s=c,o=d;else{for(var y=!1,w=c.child;w;){if(w===s){y=!0,s=c,o=d;break}if(w===o){y=!0,o=c,s=d;break}w=w.sibling}if(!y){for(w=d.child;w;){if(w===s){y=!0,s=d,o=c;break}if(w===o){y=!0,o=d,s=c;break}w=w.sibling}if(!y)throw Error(a(189))}}if(s.alternate!==o)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),C=Symbol.for("react.consumer"),I=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),x=Symbol.for("react.memo"),D=Symbol.for("react.lazy"),V=Symbol.for("react.activity"),z=Symbol.for("react.memo_cache_sentinel"),W=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=W&&t[W]||t["@@iterator"],typeof t=="function"?t:null)}var Z=Symbol.for("react.client.reference");function re(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Z?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case M:return"Profiler";case S:return"StrictMode";case B:return"Suspense";case L:return"SuspenseList";case V:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case I:return t.displayName||"Context";case C:return(t._context.displayName||"Context")+".Consumer";case O:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case x:return n=t.displayName||null,n!==null?n:re(t.type)||"Memo";case D:n=t._payload,t=t._init;try{return re(t(n))}catch{}}return null}var ae=Array.isArray,N=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,U=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q={pending:!1,data:null,method:null,action:null},$=[],fe=-1;function F(t){return{current:t}}function ee(t){0>fe||(t.current=$[fe],$[fe]=null,fe--)}function xe(t,n){fe++,$[fe]=t.current,t.current=n}var J=F(null),ye=F(null),Ae=F(null),Oe=F(null);function Ce(t,n){switch(xe(Ae,n),xe(ye,t),xe(J,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?X0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=X0(n),t=q0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ee(J),xe(J,t)}function We(){ee(J),ee(ye),ee(Ae)}function Xt(t){t.memoizedState!==null&&xe(Oe,t);var n=J.current,s=q0(n,t.type);n!==s&&(xe(ye,t),xe(J,s))}function $e(t){ye.current===t&&(ee(J),ee(ye)),Oe.current===t&&(ee(Oe),Vo._currentValue=q)}var wt,Ht;function rt(t){if(wt===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);wt=n&&n[1]||"",Ht=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wt+t+Ht}var sn=!1;function qt(t,n){if(!t||sn)return"";sn=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Me=function(){throw Error()};if(Object.defineProperty(Me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Me,[])}catch(he){var ce=he}Reflect.construct(t,[],Me)}else{try{Me.call()}catch(he){ce=he}t.call(Me.prototype)}}else{try{throw Error()}catch(he){ce=he}(Me=t())&&typeof Me.catch=="function"&&Me.catch(function(){})}}catch(he){if(he&&ce&&typeof he.stack=="string")return[he.stack,ce.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),y=d[0],w=d[1];if(y&&w){var k=y.split(`
`),le=w.split(`
`);for(c=o=0;o<k.length&&!k[o].includes("DetermineComponentFrameRoot");)o++;for(;c<le.length&&!le[c].includes("DetermineComponentFrameRoot");)c++;if(o===k.length||c===le.length)for(o=k.length-1,c=le.length-1;1<=o&&0<=c&&k[o]!==le[c];)c--;for(;1<=o&&0<=c;o--,c--)if(k[o]!==le[c]){if(o!==1||c!==1)do if(o--,c--,0>c||k[o]!==le[c]){var _e=`
`+k[o].replace(" at new "," at ");return t.displayName&&_e.includes("<anonymous>")&&(_e=_e.replace("<anonymous>",t.displayName)),_e}while(1<=o&&0<=c);break}}}finally{sn=!1,Error.prepareStackTrace=s}return(s=t?t.displayName||t.name:"")?rt(s):""}function Gn(t,n){switch(t.tag){case 26:case 27:case 5:return rt(t.type);case 16:return rt("Lazy");case 13:return t.child!==n&&n!==null?rt("Suspense Fallback"):rt("Suspense");case 19:return rt("SuspenseList");case 0:case 15:return qt(t.type,!1);case 11:return qt(t.type.render,!1);case 1:return qt(t.type,!0);case 31:return rt("Activity");default:return""}}function Gt(t){try{var n="",s=null;do n+=Gn(t,s),s=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Fn=Object.prototype.hasOwnProperty,rn=r.unstable_scheduleCallback,wn=r.unstable_cancelCallback,kn=r.unstable_shouldYield,Vn=r.unstable_requestPaint,Y=r.unstable_now,Wn=r.unstable_getCurrentPriorityLevel,kt=r.unstable_ImmediatePriority,Vt=r.unstable_UserBlockingPriority,Ne=r.unstable_NormalPriority,on=r.unstable_LowPriority,et=r.unstable_IdlePriority,it=r.log,P=r.unstable_setDisableYieldValue,T=null,ne=null;function be(t){if(typeof it=="function"&&P(t),ne&&typeof ne.setStrictMode=="function")try{ne.setStrictMode(T,t)}catch{}}var me=Math.clz32?Math.clz32:ve,Le=Math.log,Pe=Math.LN2;function ve(t){return t>>>=0,t===0?32:31-(Le(t)/Pe|0)|0}var ge=256,De=262144,Ve=4194304;function H(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pe(t,n,s){var o=t.pendingLanes;if(o===0)return 0;var c=0,d=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var w=o&134217727;return w!==0?(o=w&~d,o!==0?c=H(o):(y&=w,y!==0?c=H(y):s||(s=w&~t,s!==0&&(c=H(s))))):(w=o&~d,w!==0?c=H(w):y!==0?c=H(y):s||(s=o&~t,s!==0&&(c=H(s)))),c===0?0:n!==0&&n!==c&&(n&d)===0&&(d=c&-c,s=n&-n,d>=s||d===32&&(s&4194048)!==0)?n:c}function Ee(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Re(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ie(){var t=Ve;return Ve<<=1,(Ve&62914560)===0&&(Ve=4194304),t}function Fe(t){for(var n=[],s=0;31>s;s++)n.push(t);return n}function Ke(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Te(t,n,s,o,c,d){var y=t.pendingLanes;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=s,t.entangledLanes&=s,t.errorRecoveryDisabledLanes&=s,t.shellSuspendCounter=0;var w=t.entanglements,k=t.expirationTimes,le=t.hiddenUpdates;for(s=y&~s;0<s;){var _e=31-me(s),Me=1<<_e;w[_e]=0,k[_e]=-1;var ce=le[_e];if(ce!==null)for(le[_e]=null,_e=0;_e<ce.length;_e++){var he=ce[_e];he!==null&&(he.lane&=-536870913)}s&=~Me}o!==0&&ot(t,o,0),d!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=d&~(y&~n))}function ot(t,n,s){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-me(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|s&261930}function Ye(t,n){var s=t.entangledLanes|=n;for(t=t.entanglements;s;){var o=31-me(s),c=1<<o;c&n|t[o]&n&&(t[o]|=n),s&=~c}}function Be(t,n){var s=n&-n;return s=(s&42)!==0?1:lt(s),(s&(t.suspendedLanes|n))!==0?0:s}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Jt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Xn(){var t=U.p;return t!==0?t:(t=window.event,t===void 0?32:mv(t.type))}function no(t,n){var s=U.p;try{return U.p=t,n()}finally{U.p=s}}var pi=Math.random().toString(36).slice(2),_n="__reactFiber$"+pi,Rn="__reactProps$"+pi,na="__reactContainer$"+pi,wi="__reactEvents$"+pi,io="__reactListeners$"+pi,yl="__reactHandles$"+pi,ao="__reactResources$"+pi,Hi="__reactMarker$"+pi;function er(t){delete t[_n],delete t[Rn],delete t[wi],delete t[io],delete t[yl]}function ia(t){var n=t[_n];if(n)return n;for(var s=t.parentNode;s;){if(n=s[na]||s[_n]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(t=$0(t);t!==null;){if(s=t[_n])return s;t=$0(t)}return n}t=s,s=t.parentNode}return null}function mi(t){if(t=t[_n]||t[na]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function bs(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(a(33))}function aa(t){var n=t[ao];return n||(n=t[ao]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ln(t){t[Hi]=!0}var Sl=new Set,Ml={};function sa(t,n){ra(t,n),ra(t+"Capture",n)}function ra(t,n){for(Ml[t]=n,t=0;t<n.length;t++)Sl.add(n[t])}var A=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),X={},de={};function ie(t){return Fn.call(de,t)?!0:Fn.call(X,t)?!1:A.test(t)?de[t]=!0:(X[t]=!0,!1)}function se(t,n,s){if(ie(n))if(s===null)t.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+s)}}function Ue(t,n,s){if(s===null)t.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+s)}}function Ge(t,n,s,o){if(o===null)t.removeAttribute(s);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(s);return}t.setAttributeNS(n,s,""+o)}}function we(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ze(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Je(t,n,s){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){s=""+y,d.call(this,y)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return s},setValue:function(y){s=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function tt(t){if(!t._valueTracker){var n=ze(t)?"checked":"value";t._valueTracker=Je(t,n,""+t[n])}}function pt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var s=n.getValue(),o="";return t&&(o=ze(t)?t.checked?"true":"false":t.value),t=o,t!==s?(n.setValue(t),!0):!1}function Xe(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var dt=/[\n"\\]/g;function yt(t){return t.replace(dt,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Lt(t,n,s,o,c,d,y,w){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+we(n)):t.value!==""+we(n)&&(t.value=""+we(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?fn(t,y,we(n)):s!=null?fn(t,y,we(s)):o!=null&&t.removeAttribute("value"),c==null&&d!=null&&(t.defaultChecked=!!d),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?t.name=""+we(w):t.removeAttribute("name")}function Ut(t,n,s,o,c,d,y,w){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){tt(t);return}s=s!=null?""+we(s):"",n=n!=null?""+we(n):s,w||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=w?t.checked:!!o,t.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),tt(t)}function fn(t,n,s){n==="number"&&Xe(t.ownerDocument)===t||t.defaultValue===""+s||(t.defaultValue=""+s)}function ke(t,n,s,o){if(t=t.options,n){n={};for(var c=0;c<s.length;c++)n["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=n.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&o&&(t[s].defaultSelected=!0)}else{for(s=""+we(s),n=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Mn(t,n,s){if(n!=null&&(n=""+we(n),n!==t.value&&(t.value=n),s==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=s!=null?""+we(s):""}function Tt(t,n,s,o){if(n==null){if(o!=null){if(s!=null)throw Error(a(92));if(ae(o)){if(1<o.length)throw Error(a(93));o=o[0]}s=o}s==null&&(s=""),n=s}s=we(n),t.defaultValue=s,o=t.textContent,o===s&&o!==""&&o!==null&&(t.value=o),tt(t)}function qn(t,n){if(n){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=n;return}}t.textContent=n}var bn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Es(t,n,s){var o=n.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,s):typeof s!="number"||s===0||bn.has(n)?n==="float"?t.cssFloat=s:t[n]=(""+s).trim():t[n]=s+"px"}function Ri(t,n,s){if(n!=null&&typeof n!="object")throw Error(a(62));if(t=t.style,s!=null){for(var o in s)!s.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var c in n)o=n[c],n.hasOwnProperty(c)&&s[c]!==o&&Es(t,c,o)}else for(var d in n)n.hasOwnProperty(d)&&Es(t,d,n[d])}function Ci(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var St=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Un(t){return dn.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Mt(){}var $t=null;function Yn(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var oa=null,tr=null;function Wp(t){var n=mi(t);if(n&&(t=n.stateNode)){var s=t[Rn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Lt(t,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),n=s.name,s.type==="radio"&&n!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+yt(""+n)+'"][type="radio"]'),n=0;n<s.length;n++){var o=s[n];if(o!==t&&o.form===t.form){var c=o[Rn]||null;if(!c)throw Error(a(90));Lt(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<s.length;n++)o=s[n],o.form===t.form&&pt(o)}break e;case"textarea":Mn(t,s.value,s.defaultValue);break e;case"select":n=s.value,n!=null&&ke(t,!!s.multiple,n,!1)}}}var Lc=!1;function Xp(t,n,s){if(Lc)return t(n,s);Lc=!0;try{var o=t(n);return o}finally{if(Lc=!1,(oa!==null||tr!==null)&&(uu(),oa&&(n=oa,t=tr,tr=oa=null,Wp(n),t)))for(n=0;n<t.length;n++)Wp(t[n])}}function so(t,n){var s=t.stateNode;if(s===null)return null;var o=s[Rn]||null;if(o===null)return null;s=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(a(231,n,typeof s));return s}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uc=!1;if(la)try{var ro={};Object.defineProperty(ro,"passive",{get:function(){Uc=!0}}),window.addEventListener("test",ro,ro),window.removeEventListener("test",ro,ro)}catch{Uc=!1}var Ha=null,Oc=null,bl=null;function qp(){if(bl)return bl;var t,n=Oc,s=n.length,o,c="value"in Ha?Ha.value:Ha.textContent,d=c.length;for(t=0;t<s&&n[t]===c[t];t++);var y=s-t;for(o=1;o<=y&&n[s-o]===c[d-o];o++);return bl=c.slice(t,1<o?1-o:void 0)}function El(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Tl(){return!0}function Yp(){return!1}function Zn(t){function n(s,o,c,d,y){this._reactName=s,this._targetInst=c,this.type=o,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var w in t)t.hasOwnProperty(w)&&(s=t[w],this[w]=s?s(d):d[w]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Tl:Yp,this.isPropagationStopped=Yp,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Tl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Tl)},persist:function(){},isPersistent:Tl}),n}var Ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Al=Zn(Ts),oo=v({},Ts,{view:0,detail:0}),cy=Zn(oo),Pc,Ic,lo,wl=v({},oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==lo&&(lo&&t.type==="mousemove"?(Pc=t.screenX-lo.screenX,Ic=t.screenY-lo.screenY):Ic=Pc=0,lo=t),Pc)},movementY:function(t){return"movementY"in t?t.movementY:Ic}}),Zp=Zn(wl),fy=v({},wl,{dataTransfer:0}),dy=Zn(fy),hy=v({},oo,{relatedTarget:0}),Fc=Zn(hy),py=v({},Ts,{animationName:0,elapsedTime:0,pseudoElement:0}),my=Zn(py),gy=v({},Ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),vy=Zn(gy),_y=v({},Ts,{data:0}),jp=Zn(_y),xy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function My(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Sy[t])?!!n[t]:!1}function Bc(){return My}var by=v({},oo,{key:function(t){if(t.key){var n=xy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=El(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bc,charCode:function(t){return t.type==="keypress"?El(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?El(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ey=Zn(by),Ty=v({},wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jp=Zn(Ty),Ay=v({},oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bc}),wy=Zn(Ay),Ry=v({},Ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cy=Zn(Ry),Dy=v({},wl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ny=Zn(Dy),Ly=v({},Ts,{newState:0,oldState:0}),Uy=Zn(Ly),Oy=[9,13,27,32],zc=la&&"CompositionEvent"in window,uo=null;la&&"documentMode"in document&&(uo=document.documentMode);var Py=la&&"TextEvent"in window&&!uo,Kp=la&&(!zc||uo&&8<uo&&11>=uo),Qp=" ",$p=!1;function em(t,n){switch(t){case"keyup":return Oy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var nr=!1;function Iy(t,n){switch(t){case"compositionend":return tm(n);case"keypress":return n.which!==32?null:($p=!0,Qp);case"textInput":return t=n.data,t===Qp&&$p?null:t;default:return null}}function Fy(t,n){if(nr)return t==="compositionend"||!zc&&em(t,n)?(t=qp(),bl=Oc=Ha=null,nr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Kp&&n.locale!=="ko"?null:n.data;default:return null}}var By={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!By[t.type]:n==="textarea"}function im(t,n,s,o){oa?tr?tr.push(o):tr=[o]:oa=o,n=gu(n,"onChange"),0<n.length&&(s=new Al("onChange","change",null,s,o),t.push({event:s,listeners:n}))}var co=null,fo=null;function zy(t){z0(t,0)}function Rl(t){var n=bs(t);if(pt(n))return t}function am(t,n){if(t==="change")return n}var sm=!1;if(la){var Hc;if(la){var Gc="oninput"in document;if(!Gc){var rm=document.createElement("div");rm.setAttribute("oninput","return;"),Gc=typeof rm.oninput=="function"}Hc=Gc}else Hc=!1;sm=Hc&&(!document.documentMode||9<document.documentMode)}function om(){co&&(co.detachEvent("onpropertychange",lm),fo=co=null)}function lm(t){if(t.propertyName==="value"&&Rl(fo)){var n=[];im(n,fo,t,Yn(t)),Xp(zy,n)}}function Hy(t,n,s){t==="focusin"?(om(),co=n,fo=s,co.attachEvent("onpropertychange",lm)):t==="focusout"&&om()}function Gy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Rl(fo)}function ky(t,n){if(t==="click")return Rl(n)}function Vy(t,n){if(t==="input"||t==="change")return Rl(n)}function Wy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:Wy;function ho(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var s=Object.keys(t),o=Object.keys(n);if(s.length!==o.length)return!1;for(o=0;o<s.length;o++){var c=s[o];if(!Fn.call(n,c)||!ni(t[c],n[c]))return!1}return!0}function um(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cm(t,n){var s=um(t);t=0;for(var o;s;){if(s.nodeType===3){if(o=t+s.textContent.length,t<=n&&o>=n)return{node:s,offset:n-t};t=o}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=um(s)}}function fm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?fm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function dm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Xe(t.document);n instanceof t.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)t=n.contentWindow;else break;n=Xe(t.document)}return n}function kc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Xy=la&&"documentMode"in document&&11>=document.documentMode,ir=null,Vc=null,po=null,Wc=!1;function hm(t,n,s){var o=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Wc||ir==null||ir!==Xe(o)||(o=ir,"selectionStart"in o&&kc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),po&&ho(po,o)||(po=o,o=gu(Vc,"onSelect"),0<o.length&&(n=new Al("onSelect","select",null,n,s),t.push({event:n,listeners:o}),n.target=ir)))}function As(t,n){var s={};return s[t.toLowerCase()]=n.toLowerCase(),s["Webkit"+t]="webkit"+n,s["Moz"+t]="moz"+n,s}var ar={animationend:As("Animation","AnimationEnd"),animationiteration:As("Animation","AnimationIteration"),animationstart:As("Animation","AnimationStart"),transitionrun:As("Transition","TransitionRun"),transitionstart:As("Transition","TransitionStart"),transitioncancel:As("Transition","TransitionCancel"),transitionend:As("Transition","TransitionEnd")},Xc={},pm={};la&&(pm=document.createElement("div").style,"AnimationEvent"in window||(delete ar.animationend.animation,delete ar.animationiteration.animation,delete ar.animationstart.animation),"TransitionEvent"in window||delete ar.transitionend.transition);function ws(t){if(Xc[t])return Xc[t];if(!ar[t])return t;var n=ar[t],s;for(s in n)if(n.hasOwnProperty(s)&&s in pm)return Xc[t]=n[s];return t}var mm=ws("animationend"),gm=ws("animationiteration"),vm=ws("animationstart"),qy=ws("transitionrun"),Yy=ws("transitionstart"),Zy=ws("transitioncancel"),_m=ws("transitionend"),xm=new Map,qc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qc.push("scrollEnd");function Di(t,n){xm.set(t,n),sa(n,[t])}var Cl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],sr=0,Yc=0;function Dl(){for(var t=sr,n=Yc=sr=0;n<t;){var s=gi[n];gi[n++]=null;var o=gi[n];gi[n++]=null;var c=gi[n];gi[n++]=null;var d=gi[n];if(gi[n++]=null,o!==null&&c!==null){var y=o.pending;y===null?c.next=c:(c.next=y.next,y.next=c),o.pending=c}d!==0&&ym(s,c,d)}}function Nl(t,n,s,o){gi[sr++]=t,gi[sr++]=n,gi[sr++]=s,gi[sr++]=o,Yc|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Zc(t,n,s,o){return Nl(t,n,s,o),Ll(t)}function Rs(t,n){return Nl(t,null,null,n),Ll(t)}function ym(t,n,s){t.lanes|=s;var o=t.alternate;o!==null&&(o.lanes|=s);for(var c=!1,d=t.return;d!==null;)d.childLanes|=s,o=d.alternate,o!==null&&(o.childLanes|=s),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(c=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,c&&n!==null&&(c=31-me(s),t=d.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=s|536870912),d):null}function Ll(t){if(50<Io)throw Io=0,ad=null,Error(a(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var rr={};function jy(t,n,s,o){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,n,s,o){return new jy(t,n,s,o)}function jc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var s=t.alternate;return s===null?(s=ii(t.tag,n,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=n,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&65011712,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,n=t.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s.refCleanup=t.refCleanup,s}function Sm(t,n){t.flags&=65011714;var s=t.alternate;return s===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=s.childLanes,t.lanes=s.lanes,t.child=s.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=s.memoizedProps,t.memoizedState=s.memoizedState,t.updateQueue=s.updateQueue,t.type=s.type,n=s.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ul(t,n,s,o,c,d){var y=0;if(o=t,typeof t=="function")jc(t)&&(y=1);else if(typeof t=="string")y=eM(t,s,J.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case V:return t=ii(31,s,n,c),t.elementType=V,t.lanes=d,t;case R:return Cs(s.children,c,d,n);case S:y=8,c|=24;break;case M:return t=ii(12,s,n,c|2),t.elementType=M,t.lanes=d,t;case B:return t=ii(13,s,n,c),t.elementType=B,t.lanes=d,t;case L:return t=ii(19,s,n,c),t.elementType=L,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case I:y=10;break e;case C:y=9;break e;case O:y=11;break e;case x:y=14;break e;case D:y=16,o=null;break e}y=29,s=Error(a(130,t===null?"null":typeof t,"")),o=null}return n=ii(y,s,n,c),n.elementType=t,n.type=o,n.lanes=d,n}function Cs(t,n,s,o){return t=ii(7,t,o,n),t.lanes=s,t}function Jc(t,n,s){return t=ii(6,t,null,n),t.lanes=s,t}function Mm(t){var n=ii(18,null,null,0);return n.stateNode=t,n}function Kc(t,n,s){return n=ii(4,t.children!==null?t.children:[],t.key,n),n.lanes=s,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var bm=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var s=bm.get(t);return s!==void 0?s:(n={value:t,source:n,stack:Gt(n)},bm.set(t,n),n)}return{value:t,source:n,stack:Gt(n)}}var or=[],lr=0,Ol=null,mo=0,_i=[],xi=0,Ga=null,Gi=1,ki="";function ca(t,n){or[lr++]=mo,or[lr++]=Ol,Ol=t,mo=n}function Em(t,n,s){_i[xi++]=Gi,_i[xi++]=ki,_i[xi++]=Ga,Ga=t;var o=Gi;t=ki;var c=32-me(o)-1;o&=~(1<<c),s+=1;var d=32-me(n)+c;if(30<d){var y=c-c%5;d=(o&(1<<y)-1).toString(32),o>>=y,c-=y,Gi=1<<32-me(n)+c|s<<c|o,ki=d+t}else Gi=1<<d|s<<c|o,ki=t}function Qc(t){t.return!==null&&(ca(t,1),Em(t,1,0))}function $c(t){for(;t===Ol;)Ol=or[--lr],or[lr]=null,mo=or[--lr],or[lr]=null;for(;t===Ga;)Ga=_i[--xi],_i[xi]=null,ki=_i[--xi],_i[xi]=null,Gi=_i[--xi],_i[xi]=null}function Tm(t,n){_i[xi++]=Gi,_i[xi++]=ki,_i[xi++]=Ga,Gi=n.id,ki=n.overflow,Ga=t}var Cn=null,Yt=null,bt=!1,ka=null,yi=!1,ef=Error(a(519));function Va(t){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw go(vi(n,t)),ef}function Am(t){var n=t.stateNode,s=t.type,o=t.memoizedProps;switch(n[_n]=t,n[Rn]=o,s){case"dialog":vt("cancel",n),vt("close",n);break;case"iframe":case"object":case"embed":vt("load",n);break;case"video":case"audio":for(s=0;s<Bo.length;s++)vt(Bo[s],n);break;case"source":vt("error",n);break;case"img":case"image":case"link":vt("error",n),vt("load",n);break;case"details":vt("toggle",n);break;case"input":vt("invalid",n),Ut(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":vt("invalid",n);break;case"textarea":vt("invalid",n),Tt(n,o.value,o.defaultValue,o.children)}s=o.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||n.textContent===""+s||o.suppressHydrationWarning===!0||V0(n.textContent,s)?(o.popover!=null&&(vt("beforetoggle",n),vt("toggle",n)),o.onScroll!=null&&vt("scroll",n),o.onScrollEnd!=null&&vt("scrollend",n),o.onClick!=null&&(n.onclick=Mt),n=!0):n=!1,n||Va(t,!0)}function wm(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:Cn=Cn.return}}function ur(t){if(t!==Cn)return!1;if(!bt)return wm(t),bt=!0,!1;var n=t.tag,s;if((s=n!==3&&n!==27)&&((s=n===5)&&(s=t.type,s=!(s!=="form"&&s!=="button")||xd(t.type,t.memoizedProps)),s=!s),s&&Yt&&Va(t),wm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Yt=Q0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Yt=Q0(t)}else n===27?(n=Yt,is(t.type)?(t=Ed,Ed=null,Yt=t):Yt=n):Yt=Cn?Mi(t.stateNode.nextSibling):null;return!0}function Ds(){Yt=Cn=null,bt=!1}function tf(){var t=ka;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),ka=null),t}function go(t){ka===null?ka=[t]:ka.push(t)}var nf=F(null),Ns=null,fa=null;function Wa(t,n,s){xe(nf,n._currentValue),n._currentValue=s}function da(t){t._currentValue=nf.current,ee(nf)}function af(t,n,s){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===s)break;t=t.return}}function sf(t,n,s,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var d=c.dependencies;if(d!==null){var y=c.child;d=d.firstContext;e:for(;d!==null;){var w=d;d=c;for(var k=0;k<n.length;k++)if(w.context===n[k]){d.lanes|=s,w=d.alternate,w!==null&&(w.lanes|=s),af(d.return,s,t),o||(y=null);break e}d=w.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(a(341));y.lanes|=s,d=y.alternate,d!==null&&(d.lanes|=s),af(y,s,t),y=null}else y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===t){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function cr(t,n,s,o){t=null;for(var c=n,d=!1;c!==null;){if(!d){if((c.flags&524288)!==0)d=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var w=c.type;ni(c.pendingProps.value,y.value)||(t!==null?t.push(w):t=[w])}}else if(c===Oe.current){if(y=c.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Vo):t=[Vo])}c=c.return}t!==null&&sf(n,t,s,o),n.flags|=262144}function Pl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ls(t){Ns=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Dn(t){return Rm(Ns,t)}function Il(t,n){return Ns===null&&Ls(t),Rm(t,n)}function Rm(t,n){var s=n._currentValue;if(n={context:n,memoizedValue:s,next:null},fa===null){if(t===null)throw Error(a(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return s}var Jy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(s,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(s){return s()})}},Ky=r.unstable_scheduleCallback,Qy=r.unstable_NormalPriority,hn={$$typeof:I,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rf(){return{controller:new Jy,data:new Map,refCount:0}}function vo(t){t.refCount--,t.refCount===0&&Ky(Qy,function(){t.controller.abort()})}var _o=null,of=0,fr=0,dr=null;function $y(t,n){if(_o===null){var s=_o=[];of=0,fr=cd(),dr={status:"pending",value:void 0,then:function(o){s.push(o)}}}return of++,n.then(Cm,Cm),n}function Cm(){if(--of===0&&_o!==null){dr!==null&&(dr.status="fulfilled");var t=_o;_o=null,fr=0,dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function eS(t,n){var s=[],o={status:"pending",value:null,reason:null,then:function(c){s.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<s.length;c++)(0,s[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<s.length;c++)(0,s[c])(void 0)}),o}var Dm=N.S;N.S=function(t,n){h0=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&$y(t,n),Dm!==null&&Dm(t,n)};var Us=F(null);function lf(){var t=Us.current;return t!==null?t:Wt.pooledCache}function Fl(t,n){n===null?xe(Us,Us.current):xe(Us,n.pool)}function Nm(){var t=lf();return t===null?null:{parent:hn._currentValue,pool:t}}var hr=Error(a(460)),uf=Error(a(474)),Bl=Error(a(542)),zl={then:function(){}};function Lm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Um(t,n,s){switch(s=t[s],s===void 0?t.push(n):s!==n&&(n.then(Mt,Mt),n=s),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Pm(t),t;default:if(typeof n.status=="string")n.then(Mt,Mt);else{if(t=Wt,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Pm(t),t}throw Ps=n,hr}}function Os(t){try{var n=t._init;return n(t._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Ps=s,hr):s}}var Ps=null;function Om(){if(Ps===null)throw Error(a(459));var t=Ps;return Ps=null,t}function Pm(t){if(t===hr||t===Bl)throw Error(a(483))}var pr=null,xo=0;function Hl(t){var n=xo;return xo+=1,pr===null&&(pr=[]),Um(pr,t,n)}function yo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Gl(t,n){throw n.$$typeof===_?Error(a(525)):(t=Object.prototype.toString.call(n),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Im(t){function n(te,j){if(t){var oe=te.deletions;oe===null?(te.deletions=[j],te.flags|=16):oe.push(j)}}function s(te,j){if(!t)return null;for(;j!==null;)n(te,j),j=j.sibling;return null}function o(te){for(var j=new Map;te!==null;)te.key!==null?j.set(te.key,te):j.set(te.index,te),te=te.sibling;return j}function c(te,j){return te=ua(te,j),te.index=0,te.sibling=null,te}function d(te,j,oe){return te.index=oe,t?(oe=te.alternate,oe!==null?(oe=oe.index,oe<j?(te.flags|=67108866,j):oe):(te.flags|=67108866,j)):(te.flags|=1048576,j)}function y(te){return t&&te.alternate===null&&(te.flags|=67108866),te}function w(te,j,oe,Se){return j===null||j.tag!==6?(j=Jc(oe,te.mode,Se),j.return=te,j):(j=c(j,oe),j.return=te,j)}function k(te,j,oe,Se){var Qe=oe.type;return Qe===R?_e(te,j,oe.props.children,Se,oe.key):j!==null&&(j.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===D&&Os(Qe)===j.type)?(j=c(j,oe.props),yo(j,oe),j.return=te,j):(j=Ul(oe.type,oe.key,oe.props,null,te.mode,Se),yo(j,oe),j.return=te,j)}function le(te,j,oe,Se){return j===null||j.tag!==4||j.stateNode.containerInfo!==oe.containerInfo||j.stateNode.implementation!==oe.implementation?(j=Kc(oe,te.mode,Se),j.return=te,j):(j=c(j,oe.children||[]),j.return=te,j)}function _e(te,j,oe,Se,Qe){return j===null||j.tag!==7?(j=Cs(oe,te.mode,Se,Qe),j.return=te,j):(j=c(j,oe),j.return=te,j)}function Me(te,j,oe){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Jc(""+j,te.mode,oe),j.return=te,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case b:return oe=Ul(j.type,j.key,j.props,null,te.mode,oe),yo(oe,j),oe.return=te,oe;case E:return j=Kc(j,te.mode,oe),j.return=te,j;case D:return j=Os(j),Me(te,j,oe)}if(ae(j)||Q(j))return j=Cs(j,te.mode,oe,null),j.return=te,j;if(typeof j.then=="function")return Me(te,Hl(j),oe);if(j.$$typeof===I)return Me(te,Il(te,j),oe);Gl(te,j)}return null}function ce(te,j,oe,Se){var Qe=j!==null?j.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number"||typeof oe=="bigint")return Qe!==null?null:w(te,j,""+oe,Se);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case b:return oe.key===Qe?k(te,j,oe,Se):null;case E:return oe.key===Qe?le(te,j,oe,Se):null;case D:return oe=Os(oe),ce(te,j,oe,Se)}if(ae(oe)||Q(oe))return Qe!==null?null:_e(te,j,oe,Se,null);if(typeof oe.then=="function")return ce(te,j,Hl(oe),Se);if(oe.$$typeof===I)return ce(te,j,Il(te,oe),Se);Gl(te,oe)}return null}function he(te,j,oe,Se,Qe){if(typeof Se=="string"&&Se!==""||typeof Se=="number"||typeof Se=="bigint")return te=te.get(oe)||null,w(j,te,""+Se,Qe);if(typeof Se=="object"&&Se!==null){switch(Se.$$typeof){case b:return te=te.get(Se.key===null?oe:Se.key)||null,k(j,te,Se,Qe);case E:return te=te.get(Se.key===null?oe:Se.key)||null,le(j,te,Se,Qe);case D:return Se=Os(Se),he(te,j,oe,Se,Qe)}if(ae(Se)||Q(Se))return te=te.get(oe)||null,_e(j,te,Se,Qe,null);if(typeof Se.then=="function")return he(te,j,oe,Hl(Se),Qe);if(Se.$$typeof===I)return he(te,j,oe,Il(j,Se),Qe);Gl(j,Se)}return null}function qe(te,j,oe,Se){for(var Qe=null,Rt=null,Ze=j,ft=j=0,xt=null;Ze!==null&&ft<oe.length;ft++){Ze.index>ft?(xt=Ze,Ze=null):xt=Ze.sibling;var Ct=ce(te,Ze,oe[ft],Se);if(Ct===null){Ze===null&&(Ze=xt);break}t&&Ze&&Ct.alternate===null&&n(te,Ze),j=d(Ct,j,ft),Rt===null?Qe=Ct:Rt.sibling=Ct,Rt=Ct,Ze=xt}if(ft===oe.length)return s(te,Ze),bt&&ca(te,ft),Qe;if(Ze===null){for(;ft<oe.length;ft++)Ze=Me(te,oe[ft],Se),Ze!==null&&(j=d(Ze,j,ft),Rt===null?Qe=Ze:Rt.sibling=Ze,Rt=Ze);return bt&&ca(te,ft),Qe}for(Ze=o(Ze);ft<oe.length;ft++)xt=he(Ze,te,ft,oe[ft],Se),xt!==null&&(t&&xt.alternate!==null&&Ze.delete(xt.key===null?ft:xt.key),j=d(xt,j,ft),Rt===null?Qe=xt:Rt.sibling=xt,Rt=xt);return t&&Ze.forEach(function(ls){return n(te,ls)}),bt&&ca(te,ft),Qe}function nt(te,j,oe,Se){if(oe==null)throw Error(a(151));for(var Qe=null,Rt=null,Ze=j,ft=j=0,xt=null,Ct=oe.next();Ze!==null&&!Ct.done;ft++,Ct=oe.next()){Ze.index>ft?(xt=Ze,Ze=null):xt=Ze.sibling;var ls=ce(te,Ze,Ct.value,Se);if(ls===null){Ze===null&&(Ze=xt);break}t&&Ze&&ls.alternate===null&&n(te,Ze),j=d(ls,j,ft),Rt===null?Qe=ls:Rt.sibling=ls,Rt=ls,Ze=xt}if(Ct.done)return s(te,Ze),bt&&ca(te,ft),Qe;if(Ze===null){for(;!Ct.done;ft++,Ct=oe.next())Ct=Me(te,Ct.value,Se),Ct!==null&&(j=d(Ct,j,ft),Rt===null?Qe=Ct:Rt.sibling=Ct,Rt=Ct);return bt&&ca(te,ft),Qe}for(Ze=o(Ze);!Ct.done;ft++,Ct=oe.next())Ct=he(Ze,te,ft,Ct.value,Se),Ct!==null&&(t&&Ct.alternate!==null&&Ze.delete(Ct.key===null?ft:Ct.key),j=d(Ct,j,ft),Rt===null?Qe=Ct:Rt.sibling=Ct,Rt=Ct);return t&&Ze.forEach(function(fM){return n(te,fM)}),bt&&ca(te,ft),Qe}function zt(te,j,oe,Se){if(typeof oe=="object"&&oe!==null&&oe.type===R&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case b:e:{for(var Qe=oe.key;j!==null;){if(j.key===Qe){if(Qe=oe.type,Qe===R){if(j.tag===7){s(te,j.sibling),Se=c(j,oe.props.children),Se.return=te,te=Se;break e}}else if(j.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===D&&Os(Qe)===j.type){s(te,j.sibling),Se=c(j,oe.props),yo(Se,oe),Se.return=te,te=Se;break e}s(te,j);break}else n(te,j);j=j.sibling}oe.type===R?(Se=Cs(oe.props.children,te.mode,Se,oe.key),Se.return=te,te=Se):(Se=Ul(oe.type,oe.key,oe.props,null,te.mode,Se),yo(Se,oe),Se.return=te,te=Se)}return y(te);case E:e:{for(Qe=oe.key;j!==null;){if(j.key===Qe)if(j.tag===4&&j.stateNode.containerInfo===oe.containerInfo&&j.stateNode.implementation===oe.implementation){s(te,j.sibling),Se=c(j,oe.children||[]),Se.return=te,te=Se;break e}else{s(te,j);break}else n(te,j);j=j.sibling}Se=Kc(oe,te.mode,Se),Se.return=te,te=Se}return y(te);case D:return oe=Os(oe),zt(te,j,oe,Se)}if(ae(oe))return qe(te,j,oe,Se);if(Q(oe)){if(Qe=Q(oe),typeof Qe!="function")throw Error(a(150));return oe=Qe.call(oe),nt(te,j,oe,Se)}if(typeof oe.then=="function")return zt(te,j,Hl(oe),Se);if(oe.$$typeof===I)return zt(te,j,Il(te,oe),Se);Gl(te,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"||typeof oe=="bigint"?(oe=""+oe,j!==null&&j.tag===6?(s(te,j.sibling),Se=c(j,oe),Se.return=te,te=Se):(s(te,j),Se=Jc(oe,te.mode,Se),Se.return=te,te=Se),y(te)):s(te,j)}return function(te,j,oe,Se){try{xo=0;var Qe=zt(te,j,oe,Se);return pr=null,Qe}catch(Ze){if(Ze===hr||Ze===Bl)throw Ze;var Rt=ii(29,Ze,null,te.mode);return Rt.lanes=Se,Rt.return=te,Rt}finally{}}}var Is=Im(!0),Fm=Im(!1),Xa=!1;function cf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ya(t,n,s){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Dt&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=Ll(t),ym(t,null,s),n}return Nl(t,o,n,s),Ll(t)}function So(t,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,s|=o,n.lanes=s,Ye(t,s)}}function df(t,n){var s=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,s===o)){var c=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var y={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?c=d=y:d=d.next=y,s=s.next}while(s!==null);d===null?c=d=n:d=d.next=n}else c=d=n;s={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=n:t.next=n,s.lastBaseUpdate=n}var hf=!1;function Mo(){if(hf){var t=dr;if(t!==null)throw t}}function bo(t,n,s,o){hf=!1;var c=t.updateQueue;Xa=!1;var d=c.firstBaseUpdate,y=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var k=w,le=k.next;k.next=null,y===null?d=le:y.next=le,y=k;var _e=t.alternate;_e!==null&&(_e=_e.updateQueue,w=_e.lastBaseUpdate,w!==y&&(w===null?_e.firstBaseUpdate=le:w.next=le,_e.lastBaseUpdate=k))}if(d!==null){var Me=c.baseState;y=0,_e=le=k=null,w=d;do{var ce=w.lane&-536870913,he=ce!==w.lane;if(he?(_t&ce)===ce:(o&ce)===ce){ce!==0&&ce===fr&&(hf=!0),_e!==null&&(_e=_e.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var qe=t,nt=w;ce=n;var zt=s;switch(nt.tag){case 1:if(qe=nt.payload,typeof qe=="function"){Me=qe.call(zt,Me,ce);break e}Me=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=nt.payload,ce=typeof qe=="function"?qe.call(zt,Me,ce):qe,ce==null)break e;Me=v({},Me,ce);break e;case 2:Xa=!0}}ce=w.callback,ce!==null&&(t.flags|=64,he&&(t.flags|=8192),he=c.callbacks,he===null?c.callbacks=[ce]:he.push(ce))}else he={lane:ce,tag:w.tag,payload:w.payload,callback:w.callback,next:null},_e===null?(le=_e=he,k=Me):_e=_e.next=he,y|=ce;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;he=w,w=he.next,he.next=null,c.lastBaseUpdate=he,c.shared.pending=null}}while(!0);_e===null&&(k=Me),c.baseState=k,c.firstBaseUpdate=le,c.lastBaseUpdate=_e,d===null&&(c.shared.lanes=0),Qa|=y,t.lanes=y,t.memoizedState=Me}}function Bm(t,n){if(typeof t!="function")throw Error(a(191,t));t.call(n)}function zm(t,n){var s=t.callbacks;if(s!==null)for(t.callbacks=null,t=0;t<s.length;t++)Bm(s[t],n)}var mr=F(null),kl=F(0);function Hm(t,n){t=Sa,xe(kl,t),xe(mr,n),Sa=t|n.baseLanes}function pf(){xe(kl,Sa),xe(mr,mr.current)}function mf(){Sa=kl.current,ee(mr),ee(kl)}var ai=F(null),Si=null;function Za(t){var n=t.alternate;xe(un,un.current&1),xe(ai,t),Si===null&&(n===null||mr.current!==null||n.memoizedState!==null)&&(Si=t)}function gf(t){xe(un,un.current),xe(ai,t),Si===null&&(Si=t)}function Gm(t){t.tag===22?(xe(un,un.current),xe(ai,t),Si===null&&(Si=t)):ja()}function ja(){xe(un,un.current),xe(ai,ai.current)}function si(t){ee(ai),Si===t&&(Si=null),ee(un)}var un=F(0);function Vl(t){for(var n=t;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Md(s)||bd(s)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,ct=null,Ft=null,pn=null,Wl=!1,gr=!1,Fs=!1,Xl=0,Eo=0,vr=null,tS=0;function tn(){throw Error(a(321))}function vf(t,n){if(n===null)return!1;for(var s=0;s<n.length&&s<t.length;s++)if(!ni(t[s],n[s]))return!1;return!0}function _f(t,n,s,o,c,d){return ha=d,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,N.H=t===null||t.memoizedState===null?Eg:Uf,Fs=!1,d=s(o,c),Fs=!1,gr&&(d=Vm(n,s,o,c)),km(t),d}function km(t){N.H=wo;var n=Ft!==null&&Ft.next!==null;if(ha=0,pn=Ft=ct=null,Wl=!1,Eo=0,vr=null,n)throw Error(a(300));t===null||mn||(t=t.dependencies,t!==null&&Pl(t)&&(mn=!0))}function Vm(t,n,s,o){ct=t;var c=0;do{if(gr&&(vr=null),Eo=0,gr=!1,25<=c)throw Error(a(301));if(c+=1,pn=Ft=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}N.H=Tg,d=n(s,o)}while(gr);return d}function nS(){var t=N.H,n=t.useState()[0];return n=typeof n.then=="function"?To(n):n,t=t.useState()[0],(Ft!==null?Ft.memoizedState:null)!==t&&(ct.flags|=1024),n}function xf(){var t=Xl!==0;return Xl=0,t}function yf(t,n,s){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~s}function Sf(t){if(Wl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Wl=!1}ha=0,pn=Ft=ct=null,gr=!1,Eo=Xl=0,vr=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?ct.memoizedState=pn=t:pn=pn.next=t,pn}function cn(){if(Ft===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Ft.next;var n=pn===null?ct.memoizedState:pn.next;if(n!==null)pn=n,Ft=t;else{if(t===null)throw ct.alternate===null?Error(a(467)):Error(a(310));Ft=t,t={memoizedState:Ft.memoizedState,baseState:Ft.baseState,baseQueue:Ft.baseQueue,queue:Ft.queue,next:null},pn===null?ct.memoizedState=pn=t:pn=pn.next=t}return pn}function ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function To(t){var n=Eo;return Eo+=1,vr===null&&(vr=[]),t=Um(vr,t,n),n=ct,(pn===null?n.memoizedState:pn.next)===null&&(n=n.alternate,N.H=n===null||n.memoizedState===null?Eg:Uf),t}function Yl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return To(t);if(t.$$typeof===I)return Dn(t)}throw Error(a(438,String(t)))}function Mf(t){var n=null,s=ct.updateQueue;if(s!==null&&(n=s.memoCache),n==null){var o=ct.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),s===null&&(s=ql(),ct.updateQueue=s),s.memoCache=n,s=n.data[n.index],s===void 0)for(s=n.data[n.index]=Array(t),o=0;o<t;o++)s[o]=z;return n.index++,s}function pa(t,n){return typeof n=="function"?n(t):n}function Zl(t){var n=cn();return bf(n,Ft,t)}function bf(t,n,s){var o=t.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=s;var c=t.baseQueue,d=o.pending;if(d!==null){if(c!==null){var y=c.next;c.next=d.next,d.next=y}n.baseQueue=c=d,o.pending=null}if(d=t.baseState,c===null)t.memoizedState=d;else{n=c.next;var w=y=null,k=null,le=n,_e=!1;do{var Me=le.lane&-536870913;if(Me!==le.lane?(_t&Me)===Me:(ha&Me)===Me){var ce=le.revertLane;if(ce===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),Me===fr&&(_e=!0);else if((ha&ce)===ce){le=le.next,ce===fr&&(_e=!0);continue}else Me={lane:0,revertLane:le.revertLane,gesture:null,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null},k===null?(w=k=Me,y=d):k=k.next=Me,ct.lanes|=ce,Qa|=ce;Me=le.action,Fs&&s(d,Me),d=le.hasEagerState?le.eagerState:s(d,Me)}else ce={lane:Me,revertLane:le.revertLane,gesture:le.gesture,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null},k===null?(w=k=ce,y=d):k=k.next=ce,ct.lanes|=Me,Qa|=Me;le=le.next}while(le!==null&&le!==n);if(k===null?y=d:k.next=w,!ni(d,t.memoizedState)&&(mn=!0,_e&&(s=dr,s!==null)))throw s;t.memoizedState=d,t.baseState=y,t.baseQueue=k,o.lastRenderedState=d}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Ef(t){var n=cn(),s=n.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=t;var o=s.dispatch,c=s.pending,d=n.memoizedState;if(c!==null){s.pending=null;var y=c=c.next;do d=t(d,y.action),y=y.next;while(y!==c);ni(d,n.memoizedState)||(mn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),s.lastRenderedState=d}return[d,o]}function Wm(t,n,s){var o=ct,c=cn(),d=bt;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=n();var y=!ni((Ft||c).memoizedState,s);if(y&&(c.memoizedState=s,mn=!0),c=c.queue,wf(Ym.bind(null,o,c,t),[t]),c.getSnapshot!==n||y||pn!==null&&pn.memoizedState.tag&1){if(o.flags|=2048,_r(9,{destroy:void 0},qm.bind(null,o,c,s,n),null),Wt===null)throw Error(a(349));d||(ha&127)!==0||Xm(o,n,s)}return s}function Xm(t,n,s){t.flags|=16384,t={getSnapshot:n,value:s},n=ct.updateQueue,n===null?(n=ql(),ct.updateQueue=n,n.stores=[t]):(s=n.stores,s===null?n.stores=[t]:s.push(t))}function qm(t,n,s,o){n.value=s,n.getSnapshot=o,Zm(n)&&jm(t)}function Ym(t,n,s){return s(function(){Zm(n)&&jm(t)})}function Zm(t){var n=t.getSnapshot;t=t.value;try{var s=n();return!ni(t,s)}catch{return!0}}function jm(t){var n=Rs(t,2);n!==null&&$n(n,t,2)}function Tf(t){var n=Bn();if(typeof t=="function"){var s=t;if(t=s(),Fs){be(!0);try{s()}finally{be(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function Jm(t,n,s,o){return t.baseState=s,bf(t,Ft,typeof o=="function"?o:pa)}function iS(t,n,s,o,c){if(Kl(t))throw Error(a(485));if(t=n.action,t!==null){var d={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};N.T!==null?s(!0):d.isTransition=!1,o(d),s=n.pending,s===null?(d.next=n.pending=d,Km(n,d)):(d.next=s.next,n.pending=s.next=d)}}function Km(t,n){var s=n.action,o=n.payload,c=t.state;if(n.isTransition){var d=N.T,y={};N.T=y;try{var w=s(c,o),k=N.S;k!==null&&k(y,w),Qm(t,n,w)}catch(le){Af(t,n,le)}finally{d!==null&&y.types!==null&&(d.types=y.types),N.T=d}}else try{d=s(c,o),Qm(t,n,d)}catch(le){Af(t,n,le)}}function Qm(t,n,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(o){$m(t,n,o)},function(o){return Af(t,n,o)}):$m(t,n,s)}function $m(t,n,s){n.status="fulfilled",n.value=s,eg(n),t.state=s,n=t.pending,n!==null&&(s=n.next,s===n?t.pending=null:(s=s.next,n.next=s,Km(t,s)))}function Af(t,n,s){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=s,eg(n),n=n.next;while(n!==o)}t.action=null}function eg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function tg(t,n){return n}function ng(t,n){if(bt){var s=Wt.formState;if(s!==null){e:{var o=ct;if(bt){if(Yt){t:{for(var c=Yt,d=yi;c.nodeType!==8;){if(!d){c=null;break t}if(c=Mi(c.nextSibling),c===null){c=null;break t}}d=c.data,c=d==="F!"||d==="F"?c:null}if(c){Yt=Mi(c.nextSibling),o=c.data==="F!";break e}}Va(o)}o=!1}o&&(n=s[0])}}return s=Bn(),s.memoizedState=s.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tg,lastRenderedState:n},s.queue=o,s=Sg.bind(null,ct,o),o.dispatch=s,o=Tf(!1),d=Lf.bind(null,ct,!1,o.queue),o=Bn(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,s=iS.bind(null,ct,c,d,s),c.dispatch=s,o.memoizedState=t,[n,s,!1]}function ig(t){var n=cn();return ag(n,Ft,t)}function ag(t,n,s){if(n=bf(t,n,tg)[0],t=Zl(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=To(n)}catch(y){throw y===hr?Bl:y}else o=n;n=cn();var c=n.queue,d=c.dispatch;return s!==n.memoizedState&&(ct.flags|=2048,_r(9,{destroy:void 0},aS.bind(null,c,s),null)),[o,d,t]}function aS(t,n){t.action=n}function sg(t){var n=cn(),s=Ft;if(s!==null)return ag(n,s,t);cn(),n=n.memoizedState,s=cn();var o=s.queue.dispatch;return s.memoizedState=t,[n,o,!1]}function _r(t,n,s,o){return t={tag:t,create:s,deps:o,inst:n,next:null},n=ct.updateQueue,n===null&&(n=ql(),ct.updateQueue=n),s=n.lastEffect,s===null?n.lastEffect=t.next=t:(o=s.next,s.next=t,t.next=o,n.lastEffect=t),t}function rg(){return cn().memoizedState}function jl(t,n,s,o){var c=Bn();ct.flags|=t,c.memoizedState=_r(1|n,{destroy:void 0},s,o===void 0?null:o)}function Jl(t,n,s,o){var c=cn();o=o===void 0?null:o;var d=c.memoizedState.inst;Ft!==null&&o!==null&&vf(o,Ft.memoizedState.deps)?c.memoizedState=_r(n,d,s,o):(ct.flags|=t,c.memoizedState=_r(1|n,d,s,o))}function og(t,n){jl(8390656,8,t,n)}function wf(t,n){Jl(2048,8,t,n)}function sS(t){ct.flags|=4;var n=ct.updateQueue;if(n===null)n=ql(),ct.updateQueue=n,n.events=[t];else{var s=n.events;s===null?n.events=[t]:s.push(t)}}function lg(t){var n=cn().memoizedState;return sS({ref:n,nextImpl:t}),function(){if((Dt&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function ug(t,n){return Jl(4,2,t,n)}function cg(t,n){return Jl(4,4,t,n)}function fg(t,n){if(typeof n=="function"){t=t();var s=n(t);return function(){typeof s=="function"?s():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function dg(t,n,s){s=s!=null?s.concat([t]):null,Jl(4,4,fg.bind(null,n,t),s)}function Rf(){}function hg(t,n){var s=cn();n=n===void 0?null:n;var o=s.memoizedState;return n!==null&&vf(n,o[1])?o[0]:(s.memoizedState=[t,n],t)}function pg(t,n){var s=cn();n=n===void 0?null:n;var o=s.memoizedState;if(n!==null&&vf(n,o[1]))return o[0];if(o=t(),Fs){be(!0);try{t()}finally{be(!1)}}return s.memoizedState=[o,n],o}function Cf(t,n,s){return s===void 0||(ha&1073741824)!==0&&(_t&261930)===0?t.memoizedState=n:(t.memoizedState=s,t=m0(),ct.lanes|=t,Qa|=t,s)}function mg(t,n,s,o){return ni(s,n)?s:mr.current!==null?(t=Cf(t,s,o),ni(t,n)||(mn=!0),t):(ha&42)===0||(ha&1073741824)!==0&&(_t&261930)===0?(mn=!0,t.memoizedState=s):(t=m0(),ct.lanes|=t,Qa|=t,n)}function gg(t,n,s,o,c){var d=U.p;U.p=d!==0&&8>d?d:8;var y=N.T,w={};N.T=w,Lf(t,!1,n,s);try{var k=c(),le=N.S;if(le!==null&&le(w,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var _e=eS(k,o);Ao(t,n,_e,li(t))}else Ao(t,n,o,li(t))}catch(Me){Ao(t,n,{then:function(){},status:"rejected",reason:Me},li())}finally{U.p=d,y!==null&&w.types!==null&&(y.types=w.types),N.T=y}}function rS(){}function Df(t,n,s,o){if(t.tag!==5)throw Error(a(476));var c=vg(t).queue;gg(t,c,n,q,s===null?rS:function(){return _g(t),s(o)})}function vg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:q,baseState:q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:q},next:null};var s={};return n.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:s},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function _g(t){var n=vg(t);n.next===null&&(n=t.alternate.memoizedState),Ao(t,n.next.queue,{},li())}function Nf(){return Dn(Vo)}function xg(){return cn().memoizedState}function yg(){return cn().memoizedState}function oS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var s=li();t=qa(s);var o=Ya(n,t,s);o!==null&&($n(o,n,s),So(o,n,s)),n={cache:rf()},t.payload=n;return}n=n.return}}function lS(t,n,s){var o=li();s={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Kl(t)?Mg(n,s):(s=Zc(t,n,s,o),s!==null&&($n(s,t,o),bg(s,n,o)))}function Sg(t,n,s){var o=li();Ao(t,n,s,o)}function Ao(t,n,s,o){var c={lane:o,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(Kl(t))Mg(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var y=n.lastRenderedState,w=d(y,s);if(c.hasEagerState=!0,c.eagerState=w,ni(w,y))return Nl(t,n,c,0),Wt===null&&Dl(),!1}catch{}finally{}if(s=Zc(t,n,c,o),s!==null)return $n(s,t,o),bg(s,n,o),!0}return!1}function Lf(t,n,s,o){if(o={lane:2,revertLane:cd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Kl(t)){if(n)throw Error(a(479))}else n=Zc(t,s,o,2),n!==null&&$n(n,t,2)}function Kl(t){var n=t.alternate;return t===ct||n!==null&&n===ct}function Mg(t,n){gr=Wl=!0;var s=t.pending;s===null?n.next=n:(n.next=s.next,s.next=n),t.pending=n}function bg(t,n,s){if((s&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,s|=o,n.lanes=s,Ye(t,s)}}var wo={readContext:Dn,use:Yl,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn};wo.useEffectEvent=tn;var Eg={readContext:Dn,use:Yl,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Dn,useEffect:og,useImperativeHandle:function(t,n,s){s=s!=null?s.concat([t]):null,jl(4194308,4,fg.bind(null,n,t),s)},useLayoutEffect:function(t,n){return jl(4194308,4,t,n)},useInsertionEffect:function(t,n){jl(4,2,t,n)},useMemo:function(t,n){var s=Bn();n=n===void 0?null:n;var o=t();if(Fs){be(!0);try{t()}finally{be(!1)}}return s.memoizedState=[o,n],o},useReducer:function(t,n,s){var o=Bn();if(s!==void 0){var c=s(n);if(Fs){be(!0);try{s(n)}finally{be(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=lS.bind(null,ct,t),[o.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=Tf(t);var n=t.queue,s=Sg.bind(null,ct,n);return n.dispatch=s,[t.memoizedState,s]},useDebugValue:Rf,useDeferredValue:function(t,n){var s=Bn();return Cf(s,t,n)},useTransition:function(){var t=Tf(!1);return t=gg.bind(null,ct,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,s){var o=ct,c=Bn();if(bt){if(s===void 0)throw Error(a(407));s=s()}else{if(s=n(),Wt===null)throw Error(a(349));(_t&127)!==0||Xm(o,n,s)}c.memoizedState=s;var d={value:s,getSnapshot:n};return c.queue=d,og(Ym.bind(null,o,d,t),[t]),o.flags|=2048,_r(9,{destroy:void 0},qm.bind(null,o,d,s,n),null),s},useId:function(){var t=Bn(),n=Wt.identifierPrefix;if(bt){var s=ki,o=Gi;s=(o&~(1<<32-me(o)-1)).toString(32)+s,n="_"+n+"R_"+s,s=Xl++,0<s&&(n+="H"+s.toString(32)),n+="_"}else s=tS++,n="_"+n+"r_"+s.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Nf,useFormState:ng,useActionState:ng,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=s,n=Lf.bind(null,ct,!0,s),s.dispatch=n,[t,n]},useMemoCache:Mf,useCacheRefresh:function(){return Bn().memoizedState=oS.bind(null,ct)},useEffectEvent:function(t){var n=Bn(),s={impl:t};return n.memoizedState=s,function(){if((Dt&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},Uf={readContext:Dn,use:Yl,useCallback:hg,useContext:Dn,useEffect:wf,useImperativeHandle:dg,useInsertionEffect:ug,useLayoutEffect:cg,useMemo:pg,useReducer:Zl,useRef:rg,useState:function(){return Zl(pa)},useDebugValue:Rf,useDeferredValue:function(t,n){var s=cn();return mg(s,Ft.memoizedState,t,n)},useTransition:function(){var t=Zl(pa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:To(t),n]},useSyncExternalStore:Wm,useId:xg,useHostTransitionStatus:Nf,useFormState:ig,useActionState:ig,useOptimistic:function(t,n){var s=cn();return Jm(s,Ft,t,n)},useMemoCache:Mf,useCacheRefresh:yg};Uf.useEffectEvent=lg;var Tg={readContext:Dn,use:Yl,useCallback:hg,useContext:Dn,useEffect:wf,useImperativeHandle:dg,useInsertionEffect:ug,useLayoutEffect:cg,useMemo:pg,useReducer:Ef,useRef:rg,useState:function(){return Ef(pa)},useDebugValue:Rf,useDeferredValue:function(t,n){var s=cn();return Ft===null?Cf(s,t,n):mg(s,Ft.memoizedState,t,n)},useTransition:function(){var t=Ef(pa)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:To(t),n]},useSyncExternalStore:Wm,useId:xg,useHostTransitionStatus:Nf,useFormState:sg,useActionState:sg,useOptimistic:function(t,n){var s=cn();return Ft!==null?Jm(s,Ft,t,n):(s.baseState=t,[t,s.queue.dispatch])},useMemoCache:Mf,useCacheRefresh:yg};Tg.useEffectEvent=lg;function Of(t,n,s,o){n=t.memoizedState,s=s(o,n),s=s==null?n:v({},n,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Pf={enqueueSetState:function(t,n,s){t=t._reactInternals;var o=li(),c=qa(o);c.payload=n,s!=null&&(c.callback=s),n=Ya(t,c,o),n!==null&&($n(n,t,o),So(n,t,o))},enqueueReplaceState:function(t,n,s){t=t._reactInternals;var o=li(),c=qa(o);c.tag=1,c.payload=n,s!=null&&(c.callback=s),n=Ya(t,c,o),n!==null&&($n(n,t,o),So(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var s=li(),o=qa(s);o.tag=2,n!=null&&(o.callback=n),n=Ya(t,o,s),n!==null&&($n(n,t,s),So(n,t,s))}};function Ag(t,n,s,o,c,d,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,y):n.prototype&&n.prototype.isPureReactComponent?!ho(s,o)||!ho(c,d):!0}function wg(t,n,s,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,o),n.state!==t&&Pf.enqueueReplaceState(n,n.state,null)}function Bs(t,n){var s=n;if("ref"in n){s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}if(t=t.defaultProps){s===n&&(s=v({},s));for(var c in t)s[c]===void 0&&(s[c]=t[c])}return s}function Rg(t){Cl(t)}function Cg(t){console.error(t)}function Dg(t){Cl(t)}function Ql(t,n){try{var s=t.onUncaughtError;s(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Ng(t,n,s){try{var o=t.onCaughtError;o(s.value,{componentStack:s.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function If(t,n,s){return s=qa(s),s.tag=3,s.payload={element:null},s.callback=function(){Ql(t,n)},s}function Lg(t){return t=qa(t),t.tag=3,t}function Ug(t,n,s,o){var c=s.type.getDerivedStateFromError;if(typeof c=="function"){var d=o.value;t.payload=function(){return c(d)},t.callback=function(){Ng(n,s,o)}}var y=s.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Ng(n,s,o),typeof c!="function"&&($a===null?$a=new Set([this]):$a.add(this));var w=o.stack;this.componentDidCatch(o.value,{componentStack:w!==null?w:""})})}function uS(t,n,s,o,c){if(s.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=s.alternate,n!==null&&cr(n,s,c,!0),s=ai.current,s!==null){switch(s.tag){case 31:case 13:return Si===null?cu():s.alternate===null&&nn===0&&(nn=3),s.flags&=-257,s.flags|=65536,s.lanes=c,o===zl?s.flags|=16384:(n=s.updateQueue,n===null?s.updateQueue=new Set([o]):n.add(o),od(t,o,c)),!1;case 22:return s.flags|=65536,o===zl?s.flags|=16384:(n=s.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},s.updateQueue=n):(s=n.retryQueue,s===null?n.retryQueue=new Set([o]):s.add(o)),od(t,o,c)),!1}throw Error(a(435,s.tag))}return od(t,o,c),cu(),!1}if(bt)return n=ai.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==ef&&(t=Error(a(422),{cause:o}),go(vi(t,s)))):(o!==ef&&(n=Error(a(423),{cause:o}),go(vi(n,s))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=vi(o,s),c=If(t.stateNode,o,c),df(t,c),nn!==4&&(nn=2)),!1;var d=Error(a(520),{cause:o});if(d=vi(d,s),Po===null?Po=[d]:Po.push(d),nn!==4&&(nn=2),n===null)return!0;o=vi(o,s),s=n;do{switch(s.tag){case 3:return s.flags|=65536,t=c&-c,s.lanes|=t,t=If(s.stateNode,o,t),df(s,t),!1;case 1:if(n=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&($a===null||!$a.has(d))))return s.flags|=65536,c&=-c,s.lanes|=c,c=Lg(c),Ug(c,t,s,o),df(s,c),!1}s=s.return}while(s!==null);return!1}var Ff=Error(a(461)),mn=!1;function Nn(t,n,s,o){n.child=t===null?Fm(n,null,s,o):Is(n,t.child,s,o)}function Og(t,n,s,o,c){s=s.render;var d=n.ref;if("ref"in o){var y={};for(var w in o)w!=="ref"&&(y[w]=o[w])}else y=o;return Ls(n),o=_f(t,n,s,y,d,c),w=xf(),t!==null&&!mn?(yf(t,n,c),ma(t,n,c)):(bt&&w&&Qc(n),n.flags|=1,Nn(t,n,o,c),n.child)}function Pg(t,n,s,o,c){if(t===null){var d=s.type;return typeof d=="function"&&!jc(d)&&d.defaultProps===void 0&&s.compare===null?(n.tag=15,n.type=d,Ig(t,n,d,o,c)):(t=Ul(s.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Xf(t,c)){var y=d.memoizedProps;if(s=s.compare,s=s!==null?s:ho,s(y,o)&&t.ref===n.ref)return ma(t,n,c)}return n.flags|=1,t=ua(d,o),t.ref=n.ref,t.return=n,n.child=t}function Ig(t,n,s,o,c){if(t!==null){var d=t.memoizedProps;if(ho(d,o)&&t.ref===n.ref)if(mn=!1,n.pendingProps=o=d,Xf(t,c))(t.flags&131072)!==0&&(mn=!0);else return n.lanes=t.lanes,ma(t,n,c)}return Bf(t,n,s,o,c)}function Fg(t,n,s,o){var c=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|s:s,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~d}else o=0,n.child=null;return Bg(t,n,d,s,o)}if((s&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Fl(n,d!==null?d.cachePool:null),d!==null?Hm(n,d):pf(),Gm(n);else return o=n.lanes=536870912,Bg(t,n,d!==null?d.baseLanes|s:s,s,o)}else d!==null?(Fl(n,d.cachePool),Hm(n,d),ja(),n.memoizedState=null):(t!==null&&Fl(n,null),pf(),ja());return Nn(t,n,c,s),n.child}function Ro(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Bg(t,n,s,o,c){var d=lf();return d=d===null?null:{parent:hn._currentValue,pool:d},n.memoizedState={baseLanes:s,cachePool:d},t!==null&&Fl(n,null),pf(),Gm(n),t!==null&&cr(t,n,o,!0),n.childLanes=c,null}function $l(t,n){return n=tu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function zg(t,n,s){return Is(n,t.child,null,s),t=$l(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function cS(t,n,s){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(bt){if(o.mode==="hidden")return t=$l(n,o),n.lanes=536870912,Ro(null,t);if(gf(n),(t=Yt)?(t=K0(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:Gi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},s=Mm(t),s.return=n,n.child=s,Cn=n,Yt=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return $l(n,o)}var d=t.memoizedState;if(d!==null){var y=d.dehydrated;if(gf(n),c)if(n.flags&256)n.flags&=-257,n=zg(t,n,s);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(a(558));else if(mn||cr(t,n,s,!1),c=(s&t.childLanes)!==0,mn||c){if(o=Wt,o!==null&&(y=Be(o,s),y!==0&&y!==d.retryLane))throw d.retryLane=y,Rs(t,y),$n(o,t,y),Ff;cu(),n=zg(t,n,s)}else t=d.treeContext,Yt=Mi(y.nextSibling),Cn=n,bt=!0,ka=null,yi=!1,t!==null&&Tm(n,t),n=$l(n,o),n.flags|=4096;return n}return t=ua(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function eu(t,n){var s=n.ref;if(s===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(t===null||t.ref!==s)&&(n.flags|=4194816)}}function Bf(t,n,s,o,c){return Ls(n),s=_f(t,n,s,o,void 0,c),o=xf(),t!==null&&!mn?(yf(t,n,c),ma(t,n,c)):(bt&&o&&Qc(n),n.flags|=1,Nn(t,n,s,c),n.child)}function Hg(t,n,s,o,c,d){return Ls(n),n.updateQueue=null,s=Vm(n,o,s,c),km(t),o=xf(),t!==null&&!mn?(yf(t,n,d),ma(t,n,d)):(bt&&o&&Qc(n),n.flags|=1,Nn(t,n,s,d),n.child)}function Gg(t,n,s,o,c){if(Ls(n),n.stateNode===null){var d=rr,y=s.contextType;typeof y=="object"&&y!==null&&(d=Dn(y)),d=new s(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Pf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},cf(n),y=s.contextType,d.context=typeof y=="object"&&y!==null?Dn(y):rr,d.state=n.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(Of(n,s,y,o),d.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&Pf.enqueueReplaceState(d,d.state,null),bo(n,o,d,c),Mo(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var w=n.memoizedProps,k=Bs(s,w);d.props=k;var le=d.context,_e=s.contextType;y=rr,typeof _e=="object"&&_e!==null&&(y=Dn(_e));var Me=s.getDerivedStateFromProps;_e=typeof Me=="function"||typeof d.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,_e||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(w||le!==y)&&wg(n,d,o,y),Xa=!1;var ce=n.memoizedState;d.state=ce,bo(n,o,d,c),Mo(),le=n.memoizedState,w||ce!==le||Xa?(typeof Me=="function"&&(Of(n,s,Me,o),le=n.memoizedState),(k=Xa||Ag(n,s,k,o,ce,le,y))?(_e||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=le),d.props=o,d.state=le,d.context=y,o=k):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,ff(t,n),y=n.memoizedProps,_e=Bs(s,y),d.props=_e,Me=n.pendingProps,ce=d.context,le=s.contextType,k=rr,typeof le=="object"&&le!==null&&(k=Dn(le)),w=s.getDerivedStateFromProps,(le=typeof w=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==Me||ce!==k)&&wg(n,d,o,k),Xa=!1,ce=n.memoizedState,d.state=ce,bo(n,o,d,c),Mo();var he=n.memoizedState;y!==Me||ce!==he||Xa||t!==null&&t.dependencies!==null&&Pl(t.dependencies)?(typeof w=="function"&&(Of(n,s,w,o),he=n.memoizedState),(_e=Xa||Ag(n,s,_e,o,ce,he,k)||t!==null&&t.dependencies!==null&&Pl(t.dependencies))?(le||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,he,k),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,he,k)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&ce===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&ce===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=he),d.props=o,d.state=he,d.context=k,o=_e):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&ce===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&ce===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,eu(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,s=o&&typeof s.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=Is(n,t.child,null,c),n.child=Is(n,null,s,c)):Nn(t,n,s,c),n.memoizedState=d.state,t=n.child):t=ma(t,n,c),t}function kg(t,n,s,o){return Ds(),n.flags|=256,Nn(t,n,s,o),n.child}var zf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hf(t){return{baseLanes:t,cachePool:Nm()}}function Gf(t,n,s){return t=t!==null?t.childLanes&~s:0,n&&(t|=oi),t}function Vg(t,n,s){var o=n.pendingProps,c=!1,d=(n.flags&128)!==0,y;if((y=d)||(y=t!==null&&t.memoizedState===null?!1:(un.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(bt){if(c?Za(n):ja(),(t=Yt)?(t=K0(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:Gi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},s=Mm(t),s.return=n,n.child=s,Cn=n,Yt=null)):t=null,t===null)throw Va(n);return bd(t)?n.lanes=32:n.lanes=536870912,null}var w=o.children;return o=o.fallback,c?(ja(),c=n.mode,w=tu({mode:"hidden",children:w},c),o=Cs(o,c,s,null),w.return=n,o.return=n,w.sibling=o,n.child=w,o=n.child,o.memoizedState=Hf(s),o.childLanes=Gf(t,y,s),n.memoizedState=zf,Ro(null,o)):(Za(n),kf(n,w))}var k=t.memoizedState;if(k!==null&&(w=k.dehydrated,w!==null)){if(d)n.flags&256?(Za(n),n.flags&=-257,n=Vf(t,n,s)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,n=null):(ja(),w=o.fallback,c=n.mode,o=tu({mode:"visible",children:o.children},c),w=Cs(w,c,s,null),w.flags|=2,o.return=n,w.return=n,o.sibling=w,n.child=o,Is(n,t.child,null,s),o=n.child,o.memoizedState=Hf(s),o.childLanes=Gf(t,y,s),n.memoizedState=zf,n=Ro(null,o));else if(Za(n),bd(w)){if(y=w.nextSibling&&w.nextSibling.dataset,y)var le=y.dgst;y=le,o=Error(a(419)),o.stack="",o.digest=y,go({value:o,source:null,stack:null}),n=Vf(t,n,s)}else if(mn||cr(t,n,s,!1),y=(s&t.childLanes)!==0,mn||y){if(y=Wt,y!==null&&(o=Be(y,s),o!==0&&o!==k.retryLane))throw k.retryLane=o,Rs(t,o),$n(y,t,o),Ff;Md(w)||cu(),n=Vf(t,n,s)}else Md(w)?(n.flags|=192,n.child=t.child,n=null):(t=k.treeContext,Yt=Mi(w.nextSibling),Cn=n,bt=!0,ka=null,yi=!1,t!==null&&Tm(n,t),n=kf(n,o.children),n.flags|=4096);return n}return c?(ja(),w=o.fallback,c=n.mode,k=t.child,le=k.sibling,o=ua(k,{mode:"hidden",children:o.children}),o.subtreeFlags=k.subtreeFlags&65011712,le!==null?w=ua(le,w):(w=Cs(w,c,s,null),w.flags|=2),w.return=n,o.return=n,o.sibling=w,n.child=o,Ro(null,o),o=n.child,w=t.child.memoizedState,w===null?w=Hf(s):(c=w.cachePool,c!==null?(k=hn._currentValue,c=c.parent!==k?{parent:k,pool:k}:c):c=Nm(),w={baseLanes:w.baseLanes|s,cachePool:c}),o.memoizedState=w,o.childLanes=Gf(t,y,s),n.memoizedState=zf,Ro(t.child,o)):(Za(n),s=t.child,t=s.sibling,s=ua(s,{mode:"visible",children:o.children}),s.return=n,s.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=s,n.memoizedState=null,s)}function kf(t,n){return n=tu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function tu(t,n){return t=ii(22,t,null,n),t.lanes=0,t}function Vf(t,n,s){return Is(n,t.child,null,s),t=kf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Wg(t,n,s){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),af(t.return,n,s)}function Wf(t,n,s,o,c,d){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:s,tailMode:c,treeForkCount:d}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=s,y.tailMode=c,y.treeForkCount=d)}function Xg(t,n,s){var o=n.pendingProps,c=o.revealOrder,d=o.tail;o=o.children;var y=un.current,w=(y&2)!==0;if(w?(y=y&1|2,n.flags|=128):y&=1,xe(un,y),Nn(t,n,o,s),o=bt?mo:0,!w&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Wg(t,s,n);else if(t.tag===19)Wg(t,s,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"forwards":for(s=n.child,c=null;s!==null;)t=s.alternate,t!==null&&Vl(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=n.child,n.child=null):(c=s.sibling,s.sibling=null),Wf(n,!1,c,s,d,o);break;case"backwards":case"unstable_legacy-backwards":for(s=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Vl(t)===null){n.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Wf(n,!0,s,null,d,o);break;case"together":Wf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ma(t,n,s){if(t!==null&&(n.dependencies=t.dependencies),Qa|=n.lanes,(s&n.childLanes)===0)if(t!==null){if(cr(t,n,s,!1),(s&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(a(153));if(n.child!==null){for(t=n.child,s=ua(t,t.pendingProps),n.child=s,s.return=n;t.sibling!==null;)t=t.sibling,s=s.sibling=ua(t,t.pendingProps),s.return=n;s.sibling=null}return n.child}function Xf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Pl(t)))}function fS(t,n,s){switch(n.tag){case 3:Ce(n,n.stateNode.containerInfo),Wa(n,hn,t.memoizedState.cache),Ds();break;case 27:case 5:Xt(n);break;case 4:Ce(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,gf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Za(n),n.flags|=128,null):(s&n.child.childLanes)!==0?Vg(t,n,s):(Za(n),t=ma(t,n,s),t!==null?t.sibling:null);Za(n);break;case 19:var c=(t.flags&128)!==0;if(o=(s&n.childLanes)!==0,o||(cr(t,n,s,!1),o=(s&n.childLanes)!==0),c){if(o)return Xg(t,n,s);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),xe(un,un.current),o)break;return null;case 22:return n.lanes=0,Fg(t,n,s,n.pendingProps);case 24:Wa(n,hn,t.memoizedState.cache)}return ma(t,n,s)}function qg(t,n,s){if(t!==null)if(t.memoizedProps!==n.pendingProps)mn=!0;else{if(!Xf(t,s)&&(n.flags&128)===0)return mn=!1,fS(t,n,s);mn=(t.flags&131072)!==0}else mn=!1,bt&&(n.flags&1048576)!==0&&Em(n,mo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=Os(n.elementType),n.type=t,typeof t=="function")jc(t)?(o=Bs(t,o),n.tag=1,n=Gg(null,n,t,o,s)):(n.tag=0,n=Bf(null,n,t,o,s));else{if(t!=null){var c=t.$$typeof;if(c===O){n.tag=11,n=Og(null,n,t,o,s);break e}else if(c===x){n.tag=14,n=Pg(null,n,t,o,s);break e}}throw n=re(t)||t,Error(a(306,n,""))}}return n;case 0:return Bf(t,n,n.type,n.pendingProps,s);case 1:return o=n.type,c=Bs(o,n.pendingProps),Gg(t,n,o,c,s);case 3:e:{if(Ce(n,n.stateNode.containerInfo),t===null)throw Error(a(387));o=n.pendingProps;var d=n.memoizedState;c=d.element,ff(t,n),bo(n,o,null,s);var y=n.memoizedState;if(o=y.cache,Wa(n,hn,o),o!==d.cache&&sf(n,[hn],s,!0),Mo(),o=y.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=kg(t,n,o,s);break e}else if(o!==c){c=vi(Error(a(424)),n),go(c),n=kg(t,n,o,s);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Yt=Mi(t.firstChild),Cn=n,bt=!0,ka=null,yi=!0,s=Fm(n,null,o,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(Ds(),o===c){n=ma(t,n,s);break e}Nn(t,n,o,s)}n=n.child}return n;case 26:return eu(t,n),t===null?(s=iv(n.type,null,n.pendingProps,null))?n.memoizedState=s:bt||(s=n.type,t=n.pendingProps,o=vu(Ae.current).createElement(s),o[_n]=n,o[Rn]=t,Ln(o,s,t),ln(o),n.stateNode=o):n.memoizedState=iv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Xt(n),t===null&&bt&&(o=n.stateNode=ev(n.type,n.pendingProps,Ae.current),Cn=n,yi=!0,c=Yt,is(n.type)?(Ed=c,Yt=Mi(o.firstChild)):Yt=c),Nn(t,n,n.pendingProps.children,s),eu(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&bt&&((c=o=Yt)&&(o=GS(o,n.type,n.pendingProps,yi),o!==null?(n.stateNode=o,Cn=n,Yt=Mi(o.firstChild),yi=!1,c=!0):c=!1),c||Va(n)),Xt(n),c=n.type,d=n.pendingProps,y=t!==null?t.memoizedProps:null,o=d.children,xd(c,d)?o=null:y!==null&&xd(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=_f(t,n,nS,null,null,s),Vo._currentValue=c),eu(t,n),Nn(t,n,o,s),n.child;case 6:return t===null&&bt&&((t=s=Yt)&&(s=kS(s,n.pendingProps,yi),s!==null?(n.stateNode=s,Cn=n,Yt=null,t=!0):t=!1),t||Va(n)),null;case 13:return Vg(t,n,s);case 4:return Ce(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Is(n,null,o,s):Nn(t,n,o,s),n.child;case 11:return Og(t,n,n.type,n.pendingProps,s);case 7:return Nn(t,n,n.pendingProps,s),n.child;case 8:return Nn(t,n,n.pendingProps.children,s),n.child;case 12:return Nn(t,n,n.pendingProps.children,s),n.child;case 10:return o=n.pendingProps,Wa(n,n.type,o.value),Nn(t,n,o.children,s),n.child;case 9:return c=n.type._context,o=n.pendingProps.children,Ls(n),c=Dn(c),o=o(c),n.flags|=1,Nn(t,n,o,s),n.child;case 14:return Pg(t,n,n.type,n.pendingProps,s);case 15:return Ig(t,n,n.type,n.pendingProps,s);case 19:return Xg(t,n,s);case 31:return cS(t,n,s);case 22:return Fg(t,n,s,n.pendingProps);case 24:return Ls(n),o=Dn(hn),t===null?(c=lf(),c===null&&(c=Wt,d=rf(),c.pooledCache=d,d.refCount++,d!==null&&(c.pooledCacheLanes|=s),c=d),n.memoizedState={parent:o,cache:c},cf(n),Wa(n,hn,c)):((t.lanes&s)!==0&&(ff(t,n),bo(n,null,null,s),Mo()),c=t.memoizedState,d=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Wa(n,hn,o)):(o=d.cache,Wa(n,hn,o),o!==c.cache&&sf(n,[hn],s,!0))),Nn(t,n,n.pendingProps.children,s),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function ga(t){t.flags|=4}function qf(t,n,s,o,c){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(x0())t.flags|=8192;else throw Ps=zl,uf}else t.flags&=-16777217}function Yg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!lv(n))if(x0())t.flags|=8192;else throw Ps=zl,uf}function nu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ie():536870912,t.lanes|=n,Mr|=n)}function Co(t,n){if(!bt)switch(t.tailMode){case"hidden":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var o=null;s!==null;)s.alternate!==null&&(o=s),s=s.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Zt(t){var n=t.alternate!==null&&t.alternate.child===t.child,s=0,o=0;if(n)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,o|=c.subtreeFlags&65011712,o|=c.flags&65011712,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=s,n}function dS(t,n,s){var o=n.pendingProps;switch($c(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Zt(n),null;case 1:return Zt(n),null;case 3:return s=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),da(hn),We(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(ur(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,tf())),Zt(n),null;case 26:var c=n.type,d=n.memoizedState;return t===null?(ga(n),d!==null?(Zt(n),Yg(n,d)):(Zt(n),qf(n,c,null,o,s))):d?d!==t.memoizedState?(ga(n),Zt(n),Yg(n,d)):(Zt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&ga(n),Zt(n),qf(n,c,t,o,s)),null;case 27:if($e(n),s=Ae.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ga(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return Zt(n),null}t=J.current,ur(n)?Am(n):(t=ev(c,o,s),n.stateNode=t,ga(n))}return Zt(n),null;case 5:if($e(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ga(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return Zt(n),null}if(d=J.current,ur(n))Am(n);else{var y=vu(Ae.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?y.createElement(c,{is:o.is}):y.createElement(c)}}d[_n]=n,d[Rn]=o;e:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break e;for(;y.sibling===null;){if(y.return===null||y.return===n)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=d;e:switch(Ln(d,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&ga(n)}}return Zt(n),qf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,s),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&ga(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(a(166));if(t=Ae.current,ur(n)){if(t=n.stateNode,s=n.memoizedProps,o=null,c=Cn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[_n]=n,t=!!(t.nodeValue===s||o!==null&&o.suppressHydrationWarning===!0||V0(t.nodeValue,s)),t||Va(n,!0)}else t=vu(t).createTextNode(o),t[_n]=n,n.stateNode=t}return Zt(n),null;case 31:if(s=n.memoizedState,t===null||t.memoizedState!==null){if(o=ur(n),s!==null){if(t===null){if(!o)throw Error(a(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[_n]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Zt(n),t=!1}else s=tf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(a(558))}return Zt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=ur(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(a(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(a(317));c[_n]=n}else Ds(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Zt(n),c=!1}else c=tf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=s,n):(s=o!==null,t=t!==null&&t.memoizedState!==null,s&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==c&&(o.flags|=2048)),s!==t&&s&&(n.child.flags|=8192),nu(n,n.updateQueue),Zt(n),null);case 4:return We(),t===null&&pd(n.stateNode.containerInfo),Zt(n),null;case 10:return da(n.type),Zt(n),null;case 19:if(ee(un),o=n.memoizedState,o===null)return Zt(n),null;if(c=(n.flags&128)!==0,d=o.rendering,d===null)if(c)Co(o,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Vl(t),d!==null){for(n.flags|=128,Co(o,!1),t=d.updateQueue,n.updateQueue=t,nu(n,t),n.subtreeFlags=0,t=s,s=n.child;s!==null;)Sm(s,t),s=s.sibling;return xe(un,un.current&1|2),bt&&ca(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Y()>ou&&(n.flags|=128,c=!0,Co(o,!1),n.lanes=4194304)}else{if(!c)if(t=Vl(d),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,nu(n,t),Co(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!bt)return Zt(n),null}else 2*Y()-o.renderingStartTime>ou&&s!==536870912&&(n.flags|=128,c=!0,Co(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Y(),t.sibling=null,s=un.current,xe(un,c?s&1|2:s&1),bt&&ca(n,o.treeForkCount),t):(Zt(n),null);case 22:case 23:return si(n),mf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(s&536870912)!==0&&(n.flags&128)===0&&(Zt(n),n.subtreeFlags&6&&(n.flags|=8192)):Zt(n),s=n.updateQueue,s!==null&&nu(n,s.retryQueue),s=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==s&&(n.flags|=2048),t!==null&&ee(Us),null;case 24:return s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),da(hn),Zt(n),null;case 25:return null;case 30:return null}throw Error(a(156,n.tag))}function hS(t,n){switch($c(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(hn),We(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return $e(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(a(340));Ds()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(a(340));Ds()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ee(un),null;case 4:return We(),null;case 10:return da(n.type),null;case 22:case 23:return si(n),mf(),t!==null&&ee(Us),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(hn),null;case 25:return null;default:return null}}function Zg(t,n){switch($c(n),n.tag){case 3:da(hn),We();break;case 26:case 27:case 5:$e(n);break;case 4:We();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:ee(un);break;case 10:da(n.type);break;case 22:case 23:si(n),mf(),t!==null&&ee(Us);break;case 24:da(hn)}}function Do(t,n){try{var s=n.updateQueue,o=s!==null?s.lastEffect:null;if(o!==null){var c=o.next;s=c;do{if((s.tag&t)===t){o=void 0;var d=s.create,y=s.inst;o=d(),y.destroy=o}s=s.next}while(s!==c)}}catch(w){Pt(n,n.return,w)}}function Ja(t,n,s){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var d=c.next;o=d;do{if((o.tag&t)===t){var y=o.inst,w=y.destroy;if(w!==void 0){y.destroy=void 0,c=n;var k=s,le=w;try{le()}catch(_e){Pt(c,k,_e)}}}o=o.next}while(o!==d)}}catch(_e){Pt(n,n.return,_e)}}function jg(t){var n=t.updateQueue;if(n!==null){var s=t.stateNode;try{zm(n,s)}catch(o){Pt(t,t.return,o)}}}function Jg(t,n,s){s.props=Bs(t.type,t.memoizedProps),s.state=t.memoizedState;try{s.componentWillUnmount()}catch(o){Pt(t,n,o)}}function No(t,n){try{var s=t.ref;if(s!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof s=="function"?t.refCleanup=s(o):s.current=o}}catch(c){Pt(t,n,c)}}function Vi(t,n){var s=t.ref,o=t.refCleanup;if(s!==null)if(typeof o=="function")try{o()}catch(c){Pt(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(c){Pt(t,n,c)}else s.current=null}function Kg(t){var n=t.type,s=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":s.autoFocus&&o.focus();break e;case"img":s.src?o.src=s.src:s.srcSet&&(o.srcset=s.srcSet)}}catch(c){Pt(t,t.return,c)}}function Yf(t,n,s){try{var o=t.stateNode;PS(o,t.type,s,n),o[Rn]=n}catch(c){Pt(t,t.return,c)}}function Qg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&is(t.type)||t.tag===4}function Zf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Qg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&is(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function jf(t,n,s){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(t,n):(n=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,n.appendChild(t),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Mt));else if(o!==4&&(o===27&&is(t.type)&&(s=t.stateNode,n=null),t=t.child,t!==null))for(jf(t,n,s),t=t.sibling;t!==null;)jf(t,n,s),t=t.sibling}function iu(t,n,s){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?s.insertBefore(t,n):s.appendChild(t);else if(o!==4&&(o===27&&is(t.type)&&(s=t.stateNode),t=t.child,t!==null))for(iu(t,n,s),t=t.sibling;t!==null;)iu(t,n,s),t=t.sibling}function $g(t){var n=t.stateNode,s=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,o,s),n[_n]=t,n[Rn]=s}catch(d){Pt(t,t.return,d)}}var va=!1,gn=!1,Jf=!1,e0=typeof WeakSet=="function"?WeakSet:Set,En=null;function pS(t,n){if(t=t.containerInfo,vd=Eu,t=dm(t),kc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var o=s.getSelection&&s.getSelection();if(o&&o.rangeCount!==0){s=o.anchorNode;var c=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var y=0,w=-1,k=-1,le=0,_e=0,Me=t,ce=null;t:for(;;){for(var he;Me!==s||c!==0&&Me.nodeType!==3||(w=y+c),Me!==d||o!==0&&Me.nodeType!==3||(k=y+o),Me.nodeType===3&&(y+=Me.nodeValue.length),(he=Me.firstChild)!==null;)ce=Me,Me=he;for(;;){if(Me===t)break t;if(ce===s&&++le===c&&(w=y),ce===d&&++_e===o&&(k=y),(he=Me.nextSibling)!==null)break;Me=ce,ce=Me.parentNode}Me=he}s=w===-1||k===-1?null:{start:w,end:k}}else s=null}s=s||{start:0,end:0}}else s=null;for(_d={focusedElem:t,selectionRange:s},Eu=!1,En=n;En!==null;)if(n=En,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,En=t;else for(;En!==null;){switch(n=En,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(s=0;s<t.length;s++)c=t[s],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,s=n,c=d.memoizedProps,d=d.memoizedState,o=s.stateNode;try{var qe=Bs(s.type,c);t=o.getSnapshotBeforeUpdate(qe,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(nt){Pt(s,s.return,nt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,s=t.nodeType,s===9)Sd(t);else if(s===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Sd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=n.sibling,t!==null){t.return=n.return,En=t;break}En=n.return}}function t0(t,n,s){var o=s.flags;switch(s.tag){case 0:case 11:case 15:xa(t,s),o&4&&Do(5,s);break;case 1:if(xa(t,s),o&4)if(t=s.stateNode,n===null)try{t.componentDidMount()}catch(y){Pt(s,s.return,y)}else{var c=Bs(s.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){Pt(s,s.return,y)}}o&64&&jg(s),o&512&&No(s,s.return);break;case 3:if(xa(t,s),o&64&&(t=s.updateQueue,t!==null)){if(n=null,s.child!==null)switch(s.child.tag){case 27:case 5:n=s.child.stateNode;break;case 1:n=s.child.stateNode}try{zm(t,n)}catch(y){Pt(s,s.return,y)}}break;case 27:n===null&&o&4&&$g(s);case 26:case 5:xa(t,s),n===null&&o&4&&Kg(s),o&512&&No(s,s.return);break;case 12:xa(t,s);break;case 31:xa(t,s),o&4&&a0(t,s);break;case 13:xa(t,s),o&4&&s0(t,s),o&64&&(t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(s=bS.bind(null,s),VS(t,s))));break;case 22:if(o=s.memoizedState!==null||va,!o){n=n!==null&&n.memoizedState!==null||gn,c=va;var d=gn;va=o,(gn=n)&&!d?ya(t,s,(s.subtreeFlags&8772)!==0):xa(t,s),va=c,gn=d}break;case 30:break;default:xa(t,s)}}function n0(t){var n=t.alternate;n!==null&&(t.alternate=null,n0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&er(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Kt=null,jn=!1;function _a(t,n,s){for(s=s.child;s!==null;)i0(t,n,s),s=s.sibling}function i0(t,n,s){if(ne&&typeof ne.onCommitFiberUnmount=="function")try{ne.onCommitFiberUnmount(T,s)}catch{}switch(s.tag){case 26:gn||Vi(s,n),_a(t,n,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:gn||Vi(s,n);var o=Kt,c=jn;is(s.type)&&(Kt=s.stateNode,jn=!1),_a(t,n,s),Ho(s.stateNode),Kt=o,jn=c;break;case 5:gn||Vi(s,n);case 6:if(o=Kt,c=jn,Kt=null,_a(t,n,s),Kt=o,jn=c,Kt!==null)if(jn)try{(Kt.nodeType===9?Kt.body:Kt.nodeName==="HTML"?Kt.ownerDocument.body:Kt).removeChild(s.stateNode)}catch(d){Pt(s,n,d)}else try{Kt.removeChild(s.stateNode)}catch(d){Pt(s,n,d)}break;case 18:Kt!==null&&(jn?(t=Kt,j0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,s.stateNode),Dr(t)):j0(Kt,s.stateNode));break;case 4:o=Kt,c=jn,Kt=s.stateNode.containerInfo,jn=!0,_a(t,n,s),Kt=o,jn=c;break;case 0:case 11:case 14:case 15:Ja(2,s,n),gn||Ja(4,s,n),_a(t,n,s);break;case 1:gn||(Vi(s,n),o=s.stateNode,typeof o.componentWillUnmount=="function"&&Jg(s,n,o)),_a(t,n,s);break;case 21:_a(t,n,s);break;case 22:gn=(o=gn)||s.memoizedState!==null,_a(t,n,s),gn=o;break;default:_a(t,n,s)}}function a0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Dr(t)}catch(s){Pt(n,n.return,s)}}}function s0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Dr(t)}catch(s){Pt(n,n.return,s)}}function mS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new e0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new e0),n;default:throw Error(a(435,t.tag))}}function au(t,n){var s=mS(t);n.forEach(function(o){if(!s.has(o)){s.add(o);var c=ES.bind(null,t,o);o.then(c,c)}})}function Jn(t,n){var s=n.deletions;if(s!==null)for(var o=0;o<s.length;o++){var c=s[o],d=t,y=n,w=y;e:for(;w!==null;){switch(w.tag){case 27:if(is(w.type)){Kt=w.stateNode,jn=!1;break e}break;case 5:Kt=w.stateNode,jn=!1;break e;case 3:case 4:Kt=w.stateNode.containerInfo,jn=!0;break e}w=w.return}if(Kt===null)throw Error(a(160));i0(d,y,c),Kt=null,jn=!1,d=c.alternate,d!==null&&(d.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)r0(n,t),n=n.sibling}var Ni=null;function r0(t,n){var s=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Jn(n,t),Kn(t),o&4&&(Ja(3,t,t.return),Do(3,t),Ja(5,t,t.return));break;case 1:Jn(n,t),Kn(t),o&512&&(gn||s===null||Vi(s,s.return)),o&64&&va&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(s=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=s===null?o:s.concat(o))));break;case 26:var c=Ni;if(Jn(n,t),Kn(t),o&512&&(gn||s===null||Vi(s,s.return)),o&4){var d=s!==null?s.memoizedState:null;if(o=t.memoizedState,s===null)if(o===null)if(t.stateNode===null){e:{o=t.type,s=t.memoizedProps,c=c.ownerDocument||c;t:switch(o){case"title":d=c.getElementsByTagName("title")[0],(!d||d[Hi]||d[_n]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=c.createElement(o),c.head.insertBefore(d,c.querySelector("head > title"))),Ln(d,o,s),d[_n]=t,ln(d),o=d;break e;case"link":var y=rv("link","href",c).get(o+(s.href||""));if(y){for(var w=0;w<y.length;w++)if(d=y[w],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){y.splice(w,1);break t}}d=c.createElement(o),Ln(d,o,s),c.head.appendChild(d);break;case"meta":if(y=rv("meta","content",c).get(o+(s.content||""))){for(w=0;w<y.length;w++)if(d=y[w],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){y.splice(w,1);break t}}d=c.createElement(o),Ln(d,o,s),c.head.appendChild(d);break;default:throw Error(a(468,o))}d[_n]=t,ln(d),o=d}t.stateNode=o}else ov(c,t.type,t.stateNode);else t.stateNode=sv(c,o,t.memoizedProps);else d!==o?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,o===null?ov(c,t.type,t.stateNode):sv(c,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Yf(t,t.memoizedProps,s.memoizedProps)}break;case 27:Jn(n,t),Kn(t),o&512&&(gn||s===null||Vi(s,s.return)),s!==null&&o&4&&Yf(t,t.memoizedProps,s.memoizedProps);break;case 5:if(Jn(n,t),Kn(t),o&512&&(gn||s===null||Vi(s,s.return)),t.flags&32){c=t.stateNode;try{qn(c,"")}catch(qe){Pt(t,t.return,qe)}}o&4&&t.stateNode!=null&&(c=t.memoizedProps,Yf(t,c,s!==null?s.memoizedProps:c)),o&1024&&(Jf=!0);break;case 6:if(Jn(n,t),Kn(t),o&4){if(t.stateNode===null)throw Error(a(162));o=t.memoizedProps,s=t.stateNode;try{s.nodeValue=o}catch(qe){Pt(t,t.return,qe)}}break;case 3:if(yu=null,c=Ni,Ni=_u(n.containerInfo),Jn(n,t),Ni=c,Kn(t),o&4&&s!==null&&s.memoizedState.isDehydrated)try{Dr(n.containerInfo)}catch(qe){Pt(t,t.return,qe)}Jf&&(Jf=!1,o0(t));break;case 4:o=Ni,Ni=_u(t.stateNode.containerInfo),Jn(n,t),Kn(t),Ni=o;break;case 12:Jn(n,t),Kn(t);break;case 31:Jn(n,t),Kn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,au(t,o)));break;case 13:Jn(n,t),Kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(ru=Y()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,au(t,o)));break;case 22:c=t.memoizedState!==null;var k=s!==null&&s.memoizedState!==null,le=va,_e=gn;if(va=le||c,gn=_e||k,Jn(n,t),gn=_e,va=le,Kn(t),o&8192)e:for(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(s===null||k||va||gn||zs(t)),s=null,n=t;;){if(n.tag===5||n.tag===26){if(s===null){k=s=n;try{if(d=k.stateNode,c)y=d.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{w=k.stateNode;var Me=k.memoizedProps.style,ce=Me!=null&&Me.hasOwnProperty("display")?Me.display:null;w.style.display=ce==null||typeof ce=="boolean"?"":(""+ce).trim()}}catch(qe){Pt(k,k.return,qe)}}}else if(n.tag===6){if(s===null){k=n;try{k.stateNode.nodeValue=c?"":k.memoizedProps}catch(qe){Pt(k,k.return,qe)}}}else if(n.tag===18){if(s===null){k=n;try{var he=k.stateNode;c?J0(he,!0):J0(k.stateNode,!1)}catch(qe){Pt(k,k.return,qe)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;s===n&&(s=null),n=n.return}s===n&&(s=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(s=o.retryQueue,s!==null&&(o.retryQueue=null,au(t,s))));break;case 19:Jn(n,t),Kn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,au(t,o)));break;case 30:break;case 21:break;default:Jn(n,t),Kn(t)}}function Kn(t){var n=t.flags;if(n&2){try{for(var s,o=t.return;o!==null;){if(Qg(o)){s=o;break}o=o.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var c=s.stateNode,d=Zf(t);iu(t,d,c);break;case 5:var y=s.stateNode;s.flags&32&&(qn(y,""),s.flags&=-33);var w=Zf(t);iu(t,w,y);break;case 3:case 4:var k=s.stateNode.containerInfo,le=Zf(t);jf(t,le,k);break;default:throw Error(a(161))}}catch(_e){Pt(t,t.return,_e)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function o0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;o0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function xa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)t0(t,n.alternate,n),n=n.sibling}function zs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ja(4,n,n.return),zs(n);break;case 1:Vi(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&Jg(n,n.return,s),zs(n);break;case 27:Ho(n.stateNode);case 26:case 5:Vi(n,n.return),zs(n);break;case 22:n.memoizedState===null&&zs(n);break;case 30:zs(n);break;default:zs(n)}t=t.sibling}}function ya(t,n,s){for(s=s&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,c=t,d=n,y=d.flags;switch(d.tag){case 0:case 11:case 15:ya(c,d,s),Do(4,d);break;case 1:if(ya(c,d,s),o=d,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(le){Pt(o,o.return,le)}if(o=d,c=o.updateQueue,c!==null){var w=o.stateNode;try{var k=c.shared.hiddenCallbacks;if(k!==null)for(c.shared.hiddenCallbacks=null,c=0;c<k.length;c++)Bm(k[c],w)}catch(le){Pt(o,o.return,le)}}s&&y&64&&jg(d),No(d,d.return);break;case 27:$g(d);case 26:case 5:ya(c,d,s),s&&o===null&&y&4&&Kg(d),No(d,d.return);break;case 12:ya(c,d,s);break;case 31:ya(c,d,s),s&&y&4&&a0(c,d);break;case 13:ya(c,d,s),s&&y&4&&s0(c,d);break;case 22:d.memoizedState===null&&ya(c,d,s),No(d,d.return);break;case 30:break;default:ya(c,d,s)}n=n.sibling}}function Kf(t,n){var s=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==s&&(t!=null&&t.refCount++,s!=null&&vo(s))}function Qf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&vo(t))}function Li(t,n,s,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)l0(t,n,s,o),n=n.sibling}function l0(t,n,s,o){var c=n.flags;switch(n.tag){case 0:case 11:case 15:Li(t,n,s,o),c&2048&&Do(9,n);break;case 1:Li(t,n,s,o);break;case 3:Li(t,n,s,o),c&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&vo(t)));break;case 12:if(c&2048){Li(t,n,s,o),t=n.stateNode;try{var d=n.memoizedProps,y=d.id,w=d.onPostCommit;typeof w=="function"&&w(y,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(k){Pt(n,n.return,k)}}else Li(t,n,s,o);break;case 31:Li(t,n,s,o);break;case 13:Li(t,n,s,o);break;case 23:break;case 22:d=n.stateNode,y=n.alternate,n.memoizedState!==null?d._visibility&2?Li(t,n,s,o):Lo(t,n):d._visibility&2?Li(t,n,s,o):(d._visibility|=2,xr(t,n,s,o,(n.subtreeFlags&10256)!==0||!1)),c&2048&&Kf(y,n);break;case 24:Li(t,n,s,o),c&2048&&Qf(n.alternate,n);break;default:Li(t,n,s,o)}}function xr(t,n,s,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,y=n,w=s,k=o,le=y.flags;switch(y.tag){case 0:case 11:case 15:xr(d,y,w,k,c),Do(8,y);break;case 23:break;case 22:var _e=y.stateNode;y.memoizedState!==null?_e._visibility&2?xr(d,y,w,k,c):Lo(d,y):(_e._visibility|=2,xr(d,y,w,k,c)),c&&le&2048&&Kf(y.alternate,y);break;case 24:xr(d,y,w,k,c),c&&le&2048&&Qf(y.alternate,y);break;default:xr(d,y,w,k,c)}n=n.sibling}}function Lo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var s=t,o=n,c=o.flags;switch(o.tag){case 22:Lo(s,o),c&2048&&Kf(o.alternate,o);break;case 24:Lo(s,o),c&2048&&Qf(o.alternate,o);break;default:Lo(s,o)}n=n.sibling}}var Uo=8192;function yr(t,n,s){if(t.subtreeFlags&Uo)for(t=t.child;t!==null;)u0(t,n,s),t=t.sibling}function u0(t,n,s){switch(t.tag){case 26:yr(t,n,s),t.flags&Uo&&t.memoizedState!==null&&tM(s,Ni,t.memoizedState,t.memoizedProps);break;case 5:yr(t,n,s);break;case 3:case 4:var o=Ni;Ni=_u(t.stateNode.containerInfo),yr(t,n,s),Ni=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Uo,Uo=16777216,yr(t,n,s),Uo=o):yr(t,n,s));break;default:yr(t,n,s)}}function c0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Oo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];En=o,d0(o,t)}c0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)f0(t),t=t.sibling}function f0(t){switch(t.tag){case 0:case 11:case 15:Oo(t),t.flags&2048&&Ja(9,t,t.return);break;case 3:Oo(t);break;case 12:Oo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,su(t)):Oo(t);break;default:Oo(t)}}function su(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var o=n[s];En=o,d0(o,t)}c0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ja(8,n,n.return),su(n);break;case 22:s=n.stateNode,s._visibility&2&&(s._visibility&=-3,su(n));break;default:su(n)}t=t.sibling}}function d0(t,n){for(;En!==null;){var s=En;switch(s.tag){case 0:case 11:case 15:Ja(8,s,n);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var o=s.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:vo(s.memoizedState.cache)}if(o=s.child,o!==null)o.return=s,En=o;else e:for(s=t;En!==null;){o=En;var c=o.sibling,d=o.return;if(n0(o),o===s){En=null;break e}if(c!==null){c.return=d,En=c;break e}En=d}}}var gS={getCacheForType:function(t){var n=Dn(hn),s=n.data.get(t);return s===void 0&&(s=t(),n.data.set(t,s)),s},cacheSignal:function(){return Dn(hn).controller.signal}},vS=typeof WeakMap=="function"?WeakMap:Map,Dt=0,Wt=null,gt=null,_t=0,Ot=0,ri=null,Ka=!1,Sr=!1,$f=!1,Sa=0,nn=0,Qa=0,Hs=0,ed=0,oi=0,Mr=0,Po=null,Qn=null,td=!1,ru=0,h0=0,ou=1/0,lu=null,$a=null,xn=0,es=null,br=null,Ma=0,nd=0,id=null,p0=null,Io=0,ad=null;function li(){return(Dt&2)!==0&&_t!==0?_t&-_t:N.T!==null?cd():Xn()}function m0(){if(oi===0)if((_t&536870912)===0||bt){var t=De;De<<=1,(De&3932160)===0&&(De=262144),oi=t}else oi=536870912;return t=ai.current,t!==null&&(t.flags|=32),oi}function $n(t,n,s){(t===Wt&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)&&(Er(t,0),ts(t,_t,oi,!1)),Ke(t,s),((Dt&2)===0||t!==Wt)&&(t===Wt&&((Dt&2)===0&&(Hs|=s),nn===4&&ts(t,_t,oi,!1)),Wi(t))}function g0(t,n,s){if((Dt&6)!==0)throw Error(a(327));var o=!s&&(n&127)===0&&(n&t.expiredLanes)===0||Ee(t,n),c=o?yS(t,n):rd(t,n,!0),d=o;do{if(c===0){Sr&&!o&&ts(t,n,0,!1);break}else{if(s=t.current.alternate,d&&!_S(s)){c=rd(t,n,!1),d=!1;continue}if(c===2){if(d=n,t.errorRecoveryDisabledLanes&d)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;e:{var w=t;c=Po;var k=w.current.memoizedState.isDehydrated;if(k&&(Er(w,y).flags|=256),y=rd(w,y,!1),y!==2){if($f&&!k){w.errorRecoveryDisabledLanes|=d,Hs|=d,c=4;break e}d=Qn,Qn=c,d!==null&&(Qn===null?Qn=d:Qn.push.apply(Qn,d))}c=y}if(d=!1,c!==2)continue}}if(c===1){Er(t,0),ts(t,n,0,!0);break}e:{switch(o=t,d=c,d){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n)break;case 6:ts(o,n,oi,!Ka);break e;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(c=ru+300-Y(),10<c)){if(ts(o,n,oi,!Ka),pe(o,0,!0)!==0)break e;Ma=n,o.timeoutHandle=Y0(v0.bind(null,o,s,Qn,lu,td,n,oi,Hs,Mr,Ka,d,"Throttled",-0,0),c);break e}v0(o,s,Qn,lu,td,n,oi,Hs,Mr,Ka,d,null,-0,0)}}break}while(!0);Wi(t)}function v0(t,n,s,o,c,d,y,w,k,le,_e,Me,ce,he){if(t.timeoutHandle=-1,Me=n.subtreeFlags,Me&8192||(Me&16785408)===16785408){Me={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Mt},u0(n,d,Me);var qe=(d&62914560)===d?ru-Y():(d&4194048)===d?h0-Y():0;if(qe=nM(Me,qe),qe!==null){Ma=d,t.cancelPendingCommit=qe(T0.bind(null,t,n,d,s,o,c,y,w,k,_e,Me,null,ce,he)),ts(t,d,y,!le);return}}T0(t,n,d,s,o,c,y,w,k)}function _S(t){for(var n=t;;){var s=n.tag;if((s===0||s===11||s===15)&&n.flags&16384&&(s=n.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var o=0;o<s.length;o++){var c=s[o],d=c.getSnapshot;c=c.value;try{if(!ni(d(),c))return!1}catch{return!1}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ts(t,n,s,o){n&=~ed,n&=~Hs,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var d=31-me(c),y=1<<d;o[d]=-1,c&=~y}s!==0&&ot(t,s,n)}function uu(){return(Dt&6)===0?(Fo(0),!1):!0}function sd(){if(gt!==null){if(Ot===0)var t=gt.return;else t=gt,fa=Ns=null,Sf(t),pr=null,xo=0,t=gt;for(;t!==null;)Zg(t.alternate,t),t=t.return;gt=null}}function Er(t,n){var s=t.timeoutHandle;s!==-1&&(t.timeoutHandle=-1,BS(s)),s=t.cancelPendingCommit,s!==null&&(t.cancelPendingCommit=null,s()),Ma=0,sd(),Wt=t,gt=s=ua(t.current,null),_t=n,Ot=0,ri=null,Ka=!1,Sr=Ee(t,n),$f=!1,Mr=oi=ed=Hs=Qa=nn=0,Qn=Po=null,td=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var c=31-me(o),d=1<<c;n|=t[c],o&=~d}return Sa=n,Dl(),s}function _0(t,n){ct=null,N.H=wo,n===hr||n===Bl?(n=Om(),Ot=3):n===uf?(n=Om(),Ot=4):Ot=n===Ff?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,gt===null&&(nn=1,Ql(t,vi(n,t.current)))}function x0(){var t=ai.current;return t===null?!0:(_t&4194048)===_t?Si===null:(_t&62914560)===_t||(_t&536870912)!==0?t===Si:!1}function y0(){var t=N.H;return N.H=wo,t===null?wo:t}function S0(){var t=N.A;return N.A=gS,t}function cu(){nn=4,Ka||(_t&4194048)!==_t&&ai.current!==null||(Sr=!0),(Qa&134217727)===0&&(Hs&134217727)===0||Wt===null||ts(Wt,_t,oi,!1)}function rd(t,n,s){var o=Dt;Dt|=2;var c=y0(),d=S0();(Wt!==t||_t!==n)&&(lu=null,Er(t,n)),n=!1;var y=nn;e:do try{if(Ot!==0&&gt!==null){var w=gt,k=ri;switch(Ot){case 8:sd(),y=6;break e;case 3:case 2:case 9:case 6:ai.current===null&&(n=!0);var le=Ot;if(Ot=0,ri=null,Tr(t,w,k,le),s&&Sr){y=0;break e}break;default:le=Ot,Ot=0,ri=null,Tr(t,w,k,le)}}xS(),y=nn;break}catch(_e){_0(t,_e)}while(!0);return n&&t.shellSuspendCounter++,fa=Ns=null,Dt=o,N.H=c,N.A=d,gt===null&&(Wt=null,_t=0,Dl()),y}function xS(){for(;gt!==null;)M0(gt)}function yS(t,n){var s=Dt;Dt|=2;var o=y0(),c=S0();Wt!==t||_t!==n?(lu=null,ou=Y()+500,Er(t,n)):Sr=Ee(t,n);e:do try{if(Ot!==0&&gt!==null){n=gt;var d=ri;t:switch(Ot){case 1:Ot=0,ri=null,Tr(t,n,d,1);break;case 2:case 9:if(Lm(d)){Ot=0,ri=null,b0(n);break}n=function(){Ot!==2&&Ot!==9||Wt!==t||(Ot=7),Wi(t)},d.then(n,n);break e;case 3:Ot=7;break e;case 4:Ot=5;break e;case 7:Lm(d)?(Ot=0,ri=null,b0(n)):(Ot=0,ri=null,Tr(t,n,d,7));break;case 5:var y=null;switch(gt.tag){case 26:y=gt.memoizedState;case 5:case 27:var w=gt;if(y?lv(y):w.stateNode.complete){Ot=0,ri=null;var k=w.sibling;if(k!==null)gt=k;else{var le=w.return;le!==null?(gt=le,fu(le)):gt=null}break t}}Ot=0,ri=null,Tr(t,n,d,5);break;case 6:Ot=0,ri=null,Tr(t,n,d,6);break;case 8:sd(),nn=6;break e;default:throw Error(a(462))}}SS();break}catch(_e){_0(t,_e)}while(!0);return fa=Ns=null,N.H=o,N.A=c,Dt=s,gt!==null?0:(Wt=null,_t=0,Dl(),nn)}function SS(){for(;gt!==null&&!kn();)M0(gt)}function M0(t){var n=qg(t.alternate,t,Sa);t.memoizedProps=t.pendingProps,n===null?fu(t):gt=n}function b0(t){var n=t,s=n.alternate;switch(n.tag){case 15:case 0:n=Hg(s,n,n.pendingProps,n.type,void 0,_t);break;case 11:n=Hg(s,n,n.pendingProps,n.type.render,n.ref,_t);break;case 5:Sf(n);default:Zg(s,n),n=gt=Sm(n,Sa),n=qg(s,n,Sa)}t.memoizedProps=t.pendingProps,n===null?fu(t):gt=n}function Tr(t,n,s,o){fa=Ns=null,Sf(n),pr=null,xo=0;var c=n.return;try{if(uS(t,c,n,s,_t)){nn=1,Ql(t,vi(s,t.current)),gt=null;return}}catch(d){if(c!==null)throw gt=c,d;nn=1,Ql(t,vi(s,t.current)),gt=null;return}n.flags&32768?(bt||o===1?t=!0:Sr||(_t&536870912)!==0?t=!1:(Ka=t=!0,(o===2||o===9||o===3||o===6)&&(o=ai.current,o!==null&&o.tag===13&&(o.flags|=16384))),E0(n,t)):fu(n)}function fu(t){var n=t;do{if((n.flags&32768)!==0){E0(n,Ka);return}t=n.return;var s=dS(n.alternate,n,Sa);if(s!==null){gt=s;return}if(n=n.sibling,n!==null){gt=n;return}gt=n=t}while(n!==null);nn===0&&(nn=5)}function E0(t,n){do{var s=hS(t.alternate,t);if(s!==null){s.flags&=32767,gt=s;return}if(s=t.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!n&&(t=t.sibling,t!==null)){gt=t;return}gt=t=s}while(t!==null);nn=6,gt=null}function T0(t,n,s,o,c,d,y,w,k){t.cancelPendingCommit=null;do du();while(xn!==0);if((Dt&6)!==0)throw Error(a(327));if(n!==null){if(n===t.current)throw Error(a(177));if(d=n.lanes|n.childLanes,d|=Yc,Te(t,s,d,y,w,k),t===Wt&&(gt=Wt=null,_t=0),br=n,es=t,Ma=s,nd=d,id=c,p0=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,TS(Ne,function(){return D0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=N.T,N.T=null,c=U.p,U.p=2,y=Dt,Dt|=4;try{pS(t,n,s)}finally{Dt=y,U.p=c,N.T=o}}xn=1,A0(),w0(),R0()}}function A0(){if(xn===1){xn=0;var t=es,n=br,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=N.T,N.T=null;var o=U.p;U.p=2;var c=Dt;Dt|=4;try{r0(n,t);var d=_d,y=dm(t.containerInfo),w=d.focusedElem,k=d.selectionRange;if(y!==w&&w&&w.ownerDocument&&fm(w.ownerDocument.documentElement,w)){if(k!==null&&kc(w)){var le=k.start,_e=k.end;if(_e===void 0&&(_e=le),"selectionStart"in w)w.selectionStart=le,w.selectionEnd=Math.min(_e,w.value.length);else{var Me=w.ownerDocument||document,ce=Me&&Me.defaultView||window;if(ce.getSelection){var he=ce.getSelection(),qe=w.textContent.length,nt=Math.min(k.start,qe),zt=k.end===void 0?nt:Math.min(k.end,qe);!he.extend&&nt>zt&&(y=zt,zt=nt,nt=y);var te=cm(w,nt),j=cm(w,zt);if(te&&j&&(he.rangeCount!==1||he.anchorNode!==te.node||he.anchorOffset!==te.offset||he.focusNode!==j.node||he.focusOffset!==j.offset)){var oe=Me.createRange();oe.setStart(te.node,te.offset),he.removeAllRanges(),nt>zt?(he.addRange(oe),he.extend(j.node,j.offset)):(oe.setEnd(j.node,j.offset),he.addRange(oe))}}}}for(Me=[],he=w;he=he.parentNode;)he.nodeType===1&&Me.push({element:he,left:he.scrollLeft,top:he.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<Me.length;w++){var Se=Me[w];Se.element.scrollLeft=Se.left,Se.element.scrollTop=Se.top}}Eu=!!vd,_d=vd=null}finally{Dt=c,U.p=o,N.T=s}}t.current=n,xn=2}}function w0(){if(xn===2){xn=0;var t=es,n=br,s=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||s){s=N.T,N.T=null;var o=U.p;U.p=2;var c=Dt;Dt|=4;try{t0(t,n.alternate,n)}finally{Dt=c,U.p=o,N.T=s}}xn=3}}function R0(){if(xn===4||xn===3){xn=0,Vn();var t=es,n=br,s=Ma,o=p0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?xn=5:(xn=0,br=es=null,C0(t,t.pendingLanes));var c=t.pendingLanes;if(c===0&&($a=null),Jt(s),n=n.stateNode,ne&&typeof ne.onCommitFiberRoot=="function")try{ne.onCommitFiberRoot(T,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=N.T,c=U.p,U.p=2,N.T=null;try{for(var d=t.onRecoverableError,y=0;y<o.length;y++){var w=o[y];d(w.value,{componentStack:w.stack})}}finally{N.T=n,U.p=c}}(Ma&3)!==0&&du(),Wi(t),c=t.pendingLanes,(s&261930)!==0&&(c&42)!==0?t===ad?Io++:(Io=0,ad=t):Io=0,Fo(0)}}function C0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,vo(n)))}function du(){return A0(),w0(),R0(),D0()}function D0(){if(xn!==5)return!1;var t=es,n=nd;nd=0;var s=Jt(Ma),o=N.T,c=U.p;try{U.p=32>s?32:s,N.T=null,s=id,id=null;var d=es,y=Ma;if(xn=0,br=es=null,Ma=0,(Dt&6)!==0)throw Error(a(331));var w=Dt;if(Dt|=4,f0(d.current),l0(d,d.current,y,s),Dt=w,Fo(0,!1),ne&&typeof ne.onPostCommitFiberRoot=="function")try{ne.onPostCommitFiberRoot(T,d)}catch{}return!0}finally{U.p=c,N.T=o,C0(t,n)}}function N0(t,n,s){n=vi(s,n),n=If(t.stateNode,n,2),t=Ya(t,n,2),t!==null&&(Ke(t,2),Wi(t))}function Pt(t,n,s){if(t.tag===3)N0(t,t,s);else for(;n!==null;){if(n.tag===3){N0(n,t,s);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&($a===null||!$a.has(o))){t=vi(s,t),s=Lg(2),o=Ya(n,s,2),o!==null&&(Ug(s,o,n,t),Ke(o,2),Wi(o));break}}n=n.return}}function od(t,n,s){var o=t.pingCache;if(o===null){o=t.pingCache=new vS;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(s)||($f=!0,c.add(s),t=MS.bind(null,t,n,s),n.then(t,t))}function MS(t,n,s){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&s,t.warmLanes&=~s,Wt===t&&(_t&s)===s&&(nn===4||nn===3&&(_t&62914560)===_t&&300>Y()-ru?(Dt&2)===0&&Er(t,0):ed|=s,Mr===_t&&(Mr=0)),Wi(t)}function L0(t,n){n===0&&(n=Ie()),t=Rs(t,n),t!==null&&(Ke(t,n),Wi(t))}function bS(t){var n=t.memoizedState,s=0;n!==null&&(s=n.retryLane),L0(t,s)}function ES(t,n){var s=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(a(314))}o!==null&&o.delete(n),L0(t,s)}function TS(t,n){return rn(t,n)}var hu=null,Ar=null,ld=!1,pu=!1,ud=!1,ns=0;function Wi(t){t!==Ar&&t.next===null&&(Ar===null?hu=Ar=t:Ar=Ar.next=t),pu=!0,ld||(ld=!0,wS())}function Fo(t,n){if(!ud&&pu){ud=!0;do for(var s=!1,o=hu;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var d=0;else{var y=o.suspendedLanes,w=o.pingedLanes;d=(1<<31-me(42|t)+1)-1,d&=c&~(y&~w),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,I0(o,d))}else d=_t,d=pe(o,o===Wt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||Ee(o,d)||(s=!0,I0(o,d));o=o.next}while(s);ud=!1}}function AS(){U0()}function U0(){pu=ld=!1;var t=0;ns!==0&&FS()&&(t=ns);for(var n=Y(),s=null,o=hu;o!==null;){var c=o.next,d=O0(o,n);d===0?(o.next=null,s===null?hu=c:s.next=c,c===null&&(Ar=s)):(s=o,(t!==0||(d&3)!==0)&&(pu=!0)),o=c}xn!==0&&xn!==5||Fo(t),ns!==0&&(ns=0)}function O0(t,n){for(var s=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var y=31-me(d),w=1<<y,k=c[y];k===-1?((w&s)===0||(w&o)!==0)&&(c[y]=Re(w,n)):k<=n&&(t.expiredLanes|=w),d&=~w}if(n=Wt,s=_t,s=pe(t,t===n?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,s===0||t===n&&(Ot===2||Ot===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&wn(o),t.callbackNode=null,t.callbackPriority=0;if((s&3)===0||Ee(t,s)){if(n=s&-s,n===t.callbackPriority)return n;switch(o!==null&&wn(o),Jt(s)){case 2:case 8:s=Vt;break;case 32:s=Ne;break;case 268435456:s=et;break;default:s=Ne}return o=P0.bind(null,t),s=rn(s,o),t.callbackPriority=n,t.callbackNode=s,n}return o!==null&&o!==null&&wn(o),t.callbackPriority=2,t.callbackNode=null,2}function P0(t,n){if(xn!==0&&xn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var s=t.callbackNode;if(du()&&t.callbackNode!==s)return null;var o=_t;return o=pe(t,t===Wt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(g0(t,o,n),O0(t,Y()),t.callbackNode!=null&&t.callbackNode===s?P0.bind(null,t):null)}function I0(t,n){if(du())return null;g0(t,n,!0)}function wS(){zS(function(){(Dt&6)!==0?rn(kt,AS):U0()})}function cd(){if(ns===0){var t=fr;t===0&&(t=ge,ge<<=1,(ge&261888)===0&&(ge=256)),ns=t}return ns}function F0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Un(""+t)}function B0(t,n){var s=n.ownerDocument.createElement("input");return s.name=n.name,s.value=n.value,t.id&&s.setAttribute("form",t.id),n.parentNode.insertBefore(s,n),t=new FormData(t),s.parentNode.removeChild(s),t}function RS(t,n,s,o,c){if(n==="submit"&&s&&s.stateNode===c){var d=F0((c[Rn]||null).action),y=o.submitter;y&&(n=(n=y[Rn]||null)?F0(n.formAction):y.getAttribute("formAction"),n!==null&&(d=n,y=null));var w=new Al("action","action",null,o,c);t.push({event:w,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(ns!==0){var k=y?B0(c,y):new FormData(c);Df(s,{pending:!0,data:k,method:c.method,action:d},null,k)}}else typeof d=="function"&&(w.preventDefault(),k=y?B0(c,y):new FormData(c),Df(s,{pending:!0,data:k,method:c.method,action:d},d,k))},currentTarget:c}]})}}for(var fd=0;fd<qc.length;fd++){var dd=qc[fd],CS=dd.toLowerCase(),DS=dd[0].toUpperCase()+dd.slice(1);Di(CS,"on"+DS)}Di(mm,"onAnimationEnd"),Di(gm,"onAnimationIteration"),Di(vm,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(qy,"onTransitionRun"),Di(Yy,"onTransitionStart"),Di(Zy,"onTransitionCancel"),Di(_m,"onTransitionEnd"),ra("onMouseEnter",["mouseout","mouseover"]),ra("onMouseLeave",["mouseout","mouseover"]),ra("onPointerEnter",["pointerout","pointerover"]),ra("onPointerLeave",["pointerout","pointerover"]),sa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sa("onBeforeInput",["compositionend","keypress","textInput","paste"]),sa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bo));function z0(t,n){n=(n&4)!==0;for(var s=0;s<t.length;s++){var o=t[s],c=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var y=o.length-1;0<=y;y--){var w=o[y],k=w.instance,le=w.currentTarget;if(w=w.listener,k!==d&&c.isPropagationStopped())break e;d=w,c.currentTarget=le;try{d(c)}catch(_e){Cl(_e)}c.currentTarget=null,d=k}else for(y=0;y<o.length;y++){if(w=o[y],k=w.instance,le=w.currentTarget,w=w.listener,k!==d&&c.isPropagationStopped())break e;d=w,c.currentTarget=le;try{d(c)}catch(_e){Cl(_e)}c.currentTarget=null,d=k}}}}function vt(t,n){var s=n[wi];s===void 0&&(s=n[wi]=new Set);var o=t+"__bubble";s.has(o)||(H0(n,t,2,!1),s.add(o))}function hd(t,n,s){var o=0;n&&(o|=4),H0(s,t,o,n)}var mu="_reactListening"+Math.random().toString(36).slice(2);function pd(t){if(!t[mu]){t[mu]=!0,Sl.forEach(function(s){s!=="selectionchange"&&(NS.has(s)||hd(s,!1,t),hd(s,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[mu]||(n[mu]=!0,hd("selectionchange",!1,n))}}function H0(t,n,s,o){switch(mv(n)){case 2:var c=sM;break;case 8:c=rM;break;default:c=Cd}s=c.bind(null,n,s,t),c=void 0,!Uc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,s,{capture:!0,passive:c}):t.addEventListener(n,s,!0):c!==void 0?t.addEventListener(n,s,{passive:c}):t.addEventListener(n,s,!1)}function md(t,n,s,o,c){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var w=o.stateNode.containerInfo;if(w===c)break;if(y===4)for(y=o.return;y!==null;){var k=y.tag;if((k===3||k===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;w!==null;){if(y=ia(w),y===null)return;if(k=y.tag,k===5||k===6||k===26||k===27){o=d=y;continue e}w=w.parentNode}}o=o.return}Xp(function(){var le=d,_e=Yn(s),Me=[];e:{var ce=xm.get(t);if(ce!==void 0){var he=Al,qe=t;switch(t){case"keypress":if(El(s)===0)break e;case"keydown":case"keyup":he=Ey;break;case"focusin":qe="focus",he=Fc;break;case"focusout":qe="blur",he=Fc;break;case"beforeblur":case"afterblur":he=Fc;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":he=Zp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":he=dy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":he=wy;break;case mm:case gm:case vm:he=my;break;case _m:he=Cy;break;case"scroll":case"scrollend":he=cy;break;case"wheel":he=Ny;break;case"copy":case"cut":case"paste":he=vy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":he=Jp;break;case"toggle":case"beforetoggle":he=Uy}var nt=(n&4)!==0,zt=!nt&&(t==="scroll"||t==="scrollend"),te=nt?ce!==null?ce+"Capture":null:ce;nt=[];for(var j=le,oe;j!==null;){var Se=j;if(oe=Se.stateNode,Se=Se.tag,Se!==5&&Se!==26&&Se!==27||oe===null||te===null||(Se=so(j,te),Se!=null&&nt.push(zo(j,Se,oe))),zt)break;j=j.return}0<nt.length&&(ce=new he(ce,qe,null,s,_e),Me.push({event:ce,listeners:nt}))}}if((n&7)===0){e:{if(ce=t==="mouseover"||t==="pointerover",he=t==="mouseout"||t==="pointerout",ce&&s!==$t&&(qe=s.relatedTarget||s.fromElement)&&(ia(qe)||qe[na]))break e;if((he||ce)&&(ce=_e.window===_e?_e:(ce=_e.ownerDocument)?ce.defaultView||ce.parentWindow:window,he?(qe=s.relatedTarget||s.toElement,he=le,qe=qe?ia(qe):null,qe!==null&&(zt=u(qe),nt=qe.tag,qe!==zt||nt!==5&&nt!==27&&nt!==6)&&(qe=null)):(he=null,qe=le),he!==qe)){if(nt=Zp,Se="onMouseLeave",te="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(nt=Jp,Se="onPointerLeave",te="onPointerEnter",j="pointer"),zt=he==null?ce:bs(he),oe=qe==null?ce:bs(qe),ce=new nt(Se,j+"leave",he,s,_e),ce.target=zt,ce.relatedTarget=oe,Se=null,ia(_e)===le&&(nt=new nt(te,j+"enter",qe,s,_e),nt.target=oe,nt.relatedTarget=zt,Se=nt),zt=Se,he&&qe)t:{for(nt=LS,te=he,j=qe,oe=0,Se=te;Se;Se=nt(Se))oe++;Se=0;for(var Qe=j;Qe;Qe=nt(Qe))Se++;for(;0<oe-Se;)te=nt(te),oe--;for(;0<Se-oe;)j=nt(j),Se--;for(;oe--;){if(te===j||j!==null&&te===j.alternate){nt=te;break t}te=nt(te),j=nt(j)}nt=null}else nt=null;he!==null&&G0(Me,ce,he,nt,!1),qe!==null&&zt!==null&&G0(Me,zt,qe,nt,!0)}}e:{if(ce=le?bs(le):window,he=ce.nodeName&&ce.nodeName.toLowerCase(),he==="select"||he==="input"&&ce.type==="file")var Rt=am;else if(nm(ce))if(sm)Rt=Vy;else{Rt=Gy;var Ze=Hy}else he=ce.nodeName,!he||he.toLowerCase()!=="input"||ce.type!=="checkbox"&&ce.type!=="radio"?le&&Ci(le.elementType)&&(Rt=am):Rt=ky;if(Rt&&(Rt=Rt(t,le))){im(Me,Rt,s,_e);break e}Ze&&Ze(t,ce,le),t==="focusout"&&le&&ce.type==="number"&&le.memoizedProps.value!=null&&fn(ce,"number",ce.value)}switch(Ze=le?bs(le):window,t){case"focusin":(nm(Ze)||Ze.contentEditable==="true")&&(ir=Ze,Vc=le,po=null);break;case"focusout":po=Vc=ir=null;break;case"mousedown":Wc=!0;break;case"contextmenu":case"mouseup":case"dragend":Wc=!1,hm(Me,s,_e);break;case"selectionchange":if(Xy)break;case"keydown":case"keyup":hm(Me,s,_e)}var ft;if(zc)e:{switch(t){case"compositionstart":var xt="onCompositionStart";break e;case"compositionend":xt="onCompositionEnd";break e;case"compositionupdate":xt="onCompositionUpdate";break e}xt=void 0}else nr?em(t,s)&&(xt="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(xt="onCompositionStart");xt&&(Kp&&s.locale!=="ko"&&(nr||xt!=="onCompositionStart"?xt==="onCompositionEnd"&&nr&&(ft=qp()):(Ha=_e,Oc="value"in Ha?Ha.value:Ha.textContent,nr=!0)),Ze=gu(le,xt),0<Ze.length&&(xt=new jp(xt,t,null,s,_e),Me.push({event:xt,listeners:Ze}),ft?xt.data=ft:(ft=tm(s),ft!==null&&(xt.data=ft)))),(ft=Py?Iy(t,s):Fy(t,s))&&(xt=gu(le,"onBeforeInput"),0<xt.length&&(Ze=new jp("onBeforeInput","beforeinput",null,s,_e),Me.push({event:Ze,listeners:xt}),Ze.data=ft)),RS(Me,t,le,s,_e)}z0(Me,n)})}function zo(t,n,s){return{instance:t,listener:n,currentTarget:s}}function gu(t,n){for(var s=n+"Capture",o=[];t!==null;){var c=t,d=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||d===null||(c=so(t,s),c!=null&&o.unshift(zo(t,c,d)),c=so(t,n),c!=null&&o.push(zo(t,c,d))),t.tag===3)return o;t=t.return}return[]}function LS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function G0(t,n,s,o,c){for(var d=n._reactName,y=[];s!==null&&s!==o;){var w=s,k=w.alternate,le=w.stateNode;if(w=w.tag,k!==null&&k===o)break;w!==5&&w!==26&&w!==27||le===null||(k=le,c?(le=so(s,d),le!=null&&y.unshift(zo(s,le,k))):c||(le=so(s,d),le!=null&&y.push(zo(s,le,k)))),s=s.return}y.length!==0&&t.push({event:n,listeners:y})}var US=/\r\n?/g,OS=/\u0000|\uFFFD/g;function k0(t){return(typeof t=="string"?t:""+t).replace(US,`
`).replace(OS,"")}function V0(t,n){return n=k0(n),k0(t)===n}function Bt(t,n,s,o,c,d){switch(s){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||qn(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&qn(t,""+o);break;case"className":Ue(t,"class",o);break;case"tabIndex":Ue(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ue(t,s,o);break;case"style":Ri(t,o,d);break;case"data":if(n!=="object"){Ue(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||s!=="href")){t.removeAttribute(s);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(s);break}o=Un(""+o),t.setAttribute(s,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(n!=="input"&&Bt(t,n,"name",c.name,c,null),Bt(t,n,"formEncType",c.formEncType,c,null),Bt(t,n,"formMethod",c.formMethod,c,null),Bt(t,n,"formTarget",c.formTarget,c,null)):(Bt(t,n,"encType",c.encType,c,null),Bt(t,n,"method",c.method,c,null),Bt(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(s);break}o=Un(""+o),t.setAttribute(s,o);break;case"onClick":o!=null&&(t.onclick=Mt);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(s=o.__html,s!=null){if(c.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}s=Un(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,""+o):t.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,""):t.removeAttribute(s);break;case"capture":case"download":o===!0?t.setAttribute(s,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(s,o):t.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(s,o):t.removeAttribute(s);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(s):t.setAttribute(s,o);break;case"popover":vt("beforetoggle",t),vt("toggle",t),se(t,"popover",o);break;case"xlinkActuate":Ge(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ge(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ge(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ge(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ge(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ge(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":se(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=St.get(s)||s,se(t,s,o))}}function gd(t,n,s,o,c,d){switch(s){case"style":Ri(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(s=o.__html,s!=null){if(c.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"children":typeof o=="string"?qn(t,o):(typeof o=="number"||typeof o=="bigint")&&qn(t,""+o);break;case"onScroll":o!=null&&vt("scroll",t);break;case"onScrollEnd":o!=null&&vt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Mt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ml.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(c=s.endsWith("Capture"),n=s.slice(2,c?s.length-7:void 0),d=t[Rn]||null,d=d!=null?d[s]:null,typeof d=="function"&&t.removeEventListener(n,d,c),typeof o=="function")){typeof d!="function"&&d!==null&&(s in t?t[s]=null:t.hasAttribute(s)&&t.removeAttribute(s)),t.addEventListener(n,o,c);break e}s in t?t[s]=o:o===!0?t.setAttribute(s,""):se(t,s,o)}}}function Ln(t,n,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":vt("error",t),vt("load",t);var o=!1,c=!1,d;for(d in s)if(s.hasOwnProperty(d)){var y=s[d];if(y!=null)switch(d){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Bt(t,n,d,y,s,null)}}c&&Bt(t,n,"srcSet",s.srcSet,s,null),o&&Bt(t,n,"src",s.src,s,null);return;case"input":vt("invalid",t);var w=d=y=c=null,k=null,le=null;for(o in s)if(s.hasOwnProperty(o)){var _e=s[o];if(_e!=null)switch(o){case"name":c=_e;break;case"type":y=_e;break;case"checked":k=_e;break;case"defaultChecked":le=_e;break;case"value":d=_e;break;case"defaultValue":w=_e;break;case"children":case"dangerouslySetInnerHTML":if(_e!=null)throw Error(a(137,n));break;default:Bt(t,n,o,_e,s,null)}}Ut(t,d,w,k,le,y,c,!1);return;case"select":vt("invalid",t),o=y=d=null;for(c in s)if(s.hasOwnProperty(c)&&(w=s[c],w!=null))switch(c){case"value":d=w;break;case"defaultValue":y=w;break;case"multiple":o=w;default:Bt(t,n,c,w,s,null)}n=d,s=y,t.multiple=!!o,n!=null?ke(t,!!o,n,!1):s!=null&&ke(t,!!o,s,!0);return;case"textarea":vt("invalid",t),d=c=o=null;for(y in s)if(s.hasOwnProperty(y)&&(w=s[y],w!=null))switch(y){case"value":o=w;break;case"defaultValue":c=w;break;case"children":d=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(a(91));break;default:Bt(t,n,y,w,s,null)}Tt(t,o,c,d);return;case"option":for(k in s)if(s.hasOwnProperty(k)&&(o=s[k],o!=null))switch(k){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Bt(t,n,k,o,s,null)}return;case"dialog":vt("beforetoggle",t),vt("toggle",t),vt("cancel",t),vt("close",t);break;case"iframe":case"object":vt("load",t);break;case"video":case"audio":for(o=0;o<Bo.length;o++)vt(Bo[o],t);break;case"image":vt("error",t),vt("load",t);break;case"details":vt("toggle",t);break;case"embed":case"source":case"link":vt("error",t),vt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(le in s)if(s.hasOwnProperty(le)&&(o=s[le],o!=null))switch(le){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Bt(t,n,le,o,s,null)}return;default:if(Ci(n)){for(_e in s)s.hasOwnProperty(_e)&&(o=s[_e],o!==void 0&&gd(t,n,_e,o,s,void 0));return}}for(w in s)s.hasOwnProperty(w)&&(o=s[w],o!=null&&Bt(t,n,w,o,s,null))}function PS(t,n,s,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,d=null,y=null,w=null,k=null,le=null,_e=null;for(he in s){var Me=s[he];if(s.hasOwnProperty(he)&&Me!=null)switch(he){case"checked":break;case"value":break;case"defaultValue":k=Me;default:o.hasOwnProperty(he)||Bt(t,n,he,null,o,Me)}}for(var ce in o){var he=o[ce];if(Me=s[ce],o.hasOwnProperty(ce)&&(he!=null||Me!=null))switch(ce){case"type":d=he;break;case"name":c=he;break;case"checked":le=he;break;case"defaultChecked":_e=he;break;case"value":y=he;break;case"defaultValue":w=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(a(137,n));break;default:he!==Me&&Bt(t,n,ce,he,o,Me)}}Lt(t,y,w,k,le,_e,d,c);return;case"select":he=y=w=ce=null;for(d in s)if(k=s[d],s.hasOwnProperty(d)&&k!=null)switch(d){case"value":break;case"multiple":he=k;default:o.hasOwnProperty(d)||Bt(t,n,d,null,o,k)}for(c in o)if(d=o[c],k=s[c],o.hasOwnProperty(c)&&(d!=null||k!=null))switch(c){case"value":ce=d;break;case"defaultValue":w=d;break;case"multiple":y=d;default:d!==k&&Bt(t,n,c,d,o,k)}n=w,s=y,o=he,ce!=null?ke(t,!!s,ce,!1):!!o!=!!s&&(n!=null?ke(t,!!s,n,!0):ke(t,!!s,s?[]:"",!1));return;case"textarea":he=ce=null;for(w in s)if(c=s[w],s.hasOwnProperty(w)&&c!=null&&!o.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Bt(t,n,w,null,o,c)}for(y in o)if(c=o[y],d=s[y],o.hasOwnProperty(y)&&(c!=null||d!=null))switch(y){case"value":ce=c;break;case"defaultValue":he=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(a(91));break;default:c!==d&&Bt(t,n,y,c,o,d)}Mn(t,ce,he);return;case"option":for(var qe in s)if(ce=s[qe],s.hasOwnProperty(qe)&&ce!=null&&!o.hasOwnProperty(qe))switch(qe){case"selected":t.selected=!1;break;default:Bt(t,n,qe,null,o,ce)}for(k in o)if(ce=o[k],he=s[k],o.hasOwnProperty(k)&&ce!==he&&(ce!=null||he!=null))switch(k){case"selected":t.selected=ce&&typeof ce!="function"&&typeof ce!="symbol";break;default:Bt(t,n,k,ce,o,he)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var nt in s)ce=s[nt],s.hasOwnProperty(nt)&&ce!=null&&!o.hasOwnProperty(nt)&&Bt(t,n,nt,null,o,ce);for(le in o)if(ce=o[le],he=s[le],o.hasOwnProperty(le)&&ce!==he&&(ce!=null||he!=null))switch(le){case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(a(137,n));break;default:Bt(t,n,le,ce,o,he)}return;default:if(Ci(n)){for(var zt in s)ce=s[zt],s.hasOwnProperty(zt)&&ce!==void 0&&!o.hasOwnProperty(zt)&&gd(t,n,zt,void 0,o,ce);for(_e in o)ce=o[_e],he=s[_e],!o.hasOwnProperty(_e)||ce===he||ce===void 0&&he===void 0||gd(t,n,_e,ce,o,he);return}}for(var te in s)ce=s[te],s.hasOwnProperty(te)&&ce!=null&&!o.hasOwnProperty(te)&&Bt(t,n,te,null,o,ce);for(Me in o)ce=o[Me],he=s[Me],!o.hasOwnProperty(Me)||ce===he||ce==null&&he==null||Bt(t,n,Me,ce,o,he)}function W0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function IS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,s=performance.getEntriesByType("resource"),o=0;o<s.length;o++){var c=s[o],d=c.transferSize,y=c.initiatorType,w=c.duration;if(d&&w&&W0(y)){for(y=0,w=c.responseEnd,o+=1;o<s.length;o++){var k=s[o],le=k.startTime;if(le>w)break;var _e=k.transferSize,Me=k.initiatorType;_e&&W0(Me)&&(k=k.responseEnd,y+=_e*(k<w?1:(w-le)/(k-le)))}if(--o,n+=8*(d+y)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var vd=null,_d=null;function vu(t){return t.nodeType===9?t:t.ownerDocument}function X0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function q0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function xd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var yd=null;function FS(){var t=window.event;return t&&t.type==="popstate"?t===yd?!1:(yd=t,!0):(yd=null,!1)}var Y0=typeof setTimeout=="function"?setTimeout:void 0,BS=typeof clearTimeout=="function"?clearTimeout:void 0,Z0=typeof Promise=="function"?Promise:void 0,zS=typeof queueMicrotask=="function"?queueMicrotask:typeof Z0<"u"?function(t){return Z0.resolve(null).then(t).catch(HS)}:Y0;function HS(t){setTimeout(function(){throw t})}function is(t){return t==="head"}function j0(t,n){var s=n,o=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"||s==="/&"){if(o===0){t.removeChild(c),Dr(n);return}o--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")o++;else if(s==="html")Ho(t.ownerDocument.documentElement);else if(s==="head"){s=t.ownerDocument.head,Ho(s);for(var d=s.firstChild;d;){var y=d.nextSibling,w=d.nodeName;d[Hi]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&d.rel.toLowerCase()==="stylesheet"||s.removeChild(d),d=y}}else s==="body"&&Ho(t.ownerDocument.body);s=c}while(s);Dr(n)}function J0(t,n){var s=t;t=0;do{var o=s.nextSibling;if(s.nodeType===1?n?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(n?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),o&&o.nodeType===8)if(s=o.data,s==="/$"){if(t===0)break;t--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||t++;s=o}while(s)}function Sd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var s=n;switch(n=n.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Sd(s),er(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}t.removeChild(s)}}function GS(t,n,s,o){for(;t.nodeType===1;){var c=s;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Hi])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function kS(t,n,s){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!s||(t=Mi(t.nextSibling),t===null))return null;return t}function K0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function Md(t){return t.data==="$?"||t.data==="$~"}function bd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function VS(t,n){var s=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||s.readyState!=="loading")n();else{var o=function(){n(),s.removeEventListener("DOMContentLoaded",o)};s.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Ed=null;function Q0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"||s==="/&"){if(n===0)return Mi(t.nextSibling);n--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||n++}t=t.nextSibling}return null}function $0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(n===0)return t;n--}else s!=="/$"&&s!=="/&"||n++}t=t.previousSibling}return null}function ev(t,n,s){switch(n=vu(s),t){case"html":if(t=n.documentElement,!t)throw Error(a(452));return t;case"head":if(t=n.head,!t)throw Error(a(453));return t;case"body":if(t=n.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function Ho(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);er(t)}var bi=new Map,tv=new Set;function _u(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ba=U.d;U.d={f:WS,r:XS,D:qS,C:YS,L:ZS,m:jS,X:KS,S:JS,M:QS};function WS(){var t=ba.f(),n=uu();return t||n}function XS(t){var n=mi(t);n!==null&&n.tag===5&&n.type==="form"?_g(n):ba.r(t)}var wr=typeof document>"u"?null:document;function nv(t,n,s){var o=wr;if(o&&typeof n=="string"&&n){var c=yt(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof s=="string"&&(c+='[crossorigin="'+s+'"]'),tv.has(c)||(tv.add(c),t={rel:t,crossOrigin:s,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Ln(n,"link",t),ln(n),o.head.appendChild(n)))}}function qS(t){ba.D(t),nv("dns-prefetch",t,null)}function YS(t,n){ba.C(t,n),nv("preconnect",t,n)}function ZS(t,n,s){ba.L(t,n,s);var o=wr;if(o&&t&&n){var c='link[rel="preload"][as="'+yt(n)+'"]';n==="image"&&s&&s.imageSrcSet?(c+='[imagesrcset="'+yt(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(c+='[imagesizes="'+yt(s.imageSizes)+'"]')):c+='[href="'+yt(t)+'"]';var d=c;switch(n){case"style":d=Rr(t);break;case"script":d=Cr(t)}bi.has(d)||(t=v({rel:"preload",href:n==="image"&&s&&s.imageSrcSet?void 0:t,as:n},s),bi.set(d,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(Go(d))||n==="script"&&o.querySelector(ko(d))||(n=o.createElement("link"),Ln(n,"link",t),ln(n),o.head.appendChild(n)))}}function jS(t,n){ba.m(t,n);var s=wr;if(s&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yt(o)+'"][href="'+yt(t)+'"]',d=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Cr(t)}if(!bi.has(d)&&(t=v({rel:"modulepreload",href:t},n),bi.set(d,t),s.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(ko(d)))return}o=s.createElement("link"),Ln(o,"link",t),ln(o),s.head.appendChild(o)}}}function JS(t,n,s){ba.S(t,n,s);var o=wr;if(o&&t){var c=aa(o).hoistableStyles,d=Rr(t);n=n||"default";var y=c.get(d);if(!y){var w={loading:0,preload:null};if(y=o.querySelector(Go(d)))w.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":n},s),(s=bi.get(d))&&Td(t,s);var k=y=o.createElement("link");ln(k),Ln(k,"link",t),k._p=new Promise(function(le,_e){k.onload=le,k.onerror=_e}),k.addEventListener("load",function(){w.loading|=1}),k.addEventListener("error",function(){w.loading|=2}),w.loading|=4,xu(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:w},c.set(d,y)}}}function KS(t,n){ba.X(t,n);var s=wr;if(s&&t){var o=aa(s).hoistableScripts,c=Cr(t),d=o.get(c);d||(d=s.querySelector(ko(c)),d||(t=v({src:t,async:!0},n),(n=bi.get(c))&&Ad(t,n),d=s.createElement("script"),ln(d),Ln(d,"link",t),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function QS(t,n){ba.M(t,n);var s=wr;if(s&&t){var o=aa(s).hoistableScripts,c=Cr(t),d=o.get(c);d||(d=s.querySelector(ko(c)),d||(t=v({src:t,async:!0,type:"module"},n),(n=bi.get(c))&&Ad(t,n),d=s.createElement("script"),ln(d),Ln(d,"link",t),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function iv(t,n,s,o){var c=(c=Ae.current)?_u(c):null;if(!c)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(n=Rr(s.href),s=aa(c).hoistableStyles,o=s.get(n),o||(o={type:"style",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){t=Rr(s.href);var d=aa(c).hoistableStyles,y=d.get(t);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,y),(d=c.querySelector(Go(t)))&&!d._p&&(y.instance=d,y.state.loading=5),bi.has(t)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},bi.set(t,s),d||$S(c,t,s,y.state))),n&&o===null)throw Error(a(528,""));return y}if(n&&o!==null)throw Error(a(529,""));return null;case"script":return n=s.async,s=s.src,typeof s=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Cr(s),s=aa(c).hoistableScripts,o=s.get(n),o||(o={type:"script",instance:null,count:0,state:null},s.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Rr(t){return'href="'+yt(t)+'"'}function Go(t){return'link[rel="stylesheet"]['+t+"]"}function av(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function $S(t,n,s,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Ln(n,"link",s),ln(n),t.head.appendChild(n))}function Cr(t){return'[src="'+yt(t)+'"]'}function ko(t){return"script[async]"+t}function sv(t,n,s){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+yt(s.href)+'"]');if(o)return n.instance=o,ln(o),o;var c=v({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),ln(o),Ln(o,"style",c),xu(o,s.precedence,t),n.instance=o;case"stylesheet":c=Rr(s.href);var d=t.querySelector(Go(c));if(d)return n.state.loading|=4,n.instance=d,ln(d),d;o=av(s),(c=bi.get(c))&&Td(o,c),d=(t.ownerDocument||t).createElement("link"),ln(d);var y=d;return y._p=new Promise(function(w,k){y.onload=w,y.onerror=k}),Ln(d,"link",o),n.state.loading|=4,xu(d,s.precedence,t),n.instance=d;case"script":return d=Cr(s.src),(c=t.querySelector(ko(d)))?(n.instance=c,ln(c),c):(o=s,(c=bi.get(d))&&(o=v({},s),Ad(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),ln(c),Ln(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,xu(o,s.precedence,t));return n.instance}function xu(t,n,s){for(var o=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,d=c,y=0;y<o.length;y++){var w=o[y];if(w.dataset.precedence===n)d=w;else if(d!==c)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=s.nodeType===9?s.head:s,n.insertBefore(t,n.firstChild))}function Td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var yu=null;function rv(t,n,s){if(yu===null){var o=new Map,c=yu=new Map;c.set(s,o)}else c=yu,o=c.get(s),o||(o=new Map,c.set(s,o));if(o.has(t))return o;for(o.set(t,null),s=s.getElementsByTagName(t),c=0;c<s.length;c++){var d=s[c];if(!(d[Hi]||d[_n]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(n)||"";y=t+y;var w=o.get(y);w?w.push(d):o.set(y,[d])}}return o}function ov(t,n,s){t=t.ownerDocument||t,t.head.insertBefore(s,n==="title"?t.querySelector("head > title"):null)}function eM(t,n,s){if(s===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function lv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function tM(t,n,s,o){if(s.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var c=Rr(o.href),d=n.querySelector(Go(c));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Su.bind(t),n.then(t,t)),s.state.loading|=4,s.instance=d,ln(d);return}d=n.ownerDocument||n,o=av(o),(c=bi.get(c))&&Td(o,c),d=d.createElement("link"),ln(d);var y=d;y._p=new Promise(function(w,k){y.onload=w,y.onerror=k}),Ln(d,"link",o),s.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(s,n),(n=s.state.preload)&&(s.state.loading&3)===0&&(t.count++,s=Su.bind(t),n.addEventListener("load",s),n.addEventListener("error",s))}}var wd=0;function nM(t,n){return t.stylesheets&&t.count===0&&bu(t,t.stylesheets),0<t.count||0<t.imgCount?function(s){var o=setTimeout(function(){if(t.stylesheets&&bu(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&wd===0&&(wd=62500*IS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&bu(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>wd?50:800)+n);return t.unsuspend=s,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function Su(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)bu(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Mu=null;function bu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Mu=new Map,n.forEach(iM,t),Mu=null,Su.call(t))}function iM(t,n){if(!(n.state.loading&4)){var s=Mu.get(t);if(s)var o=s.get(null);else{s=new Map,Mu.set(t,s);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<c.length;d++){var y=c[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(s.set(y.dataset.precedence,y),o=y)}o&&s.set(null,o)}c=n.instance,y=c.getAttribute("data-precedence"),d=s.get(y)||o,d===o&&s.set(null,c),s.set(y,c),this.count++,o=Su.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),d?d.parentNode.insertBefore(c,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Vo={$$typeof:I,Provider:null,Consumer:null,_currentValue:q,_currentValue2:q,_threadCount:0};function aM(t,n,s,o,c,d,y,w,k){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fe(0),this.hiddenUpdates=Fe(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.incompleteTransitions=new Map}function uv(t,n,s,o,c,d,y,w,k,le,_e,Me){return t=new aM(t,n,s,y,k,le,_e,Me,w),n=1,d===!0&&(n|=24),d=ii(3,null,null,n),t.current=d,d.stateNode=t,n=rf(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:s,cache:n},cf(d),t}function cv(t){return t?(t=rr,t):rr}function fv(t,n,s,o,c,d){c=cv(c),o.context===null?o.context=c:o.pendingContext=c,o=qa(n),o.payload={element:s},d=d===void 0?null:d,d!==null&&(o.callback=d),s=Ya(t,o,n),s!==null&&($n(s,t,n),So(s,t,n))}function dv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<n?s:n}}function Rd(t,n){dv(t,n),(t=t.alternate)&&dv(t,n)}function hv(t){if(t.tag===13||t.tag===31){var n=Rs(t,67108864);n!==null&&$n(n,t,67108864),Rd(t,67108864)}}function pv(t){if(t.tag===13||t.tag===31){var n=li();n=lt(n);var s=Rs(t,n);s!==null&&$n(s,t,n),Rd(t,n)}}var Eu=!0;function sM(t,n,s,o){var c=N.T;N.T=null;var d=U.p;try{U.p=2,Cd(t,n,s,o)}finally{U.p=d,N.T=c}}function rM(t,n,s,o){var c=N.T;N.T=null;var d=U.p;try{U.p=8,Cd(t,n,s,o)}finally{U.p=d,N.T=c}}function Cd(t,n,s,o){if(Eu){var c=Dd(o);if(c===null)md(t,n,o,Tu,s),gv(t,o);else if(lM(c,t,n,s,o))o.stopPropagation();else if(gv(t,o),n&4&&-1<oM.indexOf(t)){for(;c!==null;){var d=mi(c);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=H(d.pendingLanes);if(y!==0){var w=d;for(w.pendingLanes|=2,w.entangledLanes|=2;y;){var k=1<<31-me(y);w.entanglements[1]|=k,y&=~k}Wi(d),(Dt&6)===0&&(ou=Y()+500,Fo(0))}}break;case 31:case 13:w=Rs(d,2),w!==null&&$n(w,d,2),uu(),Rd(d,2)}if(d=Dd(o),d===null&&md(t,n,o,Tu,s),d===c)break;c=d}c!==null&&o.stopPropagation()}else md(t,n,o,null,s)}}function Dd(t){return t=Yn(t),Nd(t)}var Tu=null;function Nd(t){if(Tu=null,t=ia(t),t!==null){var n=u(t);if(n===null)t=null;else{var s=n.tag;if(s===13){if(t=f(n),t!==null)return t;t=null}else if(s===31){if(t=m(n),t!==null)return t;t=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Tu=t,null}function mv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Wn()){case kt:return 2;case Vt:return 8;case Ne:case on:return 32;case et:return 268435456;default:return 32}default:return 32}}var Ld=!1,as=null,ss=null,rs=null,Wo=new Map,Xo=new Map,os=[],oM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gv(t,n){switch(t){case"focusin":case"focusout":as=null;break;case"dragenter":case"dragleave":ss=null;break;case"mouseover":case"mouseout":rs=null;break;case"pointerover":case"pointerout":Wo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xo.delete(n.pointerId)}}function qo(t,n,s,o,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:s,eventSystemFlags:o,nativeEvent:d,targetContainers:[c]},n!==null&&(n=mi(n),n!==null&&hv(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function lM(t,n,s,o,c){switch(n){case"focusin":return as=qo(as,t,n,s,o,c),!0;case"dragenter":return ss=qo(ss,t,n,s,o,c),!0;case"mouseover":return rs=qo(rs,t,n,s,o,c),!0;case"pointerover":var d=c.pointerId;return Wo.set(d,qo(Wo.get(d)||null,t,n,s,o,c)),!0;case"gotpointercapture":return d=c.pointerId,Xo.set(d,qo(Xo.get(d)||null,t,n,s,o,c)),!0}return!1}function vv(t){var n=ia(t.target);if(n!==null){var s=u(n);if(s!==null){if(n=s.tag,n===13){if(n=f(s),n!==null){t.blockedOn=n,no(t.priority,function(){pv(s)});return}}else if(n===31){if(n=m(s),n!==null){t.blockedOn=n,no(t.priority,function(){pv(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Au(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var s=Dd(t.nativeEvent);if(s===null){s=t.nativeEvent;var o=new s.constructor(s.type,s);$t=o,s.target.dispatchEvent(o),$t=null}else return n=mi(s),n!==null&&hv(n),t.blockedOn=s,!1;n.shift()}return!0}function _v(t,n,s){Au(t)&&s.delete(n)}function uM(){Ld=!1,as!==null&&Au(as)&&(as=null),ss!==null&&Au(ss)&&(ss=null),rs!==null&&Au(rs)&&(rs=null),Wo.forEach(_v),Xo.forEach(_v)}function wu(t,n){t.blockedOn===n&&(t.blockedOn=null,Ld||(Ld=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,uM)))}var Ru=null;function xv(t){Ru!==t&&(Ru=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Ru===t&&(Ru=null);for(var n=0;n<t.length;n+=3){var s=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(Nd(o||s)===null)continue;break}var d=mi(s);d!==null&&(t.splice(n,3),n-=3,Df(d,{pending:!0,data:c,method:s.method,action:o},o,c))}}))}function Dr(t){function n(k){return wu(k,t)}as!==null&&wu(as,t),ss!==null&&wu(ss,t),rs!==null&&wu(rs,t),Wo.forEach(n),Xo.forEach(n);for(var s=0;s<os.length;s++){var o=os[s];o.blockedOn===t&&(o.blockedOn=null)}for(;0<os.length&&(s=os[0],s.blockedOn===null);)vv(s),s.blockedOn===null&&os.shift();if(s=(t.ownerDocument||t).$$reactFormReplay,s!=null)for(o=0;o<s.length;o+=3){var c=s[o],d=s[o+1],y=c[Rn]||null;if(typeof d=="function")y||xv(s);else if(y){var w=null;if(d&&d.hasAttribute("formAction")){if(c=d,y=d[Rn]||null)w=y.formAction;else if(Nd(c)!==null)continue}else w=y.action;typeof w=="function"?s[o+1]=w:(s.splice(o,3),o-=3),xv(s)}}}function yv(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(s,20)}function s(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(s,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ud(t){this._internalRoot=t}Cu.prototype.render=Ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(a(409));var s=n.current,o=li();fv(s,o,t,n,null,null)},Cu.prototype.unmount=Ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;fv(t.current,2,null,t,null,null),uu(),n[na]=null}};function Cu(t){this._internalRoot=t}Cu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Xn();t={blockedOn:null,target:t,priority:n};for(var s=0;s<os.length&&n!==0&&n<os[s].priority;s++);os.splice(s,0,t),s===0&&vv(t)}};var Sv=e.version;if(Sv!=="19.2.0")throw Error(a(527,Sv,"19.2.0"));U.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=p(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var cM={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Du=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Du.isDisabled&&Du.supportsFiber)try{T=Du.inject(cM),ne=Du}catch{}}return jo.createRoot=function(t,n){if(!l(t))throw Error(a(299));var s=!1,o="",c=Rg,d=Cg,y=Dg;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=uv(t,1,!1,null,null,s,o,null,c,d,y,yv),t[na]=n.current,pd(t),new Ud(n)},jo.hydrateRoot=function(t,n,s){if(!l(t))throw Error(a(299));var o=!1,c="",d=Rg,y=Cg,w=Dg,k=null;return s!=null&&(s.unstable_strictMode===!0&&(o=!0),s.identifierPrefix!==void 0&&(c=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(y=s.onCaughtError),s.onRecoverableError!==void 0&&(w=s.onRecoverableError),s.formState!==void 0&&(k=s.formState)),n=uv(t,1,!0,n,s??null,o,c,k,d,y,w,yv),n.context=cv(null),s=n.current,o=li(),o=lt(o),c=qa(o),c.callback=null,Ya(s,c,o),s=o,n.current.lanes=s,Ke(n,s),Wi(n),t[na]=n.current,pd(t),new Cu(n)},jo.version="19.2.0",jo}var Fv;function Wb(){if(Fv)return zd.exports;Fv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),zd.exports=Vb(),zd.exports}var Xb=Wb();function qb(){return G.jsxs(G.Fragment,{children:[G.jsx("h3",{className:"text-sm ml-5 pt-1 font-bold",children:"Hi!"}),G.jsx("p",{className:"text-xs ml-5 pt-1",children:"This is me and whatever I choose to share :)"})]})}function Yb(){return G.jsxs(G.Fragment,{children:[G.jsxs("div",{className:"w-full h-1/10 px-5 py-2 flex flex-row",children:[G.jsx("nav",{className:"w-1/2",children:G.jsx(Oa,{to:"/",className:"hover:font-bold text-sm ",children:"Austin Tsai"})}),G.jsxs("nav",{className:"flex w-1/2 justify-end gap-4",children:[G.jsx(Nr,{to:"/",label:"home"}),G.jsx(Nr,{to:"/whoami",label:"me"}),G.jsx(Nr,{to:"/cafe",label:"sweets"}),G.jsx(Nr,{to:"/blog",label:"blah blah"}),G.jsx(Nr,{to:"/songs",label:"songs"}),G.jsx(Nr,{to:"/ar-hunt",label:"ar hunt"})]})]}),G.jsx("hr",{className:"w-full border-t border-gray-300 ml-5"})]})}function Nr({to:r,label:e,className:i}){return G.jsx(Oa,{to:r,className:`text-blue-500 hover:underline text-sm ${i??""}`,children:e})}function Zb(){return G.jsx(G.Fragment,{})}function ml({children:r}){return G.jsx(G.Fragment,{children:G.jsxs("div",{className:"w-full h-full",children:[G.jsx(Yb,{}),r,G.jsx(Zb,{})]})})}function jb(){return G.jsx(G.Fragment,{children:G.jsx(ml,{children:G.jsx(qb,{})})})}const ui=[{date:"10/6/2026",title:"Palm Grove Social",location:"4660 W Washington Blvd, Los Angeles, CA 90016",paragraphs:["Not sure how many jokes I can make anymore, but date with Jay again. Jay is a superset of restaurants and cafes that I’ve been to, so we decided to try something new. I got a miso butterscotch latte and Jay got Earl Grey Matcha. The shop was so cute, and the drinks looked amazing.","I could not taste the miso, but the latte was delicious nonetheless, and Jay’s earl grey was actually scrumptious. The highlight should have been the drinks, but we were talking about how excited we would be for our friends' weddings, and so that was more interesting.","The main takeaway is that we can not wait to be at our friends’ weddings, but we are looking forward to the food and creating DJ sets for each other. #JayB2BChristinaB2BAishu."],ratings:{accessibility:0,cost:7,taste:7,workFriendly:6,design:8}},{date:"10/4/2026",title:"Jay and Yirui Cafe Popup",location:"1185 W 37th St, Los Angeles, CA 90007",paragraphs:["High ratings for this cafe! All jokes aside, it was a savior of a cafe after being sleep-deprived and hungry before this. I think I would have collapsed.","The highlights of the cafe were definitely the cardamom hojicha and sweet potato cake bites (forgot the proper term of them). It was so flavorful and unique, and I got to hang out with a bunch of friends as well!","My favorite activity was folding origami letters and then manifesting a rave bae for Jay. Jessica also came down this weekend, which was a great time to catch up with her, even if she was being a little nosy."],ratings:{accessibility:10,cost:10,taste:9,workFriendly:4,design:7}},{date:"9/29/2026",title:"Eyes Peeled Coffee",location:"2839 S Robertson Blvd, Los Angeles, CA 90034",paragraphs:["On the next, but definitely not last, rendition of the date with bruzz (Jay), we came here after doing our weekly climb at Cliffs. I got a baklava latte, and Jay got a Pandan Cake Matcha. The baklava latte was definitely a letdown; it only had some minor pistachio bits in it and just tasted like good coffee which I can not be mad about. Jay’s matcha hit though and that was delicious.","Our conversation could not have been worse. We talked about threesomes, and different stand up jokes we could make with that. We also just ended up talking about Ansh Sarda which should not be recurring but it is. Whatever. Jacey’s name also came up and we reminisced about our time in New York."],ratings:{accessibility:2,cost:6,taste:6,workFriendly:7,design:7}},{date:"9/27/2026",title:"Nam Coffee",location:"304 Ord St, Los Angeles, CA 90012",paragraphs:["Jay Day Jay Day! We went climbing in the morning and are now stopping by a Vietnamese coffee place with Christina as part of Jay’s birthday! Jay and Christina both got the salted egg coffee while I chose the pandan matcha.","I was able to pay for Jay’s coffee hehe, and we sat outside larping like europeans in the middle of LA Chinatown. We ended up being nostalgic and talking about how much we have changed since coming to college, and compared our outlooks on life. We all pretty much agreed that we were pessimistic and pragmatic.","Jay, Christina and I then had an “argument” about who was the biggest name out of us three in terms of people wanting to meet you. I argued that Jay was the biggest name, but Christina and Jay both disagreed. Whatever. Drinks were so delicious and definitely powered me through the day."],ratings:{accessibility:6,cost:5,taste:8,workFriendly:4,design:4}},{date:"9/25/2026",title:"Kar Sweet",location:"4960 Melrose Ave, Los Angeles, CA 90029",paragraphs:["I came here as part of my first date with Yirui and it was a place I scouted out with the help of Jay. Both Jay and I have not been here, but the reviews online looked promising, and Jay said he’s been meaning to go.","We arrived and honestly it was less of a shop and more of a walk by window to get some coffee. I ordered the pistachio latte because it was said to be the top choice and I definitely do not regret it. It was super thick, strong, and pistachio like. It caught me off guard but after a quick mix, it felt perfect.","Yirui did not end up getting anything, but she took a small sip of mine and it was strong for her. There was only outdoor seating, so we ended up walking to the next destination immediately."],ratings:{accessibility:3,cost:5,taste:7,workFriendly:0,design:6}},{date:"9/22/2026",title:"Maru Coffee",location:"1019 S Santa Fe Ave, Los Angeles, CA 90021",paragraphs:["It is sort of hard to rank this cafe because I came here with Jay after he drove to LA boulders. We were waiting for his cousin so we ended up getting coffee! Maru coffee is a ranked lobby of performative LA POS. I felt so outmatched in my polo, jorts, and draw string bag.","It was way more spacious compared to Ktown cafes, and in the back was a thrift store with stupidly priced items. I definitely need to be multimillionaire to shop there but their pieces were insanely nice. I got a cream top coffee, and Jay got a matcha. I think my taste has developed since because I would have hated the coffee and matcha because it was too bitter, but I enjoyed every sip of the drink today.","We had the worst conversation about threesomes here, but conversation voyeurism is not going to sustain itself."],ratings:{accessibility:0,cost:7,taste:8,workFriendly:4,design:9.5}},{date:"9/18/2026",title:"20g Coffee",location:"3411 W 8th St, Los Angeles, CA 90005",paragraphs:["Third and final stop of bringing Sabrina around ktown. We arrived and Sophia and Sabrina could not drink anymore drinks, so she got a small tea and we sat down outside. I actually was negatively productive and my laptop ran out of charge. I ended up just sitting there and bopping to the music and bugging Sophia.","I actually do not remember what I did. It is really bad. I was just tired and sleepy."],ratings:{accessibility:5,cost:"X",taste:"X",workFriendly:7,design:7}},{date:"9/18/2026",title:"Damo Coffee",location:"3510 W 8th St, Los Angeles, CA 90005",paragraphs:["Second stop of the bring Sabrina around. We dragged her to Yuchun before this and absolutely destroyed her appetite, so we only got one drink which was the regular strawberry matcha. I made Sabrina drink both the strawberry paste and the matcha but she was like definitely needs to be mixed.","We did not really stay around at Damo since we could not work there so we walked to the next cafe instead. Sabrina’s only comments on the drink was that it was never mixed well enough and wanted the strawberry and matcha to be more incorporated."],ratings:{accessibility:6,cost:4,taste:8,workFriendly:4,design:7}},{date:"9/18/2026",title:"Memory Look",location:"2881 W Olympic Blvd, Los Angeles, CA 90006",paragraphs:["Sophia and I are bringing Sabrina around and this is the first stop of the day! We were both heavily sleep deprived so we got a coffee einspanner and a lychee tea. We tried sitting outside, however, the wifi was terrible so we moved in.","The coffee was delicious and definitely on the dessert end of drinks, but the lychee tea was a gulp of freshness. Originally, there were 3 lady baristas playing chill and relaxed Korean R&B, but then they switched shifts to 2 Korean men and they played some club and hip hop hits.","I was super distracted the entire time and it was fun to catch up with Sophia and Sabrina!"],ratings:{accessibility:8,cost:7,taste:7,workFriendly:6,design:7}},{date:"9/1/2026",title:"Damo Coffee",location:"3510 W 8th St, Los Angeles, CA 90005",paragraphs:["Damo is the LA POS place to go. Recently I have been feeling the Hojicha craze, but Damo’s hojicha was not that good. I also was not really here to work so I can’t really speak on that, but I did head to out of ordi right afterwards.","I felt like the biggest piece of shit since I had jorts on, a graphic tee, wired earbuds, lattice belt, drinks and salt bread. The highlight was literally just the salt bread. I got some garlic green onion and then also Taro. It was amazing, 10/10 would do again."],ratings:{accessibility:6,cost:4,taste:5,workFriendly:4,design:7}},{date:"9/1/2026",title:"Yeems Coffee",location:"3033 W 6th St #107, Los Angeles, CA 90020",paragraphs:["Oops! I might be writing this two weeks late. Anyways, I came to this cafe with Vivien and Andrew on a whim and we got some yummy drinks! I ended up getting a coffee einspanner. It was quite small, dark, and dingy.","We walked from the cafe to Tim’s coffee which Andrew knew had seats and would not mind us sitting there. It was a great time catching up with Vivien and Andrew, and we ended up just yapping instead of working. Vivien was filling out her applications to flavors and was crowdsourcing answers for her application.","Overall I would not go back to Yeems, but that is also just because I did not really go there."],ratings:{accessibility:3,cost:6,taste:7,workFriendly:2,design:5}},{date:"8/25/2026",title:"Motiq",location:"2789 W Olympic Blvd Suite 201, Los Angeles, CA 90006",paragraphs:["New year, new me, new name? Mi Cafe rebranded themselves to Motiq and they have leaned into the industrial modern aesthetic. Out with the colorful, modern interpreted paintings, and in with the concrete wall. All jokes aside they have revamped their menu and added much needed seating inside, so on a strictly study cafe standpoint it has gotten better.","Today is the second day of school, and as an excuse to work, I decided to come here alone! My computer has been acting funny but luckily, it is now charging and I can work again. On the drink side, I got a new Hojicha Latte, which is probably my favorite drink to my memory. It is earthy, rich, and creamy. I will definitely be coming back just for this hojicha latte.","Today, hopefully I can get some miscellaneous tasks done like reading, work, and research."],ratings:{accessibility:7,cost:6,taste:9,workFriendly:8,design:7}},{date:"4/26/2026",title:"Coffee MCO",location:"2580 W Olympic Blvd Unit #2, Los Angeles, CA 90006",paragraphs:["Not sure if you can tell, but I have been trying to cleanse caffeine recently. Not going too well because projects and work is piling.","This is my fourth time coming to this cafe, but first time since starting this journal. I had this bias against this cafe because I do not remember enjoying their drinks, and seating with outlets is sparse. I am happy to be proven half-wrong.","I came here with Jason and Jeremy, both coming off a 4am K-town day yesterday, and we got to work. I got a mason coffee which was the specialty caramel coffee. The caramel flavor came in just right, and surprisingly did not taste like syrup!","The downside of MCO was finding seating with outlets, but luckily after a small struggle, we managed to snag a table on the second floor. I spent the next 6 hours finishing the EE451 project."],ratings:{accessibility:8,cost:5,taste:8,workFriendly:6,design:7}},{date:"4/4/2026",title:"20g coffee",location:"3411 W 8th St, Los Angeles, CA 90005",paragraphs:["Jay recommended this cafe with highlights of being work friendly and their espresso top coconut drink being delicious. I do not think it necessarily lives up to the hype, but definitely will keep it in the rotation.","I woke up early today to come here with Jason, Brennen, and Jeremy. I can not accurately rate how easy it was to get here because Jason drove. Anyways, the cafe has an industrial rustic feel to it, with the atmosphere being quite loud for a cafe. It could just be the Saturday morning rush.","I think if I was just trying to catch up with some friends, this place would be excellent, but maybe not for work. Not to say there aren't any outlets scattered on the ground, it just doesn't feel the most suitable for working because of the loud music blasting as well."],ratings:{accessibility:4,cost:5,taste:6,workFriendly:8,design:7}},{date:"2/27/2026",title:"nothing but coffee",location:"3952 Wilshire Blvd, Los Angeles, CA 90010",paragraphs:["Granted I came here on a Friday afternoon, this place is completely empty. I mean it. After getting my coffee, the barista left to talk with his friend in the back and I am the only one in the cafe.","It is on the smaller side, but I had no trouble finding seating (literally the only one in shop). I got a lavender honey latte and it tastes alright, nothing amazing, on the sweeter side and tastes artificial. I had a brief chat with the barista, and he goes to Cal State Fullerton, which is a hour ride away from here. He is studying psychology but wants to finish his trade school for an automotive degree.","This place is quite nice because no one is here so I can snag the spots, but in general I really like their decor. It's minimalist, and they have a jar of dog treats!"],ratings:{accessibility:4,cost:6,taste:7,workFriendly:9,design:7}},{date:"2/22/2026",title:"cafe mogoo",location:"3980 Wilshire Blvd Ste 100, Los Angeles, CA 90005",paragraphs:["I am now on a regular Sunday schedule of playing volleyball in the morning and then going to cafe in the afternoon. Today, Livia joined me and we drove to cafe mogoo. There was plenty of parking, except we had to hunt for the parking lot.","The cafe was completely full, except for one spot, and funnily enough we ran into our TAC380 TA there. After stealing a chair, I sat by the bar area where there was plenty of outlets lining the entire row. I got a mocha latte, and safe to say, it tastes like water. This is one of the few times where I will say the drink tastes bad. Livia got some drink and orange chicken, and the chicken tastes like the vietnamese sweet chili sauce.","If you want to come here to have a good drink, don't. If you want to come here to have a cafe to study at, sure, but there are plenty of better options."],ratings:{accessibility:5,cost:5,taste:3,workFriendly:9,design:3}},{date:"2/21/2026",title:"KoffeeSki",location:"4003 Wilshire Blvd Unit G, Los Angeles, CA 90010",paragraphs:["I am officially back after escaping the depths of Ginsburg floor 2. I was not supposed to be at a cafe today, but volleyball was canceled for a boxing event, so Jay recommended this place.","It is quite far compared to the classics, but I must say it is worth the trip. I got their banana kick cream latte after overhearing the couple behind me say it was the best thing he's ever drank. The latte is nothing to write home about, but the cream top is just like a banana cream pie filling.","There is a lot of seating for how small this place is, and there are outlets at every one of these spots. I came on a Saturday afternoon, and after a small wait, I was able to snag a spot. I think my happiness is coming from romanticizing independent, adult life."],ratings:{accessibility:3,cost:8,taste:8,workFriendly:9,design:6}},{date:"1/18/2026",title:"Kaffee Bohnen",location:"2800 W Olympic Blvd Suite A, Los Angeles, CA 90006",paragraphs:["We are back for the new year with another classic cafe. Kaffee Bohnen is a store that gets overshadowed by the giants in the industry like Mi Cafe and MemoryLook, but I would put these cafes in the same tier.","When I was approaching the store, I saw a Korean F-boy who had an uncanny resemblance to Joseph; turns out, it was him. I told Livia and Ethan to come after they went to Holbox, and that spread to Kai, Ashley, and Joseph. So now I am here working with Livia, Ethan, and Lynn.","I was convinced to get the mocha latte, which is actually really delicious. It tastes exactly like hot chocolate coffee, but the atmosphere is exactly how I wanted it. There is nice AC, ample space for us to sit, and the wifi allows me to stream the lecture I missed from the first week of school."],ratings:{accessibility:9,cost:7,taste:8,workFriendly:10,design:9}},{date:"11/30/2025",title:"Mi Cafe",location:"2789 W Olympic Blvd Suite 201, Los Angeles, CA 90006",paragraphs:["Well well well. Like a moth to a flame, I end up at Mi Cafe. I just returned to LA after going home for Thanksgiving break, and there is no better way to regain my rhythm than to drink an overpriced, sweet drink.","Today, I ordered their strawberry matcha. I’ve already had their regular matcha cream top and blueberry version, so if I am going to be a repeat offender, I can’t also violate my rules by ordering the same drink.","The strawberry matcha, I am sorry to report, is a massive L to the Austin economy. The matcha creme top + the strawberry jam was SUPER thick. It was too sweet for my liking. Maybe it was because I cleansed myself with a week of home food. I will give myself a month to become delusional, and then the match will be good again!"],ratings:null},{date:"11/11/2025",title:"Kaffee Bohnen",location:"2800 W Olympic Blvd Suite A, Los Angeles, CA 90006",paragraphs:["Kaffee Bohnen is a fixer upper episode turned cafe renovation. They have very jolly decorations and it's just the start of November. The decorations are by far the coolest I have seen out of any cafe. It has a rustic, industrial feel and is super well lit. Everything about this place feels intentionally decorated, and I can really appreciate the details. I’m coming here with Jay; Aishu and Allison may join us but they are late.","There are two large tables with outlets on either end which are easily accessible. The only downside would be if this place gets crowded, then the amount of seating would be limited. I got a hazelnut latte and it's pretty bog standard. Nothing to complain about, but nothing to rave about either. Overall, Olympic ave is unbeaten with the number of great cafes within a walking distance."],ratings:{accessibility:8,cost:6,taste:6.5,workFriendly:9,design:10}},{date:"11/9/2025",title:"Mi Cafe",location:"2789 W Olympic Blvd Suite 201, Los Angeles, CA 90006",paragraphs:["Mi Cafe has, in my opinion, a really nice vibe because of the second story view over the street. It makes me feel like I am in Asia, sitting in a highrise while enjoying my cheap coffee. Aesthetically, the place could not be more basic; the most notable thing is the abundant outdoor seating. A few outlets are inside, with those being prime seats. Ran into Aishu and Allison today!","The drinks themselves are quite delicious. I would say its up there in terms of my favorite matcha to drink. I got the regular matcha creme top and sipped it without a straw. Not too sweet, not too bitter – just how I like it. The chair looked very uncomfortable, and by no means is it nap worthy, but it was not as bad as I thought it would be."],ratings:{accessibility:7,cost:6,taste:9,workFriendly:7,design:7}},{date:"11/7/2025",title:"Cafe Mak",location:"612 Shatto Pl, Los Angeles, CA 90005",paragraphs:["Cafe Mak is one of those places you feel like should be a museum but turned into a cafe after an unsuccessful venture. There are many oil paintings hanging around, and their furniture choice feels purposeful. I can only describe it as Stuart Little’s vision of a quaint cafe.","Getting here was alright; you do have to walk through a sketchier part of Wilshire. They have plenty of seating with outlets, but some of the seats make me feel uncomfortable. It is fleeced couches which is alright, but I am not the biggest fan. I got a matcha latte and a chicken pesto panini. The matcha is the right sweetness for me (dessert matcha), and the sandwich is alright at best. There is no AC; however, they keep fans running at all times which add to the ambiance. It feels like a cool east San Jose cafe."],ratings:{accessibility:7,cost:4,taste:7,workFriendly:10,design:6}},{date:"10/23/2025",title:"About Time Coffee",location:"3287 Wilshire Blvd B, Los Angeles, CA 90010",paragraphs:["About time is one of my favorites because of how work friendly it is. That is probably the only positive point of this place lol. The drinks are on the sweeter side, basically pure sugar if you get the wrong drink.","I’ve been here quite often, with various memories attached to this place, and most if not all are pleasant. Today I got a Dalgo Latte and it was a regular latte with sugar chunks that dissolved into the drink, progressively making it sweeter. I forgot about my drink for an hour and by the end, it tasted like pure syrup. I would recommend the Tiramisu Einspanner if you wanted a drink here.","Anyways, they have two stories, and their 2nd floor has a bar-like seating with chargers overlooking the first floor. I fw it heavy. They also have great looking dessert, but never got them before."],ratings:{accessibility:8,cost:5,taste:6,workFriendly:10,design:8}},{date:"10/19/2025",title:"Alchemist Coffee Project",location:"698 S Vermont Ave Ste 103, Los Angeles, CA 90005",paragraphs:["The Alchemist is a short 24 minute bus ride up the 204 and off the Vermont and 7th stop. I walked in and was greeted with a memory of coming here freshman year with the “girlies” (Maya, Megan, Anisha, Malina, and Emily). Can’t say it was pleasant; just a crazy memory pull.","There is a decent amount of seating, but most spots have outlets to charge devices. That is a huge plus considering my laptop’s battery life and 3.33 hour lecture.","I got a sparkling yuzu matcha. I never had it before and will never get it again. The order came out super quick. It tastes exactly like what the name suggests, but I can’t shake the taste of the concoctions Jay, Sophia, Tony, and I made that one night with Yirui’s yuzu jelly. That’s the only reason why the taste rating is lower."],ratings:{accessibility:9,cost:6,taste:5,workFriendly:9,design:6}},{date:"Background & Format",title:"How I Write My Cafe Journal",location:null,paragraphs:["I told my mom about my cafe adventures recently, and she mentioned I should write a lil’ blog post about each cafe I visit. Well, today I am starting! This one is less of an entry but more of a guideline for how each entry in the future will work.","Each entry will rank the place I go to and I will also limit myself to 150 words so I can get better at writing concisely and improve my vocabulary. My word to information ratio is not great.","Accessibility: How easy was it to get there from my apartment","Cost: Affordability","Taste: Does it taste like grass over ascension?","Work friendly: Outlets, tables, comfortability of chairs, spots available","Design:  Most vague category - how cool is the place decorated/is the idea original"],ratings:null}];function Jb(){const[r,e]=ue.useState(null),i=()=>e(null);return G.jsxs("div",{className:"ml-5 pt-1",children:[G.jsx("h3",{className:"text-sm font-bold mb-3",children:"I indulge a little sometimes"}),r===null&&G.jsx("nav",{className:"mb-6 flex flex-col gap-1",children:ui.map((a,l)=>G.jsx("button",{onClick:()=>e(l),className:"text-left text-blue-500 hover:underline text-xs",children:a.date?`${a.date} - ${a.title}`:a.title},l))}),r!==null&&G.jsxs(Kb,{children:[G.jsx("button",{onClick:i,className:"text-blue-500 hover:underline text-xs mb-2",children:"← Back to all posts"}),G.jsx("h2",{className:"text-sm font-bold",children:ui[r].title}),ui[r].location&&G.jsx("p",{className:"text-xs italic",children:ui[r].location}),ui[r].date&&G.jsx("p",{className:"text-xs text-gray-500 mb-2",children:ui[r].date}),ui[r].paragraphs.map((a,l)=>G.jsx("p",{className:"text-xs mt-1",children:a},l)),ui[r].ratings&&G.jsxs("div",{className:"mt-3 text-xs",children:[G.jsxs("p",{children:["Accessibility: ",ui[r].ratings.accessibility,"/10"]}),G.jsxs("p",{children:["Cost: ",ui[r].ratings.cost,"/10"]}),G.jsxs("p",{children:["Taste: ",ui[r].ratings.taste,"/10"]}),G.jsxs("p",{children:["Work Friendly: ",ui[r].ratings.workFriendly,"/10"]}),G.jsxs("p",{children:["Design: ",ui[r].ratings.design,"/10"]})]})]})]})}function Kb({className:r,children:e}){return G.jsx("div",{className:r,children:e})}function Qb(){return G.jsx(G.Fragment,{children:G.jsx(ml,{children:G.jsx(Jb,{})})})}const Jo=[{date:"10/7/2026",title:"Sleeping habits",lead:"Recently, my sleeping has gotten the yoyo diet treatment. I started with waking up early at 6am and working out first thing in the morning, but it immediately gets destroyed by me staying awake till 5am gossiping. Then, somehow after a 1-2 days of 8 hour sleep, I can get back to waking up at 7 am.",subheadings:[""],content:[[{type:"text",text:"One side effect of this, that I have been made aware of by my roommate Jay, is that the way I sleep also changes. Yesterday, I woke up with my torso and head off the bed, and apparently he found me sleeping with my neck craned back and legs dangling. I apparently have also been snoring much louder (a sign of deep sleep?)."},{type:"text",text:"My poor sleep could be attributed to the recent heat wave in LA, but I think we know why it has been this atrocious."}]]},{title:"PhD Dreams",lead:"Every few months or so, I get the sudden urge to just reset everything in my life and pursue a PhD. I could put off going to industry for a few years and continue to do something I enjoy doing. Life would be amazing!",subheadings:["For PhD","Against PhD"],content:[[{type:"text",text:"Choose my own research"},{type:"text",text:"Get to travel to cool research conventions"},{type:"text",text:"Unlock cooler jobs in the future"},{type:"text",text:"Get to be called Dr."}],[{type:"text",text:"Money"},{type:"text",text:"Happiness"},{type:"text",text:"Joy"},{type:"text",text:"Health"},{type:"text",text:"Liveliness"}]]},{title:"Unique Sentences",lead:"Things I could never come up with",subheadings:["List"],content:[[{type:"text",text:"If I wanted to cheat on you, I would’ve done it already"},{type:"text",text:"Jesus made me so funny"},{type:"text",text:"Hey Apple (intern referring to someone based on where they worked)"},{type:"text",text:"Is that a WiFi password or something"}]]},{title:"Yearly Meetup",lead:"Happy New Year!",subheadings:["Yummies"],content:[[{type:"text",text:"Today was my yearly meetup with high school friends before they disappear for another 11.5 months. Every time I meet up with them, I revert back into my highschool self, and it is so simple and soothing."},{type:"text",text:"Today we got some caribbean jerk chicken and I traded some with Ryan for some pork. It was quite delicious. The seasoning was much more flavorful than I thought it would be. I was initially skeptical of the restaurant choice because for some reason I envisioned the food to be similar to the Ethiopian food we had for Megan’s birthday."}]]},{title:"Pillow Screams",lead:"Emotions so strong, the only way to express them are to scream into a pillow",subheadings:['"Negative Pillow Scream Count"','"Positive Pillow Scream Count"'],content:[[{type:"text",text:"I started this website on 11/30/2025, so anything before Spring 2026 is not accurate. I can only guess based on vibes."},{type:"text",text:"Fall 2023: Too many to count"},{type:"text",text:"Spring 2024: if fall 2023 = x, maybe like x/4"},{type:"text",text:"Summer 2024: 0"},{type:"text",text:"Fall 2024: 0"},{type:"text",text:"Spring 2025: 17"},{type:"text",text:"Summer 2025: 36"},{type:"text",text:"Fall 2025: 13"},{type:"text",text:"Spring 2026: 25"}],[{type:"text",text:"Again, started this website finishing my Junior year fall semester; it is based on retrospect"},{type:"text",text:"Fall 2023: 0"},{type:"text",text:"Spring 2024: 4"},{type:"text",text:"Summer 2024: 2"},{type:"text",text:"Fall 2024: 10"},{type:"text",text:"Spring 2025: 22"},{type:"text",text:"Summer 2025: 3"},{type:"text",text:"Fall 2025: 12"},{type:"text",text:"Spring 2026: 2"}]]}];function $b(){const[r,e]=ue.useState(null),i=()=>e(null);return G.jsxs("div",{className:"ml-5 pt-1 w-1/2",children:[G.jsx("h3",{className:"text-sm font-bold mb-3",children:"I think a little sometimes"}),r===null&&G.jsx("nav",{className:"mb-6 flex flex-col gap-1",children:Jo.map((a,l)=>G.jsx("button",{onClick:()=>e(l),className:"text-left text-blue-500 hover:underline text-xs",children:a.title},l))}),r!==null&&G.jsxs(eE,{children:[G.jsx("button",{onClick:i,className:"text-blue-500 hover:underline text-xs mb-2",children:"← Back to all posts"}),G.jsx("h2",{className:"font-bold",children:Jo[r].title}),G.jsx("p",{className:"text-xs",children:Jo[r].lead}),Jo[r].subheadings.map((a,l)=>G.jsxs("div",{className:"my-3",children:[G.jsx("h3",{className:"text-[0.85rem] font-bold",children:a}),Jo[r].content[l].map((u,f)=>G.jsx("p",{className:"text-xs mt-3",children:u.text},f))]},l))]})]})}function eE({className:r,children:e}){return G.jsx("div",{className:r,children:e})}function tE(){return G.jsx(G.Fragment,{children:G.jsx(ml,{children:G.jsx($b,{})})})}function nE(){return G.jsxs(G.Fragment,{children:[G.jsx("h3",{className:"text-sm ml-5 pt-1 font-bold",children:"I am me a little sometimes"}),G.jsx("p",{className:"text-xs ml-5 pt-1",children:"I'm Austin, studying cecs @ usc, love to frolic"}),G.jsx("p",{className:"text-xs ml-5 pt-1",children:"Life Long Goals: stay silly, stay happy"}),G.jsx("p",{className:"text-xs ml-5 pt-1",children:"Current Problems: sleep schedule, caffeine addiction, black jeans"})]})}function iE(){return G.jsx(G.Fragment,{children:G.jsx(ml,{children:G.jsx(nE,{})})})}const Bv=[{month:"Dec",year:"2026",embedUrl:"https://open.spotify.com/embed/track/323YaufZaHurr9qFY93kr7?utm_source=generator&si=1aef11834e1a4755"},{month:"Nov",year:"2026",embedUrl:"https://open.spotify.com/embed/track/5duv82C2CNzzXexT6N7Mxf?utm_source=generator&si=2799ee59ab244b0d"},{month:"Oct",year:"2026",embedUrl:"https://open.spotify.com/embed/track/7JW8FRWVCOQDs40IjEXdPi?utm_source=generator&si=c3986fb2ae034312"},{month:"Sep",year:"2026",embedUrl:"https://open.spotify.com/track/1zHUEIQ6yzaWBzhNCV1SGW"},{month:"Aug",year:"2026",embedUrl:"https://open.spotify.com/track/5z7rLXNooodcvsK0SQp10I"},{month:"Jul",year:"2026",embedUrl:"https://open.spotify.com/track/5ruzrDWcT0vuJIOMW7gMnW"},{month:"Jun",year:"2026",embedUrl:"https://open.spotify.com/track/66dQdXAbtuPdSasezCQVZE"},{month:"May",year:"2026",embedUrl:"https://open.spotify.com/track/3NRDLYyqIXja0UElvdzjkB?si=ee4365d162bd4d2d"},{month:"Apr",year:"2026",embedUrl:"https://open.spotify.com/track/5PYrRnaRsCOOE0c65L4y2M?si=296d4cc6f09f4b7d"},{month:"Mar",year:"2026",embedUrl:"https://open.spotify.com/track/0CVbCtcdXAIw00YBXXbneu?si=20587faab7ec4820"},{month:"Feb",year:"2026",embedUrl:"https://open.spotify.com/track/22BeTyERsitYBJVZohJxOT?si=758f9ec61df54c05"}];function aE(r){if(r.includes("/embed/"))return r;const e=r.match(/open\.spotify\.com\/track\/([a-zA-Z0-9]+)/);return e?.[1]?`https://open.spotify.com/embed/track/${e[1]}`:r}const sE=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],rE=["January","February","March","April","May","June","July","August","September","October","November","December"];function zv(r){const e=sE.indexOf(r);if(e!==-1)return e;const i=rE.indexOf(r);return i!==-1?i:Number.MAX_SAFE_INTEGER}function Hv({song:r}){return G.jsxs("div",{className:"w-full max-w-md",children:[G.jsxs("p",{className:"text-xs mb-2",children:[r.month," ",r.year]}),G.jsx("iframe",{title:`Spotify embed ${r.month} ${r.year}`,src:aE(r.embedUrl),width:"100%",height:"152",allow:"autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",loading:"lazy",className:"block"})]})}function oE(){const[r,e]=ue.useState(null),i=ue.useMemo(()=>{const l=[];for(const u of Bv)l.includes(u.year)||l.push(u.year);return l},[]),a=ue.useMemo(()=>r?Bv.filter(l=>l.year===r).slice().sort((l,u)=>zv(l.month)-zv(u.month)):[],[r]);return G.jsxs("div",{className:"w-full pt-1",children:[G.jsxs("div",{className:"ml-5 w-1/2",children:[G.jsx("h3",{className:"text-sm font-bold mb-3",children:"I listen a little sometimes"}),r===null&&G.jsx("nav",{className:"mb-6 flex flex-col gap-1",children:i.map(l=>G.jsx("button",{onClick:()=>e(l),className:"text-left text-blue-500 hover:underline text-xs",children:l},l))}),r!==null&&G.jsx("button",{onClick:()=>e(null),className:"text-blue-500 hover:underline text-xs mb-2",children:"← Back to years"})]}),r!==null&&G.jsxs("div",{className:"relative mx-auto mt-4 w-full max-w-3xl pb-2",children:[G.jsx("div",{"aria-hidden":"true",className:"absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gray-300"}),G.jsx("div",{className:"relative flex flex-col gap-6",children:a.map((l,u)=>G.jsxs("div",{className:"grid grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] items-start gap-x-4",children:[G.jsx("div",{className:u%2===0?"flex justify-end":"",children:u%2===0&&G.jsx(Hv,{song:l})}),G.jsx("div",{className:"relative z-10 flex justify-center",children:G.jsx("span",{className:"mt-1 block h-2 w-2 rounded-full bg-gray-700 ring-2 ring-white"})}),G.jsx("div",{children:u%2!==0&&G.jsx(Hv,{song:l})})]},`${l.month}-${l.year}-${u}`))})]})]})}function lE(){return G.jsx(G.Fragment,{children:G.jsx(ml,{children:G.jsx(oE,{})})})}const Sp="ar-hunt:session-token";function fx(){try{const r=window.localStorage.getItem(Sp);return r&&/^[0-9a-f]{64}$/i.test(r)?r:null}catch{return null}}function uE(r){if(!(!r||!/^[0-9a-f]{64}$/i.test(r)))try{window.localStorage.setItem(Sp,r)}catch{}}function Ac(){try{window.localStorage.removeItem(Sp)}catch{}}const cE="/assets/world-1-DUNJbPWi.png",Eh=["world-1","world-2","world-3","world-4"],ps=[{id:"world-1",numberLabel:"1",title:"World 1",imageUrl:cE},{id:"world-2",numberLabel:"2",title:"World 2"},{id:"world-3",numberLabel:"3",title:"World 3"},{id:"world-4",numberLabel:"4",title:"World 4"},{id:"world-5",numberLabel:"5",title:"World 5"},{id:"world-6",numberLabel:"6",title:"World 6"},{id:"world-7",numberLabel:"7",title:"World 7"},{id:"world-8",numberLabel:"8",title:"World 8"},{id:"world-final",numberLabel:"★",title:"Final World",isFinal:!0}];function fE(r){if(r)return ps.find(e=>e.id===r)}const Th=5e3,kd={solvedIds:[],unlockedIds:[...Eh]};function gl(){const r="https://ar-hunt-api.austintsai2014.workers.dev".trim();return r?r.replace(/\/+$/,""):null}function Mp(r=!1){const e={};r&&(e["Content-Type"]="application/json");const i=fx();return i&&(e["X-Ar-Hunt-Session"]=i),e}function wc(r){if(Array.isArray(r.solvedIds)&&Array.isArray(r.unlockedIds))return{solvedIds:r.solvedIds,unlockedIds:r.unlockedIds}}async function dx(r){const e=gl();if(!e)return{status:"unconfigured",message:"Set VITE_AR_HUNT_API_URL to enable Google sign-in."};try{const i=await fetch(`${e}/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({credential:r})});let a={};try{a=await i.json()}catch{}const l=wc(a);return!i.ok||!a.user||!l?{status:"error",message:a.message??"Google sign-in failed. Try again."}:(uE(a.sessionToken??i.headers.get("X-Ar-Hunt-Session")??void 0),{status:"ok",user:a.user,progress:l})}catch{return{status:"error",message:"Network error during Google sign-in."}}}async function hx(){const r=gl(),e=fx();if(Ac(),!(!r||!e))try{await fetch(`${r}/auth/logout`,{method:"POST",headers:{"X-Ar-Hunt-Session":e}})}catch{}}async function dE(){const r=gl();if(!r)return{status:"unconfigured",progress:kd};try{const e=await fetch(`${r}/progress`,{method:"GET",headers:Mp()});let i={};try{i=await e.json()}catch{}const a=wc(i);return!e.ok||!a?{status:"error",message:i.message??"Could not load progress from server.",progress:kd}:(i.authenticated||Ac(),{status:"ok",authenticated:!!i.authenticated,user:i.user??null,progress:a})}catch{return{status:"error",message:"Network error while loading progress.",progress:kd}}}async function Vd(r,e){const i=gl();if(!i)return{status:"unconfigured",message:"Server-side validation isn't connected yet. Set VITE_AR_HUNT_API_URL to load this puzzle."};const a=new URLSearchParams;e?.limit&&a.set("limit",String(e.limit)),e?.before&&a.set("before",String(e.before));const l=a.toString()?`?${a.toString()}`:"";try{const u=await fetch(`${i}/puzzle/${encodeURIComponent(r)}${l}`,{method:"GET",headers:Mp()});let f={};try{f=await u.json()}catch{}if(u.status===401)return Ac(),{status:"unauthenticated",message:f.message??"Sign in with Google to view this puzzle."};const m=wc(f);return u.status===403?{status:"locked",message:f.message??"This world is locked. Complete more unlocked worlds first.",progress:m}:!u.ok||!m||!f.user?{status:"error",message:f.message??"Could not load puzzle right now."}:{status:"ok",user:f.user,prompt:f.prompt??"",guidelines:Array.isArray(f.guidelines)?f.guidelines:[],essayParagraphs:Array.isArray(f.essayParagraphs)?f.essayParagraphs:void 0,guesses:Array.isArray(f.guesses)?f.guesses:[],hasMoreGuesses:!!f.hasMoreGuesses,solved:!!f.solved,progress:m}}catch{return{status:"error",message:"Network error while loading puzzle."}}}async function hE(r,e){const i=gl();if(!i)return{status:"unconfigured",message:"Guess received, but server-side validation isn't connected yet."};try{const a=await fetch(`${i}/guess`,{method:"POST",headers:Mp(!0),body:JSON.stringify({guess:r,puzzleId:e})});let l={};try{l=await a.json()}catch{}if(a.status===401)return Ac(),{status:"unauthenticated",message:l.message??"Sign in with Google to submit guesses."};const u=wc(l);if(a.status===403)return{status:"locked",message:l.message??"This world is locked. Complete more unlocked worlds first.",progress:u};if(a.status===429){const f=Number(a.headers.get("Retry-After")),m=Number.isFinite(f)&&f>0?f*1e3:Th,h=typeof l.retryAfterMs=="number"&&l.retryAfterMs>0?l.retryAfterMs:m;return{status:"cooldown",message:l.message??"Too fast — please wait before guessing again.",retryAfterMs:h,progress:u}}return a.ok?l.status==="hint"?{status:"hint",message:l.message??"Close — keep going!",cooldownMs:typeof l.cooldownMs=="number"&&l.cooldownMs>=0?l.cooldownMs:0,guessEntry:l.guessEntry,progress:u}:l.status==="correct"||l.correct?{status:"correct",message:l.message??"Correct!",cooldownMs:typeof l.cooldownMs=="number"&&l.cooldownMs>=0?l.cooldownMs:0,guessEntry:l.guessEntry,progress:u}:{status:"incorrect",message:l.message??"Not quite. Try again!",cooldownMs:typeof l.cooldownMs=="number"&&l.cooldownMs>=0?l.cooldownMs:Th,guessEntry:l.guessEntry,progress:u}:{status:"error",message:l.message??"Could not validate guess right now. Try again."}}catch{return{status:"error",message:"Network error while checking your guess. Try again."}}}const Gv="google-identity-services-script",pE="https://accounts.google.com/gsi/client";function px({onCredential:r,size:e="medium"}){const i=ue.useRef(null),a=ue.useRef(r);ue.useEffect(()=>{a.current=r},[r]);const l="348370675242-cfpa8nppn872h38ggnhujff4spdgmnhh.apps.googleusercontent.com".trim();return ue.useEffect(()=>{if(!l||!i.current)return;const u=()=>{!window.google?.accounts.id||!i.current||(i.current.innerHTML="",window.google.accounts.id.initialize({client_id:l,callback:m=>{m.credential&&a.current(m.credential)}}),window.google.accounts.id.renderButton(i.current,{theme:"filled_black",size:e,shape:"pill",text:"signin_with"}))};if(window.google?.accounts.id){u();return}let f=document.getElementById(Gv);return f||(f=document.createElement("script"),f.id=Gv,f.src=pE,f.async=!0,f.defer=!0,document.head.appendChild(f)),f.addEventListener("load",u),()=>{f?.removeEventListener("load",u)}},[l,e]),l?G.jsx("div",{ref:i,className:"inline-flex min-h-[32px] items-center"}):G.jsx("span",{className:"text-[11px] text-white/50",children:"Set VITE_GOOGLE_CLIENT_ID for sign-in"})}const bp="188",mE=0,kv=1,gE=2,rc=1,vE=2,nl=3,js=0,ti=1,Ca=2,Xr=0,al=1,Vv=2,Wv=3,Xv=4,_E=5,Wr=100,xE=101,yE=102,SE=103,ME=104,bE=200,EE=201,TE=202,AE=203,mx=204,gx=205,wE=206,RE=207,CE=208,DE=209,NE=210,LE=211,UE=212,OE=213,PE=214,Ah=0,wh=1,Rh=2,ll=3,Ch=4,Dh=5,Nh=6,Lh=7,vx=0,IE=1,FE=2,Pa=0,_x=1,xx=2,yx=3,Ep=4,Sx=5,Mx=6,bx=7,Ex=300,ys=301,Js=302,oc=303,lc=304,Uh=1e3,Na=1001,Oh=1002,an=1003,Wd=1004,qv=1005,ei=1006,BE=1007,Yr=1008,di=1009,Tx=1010,Ax=1011,ul=1012,Tp=1013,Ki=1014,Fi=1015,Qi=1016,Ap=1017,wp=1018,Zr=1020,wx=35902,Rx=35899,Cx=1021,Dx=1022,ji=1023,Ba=1026,Da=1027,Nx=1028,Rp=1029,Ks=1030,Cp=1031,Dp=1033,uc=33776,cc=33777,fc=33778,dc=33779,Ph=35840,Ih=35841,Fh=35842,Bh=35843,zh=36196,Hh=37492,Gh=37496,kh=37488,Vh=37489,gc=37490,Wh=37491,Xh=37808,qh=37809,Yh=37810,Zh=37811,jh=37812,Jh=37813,Kh=37814,Qh=37815,$h=37816,ep=37817,tp=37818,np=37819,ip=37820,ap=37821,sp=36492,rp=36494,op=36495,lp=36283,up=36284,vc=36285,cp=36286,zE=3200,fp=0,HE=1,gs="",Ti="srgb",_c="srgb-linear",xc="linear",It="srgb",Xd=7680,GE=519,kE=512,VE=513,WE=514,Lx=515,XE=516,qE=517,Ux=518,Ox=519,YE=35044,Yv="300 es",Bi=2e3,cl=2001;function ZE(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function yc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jE(){const r=yc("canvas");return r.style.display="block",r}const Zv={};function jv(...r){const e="THREE."+r.shift();console.log(e,...r)}function Px(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function at(...r){r=Px(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...r)}}function Nt(...r){r=Px(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...r)}}function La(...r){const e=r.join(" ");e in Zv||(Zv[e]=!0,at(...r))}function JE(r,e,i){return new Promise(function(a,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:a()}}setTimeout(u,i)})}const KE={[Ah]:Ah,[Rh]:Nh,[Ch]:Ch,[ll]:Dh,[wh]:wh,[Nh]:Rh,[Lh]:Lh,[Dh]:ll};class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(i)===-1&&a[e].push(i)}hasEventListener(e,i){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(i)!==-1}removeEventListener(e,i){const a=this._listeners;if(a===void 0)return;const l=a[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const a=i[e.type];if(a!==void 0){e.target=this;const l=a.slice(0);for(let u=0,f=l.length;u<f;u++)l[u].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=Math.PI/180,dp=180/Math.PI;function vl(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[i&63|128]+Pn[i>>8&255]+"-"+Pn[i>>16&255]+Pn[i>>24&255]+Pn[a&255]+Pn[a>>8&255]+Pn[a>>16&255]+Pn[a>>24&255]).toLowerCase()}function mt(r,e,i){return Math.max(e,Math.min(i,r))}function QE(r,e){return(r%e+e)%e}function Yd(r,e,i){return(1-i)*r+i*e}function hp(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Np(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $E(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const i=Np(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/i,-1)}function eT(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const i=Np(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*i)}const Hp=class Hp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,a=this.y,l=e.elements;return this.x=l[0]*i+l[3]*a+l[6],this.y=l[1]*i+l[4]*a+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=mt(this.x,e.x,i.x),this.y=mt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=mt(this.x,e,i),this.y=mt(this.y,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(mt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(mt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y;return i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const a=Math.cos(i),l=Math.sin(i),u=this.x-e.x,f=this.y-e.y;return this.x=u*a-f*l+e.x,this.y=u*l+f*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hp.prototype.isVector2=!0;let je=Hp;class $r{constructor(e=0,i=0,a=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=a,this._w=l}static slerpFlat(e,i,a,l,u,f,m){let h=a[l+0],p=a[l+1],g=a[l+2],v=a[l+3],_=u[f+0],b=u[f+1],E=u[f+2],R=u[f+3];if(v!==R||h!==_||p!==b||g!==E){let S=h*_+p*b+g*E+v*R;S<0&&(_=-_,b=-b,E=-E,R=-R,S=-S);let M=1-m;if(S<.9995){const C=Math.acos(S),I=Math.sin(C);M=Math.sin(M*C)/I,m=Math.sin(m*C)/I,h=h*M+_*m,p=p*M+b*m,g=g*M+E*m,v=v*M+R*m}else{h=h*M+_*m,p=p*M+b*m,g=g*M+E*m,v=v*M+R*m;const C=1/Math.sqrt(h*h+p*p+g*g+v*v);h*=C,p*=C,g*=C,v*=C}}e[i]=h,e[i+1]=p,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,a,l,u,f){const m=a[l],h=a[l+1],p=a[l+2],g=a[l+3],v=u[f],_=u[f+1],b=u[f+2],E=u[f+3];return e[i]=m*E+g*v+h*b-p*_,e[i+1]=h*E+g*_+p*v-m*b,e[i+2]=p*E+g*b+m*_-h*v,e[i+3]=g*E-m*v-h*_-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,a,l){return this._x=e,this._y=i,this._z=a,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const a=e._x,l=e._y,u=e._z,f=e._order,m=Math.cos,h=Math.sin,p=m(a/2),g=m(l/2),v=m(u/2),_=h(a/2),b=h(l/2),E=h(u/2);switch(f){case"XYZ":this._x=_*g*v+p*b*E,this._y=p*b*v-_*g*E,this._z=p*g*E+_*b*v,this._w=p*g*v-_*b*E;break;case"YXZ":this._x=_*g*v+p*b*E,this._y=p*b*v-_*g*E,this._z=p*g*E-_*b*v,this._w=p*g*v+_*b*E;break;case"ZXY":this._x=_*g*v-p*b*E,this._y=p*b*v+_*g*E,this._z=p*g*E+_*b*v,this._w=p*g*v-_*b*E;break;case"ZYX":this._x=_*g*v-p*b*E,this._y=p*b*v+_*g*E,this._z=p*g*E-_*b*v,this._w=p*g*v+_*b*E;break;case"YZX":this._x=_*g*v+p*b*E,this._y=p*b*v+_*g*E,this._z=p*g*E-_*b*v,this._w=p*g*v-_*b*E;break;case"XZY":this._x=_*g*v-p*b*E,this._y=p*b*v-_*g*E,this._z=p*g*E+_*b*v,this._w=p*g*v+_*b*E;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const a=i/2,l=Math.sin(a);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,a=i[0],l=i[4],u=i[8],f=i[1],m=i[5],h=i[9],p=i[2],g=i[6],v=i[10],_=a+m+v;if(_>0){const b=.5/Math.sqrt(_+1);this._w=.25/b,this._x=(g-h)*b,this._y=(u-p)*b,this._z=(f-l)*b}else if(a>m&&a>v){const b=2*Math.sqrt(1+a-m-v);this._w=(g-h)/b,this._x=.25*b,this._y=(l+f)/b,this._z=(u+p)/b}else if(m>v){const b=2*Math.sqrt(1+m-a-v);this._w=(u-p)/b,this._x=(l+f)/b,this._y=.25*b,this._z=(h+g)/b}else{const b=2*Math.sqrt(1+v-a-m);this._w=(f-l)/b,this._x=(u+p)/b,this._y=(h+g)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let a=e.dot(i)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,i){const a=this.angleTo(e);if(a===0)return this;const l=Math.min(1,i/a);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const a=e._x,l=e._y,u=e._z,f=e._w,m=i._x,h=i._y,p=i._z,g=i._w;return this._x=a*g+f*m+l*p-u*h,this._y=l*g+f*h+u*m-a*p,this._z=u*g+f*p+a*h-l*m,this._w=f*g-a*m-l*h-u*p,this._onChangeCallback(),this}slerp(e,i){let a=e._x,l=e._y,u=e._z,f=e._w,m=this.dot(e);m<0&&(a=-a,l=-l,u=-u,f=-f,m=-m);let h=1-i;if(m<.9995){const p=Math.acos(m),g=Math.sin(p);h=Math.sin(h*p)/g,i=Math.sin(i*p)/g,this._x=this._x*h+a*i,this._y=this._y*h+l*i,this._z=this._z*h+u*i,this._w=this._w*h+f*i,this._onChangeCallback()}else this._x=this._x*h+a*i,this._y=this._y*h+l*i,this._z=this._z*h+u*i,this._w=this._w*h+f*i,this.normalize();return this}slerpQuaternions(e,i,a){return this.copy(e).slerp(i,a)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),l=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gp=class Gp{constructor(e=0,i=0,a=0){this.x=e,this.y=i,this.z=a}set(e,i,a){return a===void 0&&(a=this.z),this.x=e,this.y=i,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Jv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Jv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,a=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*a+u[6]*l,this.y=u[1]*i+u[4]*a+u[7]*l,this.z=u[2]*i+u[5]*a+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,a=this.y,l=this.z,u=e.elements,f=1/(u[3]*i+u[7]*a+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*a+u[8]*l+u[12])*f,this.y=(u[1]*i+u[5]*a+u[9]*l+u[13])*f,this.z=(u[2]*i+u[6]*a+u[10]*l+u[14])*f,this}applyQuaternion(e){const i=this.x,a=this.y,l=this.z,u=e.x,f=e.y,m=e.z,h=e.w,p=2*(f*l-m*a),g=2*(m*i-u*l),v=2*(u*a-f*i);return this.x=i+h*p+f*v-m*g,this.y=a+h*g+m*p-u*v,this.z=l+h*v+u*g-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,a=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*a+u[8]*l,this.y=u[1]*i+u[5]*a+u[9]*l,this.z=u[2]*i+u[6]*a+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=mt(this.x,e.x,i.x),this.y=mt(this.y,e.y,i.y),this.z=mt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=mt(this.x,e,i),this.y=mt(this.y,e,i),this.z=mt(this.z,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(mt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const a=e.x,l=e.y,u=e.z,f=i.x,m=i.y,h=i.z;return this.x=l*h-u*m,this.y=u*f-a*h,this.z=a*m-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const a=e.dot(this)/i;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Zd.copy(this).projectOnVector(e),this.sub(Zd)}reflect(e){return this.sub(Zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(e)/i;return Math.acos(mt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,a=this.y-e.y,l=this.z-e.z;return i*i+a*a+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,a){const l=Math.sin(i)*e;return this.x=l*Math.sin(a),this.y=Math.cos(i)*e,this.z=l*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,a){return this.x=e*Math.sin(i),this.y=a,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=a,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(e),this.y=i,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gp.prototype.isVector3=!0;let K=Gp;const Zd=new K,Jv=new $r,kp=class kp{constructor(e,i,a,l,u,f,m,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,a,l,u,f,m,h,p)}set(e,i,a,l,u,f,m,h,p){const g=this.elements;return g[0]=e,g[1]=l,g[2]=m,g[3]=i,g[4]=u,g[5]=h,g[6]=a,g[7]=f,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(e,i,a){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,l=i.elements,u=this.elements,f=a[0],m=a[3],h=a[6],p=a[1],g=a[4],v=a[7],_=a[2],b=a[5],E=a[8],R=l[0],S=l[3],M=l[6],C=l[1],I=l[4],O=l[7],B=l[2],L=l[5],x=l[8];return u[0]=f*R+m*C+h*B,u[3]=f*S+m*I+h*L,u[6]=f*M+m*O+h*x,u[1]=p*R+g*C+v*B,u[4]=p*S+g*I+v*L,u[7]=p*M+g*O+v*x,u[2]=_*R+b*C+E*B,u[5]=_*S+b*I+E*L,u[8]=_*M+b*O+E*x,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[1],l=e[2],u=e[3],f=e[4],m=e[5],h=e[6],p=e[7],g=e[8];return i*f*g-i*m*p-a*u*g+a*m*h+l*u*p-l*f*h}invert(){const e=this.elements,i=e[0],a=e[1],l=e[2],u=e[3],f=e[4],m=e[5],h=e[6],p=e[7],g=e[8],v=g*f-m*p,_=m*h-g*u,b=p*u-f*h,E=i*v+a*_+l*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=v*R,e[1]=(l*p-g*a)*R,e[2]=(m*a-l*f)*R,e[3]=_*R,e[4]=(g*i-l*h)*R,e[5]=(l*u-m*i)*R,e[6]=b*R,e[7]=(a*h-p*i)*R,e[8]=(f*i-a*u)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,a,l,u,f,m){const h=Math.cos(u),p=Math.sin(u);return this.set(a*h,a*p,-a*(h*f+p*m)+f+e,-l*p,l*h,-l*(-p*f+h*m)+m+i,0,0,1),this}scale(e,i){return La("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jd.makeScale(e,i)),this}rotate(e){return La("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jd.makeRotation(-e)),this}translate(e,i){return La("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,a=e.elements;for(let l=0;l<9;l++)if(i[l]!==a[l])return!1;return!0}fromArray(e,i=0){for(let a=0;a<9;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kp.prototype.isMatrix3=!0;let st=kp;const jd=new st,Kv=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qv=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tT(){const r={enabled:!0,workingColorSpace:_c,spaces:{},convert:function(l,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===It&&(l.r=Ia(l.r),l.g=Ia(l.g),l.b=Ia(l.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===It&&(l.r=qr(l.r),l.g=qr(l.g),l.b=qr(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===gs?xc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,f){return l.copy(this.spaces[f].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[_c]:{primaries:e,whitePoint:a,transfer:xc,toXYZ:Kv,fromXYZ:Qv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:a,transfer:It,toXYZ:Kv,fromXYZ:Qv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),r}const Et=tT();function Ia(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Lr;class nT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Lr===void 0&&(Lr=yc("canvas")),Lr.width=e.width,Lr.height=e.height;const l=Lr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),a=Lr}return a.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=yc("canvas");i.width=e.width,i.height=e.height;const a=i.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const l=a.getImageData(0,0,e.width,e.height),u=l.data;for(let f=0;f<u.length;f++)u[f]=Ia(u[f]/255)*255;return a.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(Ia(i[a]/255)*255):i[a]=Ia(i[a]);return{data:i,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let iT=0;class Lp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=vl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let f=0,m=l.length;f<m;f++)l[f].isDataTexture?u.push(Jd(l[f].image)):u.push(Jd(l[f]))}else u=Jd(l);a.url=u}return i||(e.images[this.uuid]=a),a}}function Jd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nT.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}let aT=0;const Kd=new K;class Hn extends $s{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,a=Na,l=Na,u=ei,f=Yr,m=ji,h=di,p=Hn.DEFAULT_ANISOTROPY,g=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=vl(),this.name="",this.source=new Lp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=l,this.magFilter=u,this.minFilter=f,this.anisotropy=p,this.format=m,this.internalFormat=null,this.type=h,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kd).x}get height(){return this.source.getSize(Kd).y}get depth(){return this.source.getSize(Kd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const a=e[i];if(a===void 0){at(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){at(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&a&&l.isVector2&&a.isVector2||l&&a&&l.isVector3&&a.isVector3||l&&a&&l.isMatrix3&&a.isMatrix3?l.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uh:e.x=e.x-Math.floor(e.x);break;case Na:e.x=e.x<0?0:1;break;case Oh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uh:e.y=e.y-Math.floor(e.y);break;case Na:e.y=e.y<0?0:1;break;case Oh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Ex;Hn.DEFAULT_ANISOTROPY=1;const Vp=class Vp{constructor(e=0,i=0,a=0,l=1){this.x=e,this.y=i,this.z=a,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,a,l){return this.x=e,this.y=i,this.z=a,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,a=this.y,l=this.z,u=this.w,f=e.elements;return this.x=f[0]*i+f[4]*a+f[8]*l+f[12]*u,this.y=f[1]*i+f[5]*a+f[9]*l+f[13]*u,this.z=f[2]*i+f[6]*a+f[10]*l+f[14]*u,this.w=f[3]*i+f[7]*a+f[11]*l+f[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const i=mt(e.w,-1,1);this.w=2*Math.acos(i);const a=Math.sqrt(1-i*i);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let i,a,l,u;const h=e.elements,p=h[0],g=h[4],v=h[8],_=h[1],b=h[5],E=h[9],R=h[2],S=h[6],M=h[10];if(Math.abs(g-_)<.01&&Math.abs(v-R)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+R)<.1&&Math.abs(E+S)<.1&&Math.abs(p+b+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(p+1)/2,O=(b+1)/2,B=(M+1)/2,L=(g+_)/4,x=(v+R)/4,D=(E+S)/4;return I>O&&I>B?I<.01?(a=0,l=.707106781,u=.707106781):(a=Math.sqrt(I),l=L/a,u=x/a):O>B?O<.01?(a=.707106781,l=0,u=.707106781):(l=Math.sqrt(O),a=L/l,u=D/l):B<.01?(a=.707106781,l=.707106781,u=0):(u=Math.sqrt(B),a=x/u,l=D/u),this.set(a,l,u,i),this}let C=Math.sqrt((S-E)*(S-E)+(v-R)*(v-R)+(_-g)*(_-g));return Math.abs(C)<.001&&(C=1),this.x=(S-E)/C,this.y=(v-R)/C,this.z=(_-g)/C,this.w=Math.acos((p+b+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=mt(this.x,e.x,i.x),this.y=mt(this.y,e.y,i.y),this.z=mt(this.z,e.z,i.z),this.w=mt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=mt(this.x,e,i),this.y=mt(this.y,e,i),this.z=mt(this.z,e,i),this.w=mt(this.w,e,i),this}clampLength(e,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(mt(a,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,a){return this.x=e.x+(i.x-e.x)*a,this.y=e.y+(i.y-e.y)*a,this.z=e.z+(i.z-e.z)*a,this.w=e.w+(i.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vp.prototype.isVector4=!0;let jt=Vp;class sT extends $s{constructor(e=1,i=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=a.depth,this.scissor=new jt(0,0,e,i),this.scissorTest=!1,this.viewport=new jt(0,0,e,i),this.textures=[];const l=a.count;for(let u=0;u<l;u++)this.textures[u]=new Hn({width:e,height:i,depth:a.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,a=1){if(this.width!==e||this.height!==i||this.depth!==a){this.width=e,this.height=i,this.depth=a;for(let u=0,f=this.textures.length;u<f;u++){const m=this.textures[u],h=m.images?m.images[0]:m.image;h.width=e,h.height=i,h.depth=a,m.isData3DTexture!==!0&&(m.isArrayTexture=h.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=e,l.image.height=i,l.image.depth=a),this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Lp(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends sT{constructor(e=1,i=1,a={}){super(e,i,a),this.isWebGLRenderTarget=!0}}class Ix extends Hn{constructor(e=null,i=1,a=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:a,depth:l},this.magFilter=an,this.minFilter=an,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rT extends Hn{constructor(e=null,i=1,a=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:a,depth:l},this.magFilter=an,this.minFilter=an,this.wrapR=Na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const bc=class bc{constructor(e,i,a,l,u,f,m,h,p,g,v,_,b,E,R,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,a,l,u,f,m,h,p,g,v,_,b,E,R,S)}set(e,i,a,l,u,f,m,h,p,g,v,_,b,E,R,S){const M=this.elements;return M[0]=e,M[4]=i,M[8]=a,M[12]=l,M[1]=u,M[5]=f,M[9]=m,M[13]=h,M[2]=p,M[6]=g,M[10]=v,M[14]=_,M[3]=b,M[7]=E,M[11]=R,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(e){const i=this.elements,a=e.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(e){const i=this.elements,a=e.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,a){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,i,a){return this.set(e.x,i.x,a.x,0,e.y,i.y,a.y,0,e.z,i.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,a=e.elements,l=1/Ur.setFromMatrixColumn(e,0).length(),u=1/Ur.setFromMatrixColumn(e,1).length(),f=1/Ur.setFromMatrixColumn(e,2).length();return i[0]=a[0]*l,i[1]=a[1]*l,i[2]=a[2]*l,i[3]=0,i[4]=a[4]*u,i[5]=a[5]*u,i[6]=a[6]*u,i[7]=0,i[8]=a[8]*f,i[9]=a[9]*f,i[10]=a[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,a=e.x,l=e.y,u=e.z,f=Math.cos(a),m=Math.sin(a),h=Math.cos(l),p=Math.sin(l),g=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const _=f*g,b=f*v,E=m*g,R=m*v;i[0]=h*g,i[4]=-h*v,i[8]=p,i[1]=b+E*p,i[5]=_-R*p,i[9]=-m*h,i[2]=R-_*p,i[6]=E+b*p,i[10]=f*h}else if(e.order==="YXZ"){const _=h*g,b=h*v,E=p*g,R=p*v;i[0]=_+R*m,i[4]=E*m-b,i[8]=f*p,i[1]=f*v,i[5]=f*g,i[9]=-m,i[2]=b*m-E,i[6]=R+_*m,i[10]=f*h}else if(e.order==="ZXY"){const _=h*g,b=h*v,E=p*g,R=p*v;i[0]=_-R*m,i[4]=-f*v,i[8]=E+b*m,i[1]=b+E*m,i[5]=f*g,i[9]=R-_*m,i[2]=-f*p,i[6]=m,i[10]=f*h}else if(e.order==="ZYX"){const _=f*g,b=f*v,E=m*g,R=m*v;i[0]=h*g,i[4]=E*p-b,i[8]=_*p+R,i[1]=h*v,i[5]=R*p+_,i[9]=b*p-E,i[2]=-p,i[6]=m*h,i[10]=f*h}else if(e.order==="YZX"){const _=f*h,b=f*p,E=m*h,R=m*p;i[0]=h*g,i[4]=R-_*v,i[8]=E*v+b,i[1]=v,i[5]=f*g,i[9]=-m*g,i[2]=-p*g,i[6]=b*v+E,i[10]=_-R*v}else if(e.order==="XZY"){const _=f*h,b=f*p,E=m*h,R=m*p;i[0]=h*g,i[4]=-v,i[8]=p*g,i[1]=_*v+R,i[5]=f*g,i[9]=b*v-E,i[2]=E*v-b,i[6]=m*g,i[10]=R*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oT,e,lT)}lookAt(e,i,a){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),us.crossVectors(a,ci),us.lengthSq()===0&&(Math.abs(a.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),us.crossVectors(a,ci)),us.normalize(),Lu.crossVectors(ci,us),l[0]=us.x,l[4]=Lu.x,l[8]=ci.x,l[1]=us.y,l[5]=Lu.y,l[9]=ci.y,l[2]=us.z,l[6]=Lu.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const a=e.elements,l=i.elements,u=this.elements,f=a[0],m=a[4],h=a[8],p=a[12],g=a[1],v=a[5],_=a[9],b=a[13],E=a[2],R=a[6],S=a[10],M=a[14],C=a[3],I=a[7],O=a[11],B=a[15],L=l[0],x=l[4],D=l[8],V=l[12],z=l[1],W=l[5],Q=l[9],Z=l[13],re=l[2],ae=l[6],N=l[10],U=l[14],q=l[3],$=l[7],fe=l[11],F=l[15];return u[0]=f*L+m*z+h*re+p*q,u[4]=f*x+m*W+h*ae+p*$,u[8]=f*D+m*Q+h*N+p*fe,u[12]=f*V+m*Z+h*U+p*F,u[1]=g*L+v*z+_*re+b*q,u[5]=g*x+v*W+_*ae+b*$,u[9]=g*D+v*Q+_*N+b*fe,u[13]=g*V+v*Z+_*U+b*F,u[2]=E*L+R*z+S*re+M*q,u[6]=E*x+R*W+S*ae+M*$,u[10]=E*D+R*Q+S*N+M*fe,u[14]=E*V+R*Z+S*U+M*F,u[3]=C*L+I*z+O*re+B*q,u[7]=C*x+I*W+O*ae+B*$,u[11]=C*D+I*Q+O*N+B*fe,u[15]=C*V+I*Z+O*U+B*F,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],a=e[4],l=e[8],u=e[12],f=e[1],m=e[5],h=e[9],p=e[13],g=e[2],v=e[6],_=e[10],b=e[14],E=e[3],R=e[7],S=e[11],M=e[15],C=h*b-p*_,I=m*b-p*v,O=m*_-h*v,B=f*b-p*g,L=f*_-h*g,x=f*v-m*g;return i*(R*C-S*I+M*O)-a*(E*C-S*B+M*L)+l*(E*I-R*B+M*x)-u*(E*O-R*L+S*x)}determinantAffine(){const e=this.elements,i=e[0],a=e[4],l=e[8],u=e[1],f=e[5],m=e[9],h=e[2],p=e[6],g=e[10];return i*(f*g-m*p)-a*(u*g-m*h)+l*(u*p-f*h)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,a){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=a),this}invert(){const e=this.elements,i=e[0],a=e[1],l=e[2],u=e[3],f=e[4],m=e[5],h=e[6],p=e[7],g=e[8],v=e[9],_=e[10],b=e[11],E=e[12],R=e[13],S=e[14],M=e[15],C=i*m-a*f,I=i*h-l*f,O=i*p-u*f,B=a*h-l*m,L=a*p-u*m,x=l*p-u*h,D=g*R-v*E,V=g*S-_*E,z=g*M-b*E,W=v*S-_*R,Q=v*M-b*R,Z=_*M-b*S,re=C*Z-I*Q+O*W+B*z-L*V+x*D;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ae=1/re;return e[0]=(m*Z-h*Q+p*W)*ae,e[1]=(l*Q-a*Z-u*W)*ae,e[2]=(R*x-S*L+M*B)*ae,e[3]=(_*L-v*x-b*B)*ae,e[4]=(h*z-f*Z-p*V)*ae,e[5]=(i*Z-l*z+u*V)*ae,e[6]=(S*O-E*x-M*I)*ae,e[7]=(g*x-_*O+b*I)*ae,e[8]=(f*Q-m*z+p*D)*ae,e[9]=(a*z-i*Q-u*D)*ae,e[10]=(E*L-R*O+M*C)*ae,e[11]=(v*O-g*L-b*C)*ae,e[12]=(m*V-f*W-h*D)*ae,e[13]=(i*W-a*V+l*D)*ae,e[14]=(R*I-E*B-S*C)*ae,e[15]=(g*B-v*I+_*C)*ae,this}scale(e){const i=this.elements,a=e.x,l=e.y,u=e.z;return i[0]*=a,i[4]*=l,i[8]*=u,i[1]*=a,i[5]*=l,i[9]*=u,i[2]*=a,i[6]*=l,i[10]*=u,i[3]*=a,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,a,l))}makeTranslation(e,i,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),a=Math.sin(e);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const a=Math.cos(i),l=Math.sin(i),u=1-a,f=e.x,m=e.y,h=e.z,p=u*f,g=u*m;return this.set(p*f+a,p*m-l*h,p*h+l*m,0,p*m+l*h,g*m+a,g*h-l*f,0,p*h-l*m,g*h+l*f,u*h*h+a,0,0,0,0,1),this}makeScale(e,i,a){return this.set(e,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,i,a,l,u,f){return this.set(1,a,u,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,a){const l=this.elements,u=i._x,f=i._y,m=i._z,h=i._w,p=u+u,g=f+f,v=m+m,_=u*p,b=u*g,E=u*v,R=f*g,S=f*v,M=m*v,C=h*p,I=h*g,O=h*v,B=a.x,L=a.y,x=a.z;return l[0]=(1-(R+M))*B,l[1]=(b+O)*B,l[2]=(E-I)*B,l[3]=0,l[4]=(b-O)*L,l[5]=(1-(_+M))*L,l[6]=(S+C)*L,l[7]=0,l[8]=(E+I)*x,l[9]=(S-C)*x,l[10]=(1-(_+R))*x,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,a){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return a.set(1,1,1),i.identity(),this;let f=Ur.set(l[0],l[1],l[2]).length();const m=Ur.set(l[4],l[5],l[6]).length(),h=Ur.set(l[8],l[9],l[10]).length();u<0&&(f=-f),Ui.copy(this);const p=1/f,g=1/m,v=1/h;return Ui.elements[0]*=p,Ui.elements[1]*=p,Ui.elements[2]*=p,Ui.elements[4]*=g,Ui.elements[5]*=g,Ui.elements[6]*=g,Ui.elements[8]*=v,Ui.elements[9]*=v,Ui.elements[10]*=v,i.setFromRotationMatrix(Ui),a.x=f,a.y=m,a.z=h,this}makePerspective(e,i,a,l,u,f,m=Bi,h=!1){const p=this.elements,g=2*u/(i-e),v=2*u/(a-l),_=(i+e)/(i-e),b=(a+l)/(a-l);let E,R;if(h)E=u/(f-u),R=f*u/(f-u);else if(m===Bi)E=-(f+u)/(f-u),R=-2*f*u/(f-u);else if(m===cl)E=-f/(f-u),R=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+m);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,a,l,u,f,m=Bi,h=!1){const p=this.elements,g=2/(i-e),v=2/(a-l),_=-(i+e)/(i-e),b=-(a+l)/(a-l);let E,R;if(h)E=1/(f-u),R=f/(f-u);else if(m===Bi)E=-2/(f-u),R=-(f+u)/(f-u);else if(m===cl)E=-1/(f-u),R=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+m);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,a=e.elements;for(let l=0;l<16;l++)if(i[l]!==a[l])return!1;return!0}fromArray(e,i=0){for(let a=0;a<16;a++)this.elements[a]=e[a+i];return this}toArray(e=[],i=0){const a=this.elements;return e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=a[3],e[i+4]=a[4],e[i+5]=a[5],e[i+6]=a[6],e[i+7]=a[7],e[i+8]=a[8],e[i+9]=a[9],e[i+10]=a[10],e[i+11]=a[11],e[i+12]=a[12],e[i+13]=a[13],e[i+14]=a[14],e[i+15]=a[15],e}};bc.prototype.isMatrix4=!0;let Qt=bc;const Ur=new K,Ui=new Qt,oT=new K(0,0,0),lT=new K(1,1,1),us=new K,Lu=new K,ci=new K,$v=new Qt,e_=new $r;class Ss{constructor(e=0,i=0,a=0,l=Ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=a,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,a,l=this._order){return this._x=e,this._y=i,this._z=a,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,a=!0){const l=e.elements,u=l[0],f=l[4],m=l[8],h=l[1],p=l[5],g=l[9],v=l[2],_=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,b),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(m,b),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(mt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,b),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(h,u));break;case"ZYX":this._y=Math.asin(-mt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,b),this._z=Math.atan2(h,u)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(m,b));break;case"XZY":this._z=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(m,u)):(this._x=Math.atan2(-g,b),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,a){return $v.makeRotationFromQuaternion(e),this.setFromRotationMatrix($v,i,a)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return e_.setFromEuler(this),this.setFromQuaternion(e_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ss.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uT=0;const t_=new K,Or=new $r,Ea=new Qt,Uu=new K,Ko=new K,cT=new K,fT=new $r,n_=new K(1,0,0),i_=new K(0,1,0),a_=new K(0,0,1),s_={type:"added"},dT={type:"removed"},Pr={type:"childadded",child:null},Qd={type:"childremoved",child:null};let $d=!0,eh=!0;class hi extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hi.DEFAULT_UP.clone();const e=new K,i=new Ss,a=new $r,l=new K(1,1,1);function u(){a.setFromEuler(i,!1)}function f(){i.setFromQuaternion(a,void 0,!1)}i._onChange(u),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qt},normalMatrix:{value:new st}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=$d,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Or.setFromAxisAngle(e,i),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,i){return Or.setFromAxisAngle(e,i),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(n_,e)}rotateY(e){return this.rotateOnAxis(i_,e)}rotateZ(e){return this.rotateOnAxis(a_,e)}translateOnAxis(e,i){return t_.copy(e).applyQuaternion(this.quaternion),this.position.add(t_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(n_,e)}translateY(e){return this.translateOnAxis(i_,e)}translateZ(e){return this.translateOnAxis(a_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(e,i,a){e.isVector3?Uu.copy(e):Uu.set(e,i,a);const l=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(Ko,Uu,this.up):Ea.lookAt(Uu,Ko,this.up),this.quaternion.setFromRotationMatrix(Ea),l&&(Ea.extractRotation(l.matrixWorld),Or.setFromRotationMatrix(Ea),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(s_),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(dT),Qd.child=e,this.dispatchEvent(Qd),Qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(s_),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let a=0,l=this.children.length;a<l;a++){const f=this.children[a].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,a=[]){this[e]===i&&a.push(this);const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].getObjectsByProperty(e,i,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,cT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,fT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,a=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*a-u[8]*l,u[13]+=a-u[1]*i-u[5]*a-u[9]*l,u[14]+=l-u[2]*i-u[6]*a-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].updateMatrixWorld(e)}updateWorldMatrix(e,i,a=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),i===!0){const u=this.children;for(let f=0,m=u.length;f<m;f++)u[f].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){const i=e===void 0||typeof e=="string",a={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(m=>({...m,boundingBox:m.boundingBox?m.boundingBox.toJSON():void 0,boundingSphere:m.boundingSphere?m.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(m=>({...m})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(m,h){return m[h.uuid]===void 0&&(m[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const m=this.geometry.parameters;if(m!==void 0&&m.shapes!==void 0){const h=m.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const v=h[p];u(e.shapes,v)}else u(e.shapes,h)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const m=[];for(let h=0,p=this.material.length;h<p;h++)m.push(u(e.materials,this.material[h]));l.material=m}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let m=0;m<this.children.length;m++)l.children.push(this.children[m].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let m=0;m<this.animations.length;m++){const h=this.animations[m];l.animations.push(u(e.animations,h))}}if(i){const m=f(e.geometries),h=f(e.materials),p=f(e.textures),g=f(e.images),v=f(e.shapes),_=f(e.skeletons),b=f(e.animations),E=f(e.nodes);m.length>0&&(a.geometries=m),h.length>0&&(a.materials=h),p.length>0&&(a.textures=p),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),_.length>0&&(a.skeletons=_),b.length>0&&(a.animations=b),E.length>0&&(a.nodes=E)}return a.object=l,a;function f(m){const h=[];for(const p in m){const g=m[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let a=0;a<e.children.length;a++){const l=e.children[a];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return La('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$d}static set DEFAULT_MATRIX_AUTO_UPDATE(e){La('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$d=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return La('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){La('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=e}}hi.DEFAULT_UP=new K(0,1,0);class Ys extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hT={type:"move"};class th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const a of e.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,a){let l=null,u=null,f=null;const m=this._targetRay,h=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,a),M=this._getHandJoint(p,R);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=g.position.distanceTo(v.position),b=.02,E=.005;p.inputState.pinching&&_>b+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=b-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,a),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));m!==null&&(l=i.getPose(e.targetRaySpace,a),l===null&&u!==null&&(l=u),l!==null&&(m.matrix.fromArray(l.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,l.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(l.linearVelocity)):m.hasLinearVelocity=!1,l.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(l.angularVelocity)):m.hasAngularVelocity=!1,this.dispatchEvent(hT)))}return m!==null&&(m.visible=l!==null),h!==null&&(h.visible=u!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const a=new Ys;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[i.jointName]=a,e.add(a)}return e.joints[i.jointName]}}const Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function nh(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class At{constructor(e,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,a)}set(e,i,a){if(i===void 0&&a===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,i),this}setRGB(e,i,a,l=Et.workingColorSpace){return this.r=e,this.g=i,this.b=a,Et.colorSpaceToWorking(this,l),this}setHSL(e,i,a,l=Et.workingColorSpace){if(e=QE(e,1),i=mt(i,0,1),a=mt(a,0,1),i===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+i):a+i-a*i,f=2*a-u;this.r=nh(f,u,e+1/3),this.g=nh(f,u,e),this.b=nh(f,u,e-1/3)}return Et.colorSpaceToWorking(this,l),this}setStyle(e,i=Ti){function a(u){u!==void 0&&parseFloat(u)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const f=l[1],m=l[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return a(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(m))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:at("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(u,16),i);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ti){const a=Bx[e.toLowerCase()];return a!==void 0?this.setHex(a,i):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return Et.workingToColorSpace(In.copy(this),e),Math.round(mt(In.r*255,0,255))*65536+Math.round(mt(In.g*255,0,255))*256+Math.round(mt(In.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Et.workingColorSpace){Et.workingToColorSpace(In.copy(this),i);const a=In.r,l=In.g,u=In.b,f=Math.max(a,l,u),m=Math.min(a,l,u);let h,p;const g=(m+f)/2;if(m===f)h=0,p=0;else{const v=f-m;switch(p=g<=.5?v/(f+m):v/(2-f-m),f){case a:h=(l-u)/v+(l<u?6:0);break;case l:h=(u-a)/v+2;break;case u:h=(a-l)/v+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,i=Et.workingColorSpace){return Et.workingToColorSpace(In.copy(this),i),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Ti){Et.workingToColorSpace(In.copy(this),e);const i=In.r,a=In.g,l=In.b;return e!==Ti?`color(${e} ${i.toFixed(3)} ${a.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(l*255)})`}offsetHSL(e,i,a){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+i,Oi.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,a){return this.r=e.r+(i.r-e.r)*a,this.g=e.g+(i.g-e.g)*a,this.b=e.b+(i.b-e.b)*a,this}lerpHSL(e,i){this.getHSL(Oi),e.getHSL(Gs),Oi.s===0&&(Oi.h=Gs.h),Gs.s===0&&(Gs.h=Oi.h);const a=Yd(Oi.h,Gs.h,i),l=Yd(Oi.s,Gs.s,i),u=Yd(Oi.l,Gs.l,i);return this.setHSL(a,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,a=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*a+u[6]*l,this.g=u[1]*i+u[4]*a+u[7]*l,this.b=u[2]*i+u[5]*a+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new At;At.NAMES=Bx;class pT extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Pi=new K,Ta=new K,ih=new K,Aa=new K,Ir=new K,Fr=new K,r_=new K,ah=new K,sh=new K,rh=new K,oh=new jt,lh=new jt,uh=new jt;class vs{constructor(e=new K,i=new K,a=new K){this.a=e,this.b=i,this.c=a}static getNormal(e,i,a,l){l.subVectors(a,i),Pi.subVectors(e,i),l.cross(Pi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,a,l,u){Pi.subVectors(l,i),Ta.subVectors(a,i),ih.subVectors(e,i);const f=Pi.dot(Pi),m=Pi.dot(Ta),h=Pi.dot(ih),p=Ta.dot(Ta),g=Ta.dot(ih),v=f*p-m*m;if(v===0)return u.set(0,0,0),null;const _=1/v,b=(p*h-m*g)*_,E=(f*g-m*h)*_;return u.set(1-b-E,E,b)}static containsPoint(e,i,a,l){return this.getBarycoord(e,i,a,l,Aa)===null?!1:Aa.x>=0&&Aa.y>=0&&Aa.x+Aa.y<=1}static getInterpolation(e,i,a,l,u,f,m,h){return this.getBarycoord(e,i,a,l,Aa)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(u,Aa.x),h.addScaledVector(f,Aa.y),h.addScaledVector(m,Aa.z),h)}static getInterpolatedAttribute(e,i,a,l,u,f){return oh.setScalar(0),lh.setScalar(0),uh.setScalar(0),oh.fromBufferAttribute(e,i),lh.fromBufferAttribute(e,a),uh.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(oh,u.x),f.addScaledVector(lh,u.y),f.addScaledVector(uh,u.z),f}static isFrontFacing(e,i,a,l){return Pi.subVectors(a,i),Ta.subVectors(e,i),Pi.cross(Ta).dot(l)<0}set(e,i,a){return this.a.copy(e),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(e,i,a,l){return this.a.copy(e[i]),this.b.copy(e[a]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,a,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Ta.subVectors(this.a,this.b),Pi.cross(Ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vs.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return vs.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,a,l,u){return vs.getInterpolation(e,this.a,this.b,this.c,i,a,l,u)}containsPoint(e){return vs.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vs.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const a=this.a,l=this.b,u=this.c;let f,m;Ir.subVectors(l,a),Fr.subVectors(u,a),ah.subVectors(e,a);const h=Ir.dot(ah),p=Fr.dot(ah);if(h<=0&&p<=0)return i.copy(a);sh.subVectors(e,l);const g=Ir.dot(sh),v=Fr.dot(sh);if(g>=0&&v<=g)return i.copy(l);const _=h*v-g*p;if(_<=0&&h>=0&&g<=0&&h-g>0)return f=h/(h-g),i.copy(a).addScaledVector(Ir,f);rh.subVectors(e,u);const b=Ir.dot(rh),E=Fr.dot(rh);if(E>=0&&b<=E)return i.copy(u);const R=b*p-h*E;if(R<=0&&p>=0&&E<=0)return m=p/(p-E),i.copy(a).addScaledVector(Fr,m);const S=g*E-b*v;if(S<=0&&v-g>=0&&b-E>=0)return r_.subVectors(u,l),m=(v-g)/(v-g+(b-E)),i.copy(l).addScaledVector(r_,m);const M=1/(S+R+_);return f=R*M,m=_*M,i.copy(a).addScaledVector(Ir,f).addScaledVector(Fr,m)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _l{constructor(e=new K(1/0,1/0,1/0),i=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i+=3)this.expandByPoint(Ii.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,a=e.count;i<a;i++)this.expandByPoint(Ii.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,a=e.length;i<a;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const a=Ii.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const u=a.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let f=0,m=u.count;f<m;f++)e.isMesh===!0?e.getVertexPosition(f,Ii):Ii.fromBufferAttribute(u,f),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ou.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Ou.copy(a.boundingBox)),Ou.applyMatrix4(e.matrixWorld),this.union(Ou)}const l=e.children;for(let u=0,f=l.length;u<f;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let i,a;return e.normal.x>0?(i=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),i<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qo),Pu.subVectors(this.max,Qo),Br.subVectors(e.a,Qo),zr.subVectors(e.b,Qo),Hr.subVectors(e.c,Qo),!ch(mT,Br,zr,Hr,Pu)))return!1;cs.subVectors(zr,Br),fs.subVectors(Hr,zr),ks.subVectors(Br,Hr);let i=[0,-cs.z,cs.y,0,-fs.z,fs.y,0,-ks.z,ks.y,cs.z,0,-cs.x,fs.z,0,-fs.x,ks.z,0,-ks.x,-cs.y,cs.x,0,-fs.y,fs.x,0,-ks.y,ks.x,0];return ch(i,Br,zr,Hr,Pu)?(Iu.crossVectors(cs,fs),i=[Iu.x,Iu.y,Iu.z],ch(i,Br,zr,Hr,Pu)):!1}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wa=[new K,new K,new K,new K,new K,new K,new K,new K],Ii=new K,Ou=new _l,Br=new K,zr=new K,Hr=new K,cs=new K,fs=new K,ks=new K,Qo=new K,Pu=new K,Iu=new K,Vs=new K,mT=[1,0,0,0,1,0,0,0,1];function ch(r,e,i,a,l){for(let u=0,f=r.length-3;u<=f;u+=3){Vs.fromArray(r,u);const m=l.x*Math.abs(Vs.x)+l.y*Math.abs(Vs.y)+l.z*Math.abs(Vs.z),h=e.dot(Vs),p=i.dot(Vs),g=a.dot(Vs);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>m)return!1}return!0}const vn=new K,Fu=new je;let gT=0;class Zs extends $s{constructor(e,i,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=a,this.usage=YE,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?Np(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,a){e*=this.itemSize,a*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[a+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Fu.fromBufferAttribute(this,i),Fu.applyMatrix3(e),this.setXY(i,Fu.x,Fu.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,a=this.count;i<a;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,a=this.count;i<a;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,a=this.count;i<a;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let a=this.array[e*this.itemSize+i];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,i,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+i]=a,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,a){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=i,this.array[e+1]=a,this}setXYZ(e,i,a,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),a=this._normalize(a),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=l,this}setXYZW(e,i,a,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),a=this._normalize(a),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=a,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):$E(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):eT(e,this.array)}}class zx extends Zs{constructor(e,i,a){super(new Uint16Array(e),i,a)}}class Hx extends Zs{constructor(e,i,a){super(new Uint32Array(e),i,a)}}class An extends Zs{constructor(e,i,a){super(new Float32Array(e),i,a)}}const vT=new _l,$o=new K,fh=new K;class Up{constructor(e=new K,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const a=this.center;i!==void 0?a.copy(i):vT.setFromPoints(e).getCenter(a);let l=0;for(let u=0,f=e.length;u<f;u++)l=Math.max(l,a.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const a=this.center.distanceToSquared(e);return i.copy(e),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const i=$o.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),l=(a-this.radius)*.5;this.center.addScaledVector($o,l/a),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(fh)),this.expandByPoint($o.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _T=0;const Ei=new Qt,dh=new hi,Gr=new K,fi=new _l,el=new _l,Xi=new K,Bu=new K,zu=new K;class ta extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ZE(e)?Hx:zx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,a=0){this.groups.push({start:e,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new st().getNormalMatrix(e);a.applyNormalMatrix(u),a.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,a){return Ei.makeTranslation(e,i,a),this.applyMatrix4(Ei),this}scale(e,i,a){return Ei.makeScale(e,i,a),this.applyMatrix4(Ei),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new An(a,3))}else{const a=Math.min(e.length,i.count);for(let l=0;l<a;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _l);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let a=0,l=i.length;a<l;a++){const u=i[a];fi.setFromBufferAttribute(u),this.morphTargetsRelative?(Bu.addVectors(this.boundingBox.min,fi.min),zu.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Bu),this.boundingBox.expandByPoint(zu)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Up);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const a=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let u=0,f=i.length;u<f;u++){const m=i[u];el.setFromBufferAttribute(m),this.morphTargetsRelative?(Bu.addVectors(fi.min,el.min),zu.addVectors(fi.max,el.max),fi.expandByPoint(Bu),fi.expandByPoint(zu)):(fi.expandByPoint(el.min),fi.expandByPoint(el.max))}fi.getCenter(a);let l=0;for(let u=0,f=e.count;u<f;u++)Xi.fromBufferAttribute(e,u),l=Math.max(l,a.distanceToSquared(Xi));if(i)for(let u=0,f=i.length;u<f;u++){const m=i[u],h=this.morphTargetsRelative;for(let p=0,g=m.count;p<g;p++)Xi.fromBufferAttribute(m,p),h&&(Gr.fromBufferAttribute(e,p),Xi.add(Gr)),l=Math.max(l,a.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,l=i.normal,u=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==a.count)&&(f=new Zs(new Float32Array(4*a.count),4),this.setAttribute("tangent",f));const m=[],h=[],p=new Uint8Array(a.count);for(let V=0;V<a.count;V++)m[V]=new K,h[V]=new K;const g=new K,v=new K,_=new K,b=new je,E=new je,R=new je,S=new K,M=new K;function C(V,z,W){p[V]=p[z]=p[W]=1,g.fromBufferAttribute(a,V),v.fromBufferAttribute(a,z),_.fromBufferAttribute(a,W),b.fromBufferAttribute(u,V),E.fromBufferAttribute(u,z),R.fromBufferAttribute(u,W),v.sub(g),_.sub(g),E.sub(b),R.sub(b);const Q=1/(E.x*R.y-R.x*E.y);isFinite(Q)&&(S.copy(v).multiplyScalar(R.y).addScaledVector(_,-E.y).multiplyScalar(Q),M.copy(_).multiplyScalar(E.x).addScaledVector(v,-R.x).multiplyScalar(Q),m[V].add(S),m[z].add(S),m[W].add(S),h[V].add(M),h[z].add(M),h[W].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let V=0,z=I.length;V<z;++V){const W=I[V],Q=W.start,Z=W.count;for(let re=Q,ae=Math.min(e.count,Q+Z);re<ae;re+=3)C(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const O=new K,B=new K,L=new K,x=new K;function D(V){L.fromBufferAttribute(l,V),x.copy(L);const z=m[V];O.copy(z),O.sub(L.multiplyScalar(L.dot(z))).normalize(),O.lengthSq()===0&&(Math.abs(x.x)<.9?O.set(1,0,0):O.set(0,1,0),O.crossVectors(x,O).normalize()),B.crossVectors(x,z);const Q=B.dot(h[V])<0?-1:1;f.setXYZW(V,O.x,O.y,O.z,Q)}for(let V=0,z=a.count;V<z;++V)p[V]&&D(V);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==i.count)a=new Zs(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let _=0,b=a.count;_<b;_++)a.setXYZ(_,0,0,0);const l=new K,u=new K,f=new K,m=new K,h=new K,p=new K,g=new K,v=new K;if(e)for(let _=0,b=e.count;_<b;_+=3){const E=e.getX(_+0),R=e.getX(_+1),S=e.getX(_+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,S),g.subVectors(f,u),v.subVectors(l,u),g.cross(v),m.fromBufferAttribute(a,E),h.fromBufferAttribute(a,R),p.fromBufferAttribute(a,S),m.add(g),h.add(g),p.add(g),a.setXYZ(E,m.x,m.y,m.z),a.setXYZ(R,h.x,h.y,h.z),a.setXYZ(S,p.x,p.y,p.z)}else for(let _=0,b=i.count;_<b;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),f.fromBufferAttribute(i,_+2),g.subVectors(f,u),v.subVectors(l,u),g.cross(v),a.setXYZ(_+0,g.x,g.y,g.z),a.setXYZ(_+1,g.x,g.y,g.z),a.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,a=e.count;i<a;i++)Xi.fromBufferAttribute(e,i),Xi.normalize(),e.setXYZ(i,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(m,h){const p=m.array,g=m.itemSize,v=m.normalized,_=new p.constructor(h.length*g);let b=0,E=0;for(let R=0,S=h.length;R<S;R++){m.isInterleavedBufferAttribute?b=h[R]*m.data.stride+m.offset:b=h[R]*g;for(let M=0;M<g;M++)_[E++]=p[b++]}return new Zs(_,g,v)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ta,a=this.index.array,l=this.attributes;for(const m in l){const h=l[m],p=e(h,a);i.setAttribute(m,p)}const u=this.morphAttributes;for(const m in u){const h=[],p=u[m];for(let g=0,v=p.length;g<v;g++){const _=p[g],b=e(_,a);h.push(b)}i.morphAttributes[m]=h}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let m=0,h=f.length;m<h;m++){const p=f[m];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const h in a){const p=a[h];e.data.attributes[h]=p.toJSON(e.data)}const l={};let u=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let v=0,_=p.length;v<_;v++){const b=p[v];g.push(b.toJSON(e.data))}g.length>0&&(l[h]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const m=this.boundingSphere;return m!==null&&(e.data.boundingSphere=m.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const l=e.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const u=e.morphAttributes;for(const p in u){const g=[],v=u[p];for(let _=0,b=v.length;_<b;_++)g.push(v[_].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,g=f.length;p<g;p++){const v=f[p];this.addGroup(v.start,v.count,v.materialIndex)}const m=e.boundingBox;m!==null&&(this.boundingBox=m.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new K,xT=new K,yT=new st;class ms{constructor(e=new K(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,a,l){return this.normal.set(e,i,a),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,a){const l=hh.subVectors(a,i).cross(xT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,a=!0){const l=e.delta(hh),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return a===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return i<0&&a>0||a<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const a=i||yT.getNormalMatrix(e),l=this.coplanarPoint(hh).applyMatrix4(e),u=this.normal.applyMatrix3(a).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ST=0;class xl extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=vl(),this.name="",this.type="Material",this.blending=al,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mx,this.blendDst=gx,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=GE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xd,this.stencilZFail=Xd,this.stencilZPass=Xd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const a=e[i];if(a===void 0){at(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){at(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(a):l&&l.isVector2&&a&&a.isVector2||l&&l.isEuler&&a&&a.isEuler||l&&l.isVector3&&a&&a.isVector3?l.copy(a):this[i]=a}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function l(u){const f=[];for(const m in u){const h=u[m];delete h.metadata,f.push(h)}return f}if(i){const u=l(e.textures),f=l(e.images);u.length>0&&(a.textures=u),f.length>0&&(a.images=f)}return a}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new At().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new ms().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new je().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let a=null;if(i!==null){const l=i.length;a=new Array(l);for(let u=0;u!==l;++u)a[u]=i[u].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ra=new K,ph=new K,Hu=new K,Gu=new K;class MT{constructor(e=new K,i=new K(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ra.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,i),Ra.distanceToSquared(e))}distanceSqToSegment(e,i,a,l){ph.copy(e).add(i).multiplyScalar(.5),Hu.copy(i).sub(e).normalize(),Gu.copy(this.origin).sub(ph);const u=e.distanceTo(i)*.5,f=-this.direction.dot(Hu),m=Gu.dot(this.direction),h=-Gu.dot(Hu),p=Gu.lengthSq(),g=Math.abs(1-f*f);let v,_,b,E;if(g>0)if(v=f*h-m,_=f*m-h,E=u*g,v>=0)if(_>=-E)if(_<=E){const R=1/g;v*=R,_*=R,b=v*(v+f*_+2*m)+_*(f*v+_+2*h)+p}else _=u,v=Math.max(0,-(f*_+m)),b=-v*v+_*(_+2*h)+p;else _=-u,v=Math.max(0,-(f*_+m)),b=-v*v+_*(_+2*h)+p;else _<=-E?(v=Math.max(0,-(-f*u+m)),_=v>0?-u:Math.min(Math.max(-u,-h),u),b=-v*v+_*(_+2*h)+p):_<=E?(v=0,_=Math.min(Math.max(-u,-h),u),b=_*(_+2*h)+p):(v=Math.max(0,-(f*u+m)),_=v>0?u:Math.min(Math.max(-u,-h),u),b=-v*v+_*(_+2*h)+p);else _=f>0?-u:u,v=Math.max(0,-(f*_+m)),b=-v*v+_*(_+2*h)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(ph).addScaledVector(Hu,_),b}intersectSphere(e,i){if(e.radius<0)return null;Ra.subVectors(e.center,this.origin);const a=Ra.dot(this.direction),l=Ra.dot(Ra)-a*a,u=e.radius*e.radius;if(l>u)return null;const f=Math.sqrt(u-l),m=a-f,h=a+f;return h<0?null:m<0?this.at(h,i):this.at(m,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/i;return a>=0?a:null}intersectPlane(e,i){const a=this.distanceToPlane(e);return a===null?null:this.at(a,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let a,l,u,f,m,h;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(a=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(a=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),g>=0?(u=(e.min.y-_.y)*g,f=(e.max.y-_.y)*g):(u=(e.max.y-_.y)*g,f=(e.min.y-_.y)*g),a>f||u>l||((u>a||isNaN(a))&&(a=u),(f<l||isNaN(l))&&(l=f),v>=0?(m=(e.min.z-_.z)*v,h=(e.max.z-_.z)*v):(m=(e.max.z-_.z)*v,h=(e.min.z-_.z)*v),a>h||m>l)||((m>a||a!==a)&&(a=m),(h<l||l!==l)&&(l=h),l<0)?null:this.at(a>=0?a:l,i)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,i,a,l,u){const f=this.origin,m=this.direction,h=m.x,p=m.y,g=m.z,v=e.x-f.x,_=e.y-f.y,b=e.z-f.z,E=i.x-f.x,R=i.y-f.y,S=i.z-f.z,M=a.x-f.x,C=a.y-f.y,I=a.z-f.z,O=Math.abs(h),B=Math.abs(p),L=Math.abs(g);let x,D,V,z,W,Q,Z,re,ae,N,U,q;if(O>=B&&O>=L?(V=h,Q=v,ae=E,q=M,h>=0?(x=p,D=g,z=_,W=b,Z=R,re=S,N=C,U=I):(x=g,D=p,z=b,W=_,Z=S,re=R,N=I,U=C)):B>=L?(V=p,Q=_,ae=R,q=C,p>=0?(x=g,D=h,z=b,W=v,Z=S,re=E,N=I,U=M):(x=h,D=g,z=v,W=b,Z=E,re=S,N=M,U=I)):(V=g,Q=b,ae=S,q=I,g>=0?(x=h,D=p,z=v,W=_,Z=E,re=R,N=M,U=C):(x=p,D=h,z=_,W=v,Z=R,re=E,N=C,U=M)),V===0)return null;const $=x/V,fe=D/V,F=1/V,ee=z-$*Q,xe=W-fe*Q,J=Z-$*ae,ye=re-fe*ae,Ae=N-$*q,Oe=U-fe*q,Ce=Ae*ye-Oe*J,We=ee*Oe-xe*Ae,Xt=J*xe-ye*ee;if(l){if(Ce<0||We<0||Xt<0)return null}else if((Ce<0||We<0||Xt<0)&&(Ce>0||We>0||Xt>0))return null;const $e=Ce+We+Xt;if($e===0)return null;const wt=F*(Ce*Q+We*ae+Xt*q);return($e>0?wt<0:wt>0)?null:this.at(wt/$e,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bT extends xl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const o_=new Qt,Ws=new MT,ku=new Up,l_=new K,Vu=new K,Wu=new K,Xu=new K,u_=new K,c_=new K,f_=new K,qu=new je,Yu=new je,Zu=new je,mh=new jt,ju=new jt,d_=new K,Ju=new K;class Tn extends hi{constructor(e=new ta,i=new bT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=l.length;u<f;u++){const m=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[m]=u}}}}getVertexPosition(e,i){return this.getVertexAttribute("position",e,i)}getVertexAttribute(e,i,a){const l=this.geometry,u=l.attributes[e],f=l.morphAttributes[e],m=l.morphTargetsRelative;a.fromBufferAttribute(u,i);const h=this.morphTargetInfluences;if(f&&h){ju.setScalar(0);for(let p=0,g=f.length;p<g;p++){const v=h[p];v!==0&&(mh.fromBufferAttribute(f[p],i),m?ju.addScaledVector(mh,v):ju.addScaledVector(mh.sub(a),v))}a.add(ju)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const a=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),ku.copy(a.boundingSphere),ku.applyMatrix4(u),Ws.copy(e.ray).recast(e.near),!(ku.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ku,l_)===null||Ws.origin.distanceToSquared(l_)>(e.far-e.near)**2))&&(o_.copy(u).invert(),Ws.copy(e.ray).applyMatrix4(o_),!(a.boundingBox!==null&&Ws.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,i,Ws)))}_computeIntersections(e,i,a){let l;const u=this.geometry,f=this.material,m=u.index,h=u.attributes.position,p=u.attributes.uv,g=u.attributes.uv1,v=u.attributes.normal,_=u.groups,b=u.drawRange;if(m!==null)if(Array.isArray(f))for(let E=0,R=_.length;E<R;E++){const S=_[E],M=f[S.materialIndex],C=Math.max(S.start,b.start),I=Math.min(m.count,Math.min(S.start+S.count,b.start+b.count));for(let O=C,B=I;O<B;O+=3){const L=m.getX(O),x=m.getX(O+1),D=m.getX(O+2);l=Ku(this,M,e,a,p,g,v,L,x,D),l&&(l.faceIndex=Math.floor(O/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),R=Math.min(m.count,b.start+b.count);for(let S=E,M=R;S<M;S+=3){const C=m.getX(S),I=m.getX(S+1),O=m.getX(S+2);l=Ku(this,f,e,a,p,g,v,C,I,O),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(h!==void 0)if(Array.isArray(f))for(let E=0,R=_.length;E<R;E++){const S=_[E],M=f[S.materialIndex],C=Math.max(S.start,b.start),I=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let O=C,B=I;O<B;O+=3){const L=O,x=O+1,D=O+2;l=Ku(this,M,e,a,p,g,v,L,x,D),l&&(l.faceIndex=Math.floor(O/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,b.start),R=Math.min(h.count,b.start+b.count);for(let S=E,M=R;S<M;S+=3){const C=S,I=S+1,O=S+2;l=Ku(this,f,e,a,p,g,v,C,I,O),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function ET(r,e,i,a,l,u,f,m){let h;if(e.side===ti?h=a.intersectTriangle(f,u,l,!0,m):h=a.intersectTriangle(l,u,f,e.side===js,m),h===null)return null;Ju.copy(m),Ju.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(Ju);return p<i.near||p>i.far?null:{distance:p,point:Ju.clone(),object:r}}function Ku(r,e,i,a,l,u,f,m,h,p){r.getVertexAttribute("position",m,Vu),r.getVertexAttribute("position",h,Wu),r.getVertexAttribute("position",p,Xu);const g=ET(r,e,i,a,Vu,Wu,Xu,d_);if(g){const v=new K;vs.getBarycoord(d_,Vu,Wu,Xu,v),l&&(r.getVertexAttribute("uv",m,qu),r.getVertexAttribute("uv",h,Yu),r.getVertexAttribute("uv",p,Zu),g.uv=new je().addScaledVector(qu,v.x).addScaledVector(Yu,v.y).addScaledVector(Zu,v.z)),u&&(r.getVertexAttribute("uv1",m,qu),r.getVertexAttribute("uv1",h,Yu),r.getVertexAttribute("uv1",p,Zu),g.uv1=new je().addScaledVector(qu,v.x).addScaledVector(Yu,v.y).addScaledVector(Zu,v.z)),f&&(r.getVertexAttribute("normal",m,u_),r.getVertexAttribute("normal",h,c_),r.getVertexAttribute("normal",p,f_),g.normal=new K().addScaledVector(u_,v.x).addScaledVector(c_,v.y).addScaledVector(f_,v.z),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const _={a:m,b:h,c:p,normal:new K,materialIndex:0};vs.getNormal(Vu,Wu,Xu,_.normal),g.face=_,g.barycoord=v}return g}class TT extends Hn{constructor(e=null,i=1,a=1,l,u,f,m,h,p=an,g=an,v,_){super(null,f,m,h,p,g,l,u,v,_),this.isDataTexture=!0,this.image={data:e,width:i,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xs=new Up,AT=new je(.5,.5),Qu=new K;class fl{constructor(e=new ms,i=new ms,a=new ms,l=new ms,u=new ms,f=new ms){this.planes=[e,i,a,l,u,f]}set(e,i,a,l,u,f){const m=this.planes;return m[0].copy(e),m[1].copy(i),m[2].copy(a),m[3].copy(l),m[4].copy(u),m[5].copy(f),this}copy(e){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,i=Bi,a=!1){const l=this.planes,u=e.elements,f=u[0],m=u[1],h=u[2],p=u[3],g=u[4],v=u[5],_=u[6],b=u[7],E=u[8],R=u[9],S=u[10],M=u[11],C=u[12],I=u[13],O=u[14],B=u[15];if(l[0].setComponents(p-f,b-g,M-E,B-C).normalize(),l[1].setComponents(p+f,b+g,M+E,B+C).normalize(),l[2].setComponents(p+m,b+v,M+R,B+I).normalize(),l[3].setComponents(p-m,b-v,M-R,B-I).normalize(),a)l[4].setComponents(h,_,S,O).normalize(),l[5].setComponents(p-h,b-_,M-S,B-O).normalize();else if(l[4].setComponents(p-h,b-_,M-S,B-O).normalize(),i===Bi)l[5].setComponents(p+h,b+_,M+S,B+O).normalize();else if(i===cl)l[5].setComponents(h,_,S,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);const i=AT.distanceTo(e.center);return Xs.radius=.7071067811865476+i,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){const i=this.planes,a=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(a)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let a=0;a<6;a++){const l=i[a];if(Qu.x=l.normal.x>0?e.max.x:e.min.x,Qu.y=l.normal.y>0?e.max.y:e.min.y,Qu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Qu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const h_=new Qt;class Op{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,a=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];h_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a[l]===void 0&&(a[l]=new fl),a[l].setFromProjectionMatrix(h_,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,a=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new fl),i[l].copy(a[l]);return this._count=e._count,this}clone(){return new Op().copy(this)}}class Gx extends Hn{constructor(e=[],i=ys,a,l,u,f,m,h,p,g){super(e,i,a,l,u,f,m,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jr extends Hn{constructor(e,i,a=Ki,l,u,f,m=an,h=an,p,g=Ba,v=1){if(g!==Ba&&g!==Da)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:v};super(_,l,u,f,m,h,g,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class kx extends jr{constructor(e,i=Ki,a=ys,l,u,f=an,m=an,h,p=Ba){const g={width:e,height:e,depth:1},v=[g,g,g,g,g,g];super(e,e,i,a,l,u,f,m,h,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vx extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xs extends ta{constructor(e=1,i=1,a=1,l=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:a,widthSegments:l,heightSegments:u,depthSegments:f};const m=this;l=Math.floor(l),u=Math.floor(u),f=Math.floor(f);const h=[],p=[],g=[],v=[];let _=0,b=0;E("z","y","x",-1,-1,a,i,e,f,u,0),E("z","y","x",1,-1,a,i,-e,f,u,1),E("x","z","y",1,1,e,a,i,l,f,2),E("x","z","y",1,-1,e,a,-i,l,f,3),E("x","y","z",1,-1,e,i,a,l,u,4),E("x","y","z",-1,-1,e,i,-a,l,u,5),this.setIndex(h),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(g,3)),this.setAttribute("uv",new An(v,2));function E(R,S,M,C,I,O,B,L,x,D,V){const z=O/x,W=B/D,Q=O/2,Z=B/2,re=L/2,ae=x+1,N=D+1;let U=0,q=0;const $=new K;for(let fe=0;fe<N;fe++){const F=fe*W-Z;for(let ee=0;ee<ae;ee++){const xe=ee*z-Q;$[R]=xe*C,$[S]=F*I,$[M]=re,p.push($.x,$.y,$.z),$[R]=0,$[S]=0,$[M]=L>0?1:-1,g.push($.x,$.y,$.z),v.push(ee/x),v.push(1-fe/D),U+=1}}for(let fe=0;fe<D;fe++)for(let F=0;F<x;F++){const ee=_+F+ae*fe,xe=_+F+ae*(fe+1),J=_+(F+1)+ae*(fe+1),ye=_+(F+1)+ae*fe;h.push(ee,xe,ye),h.push(xe,J,ye),q+=6}m.addGroup(b,q,V),b+=q,_+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Pp extends ta{constructor(e=1,i=32,a=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:a,thetaLength:l},i=Math.max(3,i);const u=[],f=[],m=[],h=[],p=new K,g=new je;f.push(0,0,0),m.push(0,0,1),h.push(.5,.5);for(let v=0,_=3;v<=i;v++,_+=3){const b=a+v/i*l;p.x=e*Math.cos(b),p.y=e*Math.sin(b),f.push(p.x,p.y,p.z),m.push(0,0,1),g.x=(f[_]/e+1)/2,g.y=(f[_+1]/e+1)/2,h.push(g.x,g.y)}for(let v=1;v<=i;v++)u.push(v,v+1,0);this.setIndex(u),this.setAttribute("position",new An(f,3)),this.setAttribute("normal",new An(m,3)),this.setAttribute("uv",new An(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qs extends ta{constructor(e=1,i=1,a=1,l=32,u=1,f=!1,m=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:a,radialSegments:l,heightSegments:u,openEnded:f,thetaStart:m,thetaLength:h};const p=this;l=Math.floor(l),u=Math.floor(u);const g=[],v=[],_=[],b=[];let E=0;const R=[],S=a/2;let M=0;C(),f===!1&&(e>0&&I(!0),i>0&&I(!1)),this.setIndex(g),this.setAttribute("position",new An(v,3)),this.setAttribute("normal",new An(_,3)),this.setAttribute("uv",new An(b,2));function C(){const O=new K,B=new K;let L=0;const x=(i-e)/a;for(let D=0;D<=u;D++){const V=[],z=D/u,W=z*(i-e)+e;for(let Q=0;Q<=l;Q++){const Z=Q/l,re=Z*h+m,ae=Math.sin(re),N=Math.cos(re);B.x=W*ae,B.y=-z*a+S,B.z=W*N,v.push(B.x,B.y,B.z),O.set(ae,x,N).normalize(),_.push(O.x,O.y,O.z),b.push(Z,1-z),V.push(E++)}R.push(V)}for(let D=0;D<l;D++)for(let V=0;V<u;V++){const z=R[V][D],W=R[V+1][D],Q=R[V+1][D+1],Z=R[V][D+1];(e>0||V!==0)&&(g.push(z,W,Z),L+=3),(i>0||V!==u-1)&&(g.push(W,Q,Z),L+=3)}p.addGroup(M,L,0),M+=L}function I(O){const B=E,L=new je,x=new K;let D=0;const V=O===!0?e:i,z=O===!0?1:-1;for(let Q=1;Q<=l;Q++)v.push(0,S*z,0),_.push(0,z,0),b.push(.5,.5),E++;const W=E;for(let Q=0;Q<=l;Q++){const re=Q/l*h+m,ae=Math.cos(re),N=Math.sin(re);x.x=V*N,x.y=S*z,x.z=V*ae,v.push(x.x,x.y,x.z),_.push(0,z,0),L.x=ae*.5+.5,L.y=N*.5*z+.5,b.push(L.x,L.y),E++}for(let Q=0;Q<l;Q++){const Z=B+Q,re=W+Q;O===!0?g.push(re,re+1,Z):g.push(re+1,re,Z),D+=3}p.addGroup(M,D,O===!0?1:2),M+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class za{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,i){const a=this.getUtoTmapping(e);return this.getPoint(a,i)}getPoints(e=5){const i=[];for(let a=0;a<=e;a++)i.push(this.getPoint(a/e));return i}getSpacedPoints(e=5){const i=[];for(let a=0;a<=e;a++)i.push(this.getPointAt(a/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let a,l=this.getPoint(0),u=0;i.push(0);for(let f=1;f<=e;f++)a=this.getPoint(f/e),u+=a.distanceTo(l),i.push(u),l=a;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const a=this.getLengths();let l=0;const u=a.length;let f;i?f=i:f=e*a[u-1];let m=0,h=u-1,p;for(;m<=h;)if(l=Math.floor(m+(h-m)/2),p=a[l]-f,p<0)m=l+1;else if(p>0)h=l-1;else{h=l;break}if(l=h,a[l]===f)return l/(u-1);const g=a[l],_=a[l+1]-g,b=(f-g)/_;return(l+b)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const f=this.getPoint(l),m=this.getPoint(u),h=i||(f.isVector2?new je:new K);return h.copy(m).sub(f).normalize(),h}getTangentAt(e,i){const a=this.getUtoTmapping(e);return this.getTangent(a,i)}computeFrenetFrames(e,i=!1){const a=new K,l=[],u=[],f=[],m=new K,h=new Qt;for(let b=0;b<=e;b++){const E=b/e;l[b]=this.getTangentAt(E,new K)}u[0]=new K,f[0]=new K;let p=Number.MAX_VALUE;const g=Math.abs(l[0].x),v=Math.abs(l[0].y),_=Math.abs(l[0].z);g<=p&&(p=g,a.set(1,0,0)),v<=p&&(p=v,a.set(0,1,0)),_<=p&&a.set(0,0,1),m.crossVectors(l[0],a).normalize(),u[0].crossVectors(l[0],m),f[0].crossVectors(l[0],u[0]);for(let b=1;b<=e;b++){if(u[b]=u[b-1].clone(),f[b]=f[b-1].clone(),m.crossVectors(l[b-1],l[b]),m.length()>Number.EPSILON){m.normalize();const E=Math.acos(mt(l[b-1].dot(l[b]),-1,1));u[b].applyMatrix4(h.makeRotationAxis(m,E))}f[b].crossVectors(l[b],u[b])}if(i===!0){let b=Math.acos(mt(u[0].dot(u[e]),-1,1));b/=e,l[0].dot(m.crossVectors(u[0],u[e]))>0&&(b=-b);for(let E=1;E<=e;E++)u[E].applyMatrix4(h.makeRotationAxis(l[E],b*E)),f[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:f}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Wx extends za{constructor(e=0,i=0,a=1,l=1,u=0,f=Math.PI*2,m=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=a,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=f,this.aClockwise=m,this.aRotation=h}getPoint(e,i=new je){const a=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const f=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(f?u=0:u=l),this.aClockwise===!0&&!f&&(u===l?u=-l:u=u-l);const m=this.aStartAngle+e*u;let h=this.aX+this.xRadius*Math.cos(m),p=this.aY+this.yRadius*Math.sin(m);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=h-this.aX,b=p-this.aY;h=_*g-b*v+this.aX,p=_*v+b*g+this.aY}return a.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wT extends Wx{constructor(e,i,a,l,u,f){super(e,i,a,a,l,u,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Ip(){let r=0,e=0,i=0,a=0;function l(u,f,m,h){r=u,e=m,i=-3*u+3*f-2*m-h,a=2*u-2*f+m+h}return{initCatmullRom:function(u,f,m,h,p){l(f,m,p*(m-u),p*(h-f))},initNonuniformCatmullRom:function(u,f,m,h,p,g,v){let _=(f-u)/p-(m-u)/(p+g)+(m-f)/g,b=(m-f)/g-(h-f)/(g+v)+(h-m)/v;_*=g,b*=g,l(f,m,_,b)},calc:function(u){const f=u*u,m=f*u;return r+e*u+i*f+a*m}}}const p_=new K,m_=new K,gh=new Ip,vh=new Ip,_h=new Ip;class Xx extends za{constructor(e=[],i=!1,a="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=a,this.tension=l}getPoint(e,i=new K){const a=i,l=this.points,u=l.length,f=(u-(this.closed?0:1))*e;let m=Math.floor(f),h=f-m;this.closed?m+=m>0?0:(Math.floor(Math.abs(m)/u)+1)*u:h===0&&m===u-1&&(m=u-2,h=1);let p,g;this.closed||m>0?p=l[(m-1)%u]:(m_.subVectors(l[0],l[1]).add(l[0]),p=m_);const v=l[m%u],_=l[(m+1)%u];if(this.closed||m+2<u?g=l[(m+2)%u]:(p_.subVectors(l[u-1],l[u-2]).add(l[u-1]),g=p_),this.curveType==="centripetal"||this.curveType==="chordal"){const b=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(v),b),R=Math.pow(v.distanceToSquared(_),b),S=Math.pow(_.distanceToSquared(g),b);R<1e-4&&(R=1),E<1e-4&&(E=R),S<1e-4&&(S=R),gh.initNonuniformCatmullRom(p.x,v.x,_.x,g.x,E,R,S),vh.initNonuniformCatmullRom(p.y,v.y,_.y,g.y,E,R,S),_h.initNonuniformCatmullRom(p.z,v.z,_.z,g.z,E,R,S)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(p.x,v.x,_.x,g.x,this.tension),vh.initCatmullRom(p.y,v.y,_.y,g.y,this.tension),_h.initCatmullRom(p.z,v.z,_.z,g.z,this.tension));return a.set(gh.calc(h),vh.calc(h),_h.calc(h)),a}copy(e){super.copy(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,a=this.points.length;i<a;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){const l=e.points[i];this.points.push(new K().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function g_(r,e,i,a,l){const u=(a-e)*.5,f=(l-i)*.5,m=r*r,h=r*m;return(2*i-2*a+u+f)*h+(-3*i+3*a-2*u-f)*m+u*r+i}function RT(r,e){const i=1-r;return i*i*e}function CT(r,e){return 2*(1-r)*r*e}function DT(r,e){return r*r*e}function sl(r,e,i,a){return RT(r,e)+CT(r,i)+DT(r,a)}function NT(r,e){const i=1-r;return i*i*i*e}function LT(r,e){const i=1-r;return 3*i*i*r*e}function UT(r,e){return 3*(1-r)*r*r*e}function OT(r,e){return r*r*r*e}function rl(r,e,i,a,l){return NT(r,e)+LT(r,i)+UT(r,a)+OT(r,l)}class PT extends za{constructor(e=new je,i=new je,a=new je,l=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=a,this.v3=l}getPoint(e,i=new je){const a=i,l=this.v0,u=this.v1,f=this.v2,m=this.v3;return a.set(rl(e,l.x,u.x,f.x,m.x),rl(e,l.y,u.y,f.y,m.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class IT extends za{constructor(e=new K,i=new K,a=new K,l=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=a,this.v3=l}getPoint(e,i=new K){const a=i,l=this.v0,u=this.v1,f=this.v2,m=this.v3;return a.set(rl(e,l.x,u.x,f.x,m.x),rl(e,l.y,u.y,f.y,m.y),rl(e,l.z,u.z,f.z,m.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class FT extends za{constructor(e=new je,i=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new je){const a=i;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new je){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class BT extends za{constructor(e=new K,i=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new K){const a=i;return e===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(e).add(this.v1)),a}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new K){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zT extends za{constructor(e=new je,i=new je,a=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=a}getPoint(e,i=new je){const a=i,l=this.v0,u=this.v1,f=this.v2;return a.set(sl(e,l.x,u.x,f.x),sl(e,l.y,u.y,f.y)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qx extends za{constructor(e=new K,i=new K,a=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=a}getPoint(e,i=new K){const a=i,l=this.v0,u=this.v1,f=this.v2;return a.set(sl(e,l.x,u.x,f.x),sl(e,l.y,u.y,f.y),sl(e,l.z,u.z,f.z)),a}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class HT extends za{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new je){const a=i,l=this.points,u=(l.length-1)*e,f=Math.floor(u),m=u-f,h=l[f===0?f:f-1],p=l[f],g=l[f>l.length-2?l.length-1:f+1],v=l[f>l.length-3?l.length-1:f+2];return a.set(g_(m,h.x,p.x,g.x,v.x),g_(m,h.y,p.y,g.y,v.y)),a}copy(e){super.copy(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,a=this.points.length;i<a;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,a=e.points.length;i<a;i++){const l=e.points[i];this.points.push(new je().fromArray(l))}return this}}var GT=Object.freeze({__proto__:null,ArcCurve:wT,CatmullRomCurve3:Xx,CubicBezierCurve:PT,CubicBezierCurve3:IT,EllipseCurve:Wx,LineCurve:FT,LineCurve3:BT,QuadraticBezierCurve:zT,QuadraticBezierCurve3:qx,SplineCurve:HT});class Rc extends ta{constructor(e=1,i=1,a=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:a,heightSegments:l};const u=e/2,f=i/2,m=Math.floor(a),h=Math.floor(l),p=m+1,g=h+1,v=e/m,_=i/h,b=[],E=[],R=[],S=[];for(let M=0;M<g;M++){const C=M*_-f;for(let I=0;I<p;I++){const O=I*v-u;E.push(O,-C,0),R.push(0,0,1),S.push(I/m),S.push(1-M/h)}}for(let M=0;M<h;M++)for(let C=0;C<m;C++){const I=C+p*M,O=C+p*(M+1),B=C+1+p*(M+1),L=C+1+p*M;b.push(I,O,L),b.push(O,B,L)}this.setIndex(b),this.setAttribute("position",new An(E,3)),this.setAttribute("normal",new An(R,3)),this.setAttribute("uv",new An(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fp extends ta{constructor(e=new qx(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),i=64,a=1,l=8,u=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:a,radialSegments:l,closed:u};const f=e.computeFrenetFrames(i,u);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;const m=new K,h=new K,p=new je;let g=new K;const v=[],_=[],b=[],E=[];R(),this.setIndex(E),this.setAttribute("position",new An(v,3)),this.setAttribute("normal",new An(_,3)),this.setAttribute("uv",new An(b,2));function R(){for(let I=0;I<i;I++)S(I);S(u===!1?i:0),C(),M()}function S(I){g=e.getPointAt(I/i,g);const O=f.normals[I],B=f.binormals[I];for(let L=0;L<=l;L++){const x=L/l*Math.PI*2,D=Math.sin(x),V=-Math.cos(x);h.x=V*O.x+D*B.x,h.y=V*O.y+D*B.y,h.z=V*O.z+D*B.z,h.normalize(),_.push(h.x,h.y,h.z),m.x=g.x+a*h.x,m.y=g.y+a*h.y,m.z=g.z+a*h.z,v.push(m.x,m.y,m.z)}}function M(){for(let I=1;I<=i;I++)for(let O=1;O<=l;O++){const B=(l+1)*(I-1)+(O-1),L=(l+1)*I+(O-1),x=(l+1)*I+O,D=(l+1)*(I-1)+O;E.push(B,L,D),E.push(L,x,D)}}function C(){for(let I=0;I<=i;I++)for(let O=0;O<=l;O++)p.x=I/i,p.y=O/l,b.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Fp(new GT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Jr(r){const e={};for(const i in r){e[i]={};for(const a in r[i]){const l=r[i][a];if(v_(l))l.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][a]=null):e[i][a]=l.clone();else if(Array.isArray(l))if(v_(l[0])){const u=[];for(let f=0,m=l.length;f<m;f++)u[f]=l[f].clone();e[i][a]=u}else e[i][a]=l.slice();else e[i][a]=l}}return e}function zn(r){const e={};for(let i=0;i<r.length;i++){const a=Jr(r[i]);for(const l in a)e[l]=a[l]}return e}function v_(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function kT(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function Yx(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const VT={clone:Jr,merge:zn};var WT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qs extends xl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WT,this.fragmentShader=XT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=kT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const l in this.extensions)this.extensions[l]===!0&&(a[l]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const a in e.uniforms){const l=e.uniforms[a];switch(this.uniforms[a]={},l.type){case"t":this.uniforms[a].value=i[l.value]||null;break;case"c":this.uniforms[a].value=new At().setHex(l.value);break;case"v2":this.uniforms[a].value=new je().fromArray(l.value);break;case"v3":this.uniforms[a].value=new K().fromArray(l.value);break;case"v4":this.uniforms[a].value=new jt().fromArray(l.value);break;case"m3":this.uniforms[a].value=new st().fromArray(l.value);break;case"m4":this.uniforms[a].value=new Qt().fromArray(l.value);break;default:this.uniforms[a].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class qT extends Qs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $u extends xl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fp,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class YT extends xl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ZT extends xl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cc extends hi{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class jT extends Cc{constructor(e,i,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}toJSON(e){const i=super.toJSON(e);return i.object.groundColor=this.groundColor.getHex(),i}}const xh=new Qt,__=new K,x_=new K;class Zx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;__.setFromMatrixPosition(e.matrixWorld),i.position.copy(__),x_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(x_),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,a,l){xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(xh,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,f=l?l.z/u.x:1,m=l?l.w/u.y:1,h=l?l.x/u.x:0,p=l?l.y/u.y:0;e.coordinateSystem===cl||e.reversedDepth?i.set(.5*f,0,0,.5*f+h,0,.5*m,0,.5*m+p,0,0,1,0,0,0,0,1):i.set(.5*f,0,0,.5*f+h,0,.5*m,0,.5*m+p,0,0,.5,.5,0,0,0,1),i.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ec=new K,tc=new $r,qi=new K;class jx extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,qi.set(1,1,1)).invert()}updateWorldMatrix(e,i,a=!1){const l=super.updateWorldMatrix(e,i,a);return this.matrixWorld.decompose(ec,tc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,qi.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const ds=new K,y_=new je,S_=new je;class Ai extends jx{constructor(e=50,i=1,a=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=dp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dp*2*Math.atan(Math.tan(qd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,a){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,i){return this.getViewBounds(e,y_,S_),i.subVectors(S_,y_)}setViewOffset(e,i,a,l,u,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(qd*.5*this.fov)/this.zoom,a=2*i,l=this.aspect*a,u=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const h=f.fullWidth,p=f.fullHeight;u+=f.offsetX*l/h,i-=f.offsetY*a/p,l*=f.width/h,a*=f.height/p}const m=this.filmOffset;m!==0&&(u+=e*m/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class JT extends Zx{constructor(){super(new Ai(90,1,.5,500)),this.isPointLightShadow=!0}}class KT extends Cc{constructor(e,i,a=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=l,this.shadow=new JT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Jx extends jx{constructor(e=-1,i=1,a=1,l=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=a,this.bottom=l,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,a,l,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=a-e,f=a+e,m=l+i,h=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,f=u+p*this.view.width,m-=g*this.view.offsetY,h=m-g*this.view.height}this.projectionMatrix.makeOrthographic(u,f,m,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class QT extends Zx{constructor(){super(new Jx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class M_ extends Cc{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new QT}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class $T extends Cc{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const kr=-90,Vr=1;class Bp extends hi{constructor(e,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(kr,Vr,e,i);l.layers=this.layers,this.add(l);const u=new Ai(kr,Vr,e,i);u.layers=this.layers,this.add(u);const f=new Ai(kr,Vr,e,i);f.layers=this.layers,this.add(f);const m=new Ai(kr,Vr,e,i);m.layers=this.layers,this.add(m);const h=new Ai(kr,Vr,e,i);h.layers=this.layers,this.add(h);const p=new Ai(kr,Vr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[a,l,u,f,m,h]=i;for(const p of i)this.remove(p);if(e===Bi)a.up.set(0,1,0),a.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),m.up.set(0,1,0),m.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===cl)a.up.set(0,-1,0),a.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),m.up.set(0,-1,0),m.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,f,m,h,p,g]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(a,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(a,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(a,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(a,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(a,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),a.texture.mipmapsAutoUpdate=R,e.setRenderTarget(a,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(v,_,b),e.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class eA extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function b_(r,e,i,a){const l=tA(a);switch(i){case Cx:return r*e;case Nx:return r*e/l.components*l.byteLength;case Rp:return r*e/l.components*l.byteLength;case Ks:return r*e*2/l.components*l.byteLength;case Cp:return r*e*2/l.components*l.byteLength;case Dx:return r*e*3/l.components*l.byteLength;case ji:return r*e*4/l.components*l.byteLength;case Dp:return r*e*4/l.components*l.byteLength;case uc:case cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fc:case dc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Bh:return Math.max(r,16)*Math.max(e,8)/4;case Ph:case Fh:return Math.max(r,8)*Math.max(e,8)/2;case zh:case Hh:case kh:case Vh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Gh:case gc:case Wh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case $h:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ep:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case tp:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case np:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ip:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ap:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case sp:case rp:case op:return Math.ceil(r/4)*Math.ceil(e/4)*16;case lp:case up:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vc:case cp:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function tA(r){switch(r){case di:case Tx:return{byteLength:1,components:1};case ul:case Ax:case Qi:return{byteLength:2,components:1};case Ap:case wp:return{byteLength:2,components:4};case Ki:case Tp:case Fi:return{byteLength:4,components:1};case wx:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bp}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bp);function Kx(){let r=null,e=!1,i=null,a=null;function l(u,f){a=r.requestAnimationFrame(l),i(u,f)}return{start:function(){e!==!0&&i!==null&&r!==null&&(a=r.requestAnimationFrame(l),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function nA(r){const e=new WeakMap;function i(h,p){const g=h.array,v=h.usage,_=g.byteLength,b=r.createBuffer();r.bindBuffer(p,b),r.bufferData(p,g,v),h.onUploadCallback();let E;if(g instanceof Float32Array)E=r.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=r.HALF_FLOAT;else if(g instanceof Uint16Array)E=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=r.SHORT;else if(g instanceof Uint32Array)E=r.UNSIGNED_INT;else if(g instanceof Int32Array)E=r.INT;else if(g instanceof Int8Array)E=r.BYTE;else if(g instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:b,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,p,g){const v=p.array,_=p.updateRanges;if(r.bindBuffer(g,h),_.length===0)r.bufferSubData(g,0,v);else{_.sort(l);let b=0;for(let E=1;E<_.length;E++){const R=_[b],S=_[E];S.start<=R.start+R.count+1?R.count=Math.max(R.count,S.start+S.count-R.start):(++b,_[b]=S)}_.length=b+1;for(let E=0,R=_.length;E<R;E++){const S=_[E];r.bufferSubData(g,S.start*v.BYTES_PER_ELEMENT,v,S.start,S.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h,p){return h.start-p.start}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(r.deleteBuffer(p.buffer),e.delete(h))}function m(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(g.buffer,h,p),g.version=h.version}}return{get:u,remove:f,update:m}}var iA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aA=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,cA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fA=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mA=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gA=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vA=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_A=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,EA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,AA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,RA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LA="gl_FragColor = linearToOutputTexel( gl_FragColor );",UA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,OA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,PA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IA=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,FA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,HA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,WA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,XA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ZA=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$A=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,e1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,d1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,S1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,H1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,G1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ow=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_w=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ew=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Aw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ww=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ow=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:iA,alphahash_pars_fragment:aA,alphamap_fragment:sA,alphamap_pars_fragment:rA,alphatest_fragment:oA,alphatest_pars_fragment:lA,aomap_fragment:uA,aomap_pars_fragment:cA,batching_pars_vertex:fA,batching_vertex:dA,begin_vertex:hA,beginnormal_vertex:pA,bsdfs:mA,iridescence_fragment:gA,bumpmap_pars_fragment:vA,clipping_planes_fragment:_A,clipping_planes_pars_fragment:xA,clipping_planes_pars_vertex:yA,clipping_planes_vertex:SA,color_fragment:MA,color_pars_fragment:bA,color_pars_vertex:EA,color_vertex:TA,common:AA,defaultnormal_vertex:wA,displacementmap_pars_vertex:RA,displacementmap_vertex:CA,emissivemap_fragment:DA,emissivemap_pars_fragment:NA,colorspace_fragment:LA,colorspace_pars_fragment:UA,envmap_fragment:OA,envmap_common_pars_fragment:PA,envmap_pars_fragment:IA,envmap_pars_vertex:FA,envmap_physical_pars_fragment:ZA,envmap_vertex:BA,fog_vertex:zA,fog_pars_vertex:HA,fog_fragment:GA,fog_pars_fragment:kA,gradientmap_pars_fragment:VA,lightmap_pars_fragment:WA,lights_lambert_fragment:XA,lights_lambert_pars_fragment:qA,lights_pars_begin:YA,lights_toon_fragment:jA,lights_toon_pars_fragment:JA,lights_phong_fragment:KA,lights_phong_pars_fragment:QA,lights_physical_fragment:$A,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:s1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:l1,map_fragment:u1,map_pars_fragment:c1,map_particle_fragment:f1,map_particle_pars_fragment:d1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:v1,morphtarget_pars_vertex:_1,morphtarget_vertex:x1,normal_fragment_begin:y1,normal_fragment_maps:S1,normal_pars_fragment:M1,normal_pars_vertex:b1,normal_vertex:E1,normalmap_pars_fragment:T1,clearcoat_normal_fragment_begin:A1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:C1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:L1,project_vertex:U1,dithering_fragment:O1,dithering_pars_fragment:P1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:B1,shadowmap_pars_vertex:z1,shadowmap_vertex:H1,shadowmask_pars_fragment:G1,skinbase_vertex:k1,skinning_pars_vertex:V1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:q1,specularmap_pars_fragment:Y1,tonemapping_fragment:Z1,tonemapping_pars_fragment:j1,transmission_fragment:J1,transmission_pars_fragment:K1,uv_pars_fragment:Q1,uv_pars_vertex:$1,uv_vertex:ew,worldpos_vertex:tw,background_vert:nw,background_frag:iw,backgroundCube_vert:aw,backgroundCube_frag:sw,cube_vert:rw,cube_frag:ow,depth_vert:lw,depth_frag:uw,distance_vert:cw,distance_frag:fw,equirect_vert:dw,equirect_frag:hw,linedashed_vert:pw,linedashed_frag:mw,meshbasic_vert:gw,meshbasic_frag:vw,meshlambert_vert:_w,meshlambert_frag:xw,meshmatcap_vert:yw,meshmatcap_frag:Sw,meshnormal_vert:Mw,meshnormal_frag:bw,meshphong_vert:Ew,meshphong_frag:Tw,meshphysical_vert:Aw,meshphysical_frag:ww,meshtoon_vert:Rw,meshtoon_frag:Cw,points_vert:Dw,points_frag:Nw,shadow_vert:Lw,shadow_frag:Uw,sprite_vert:Ow,sprite_frag:Pw};class zp extends Ji{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},l=[a,a,a,a,a,a];this.texture=new Gx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new xs(5,5,5),u=new Qs({name:"CubemapFromEquirect",uniforms:Jr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ti,blending:Xr});u.uniforms.tEquirect.value=i;const f=new Tn(l,u),m=i.minFilter;return i.minFilter===Yr&&(i.minFilter=ei),new Bp(1,10,this).update(e,f),i.minFilter=m,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,a=!0,l=!0){const u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,a,l);e.setRenderTarget(u)}}class Qx{constructor(e,i){this._renderer=e,this._name=i,this._cubeCamera=new Bp(1,10,null),this._boxMesh=new Tn(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,i){let a;return e.mapping===ys||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=T_(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E_(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=e,this.render(i,0,a),i}render(e,i,a){const l=this._boxMesh,u=this._cubeCamera;l.material=a,u.renderTarget=e,u.activeMipmapLevel=i;const f=e.width>>i;e.viewport.set(0,0,f,f),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Sc(r,e,i){return new zp(r,{minFilter:Yr,generateMipmaps:e,type:Qi,colorSpace:_c,depthBuffer:i})}function eo(r,e,i){return new Qs({name:r,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:i,side:ti,blending:Xr,depthTest:!1,depthWrite:!1})}function E_(r){return eo(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function T_(r){return eo(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Iw=256,A_=256,Fw=512;class Bw{constructor(e){this._cubeMapGenerator=new Qx(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,i,a=null){const l=i*9-1,u=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,f=Math.min(Math.max(hp(6/u),16),Iw),m=Math.min(2*f,A_),h=2/m,p=2/f,g=Math.max(Math.sqrt(Math.max(u*u-p*p/3-h*h/6,0)),.25*p);a!==null&&a.width!==f&&(a.dispose(),a=null),a===null&&(a=Sc(f,!1,!1),a.texture.minFilter=ei);const v=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zw());const _=this._blurMaterial.uniforms;return _.envMap.value=v.texture,_.falloff.value=-.5/(g*g),_.level.value=Math.log2(v.width/m),_.sourceSize.value=m,_.radius.value=f>16?Math.ceil(4*g/h):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const i=e.image,l=e.mapping===ys||e.mapping===Js?i[0].width||i[0].image.width:i.width/8,u=Math.min(Math.max(hp(l),A_),Fw);return this._sourceTarget!==null&&this._sourceTarget.width!==u&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(u,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function zw(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const He={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Zi={basic:{uniforms:zn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:zn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:zn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:zn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:zn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new At(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:zn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:zn([He.points,He.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:zn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:zn([He.common,He.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:zn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:zn([He.sprite,He.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:zn([He.common,He.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:zn([He.lights,He.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Zi.physical={uniforms:zn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const nc={r:0,b:0,g:0},Hw=new Qt,$x=new st;$x.set(-1,0,0,0,1,0,0,0,1);function Gw(r,e,i,a,l,u){const f=new At(0);let m=l===!0?0:1,h,p,g=null,v=0,_=null,b=new WeakMap,E=null;function R(B){let L=B.isScene===!0?B.background:null;if(L&&L.isTexture){const x=L.mapping;(x===ys||x===Js||x===oc||x===lc)&&B.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=S(B):L=e.get(L)}return L}function S(B){const L=B.background;let x=b.get(B);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},b.set(B,x));const D=B.backgroundBlurriness;if(x.texture!==L||x.version!==L.pmremVersion||x.blurriness!==D){const V=L.image;if(!(V&&(L.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;E===null&&(E=new Bw(r)),x.renderTarget=E.fromTexture(L,D,x.renderTarget),x.texture!==L&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),L.addEventListener("dispose",x.onTextureDispose),x.texture=L),x.version=L.pmremVersion,x.blurriness=D}return x.renderTarget.texture}function M(B){let L=!1;const x=R(B);x===null?I(f,m):x&&x.isColor&&(I(x,1),L=!0);const D=r.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,u):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(r.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function C(B,L){const x=R(L);x&&x.isCubeTexture?(p===void 0&&(p=new Tn(new xs(1,1,1),new Qs({name:"BackgroundCubeMaterial",uniforms:Jr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(D,V,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),p.material.uniforms.envMap.value=x,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Hw.makeRotationFromEuler(L.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply($x),p.material.toneMapped=Et.getTransfer(x.colorSpace)!==It,(g!==x||v!==x.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,g=x,v=x.version,_=r.toneMapping),p.layers.enableAll(),B.unshift(p,p.geometry,p.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Tn(new Rc(2,2),new Qs({name:"BackgroundMaterial",uniforms:Jr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=Et.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||v!==x.version||_!==r.toneMapping)&&(h.material.needsUpdate=!0,g=x,v=x.version,_=r.toneMapping),h.layers.enableAll(),B.unshift(h,h.geometry,h.material,0,0,null))}function I(B,L){B.getRGB(nc,Yx(r)),i.buffers.color.setClear(nc.r,nc.g,nc.b,L,u)}function O(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),b=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return f},setClearColor:function(B,L=1){f.set(B),m=L,I(f,m)},getClearAlpha:function(){return m},setClearAlpha:function(B){m=B,I(f,m)},render:M,addToRenderList:C,dispose:O}}function kw(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},l=_(null);let u=l,f=!1;function m(W,Q,Z,re,ae){let N=!1;const U=v(W,re,Z,Q);u!==U&&(u=U,p(u.object)),N=b(W,re,Z,ae),N&&E(W,re,Z,ae),ae!==null&&e.update(ae,r.ELEMENT_ARRAY_BUFFER),(N||f)&&(f=!1,O(W,Q,Z,re),ae!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function h(){return r.createVertexArray()}function p(W){return r.bindVertexArray(W)}function g(W){return r.deleteVertexArray(W)}function v(W,Q,Z,re){const ae=re.wireframe===!0;let N=a[Q.id];N===void 0&&(N={},a[Q.id]=N);const U=W.isInstancedMesh===!0?W.id:0;let q=N[U];q===void 0&&(q={},N[U]=q);let $=q[Z.id];$===void 0&&($={},q[Z.id]=$);let fe=$[ae];return fe===void 0&&(fe=_(h()),$[ae]=fe),fe}function _(W){const Q=[],Z=[],re=[];for(let ae=0;ae<i;ae++)Q[ae]=0,Z[ae]=0,re[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:Z,attributeDivisors:re,object:W,attributes:{},index:null}}function b(W,Q,Z,re){const ae=u.attributes,N=Q.attributes;let U=0;const q=Z.getAttributes();for(const $ in q)if(q[$].location>=0){const F=ae[$];let ee=N[$];if(ee===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(ee=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(ee=W.instanceColor)),F===void 0||F.attribute!==ee||ee&&F.data!==ee.data)return!0;U++}return u.attributesNum!==U||u.index!==re}function E(W,Q,Z,re){const ae={},N=Q.attributes;let U=0;const q=Z.getAttributes();for(const $ in q)if(q[$].location>=0){let F=N[$];F===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(F=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(F=W.instanceColor));const ee={};ee.attribute=F,F&&F.data&&(ee.data=F.data),ae[$]=ee,U++}u.attributes=ae,u.attributesNum=U,u.index=re}function R(){const W=u.newAttributes;for(let Q=0,Z=W.length;Q<Z;Q++)W[Q]=0}function S(W){M(W,0)}function M(W,Q){const Z=u.newAttributes,re=u.enabledAttributes,ae=u.attributeDivisors;Z[W]=1,re[W]===0&&(r.enableVertexAttribArray(W),re[W]=1),ae[W]!==Q&&(r.vertexAttribDivisor(W,Q),ae[W]=Q)}function C(){const W=u.newAttributes,Q=u.enabledAttributes;for(let Z=0,re=Q.length;Z<re;Z++)Q[Z]!==W[Z]&&(r.disableVertexAttribArray(Z),Q[Z]=0)}function I(W,Q,Z,re,ae,N,U){U===!0?r.vertexAttribIPointer(W,Q,Z,ae,N):r.vertexAttribPointer(W,Q,Z,re,ae,N)}function O(W,Q,Z,re){R();const ae=re.attributes,N=Z.getAttributes(),U=Q.defaultAttributeValues;for(const q in N){const $=N[q];if($.location>=0){let fe=ae[q];if(fe===void 0&&(q==="instanceMatrix"&&W.instanceMatrix&&(fe=W.instanceMatrix),q==="instanceColor"&&W.instanceColor&&(fe=W.instanceColor)),fe!==void 0){const F=fe.normalized,ee=fe.itemSize,xe=e.get(fe);if(xe===void 0)continue;const J=xe.buffer,ye=xe.type,Ae=xe.bytesPerElement,Oe=ye===r.INT||ye===r.UNSIGNED_INT||fe.gpuType===Tp;if(fe.isInterleavedBufferAttribute){const Ce=fe.data,We=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Xt=fe.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let $e=0;$e<$.locationSize;$e++)M($.location+$e,Ce.meshPerAttribute);W.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let $e=0;$e<$.locationSize;$e++)S($.location+$e);r.bindBuffer(r.ARRAY_BUFFER,J);for(let $e=0;$e<$.locationSize;$e++)I($.location+$e,ee/$.locationSize,ye,F,We*Ae,(Xt+ee/$.locationSize*$e)*Ae,Oe)}else{if(fe.isInstancedBufferAttribute){for(let Ce=0;Ce<$.locationSize;Ce++)M($.location+Ce,fe.meshPerAttribute);W.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)S($.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Ce=0;Ce<$.locationSize;Ce++)I($.location+Ce,ee/$.locationSize,ye,F,ee*Ae,ee/$.locationSize*Ce*Ae,Oe)}}else if(U!==void 0){const F=U[q];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv($.location,F);break;case 3:r.vertexAttrib3fv($.location,F);break;case 4:r.vertexAttrib4fv($.location,F);break;default:r.vertexAttrib1fv($.location,F)}}}}C()}function B(){V();for(const W in a){const Q=a[W];for(const Z in Q){const re=Q[Z];for(const ae in re){const N=re[ae];for(const U in N)g(N[U].object),delete N[U];delete re[ae]}}delete a[W]}}function L(W){if(a[W.id]===void 0)return;const Q=a[W.id];for(const Z in Q){const re=Q[Z];for(const ae in re){const N=re[ae];for(const U in N)g(N[U].object),delete N[U];delete re[ae]}}delete a[W.id]}function x(W){for(const Q in a){const Z=a[Q];for(const re in Z){const ae=Z[re];if(ae[W.id]===void 0)continue;const N=ae[W.id];for(const U in N)g(N[U].object),delete N[U];delete ae[W.id]}}}function D(W){for(const Q in a){const Z=a[Q],re=W.isInstancedMesh===!0?W.id:0,ae=Z[re];if(ae!==void 0){for(const N in ae){const U=ae[N];for(const q in U)g(U[q].object),delete U[q];delete ae[N]}delete Z[re],Object.keys(Z).length===0&&delete a[Q]}}}function V(){z(),f=!0,u!==l&&(u=l,p(u.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:V,resetDefaultState:z,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfObject:D,releaseStatesOfProgram:x,initAttributes:R,enableAttribute:S,disableUnusedAttributes:C}}function Vw(r,e,i){let a;function l(h){a=h}function u(h,p){r.drawArrays(a,h,p),i.update(p,a,1)}function f(h,p,g){g!==0&&(r.drawArraysInstanced(a,h,p,g),i.update(p,a,g))}function m(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,h,0,p,0,g);let _=0;for(let b=0;b<g;b++)_+=p[b];i.update(_,a,1)}this.setMode=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=m}function Ww(r,e,i,a){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(x){return!(x!==ji&&a.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(x){const D=x===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==di&&x!==Fi&&!D&&a.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function h(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=h(p);g!==p&&(at("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),M=r.getParameter(r.MAX_VERTEX_ATTRIBS),C=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),O=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),B=r.getParameter(r.MAX_SAMPLES),L=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:h,textureFormatReadable:f,textureTypeReadable:m,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:b,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:C,maxVaryings:I,maxFragmentUniforms:O,maxSamples:B,samples:L}}function Xw(r){const e=this;let i=null,a=0,l=!1,u=!1;const f=new ms,m=new st,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const b=v.length!==0||_||a!==0||l;return l=_,a=v.length,b},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,_){i=g(v,_,0)},this.setState=function(v,_,b){const E=v.clippingPlanes,R=v.clipIntersection,S=v.clipShadows,M=r.get(v);if(!l||E===null||E.length===0||u&&!S)u?g(null):p();else{const C=u?0:a,I=C*4;let O=M.clippingState||null;h.value=O,O=g(E,_,I,b);for(let B=0;B!==I;++B)O[B]=i[B];M.clippingState=O,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=C}};function p(){h.value!==i&&(h.value=i,h.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function g(v,_,b,E){const R=v!==null?v.length:0;let S=null;if(R!==0){if(S=h.value,E!==!0||S===null){const M=b+R*4,C=_.matrixWorldInverse;m.getNormalMatrix(C),(S===null||S.length<M)&&(S=new Float32Array(M));for(let I=0,O=b;I!==R;++I,O+=4)f.copy(v[I]).applyMatrix4(C,m),f.normal.toArray(S,O),S[O+3]=f.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}const w_=256,qw=3,Yw=20,ey=256,ty=16,Zw=3,jw=new K,Jw=new At;class Mc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qx(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,a=.1,l=100,u={}){const{size:f=256,position:m=jw}=u,h=this._renderer;this._setSize(f);const p=this._allocateTarget(),g=this._getSourceTarget(!0);i>0&&(g.texture.mipmapsAutoUpdate=!1);const v=h.autoClear,_=h.autoClearColor,b=h.autoClearDepth,E=h.autoClearStencil,R=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,R===null&&(e.background=h.getClearColor(Jw));const S=new Bp(a,l,g);return S.position.copy(m),S.update(h,e),h.autoClear=v,h.autoClearColor=_,h.autoClearDepth=b,h.autoClearStencil=E,e.background=R,i>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(w_,hp(e))}_fromTexture(e,i){e.mapping===ys||e.mapping===Js?this._setSize(e.image.length===0?w_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const a=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){const e=this._cubeSize,i=Sc(e,!1,!1),a=Math.log2(e)-qw;for(let l=0;l<=a;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==i||e&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=Sc(i,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kw(),this._integrationMaterial=Qw());const i=this._cubeSize,a=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/ty);for(let f=0;f<=a;f++){const m=Mc.lodToRoughness(f,a);if(f>a-Zw)u.roughness.value=m,this._cubeMapGenerator.render(e,f,this._integrationMaterial);else{const h=m>0?Math.log2(i)+.5*Math.log2(6/(ey*Math.pow(m,4)))+.5:0;l.roughness.value=m,l.lodBias.value=h,this._cubeMapGenerator.render(e,f,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=$w());const a=this._blurMaterial,l=a.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._cubeMapGenerator.render(e,0,a),l.envMap.value=e.texture,this._cubeMapGenerator.render(u,0,a)}}function Kw(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ey}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qw(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ty}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $w(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function eR(r){let e=new WeakMap,i=new WeakMap,a=null;function l(_,b=!1){return _==null?null:b?f(_):u(_)}function u(_){if(_&&_.isTexture){const b=_.mapping;if(b===oc||b===lc)if(e.has(_)){const E=e.get(_).texture;return m(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const R=new zp(E.height);return R.fromEquirectangularTexture(r,_),e.set(_,R),_.addEventListener("dispose",p),m(R.texture,_.mapping)}else return null}}return _}function f(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const b=_.mapping,E=b===oc||b===lc,R=b===ys||b===Js;if(E||R){let S=i.get(_);const M=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M)return a===null&&(a=new Mc(r)),S=E?a.fromEquirectangular(_,S):a.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),S.texture;if(S!==void 0)return S.texture;{const C=_.image;return E&&C&&C.height>0||R&&C&&h(C)?(a===null&&(a=new Mc(r)),S=E?a.fromEquirectangular(_):a.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),_.addEventListener("dispose",g),S.texture):null}}}return _}function m(_,b){return b===oc?_.mapping=ys:b===lc&&(_.mapping=Js),_}function h(_){let b=0;const E=6;for(let R=0;R<E;R++)_[R]!==void 0&&b++;return b===E}function p(_){const b=_.target;b.removeEventListener("dispose",p);const E=e.get(b);E!==void 0&&(e.delete(b),E.dispose())}function g(_){const b=_.target;b.removeEventListener("dispose",g);const E=i.get(b);E!==void 0&&(i.delete(b),E.dispose())}function v(){e=new WeakMap,i=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:l,dispose:v}}function tR(r){const e={};function i(a){if(e[a]!==void 0)return e[a];const l=r.getExtension(a);return e[a]=l,l}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const l=i(a);return l===null&&La("WebGLRenderer: "+a+" extension not supported."),l}}}function nR(r,e,i,a){const l={},u=new WeakMap,f=new FinalizationRegistry(E=>delete l[E]);function m(E){h(E.target)}function h(E){E.index!==null&&e.remove(E.index);for(const S in E.attributes)e.remove(E.attributes[S]);E.removeEventListener("dispose",m),delete l[E.id],f.unregister(E);const R=u.get(E);R&&(e.remove(R),u.delete(E)),a.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function p(E,R){return l[R.id]!==void 0||(R.addEventListener("dispose",m),l[R.id]=new WeakRef(R),f.register(R,R.id,R),i.memory.geometries++),R}function g(E){const R=E.attributes;for(const S in R)e.update(R[S],r.ARRAY_BUFFER)}function v(E){const R=E.index,S=E.attributes.position;let M=0;if(S===void 0)return;const C=R!==null?R.count:S.count-1,I=S.count>=65535?Hx:zx,O=new I(Math.ceil(C/3)*6,1),B=O.array;if(R!==null){const x=R.array;M=R.version;for(let D=0,V=0;D<C;D+=3){const z=x[D+0],W=x[D+1],Q=x[D+2];B[V++]=z,B[V++]=W,B[V++]=W,B[V++]=Q,B[V++]=Q,B[V++]=z}}else{M=S.version;for(let x=0,D=0;x<C;x+=3){const V=x+0,z=x+1,W=x+2;B[D++]=V,B[D++]=z,B[D++]=z,B[D++]=W,B[D++]=W,B[D++]=V}}O.version=M;const L=u.get(E);L&&e.remove(L),u.set(E,O)}function _(E){const R=u.get(E);if(R){const S=E.index;S!==null&&R.version<S.version&&v(E)}else v(E);return u.get(E)}function b(){for(const E in l){const R=l[E].deref();R!==void 0&&h(R)}}return{get:p,update:g,getWireframeAttribute:_,dispose:b}}function iR(r,e,i){let a;function l(v){a=v}let u,f;function m(v){u=v.type,f=v.bytesPerElement}function h(v,_){r.drawElements(a,_,u,v*f),i.update(_,a,1)}function p(v,_,b){b!==0&&(r.drawElementsInstanced(a,_,u,v*f,b),i.update(_,a,b))}function g(v,_,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,u,v,0,b);let R=0;for(let S=0;S<b;S++)R+=_[S];i.update(R,a,1)}this.setMode=l,this.setIndex=m,this.render=h,this.renderInstances=p,this.renderMultiDraw=g}function aR(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,f,m){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=m*(u/3);break;case r.LINES:i.lines+=m*(u/2);break;case r.LINE_STRIP:i.lines+=m*(u-1);break;case r.LINE_LOOP:i.lines+=m*u;break;case r.POINTS:i.points+=m*u;break;default:Nt("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:a}}function sR(r,e,i){const a=new WeakMap,l=new jt;function u(f,m,h){const p=f.morphTargetInfluences,g=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,v=g!==void 0?g.length:0;let _=a.get(m);if(_===void 0||_.count!==v){let z=function(){D.dispose(),a.delete(m),m.removeEventListener("dispose",z)};var b=z;_!==void 0&&_.texture.dispose();const E=m.morphAttributes.position!==void 0,R=m.morphAttributes.normal!==void 0,S=m.morphAttributes.color!==void 0,M=m.morphAttributes.position||[],C=m.morphAttributes.normal||[],I=m.morphAttributes.color||[];let O=0;E===!0&&(O=1),R===!0&&(O=2),S===!0&&(O=3);let B=m.attributes.position.count*O,L=1;B>e.maxTextureSize&&(L=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const x=new Float32Array(B*L*4*v),D=new Ix(x,B,L,v);D.type=Fi,D.needsUpdate=!0;const V=O*4;for(let W=0;W<v;W++){const Q=M[W],Z=C[W],re=I[W],ae=B*L*4*W;for(let N=0;N<Q.count;N++){const U=N*V;E===!0&&(l.fromBufferAttribute(Q,N),x[ae+U+0]=l.x,x[ae+U+1]=l.y,x[ae+U+2]=l.z,x[ae+U+3]=0),R===!0&&(l.fromBufferAttribute(Z,N),x[ae+U+4]=l.x,x[ae+U+5]=l.y,x[ae+U+6]=l.z,x[ae+U+7]=0),S===!0&&(l.fromBufferAttribute(re,N),x[ae+U+8]=l.x,x[ae+U+9]=l.y,x[ae+U+10]=l.z,x[ae+U+11]=re.itemSize===4?l.w:1)}}_={count:v,texture:D,size:new je(B,L)},a.set(m,_),m.addEventListener("dispose",z)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const R=m.morphTargetsRelative?1:1-E;h.getUniforms().setValue(r,"morphTargetBaseInfluence",R),h.getUniforms().setValue(r,"morphTargetInfluences",p)}h.getUniforms().setValue(r,"morphTargetsTexture",_.texture,i),h.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:u}}function rR(r,e,i,a,l){let u=new WeakMap;function f(p){const g=l.render.frame,v=p.geometry,_=e.get(p,v);if(u.get(_)!==g&&(e.update(_),u.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),u.get(p)!==g&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),u.set(p,g))),p.isSkinnedMesh){const b=p.skeleton;u.get(b)!==g&&(b.update(),u.set(b,g))}return _}function m(){u=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),a.releaseStatesOfObject(g),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:m}}const oR={[_x]:"LINEAR_TONE_MAPPING",[xx]:"REINHARD_TONE_MAPPING",[yx]:"CINEON_TONE_MAPPING",[Ep]:"ACES_FILMIC_TONE_MAPPING",[Mx]:"AGX_TONE_MAPPING",[bx]:"NEUTRAL_TONE_MAPPING",[Sx]:"CUSTOM_TONE_MAPPING"};function lR(r,e,i,a,l,u){const f=new Ji(e,i,{type:r,depthBuffer:l,stencilBuffer:u,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let m=null,h=null,p=null;const g=new ta;g.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new An([0,2,0,0,2,0],2));const v=new qT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Tn(g,v),b=new Jx(-1,1,1,-1,0,1);let E=null,R=null,S=!1,M,C=null,I=[],O=!1,B=performance.now();this.setSize=function(L,x){f.setSize(L,x),m!==null&&m.setSize(L,x),h!==null&&h.setSize(L,x);for(let D=0;D<I.length;D++){const V=I[D];V.setSize&&V.setSize(L,x)}},this.setEffects=function(L){I=L,O=I.length>0&&I[0].isRenderPass===!0;const x=f.width,D=f.height;I.length>0&&m===null&&(m=new Ji(x,D,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),h=new Ji(x,D,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));const V=l===!0&&I.some(z=>z.needsDepthTexture===!0);V!==(f.depthTexture!==null)&&(V===!0&&p===null&&(p=new jr(x,D),u===!0&&(p.format=Da,p.type=Zr)),f.dispose(),f.depthTexture=V?p:null,f.resolveDepthBuffer=V,f.storeMultisampledDepthBuffer=V);for(let z=0;z<I.length;z++){const W=I[z];W.setSize&&W.setSize(x,D),V&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(p)}},this.begin=function(L,x){if(S||L.toneMapping===Pa&&I.length===0)return!1;if(C=x,x!==null){const D=x.width,V=x.height;(f.width!==D||f.height!==V)&&this.setSize(D,V)}return O===!1&&L.setRenderTarget(f),M=L.toneMapping,L.toneMapping=Pa,!0},this.hasRenderPass=function(){return O},this.end=function(L){L.toneMapping=M,S=!0;const x=performance.now(),D=(x-B)/1e3;B=x;let V=f,z=m;for(let W=0;W<I.length;W++){const Q=I[W];Q.enabled!==!1&&(Q.render(L,z,V,D),Q.needsSwap!==!1&&(V=z,z=z===m?h:m))}if(E!==L.outputColorSpace||R!==L.toneMapping){E=L.outputColorSpace,R=L.toneMapping,v.defines={},Et.getTransfer(E)===It&&(v.defines.SRGB_TRANSFER="");const W=oR[R];W&&(v.defines[W]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=V.texture,L.setRenderTarget(C),L.render(_,b),C=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){f.dispose(),m!==null&&m.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g.dispose(),v.dispose()}}const ny=new Hn,iy=new jr(1,1),ay=new kx(1),sy=new Ix,ry=new rT,oy=new Gx,R_=[],C_=[],D_=new Float32Array(16),N_=new Float32Array(9),L_=new Float32Array(4);function to(r,e,i){const a=r[0];if(a<=0||a>0)return r;const l=e*i;let u=R_[l];if(u===void 0&&(u=new Float32Array(l),R_[l]=u),e!==0){a.toArray(u,0);for(let f=1,m=0;f!==e;++f)m+=i,r[f].toArray(u,m)}return u}function yn(r,e){if(r.length!==e.length)return!1;for(let i=0,a=r.length;i<a;i++)if(r[i]!==e[i])return!1;return!0}function Sn(r,e){for(let i=0,a=e.length;i<a;i++)r[i]=e[i]}function Dc(r,e){let i=C_[e];i===void 0&&(i=new Int32Array(e),C_[e]=i);for(let a=0;a!==e;++a)i[a]=r.allocateTextureUnit();return i}function uR(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function cR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;r.uniform2fv(this.addr,e),Sn(i,e)}}function fR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(yn(i,e))return;r.uniform3fv(this.addr,e),Sn(i,e)}}function dR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;r.uniform4fv(this.addr,e),Sn(i,e)}}function hR(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(yn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(yn(i,a))return;L_.set(a),r.uniformMatrix2fv(this.addr,!1,L_),Sn(i,a)}}function pR(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(yn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(yn(i,a))return;N_.set(a),r.uniformMatrix3fv(this.addr,!1,N_),Sn(i,a)}}function mR(r,e){const i=this.cache,a=e.elements;if(a===void 0){if(yn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(yn(i,a))return;D_.set(a),r.uniformMatrix4fv(this.addr,!1,D_),Sn(i,a)}}function gR(r,e){const i=this.cache;e=Number(e),i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function vR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;r.uniform2iv(this.addr,e),Sn(i,e)}}function _R(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;r.uniform3iv(this.addr,e),Sn(i,e)}}function xR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;r.uniform4iv(this.addr,e),Sn(i,e)}}function yR(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function SR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;r.uniform2uiv(this.addr,e),Sn(i,e)}}function MR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;r.uniform3uiv(this.addr,e),Sn(i,e)}}function bR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;r.uniform4uiv(this.addr,e),Sn(i,e)}}function Nc(r){return r.version===0&&(r.compareFunction=Ox,r.needsUpdate=!0),r}function ER(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?u=Nc(iy):u=ny,i.setTexture2D(e||u,l)}function TR(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTexture3D(e||ry,l)}function AR(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l);let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Nc(ay):u=oy,i.setTextureCube(e||u,l)}function wR(r,e,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(r.uniform1i(this.addr,l),a[0]=l),i.setTexture2DArray(e||sy,l)}function RR(r){switch(r){case 5126:return uR;case 35664:return cR;case 35665:return fR;case 35666:return dR;case 35674:return hR;case 35675:return pR;case 35676:return mR;case 5124:case 35670:return gR;case 35667:case 35671:return vR;case 35668:case 35672:return _R;case 35669:case 35673:return xR;case 5125:return yR;case 36294:return SR;case 36295:return MR;case 36296:return bR;case 35678:case 36198:case 36298:case 36306:case 35682:return ER;case 35679:case 36299:case 36307:return TR;case 35680:case 36300:case 36308:case 36293:return AR;case 36289:case 36303:case 36311:case 36292:return wR}}function CR(r,e){r.uniform1fv(this.addr,e)}function DR(r,e){const i=to(e,this.size,2);r.uniform2fv(this.addr,i)}function NR(r,e){const i=to(e,this.size,3);r.uniform3fv(this.addr,i)}function LR(r,e){const i=to(e,this.size,4);r.uniform4fv(this.addr,i)}function UR(r,e){const i=to(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function OR(r,e){const i=to(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function PR(r,e){const i=to(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function IR(r,e){r.uniform1iv(this.addr,e)}function FR(r,e){r.uniform2iv(this.addr,e)}function BR(r,e){r.uniform3iv(this.addr,e)}function zR(r,e){r.uniform4iv(this.addr,e)}function HR(r,e){r.uniform1uiv(this.addr,e)}function GR(r,e){r.uniform2uiv(this.addr,e)}function kR(r,e){r.uniform3uiv(this.addr,e)}function VR(r,e){r.uniform4uiv(this.addr,e)}function WR(r,e,i){const a=this.cache,l=e.length,u=Dc(i,l);yn(a,u)||(r.uniform1iv(this.addr,u),Sn(a,u));let f;this.type===r.SAMPLER_2D_SHADOW?f=Nc(iy):f=ny;for(let m=0;m!==l;++m)i.setTexture2D(e[m]||f,u[m])}function XR(r,e,i){const a=this.cache,l=e.length,u=Dc(i,l);yn(a,u)||(r.uniform1iv(this.addr,u),Sn(a,u));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||ry,u[f])}function qR(r,e,i){const a=this.cache,l=e.length,u=Dc(i,l);yn(a,u)||(r.uniform1iv(this.addr,u),Sn(a,u));let f;this.type===r.SAMPLER_CUBE_SHADOW?f=Nc(ay):f=oy;for(let m=0;m!==l;++m)i.setTextureCube(e[m]||f,u[m])}function YR(r,e,i){const a=this.cache,l=e.length,u=Dc(i,l);yn(a,u)||(r.uniform1iv(this.addr,u),Sn(a,u));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||sy,u[f])}function ZR(r){switch(r){case 5126:return CR;case 35664:return DR;case 35665:return NR;case 35666:return LR;case 35674:return UR;case 35675:return OR;case 35676:return PR;case 5124:case 35670:return IR;case 35667:case 35671:return FR;case 35668:case 35672:return BR;case 35669:case 35673:return zR;case 5125:return HR;case 36294:return GR;case 36295:return kR;case 36296:return VR;case 35678:case 36198:case 36298:case 36306:case 35682:return WR;case 35679:case 36299:case 36307:return XR;case 35680:case 36300:case 36308:case 36293:return qR;case 36289:case 36303:case 36311:case 36292:return YR}}class jR{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.setValue=RR(i.type)}}class JR{constructor(e,i,a){this.id=e,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=ZR(i.type)}}class KR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,a){const l=this.seq;for(let u=0,f=l.length;u!==f;++u){const m=l[u];m.setValue(e,i[m.id],a)}}}const yh=/(\w+)(\])?(\[|\.)?/g;function U_(r,e){r.seq.push(e),r.map[e.id]=e}function QR(r,e,i){const a=r.name,l=a.length;for(yh.lastIndex=0;;){const u=yh.exec(a),f=yh.lastIndex;let m=u[1];const h=u[2]==="]",p=u[3];if(h&&(m=m|0),p===void 0||p==="["&&f+2===l){U_(i,p===void 0?new jR(m,r,e):new JR(m,r,e));break}else{let v=i.map[m];v===void 0&&(v=new KR(m),U_(i,v)),i=v}}}class hc{constructor(e,i){this.seq=[],this.map={};const a=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<a;++f){const m=e.getActiveUniform(i,f),h=e.getUniformLocation(i,m.name);QR(m,h,this)}const l=[],u=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):u.push(f);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,a,l){const u=this.map[i];u!==void 0&&u.setValue(e,a,l)}setOptional(e,i,a){const l=i[a];l!==void 0&&this.setValue(e,a,l)}static upload(e,i,a,l){for(let u=0,f=i.length;u!==f;++u){const m=i[u],h=a[m.id];h.needsUpdate!==!1&&m.setValue(e,h.value,l)}}static seqWithValue(e,i){const a=[];for(let l=0,u=e.length;l!==u;++l){const f=e[l];f.id in i&&a.push(f)}return a}}function O_(r,e,i){const a=r.createShader(e);return r.shaderSource(a,i),r.compileShader(a),a}const $R=37297;let eC=0;function tC(r,e){const i=r.split(`
`),a=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let f=l;f<u;f++){const m=f+1;a.push(`${m===e?">":" "} ${m}: ${i[f]}`)}return a.join(`
`)}const P_=new st;function nC(r){Et._getMatrix(P_,Et.workingColorSpace,r);const e=`mat3( ${P_.elements.map(i=>i.toFixed(4))} )`;switch(Et.getTransfer(r)){case xc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function I_(r,e,i){const a=r.getShaderParameter(e,r.COMPILE_STATUS),u=(r.getShaderInfoLog(e)||"").trim();if(a&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const m=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+tC(r.getShaderSource(e),m)}else return u}function iC(r,e){const i=nC(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aC={[_x]:"Linear",[xx]:"Reinhard",[yx]:"Cineon",[Ep]:"ACESFilmic",[Mx]:"AgX",[bx]:"Neutral",[Sx]:"Custom"};function sC(r,e){const i=aC[e];return i===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const ic=new K;function rC(){Et.getLuminanceCoefficients(ic);const r=ic.x.toFixed(4),e=ic.y.toFixed(4),i=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oC(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function lC(r){const e=[];for(const i in r){const a=r[i];a!==!1&&e.push("#define "+i+" "+a)}return e.join(`
`)}function uC(r,e){const i={},a=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<a;l++){const u=r.getActiveAttrib(e,l),f=u.name;let m=1;u.type===r.FLOAT_MAT2&&(m=2),u.type===r.FLOAT_MAT3&&(m=3),u.type===r.FLOAT_MAT4&&(m=4),i[f]={type:u.type,location:r.getAttribLocation(e,f),locationSize:m}}return i}function il(r){return r!==""}function F_(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function B_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cC=/^[ \t]*#include +<([\w\d./]+)>/gm;function pp(r){return r.replace(cC,fC)}function fC(r,e){const i=ht[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pp(i)}const dC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z_(r){return r.replace(dC,hC)}function hC(r,e,i,a){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function H_(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const pC={[rc]:"SHADOWMAP_TYPE_PCF",[nl]:"SHADOWMAP_TYPE_VSM"};function mC(r){return pC[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gC={[Js]:"ENVMAP_MODE_REFRACTION"};function vC(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":gC[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _C={[vx]:"ENVMAP_BLENDING_MULTIPLY",[IE]:"ENVMAP_BLENDING_MIX",[FE]:"ENVMAP_BLENDING_ADD"};function xC(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":_C[r.combine]||"ENVMAP_BLENDING_NONE"}function yC(r,e,i,a){const l=r.getContext(),u=i.defines;let f=i.vertexShader,m=i.fragmentShader;const h=mC(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=vC(i),v=xC(i),_=oC(i),b=lC(u),E=l.createProgram();let R,S,M=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(R=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(il).join(`
`),R.length>0&&(R+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(il).join(`
`),S.length>0&&(S+=`
`)):(R=[H_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),S=[H_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Pa?"#define TONE_MAPPING":"",i.toneMapping!==Pa?ht.tonemapping_pars_fragment:"",i.toneMapping!==Pa?sC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,iC("linearToOutputTexel",i.outputColorSpace),rC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(il).join(`
`)),f=pp(f),f=F_(f,i),f=B_(f,i),m=pp(m),m=F_(m,i),m=B_(m,i),f=z_(f),m=z_(m),i.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,R=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,S=["#define varying in",i.glslVersion===Yv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Yv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const C=M+R+f,I=M+S+m,O=O_(l,l.VERTEX_SHADER,C),B=O_(l,l.FRAGMENT_SHADER,I);l.attachShader(E,O),l.attachShader(E,B),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(z){if(r.debug.checkShaderErrors){const W=l.getProgramInfoLog(E)||"",Q=l.getShaderInfoLog(O)||"",Z=l.getShaderInfoLog(B)||"",re=W.trim(),ae=Q.trim(),N=Z.trim();let U=!0,q=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,O,B);else{const $=I_(l,O,"vertex"),fe=I_(l,B,"fragment");Nt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+re+`
`+$+`
`+fe)}else re!==""?at("WebGLProgram: Program Info Log:",re):(ae===""||N==="")&&(q=!1);q&&(z.diagnostics={runnable:U,programLog:re,vertexShader:{log:ae,prefix:R},fragmentShader:{log:N,prefix:S}})}l.deleteShader(O),l.deleteShader(B),x=new hc(l,E),D=uC(l,E)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let V=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=l.getProgramParameter(E,$R)),V},this.destroy=function(){a.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=eC++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=O,this.fragmentShader=B,this}let SC=0;class MC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,a){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let a=i.get(e);return a===void 0&&(a=new Set,i.set(e,a)),a}_getShaderStage(e){const i=this.shaderCache;let a=i.get(e);return a===void 0&&(a=new bC(e),i.set(e,a)),a}}class bC{constructor(e){this.id=SC++,this.code=e,this.usedTimes=0}}function EC(r){return r===Ks||r===gc||r===vc}function TC(r,e,i,a,l,u){const f=new Fx,m=new MC,h=new Set,p=[],g=new Map,v=a.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return h.add(x),x===0?"uv":`uv${x}`}function E(x,D,V,z,W,Q){const Z=z.fog,re=W.geometry,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||ae,N),q=_[x.type];let $=a.precision;x.precision!==null&&($=a.getMaxPrecision(x.precision),$!==x.precision&&at("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));const fe=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,F=fe!==void 0?fe.length:0;let ee=0;re.morphAttributes.position!==void 0&&(ee=1),re.morphAttributes.normal!==void 0&&(ee=2),re.morphAttributes.color!==void 0&&(ee=3);let xe,J,ye,Ae;if(q){const Be=Zi[q];xe=Be.vertexShader,J=Be.fragmentShader}else{xe=x.vertexShader,J=x.fragmentShader;const Be=m.getVertexShaderStage(x),lt=m.getFragmentShaderStage(x);m.update(x,Be,lt),ye=Be.id,Ae=lt.id}const Oe=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),We=W.isInstancedMesh===!0,Xt=W.isBatchedMesh===!0,$e=!!x.map,wt=!!x.matcap,Ht=!!U,rt=Ht&&U.isPMREMTexture===!0,sn=!!x.aoMap,qt=!!x.lightMap,Gn=!!x.bumpMap&&x.wireframe===!1,Gt=!!x.normalMap,Fn=!!x.displacementMap,rn=!!x.emissiveMap,wn=!!x.metalnessMap,kn=!!x.roughnessMap,Vn=x.anisotropy>0,Y=x.clearcoat>0,Wn=x.diffuseRoughness>0,kt=x.dispersion>0,Vt=x.retroreflectivity>0,Ne=x.iridescence>0,on=x.sheen>0,et=x.transmission>0,it=Vn&&!!x.anisotropyMap,P=Y&&!!x.clearcoatMap,T=Y&&!!x.clearcoatNormalMap,ne=Y&&!!x.clearcoatRoughnessMap,be=Wn&&!!x.diffuseRoughnessMap,me=Ne&&!!x.iridescenceMap,Le=Ne&&!!x.iridescenceThicknessMap,Pe=on&&!!x.sheenColorMap,ve=on&&!!x.sheenRoughnessMap,ge=!!x.specularMap,De=!!x.specularColorMap,Ve=!!x.specularIntensityMap,H=et&&!!x.transmissionMap,pe=et&&!!x.thicknessMap,Ee=!!x.gradientMap,Re=!!x.alphaMap,Ie=x.alphaTest>0,Fe=!!x.alphaHash,Ke=!!x.extensions;let Te=Pa;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Te=r.toneMapping);const ot=rt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ye={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:J,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Xt,batchingColor:Xt&&W._colorsTexture!==null,instancing:We,instancingColor:We&&W.instanceColor!==null,instancingMorph:We&&W.morphTexture!==null,outputColorSpace:Oe===null?r.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:wt,envMap:Ht,envMapMode:Ht&&U.mapping,envMapPMREM:rt,envMapMaxLod:rt?ot.length-1:null,envMapSize:rt?ot[0].width:null,aoMap:sn,lightMap:qt,bumpMap:Gn,normalMap:Gt,displacementMap:Fn,emissiveMap:rn,normalMapObjectSpace:Gt&&x.normalMapType===HE,normalMapTangentSpace:Gt&&x.normalMapType===fp,packedNormalMap:Gt&&x.normalMapType===fp&&EC(x.normalMap.format),metalnessMap:wn,roughnessMap:kn,anisotropy:Vn,anisotropyMap:it,clearcoat:Y,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:ne,diffuseRoughness:Wn,diffuseRoughnessMap:be,dispersion:kt,retroreflection:Vt,iridescence:Ne,iridescenceMap:me,iridescenceThicknessMap:Le,sheen:on,sheenColorMap:Pe,sheenRoughnessMap:ve,specularMap:ge,specularColorMap:De,specularIntensityMap:Ve,transmission:et,transmissionMap:H,thicknessMap:pe,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===al&&x.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ie,alphaHash:Fe,combine:x.combine,mapUv:$e&&b(x.map.channel),aoMapUv:sn&&b(x.aoMap.channel),lightMapUv:qt&&b(x.lightMap.channel),bumpMapUv:Gn&&b(x.bumpMap.channel),normalMapUv:Gt&&b(x.normalMap.channel),displacementMapUv:Fn&&b(x.displacementMap.channel),emissiveMapUv:rn&&b(x.emissiveMap.channel),metalnessMapUv:wn&&b(x.metalnessMap.channel),roughnessMapUv:kn&&b(x.roughnessMap.channel),anisotropyMapUv:it&&b(x.anisotropyMap.channel),clearcoatMapUv:P&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&b(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&b(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:ve&&b(x.sheenRoughnessMap.channel),specularMapUv:ge&&b(x.specularMap.channel),specularColorMapUv:De&&b(x.specularColorMap.channel),specularIntensityMapUv:Ve&&b(x.specularIntensityMap.channel),transmissionMapUv:H&&b(x.transmissionMap.channel),thicknessMapUv:pe&&b(x.thicknessMap.channel),alphaMapUv:Re&&b(x.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Gt||Vn),vertexNormals:!!re.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!re.attributes.uv&&($e||Re),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||re.attributes.normal===void 0&&Gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Ce,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:re.attributes.position!==void 0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ee,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(Be=>Be.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&V.length>0,shadowMapType:r.shadowMap.type,toneMapping:Te,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:rn&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ca,flipSided:x.side===ti,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||Xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=h.has(1),Ye.vertexUv2s=h.has(2),Ye.vertexUv3s=h.has(3),h.clear(),Ye}function R(x){const D=[];if(x.shaderID?D.push(x.shaderID):(D.push(x.customVertexShaderID),D.push(x.customFragmentShaderID)),x.defines!==void 0)for(const V in x.defines)D.push(V),D.push(x.defines[V]);return x.isRawShaderMaterial===!1&&(S(D,x),M(D,x)),D.push(x.customProgramCacheKey),D.join()}function S(x,D){x.push(D.precision),x.push(D.outputColorSpace),x.push(D.envMapMode),x.push(D.envMapPMREM),x.push(D.envMapMaxLod),x.push(D.envMapSize),x.push(D.mapUv),x.push(D.alphaMapUv),x.push(D.lightMapUv),x.push(D.aoMapUv),x.push(D.bumpMapUv),x.push(D.normalMapUv),x.push(D.displacementMapUv),x.push(D.emissiveMapUv),x.push(D.metalnessMapUv),x.push(D.roughnessMapUv),x.push(D.anisotropyMapUv),x.push(D.clearcoatMapUv),x.push(D.clearcoatNormalMapUv),x.push(D.clearcoatRoughnessMapUv),x.push(D.diffuseRoughnessMapUv),x.push(D.iridescenceMapUv),x.push(D.iridescenceThicknessMapUv),x.push(D.sheenColorMapUv),x.push(D.sheenRoughnessMapUv),x.push(D.specularMapUv),x.push(D.specularColorMapUv),x.push(D.specularIntensityMapUv),x.push(D.transmissionMapUv),x.push(D.thicknessMapUv),x.push(D.combine),x.push(D.fogExp2),x.push(D.sizeAttenuation),x.push(D.morphTargetsCount),x.push(D.numSunLights),x.push(D.numDirLights),x.push(D.numPointLights),x.push(D.numSpotLights),x.push(D.numSpotLightMaps),x.push(D.numHemiLights),x.push(D.numRectAreaLights),x.push(D.numSunLightShadows),x.push(D.numDirLightShadows),x.push(D.numPointLightShadows),x.push(D.numSpotLightShadows),x.push(D.numSpotLightShadowsWithMaps),x.push(D.numLightProbeGrids),x.push(D.shadowMapType),x.push(D.toneMapping),x.push(D.numClippingPlanes),x.push(D.numClipIntersection),x.push(D.depthPacking)}function M(x,D){f.disableAll(),D.instancing&&f.enable(0),D.instancingColor&&f.enable(1),D.instancingMorph&&f.enable(2),D.matcap&&f.enable(3),D.envMap&&f.enable(4),D.normalMapObjectSpace&&f.enable(5),D.normalMapTangentSpace&&f.enable(6),D.clearcoat&&f.enable(7),D.iridescence&&f.enable(8),D.alphaTest&&f.enable(9),D.vertexColors&&f.enable(10),D.vertexAlphas&&f.enable(11),D.vertexUv1s&&f.enable(12),D.vertexUv2s&&f.enable(13),D.vertexUv3s&&f.enable(14),D.vertexTangents&&f.enable(15),D.anisotropy&&f.enable(16),D.alphaHash&&f.enable(17),D.batching&&f.enable(18),D.dispersion&&f.enable(19),D.retroreflection&&f.enable(24),D.diffuseRoughness&&f.enable(25),D.batchingColor&&f.enable(20),D.gradientMap&&f.enable(21),D.packedNormalMap&&f.enable(22),D.vertexNormals&&f.enable(23),x.push(f.mask),f.disableAll(),D.fog&&f.enable(0),D.useFog&&f.enable(1),D.flatShading&&f.enable(2),D.logarithmicDepthBuffer&&f.enable(3),D.reversedDepthBuffer&&f.enable(4),D.skinning&&f.enable(5),D.morphTargets&&f.enable(6),D.morphNormals&&f.enable(7),D.morphColors&&f.enable(8),D.premultipliedAlpha&&f.enable(9),D.shadowMapEnabled&&f.enable(10),D.doubleSided&&f.enable(11),D.flipSided&&f.enable(12),D.useDepthPacking&&f.enable(13),D.dithering&&f.enable(14),D.transmission&&f.enable(15),D.sheen&&f.enable(16),D.opaque&&f.enable(17),D.pointsUvs&&f.enable(18),D.decodeVideoTexture&&f.enable(19),D.decodeVideoTextureEmissive&&f.enable(20),D.alphaToCoverage&&f.enable(21),D.numLightProbeGrids>0&&f.enable(22),D.hasPositionAttribute&&f.enable(23),x.push(f.mask)}function C(x){const D=_[x.type];let V;if(D){const z=Zi[D];V=VT.clone(z.uniforms)}else V=x.uniforms;return V}function I(x,D){let V=g.get(D);return V!==void 0?++V.usedTimes:(V=new yC(r,D,x,l),p.push(V),g.set(D,V)),V}function O(x){if(--x.usedTimes===0){const D=p.indexOf(x);p[D]=p[p.length-1],p.pop(),g.delete(x.cacheKey),x.destroy()}}function B(x){m.remove(x)}function L(){m.dispose()}return{getParameters:E,getProgramCacheKey:R,getUniforms:C,acquireProgram:I,releaseProgram:O,releaseShaderCache:B,programs:p,dispose:L}}function AC(){let r=new WeakMap;function e(f){return r.has(f)}function i(f){let m=r.get(f);return m===void 0&&(m={},r.set(f,m)),m}function a(f){r.delete(f)}function l(f,m,h){r.get(f)[m]=h}function u(){r=new WeakMap}return{has:e,get:i,remove:a,update:l,dispose:u}}function wC(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function G_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function k_(){const r=[];let e=0;const i=[],a=[],l=[];function u(){e=0,i.length=0,a.length=0,l.length=0}function f(_){let b=0;return _.isInstancedMesh&&(b+=2),_.isSkinnedMesh&&(b+=1),b}function m(_,b,E,R,S,M){let C=r[e];return C===void 0?(C={id:_.id,object:_,geometry:b,material:E,materialVariant:f(_),groupOrder:R,renderOrder:_.renderOrder,z:S,group:M},r[e]=C):(C.id=_.id,C.object=_,C.geometry=b,C.material=E,C.materialVariant=f(_),C.groupOrder=R,C.renderOrder=_.renderOrder,C.z=S,C.group=M),e++,C}function h(_,b,E,R,S,M,C){C.reversedDepth===!0&&(S=-S);const I=m(_,b,E,R,S,M);E.transmission>0?a.push(I):E.transparent===!0?l.push(I):i.push(I)}function p(_,b,E,R,S,M){const C=m(_,b,E,R,S,M);E.transmission>0?a.unshift(C):E.transparent===!0?l.unshift(C):i.unshift(C)}function g(_,b){i.length>1&&i.sort(_||wC),a.length>1&&a.sort(b||G_),l.length>1&&l.sort(b||G_)}function v(){for(let _=e,b=r.length;_<b;_++){const E=r[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:a,transparent:l,init:u,push:h,unshift:p,finish:v,sort:g}}function RC(){let r=new WeakMap;function e(a,l){const u=r.get(a);let f;return u===void 0?(f=new k_,r.set(a,[f])):l>=u.length?(f=new k_,u.push(f)):f=u[l],f}function i(){r=new WeakMap}return{get:e,dispose:i}}function CC(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new K,color:new At};break;case"SpotLight":i={position:new K,direction:new K,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new K,color:new At,distance:0,decay:0};break;case"HemisphereLight":i={direction:new K,skyColor:new At,groundColor:new At};break;case"RectAreaLight":i={color:new At,position:new K,halfWidth:new K,halfHeight:new K};break}return r[e.id]=i,i}}}function DC(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let NC=0;function LC(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function UC(r){const e=new CC,i=DC(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new K,u=new Qt,f=new Qt;function m(p){let g=0,v=0,_=0,b=0,E=0,R=0,S=0,M=0,C=0,I=0,O=0,B=0,L=0,x=0,D=0,V=0;p.sort(LC);for(let W=0,Q=p.length;W<Q;W++){const Z=p[W],re=Z.color,ae=Z.intensity,N=Z.distance;let U=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===Ks?U=Z.shadow.map.texture:U=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)g+=re.r*ae,v+=re.g*ae,_+=re.b*ae;else if(Z.isSunLight){const q=e.get(Z);if(q.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const $=Z.shadow,fe=i.get(Z);fe.shadowIntensity=$.intensity,fe.shadowBias=$.bias,fe.shadowNormalBias=$.normalBias,fe.shadowRadius=$.radius,fe.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),a.sunShadow[E]=fe,a.sunShadowMap[E]=U;const F=$.getViewportCount();for(let ee=0;ee<F;ee++)a.sunShadowMatrix[R+ee]=$.getMatrix(ee),a.sunShadowCascade[R+ee]=$._cascadeData[ee];R+=F,E++}a.sun[b]=q,b++}else if(Z.isDirectionalLight){const q=e.get(Z);if(q.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const $=Z.shadow,fe=i.get(Z);fe.shadowIntensity=$.intensity,fe.shadowBias=$.bias,fe.shadowNormalBias=$.normalBias,fe.shadowRadius=$.radius,fe.shadowMapSize=$.mapSize,a.directionalShadow[S]=fe,a.directionalShadowMap[S]=U,a.directionalShadowMatrix[S]=Z.shadow.matrix,B++}a.directional[S]=q,S++}else if(Z.isSpotLight){const q=e.get(Z);q.position.setFromMatrixPosition(Z.matrixWorld),q.color.copy(re).multiplyScalar(ae),q.distance=N,q.coneCos=Math.cos(Z.angle),q.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),q.decay=Z.decay,a.spot[C]=q;const $=Z.shadow;if(Z.map&&(a.spotLightMap[D]=Z.map,D++,$.updateMatrices(Z),Z.castShadow&&V++),a.spotLightMatrix[C]=$.matrix,Z.castShadow){const fe=i.get(Z);fe.shadowIntensity=$.intensity,fe.shadowBias=$.bias,fe.shadowNormalBias=$.normalBias,fe.shadowRadius=$.radius,fe.shadowMapSize=$.mapSize,a.spotShadow[C]=fe,a.spotShadowMap[C]=U,x++}C++}else if(Z.isRectAreaLight){const q=e.get(Z);q.color.copy(re).multiplyScalar(ae),q.halfWidth.set(Z.width*.5,0,0),q.halfHeight.set(0,Z.height*.5,0),a.rectArea[I]=q,I++}else if(Z.isPointLight){const q=e.get(Z);if(q.color.copy(Z.color).multiplyScalar(Z.intensity),q.distance=Z.distance,q.decay=Z.decay,Z.castShadow){const $=Z.shadow,fe=i.get(Z);fe.shadowIntensity=$.intensity,fe.shadowBias=$.bias,fe.shadowNormalBias=$.normalBias,fe.shadowRadius=$.radius,fe.shadowMapSize=$.mapSize,fe.shadowCameraNear=$.camera.near,fe.shadowCameraFar=$.camera.far,a.pointShadow[M]=fe,a.pointShadowMap[M]=U,a.pointShadowMatrix[M]=Z.shadow.matrix,L++}a.point[M]=q,M++}else if(Z.isHemisphereLight){const q=e.get(Z);q.skyColor.copy(Z.color).multiplyScalar(ae),q.groundColor.copy(Z.groundColor).multiplyScalar(ae),a.hemi[O]=q,O++}}I>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=He.LTC_FLOAT_1,a.rectAreaLTC2=He.LTC_FLOAT_2):(a.rectAreaLTC1=He.LTC_HALF_1,a.rectAreaLTC2=He.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=_;const z=a.hash;(z.sunLength!==b||z.directionalLength!==S||z.pointLength!==M||z.spotLength!==C||z.rectAreaLength!==I||z.hemiLength!==O||z.numSunShadows!==E||z.numDirectionalShadows!==B||z.numPointShadows!==L||z.numSpotShadows!==x||z.numSpotMaps!==D)&&(a.sun.length=b,a.directional.length=S,a.spot.length=C,a.rectArea.length=I,a.point.length=M,a.hemi.length=O,a.sunShadow.length=E,a.sunShadowMap.length=E,a.sunShadowMatrix.length=R,a.sunShadowCascade.length=R,a.directionalShadow.length=B,a.directionalShadowMap.length=B,a.directionalShadowMatrix.length=B,a.pointShadow.length=L,a.pointShadowMap.length=L,a.pointShadowMatrix.length=L,a.spotShadow.length=x,a.spotShadowMap.length=x,a.spotLightMatrix.length=x+D-V,a.spotLightMap.length=D,a.numSpotLightShadowsWithMaps=V,z.sunLength=b,z.directionalLength=S,z.pointLength=M,z.spotLength=C,z.rectAreaLength=I,z.hemiLength=O,z.numSunShadows=E,z.numDirectionalShadows=B,z.numPointShadows=L,z.numSpotShadows=x,z.numSpotMaps=D,a.version=NC++)}function h(p,g){let v=0,_=0,b=0,E=0,R=0,S=0;const M=g.matrixWorldInverse;for(let C=0,I=p.length;C<I;C++){const O=p[C];if(O.isSunLight){const B=a.sun[v];B.direction.setFromMatrixPosition(O.matrixWorld),B.direction.transformDirection(M),v++}else if(O.isDirectionalLight){const B=a.directional[_];B.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),_++}else if(O.isSpotLight){const B=a.spot[E];B.position.setFromMatrixPosition(O.matrixWorld),B.position.applyMatrix4(M),B.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),B.direction.sub(l),B.direction.transformDirection(M),E++}else if(O.isRectAreaLight){const B=a.rectArea[R];B.position.setFromMatrixPosition(O.matrixWorld),B.position.applyMatrix4(M),f.identity(),u.copy(O.matrixWorld),u.premultiply(M),f.extractRotation(u),B.halfWidth.set(O.width*.5,0,0),B.halfHeight.set(0,O.height*.5,0),B.halfWidth.applyMatrix4(f),B.halfHeight.applyMatrix4(f),R++}else if(O.isPointLight){const B=a.point[b];B.position.setFromMatrixPosition(O.matrixWorld),B.position.applyMatrix4(M),b++}else if(O.isHemisphereLight){const B=a.hemi[S];B.direction.setFromMatrixPosition(O.matrixWorld),B.direction.transformDirection(M),S++}}}return{setup:m,setupView:h,state:a}}function V_(r){const e=new UC(r),i=[],a=[],l=[];function u(v){g.camera=v,i.length=0,a.length=0,l.length=0}function f(v){v.isLightProbeGrid?l.push(v):i.push(v)}function m(v){a.push(v)}function h(){e.setup(i),l.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:a,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:h,setupLightsView:p,pushLight:f,pushShadow:m}}function OC(r){let e=new WeakMap;function i(l,u=0){const f=e.get(l);let m;return f===void 0?(m=new V_(r),e.set(l,[m])):u>=f.length?(m=new V_(r),f.push(m)):m=f[u],m}function a(){e=new WeakMap}return{get:i,dispose:a}}const PC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,FC=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],BC=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],W_=new Qt,tl=new K,Sh=new K;function zC(r,e,i){let a=new fl;const l=new je,u=new je,f=new jt,m=new YT,h=new ZT,p={},g=i.maxTextureSize,v={[js]:ti,[ti]:js,[Ca]:Ca},_=new Qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:PC,fragmentShader:IC}),b=_.clone();b.defines.HORIZONTAL_PASS=1;const E=new ta;E.setAttribute("position",new Zs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Tn(E,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let M=this.type;this.render=function(L,x,D){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;this.type===vE&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rc);const V=r.getRenderTarget(),z=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),Q=r.state;Q.setBlending(Xr),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const Z=M!==this.type;Z&&x.traverse(function(re){re.material&&(Array.isArray(re.material)?re.material.forEach(ae=>ae.needsUpdate=!0):re.material.needsUpdate=!0)});for(let re=0,ae=L.length;re<ae;re++){const N=L[re],U=N.shadow;if(U===void 0){at("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;l.copy(U.mapSize);const q=U.getFrameExtents();l.multiply(q),u.copy(U.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/q.x),l.x=u.x*q.x,U.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/q.y),l.y=u.y*q.y,U.mapSize.y=u.y));const $=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=$,U.map===null||Z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===nl){if(N.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ji(l.x,l.y,{format:Ks,type:Qi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new jr(l.x,l.y,Fi),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Ba,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an}else N.isPointLight?(U.map=new zp(l.x),U.map.depthTexture=new kx(l.x,Ki)):(U.map=new Ji(l.x,l.y),U.map.depthTexture=new jr(l.x,l.y,Ki)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Ba,this.type===rc?(U.map.depthTexture.compareFunction=$?Ux:Lx,U.map.depthTexture.minFilter=ei,U.map.depthTexture.magFilter=ei):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==l.x||U.map.height!==l.y)&&U.map.setSize(l.x,l.y);const fe=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,D);const F=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:D.layers;for(let ee=0;ee<fe;ee++){const xe=U.getCamera(ee);if(N.isPointLight){const J=U.camera,ye=U.matrix,Ae=N.distance||J.far;Ae!==J.far&&(J.far=Ae,J.updateProjectionMatrix()),tl.setFromMatrixPosition(N.matrixWorld),J.position.copy(tl),Sh.copy(J.position),Sh.add(FC[ee]),J.up.copy(BC[ee]),J.lookAt(Sh),J.updateMatrixWorld(),ye.makeTranslation(-tl.x,-tl.y,-tl.z),W_.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(W_,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ee),r.clear();else{ee===0&&(r.setRenderTarget(U.map),r.clear());const J=U.getViewport(ee);f.set(u.x*J.x,u.y*J.y,u.x*J.z,u.y*J.w),Q.viewport(f)}a=U.getFrustum(ee),O(x,D,xe,N,F,this.type)}U.isPointLightShadow!==!0&&this.type===nl&&C(U,D),U.needsUpdate=!1}M=this.type,S.needsUpdate=!1,r.setRenderTarget(V,z,W)};function C(L,x){const D=e.update(R);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,b.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,b.needsUpdate=!0),L.mapPass===null?L.mapPass=new Ji(l.x,l.y,{format:Ks,type:Qi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),_.uniforms.shadow_pass.value=L.map.depthTexture,_.uniforms.resolution.value.set(L.map.width,L.map.height),_.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(x,null,D,_,R,null),b.uniforms.shadow_pass.value=L.mapPass.texture,b.uniforms.resolution.value.set(L.map.width,L.map.height),b.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(x,null,D,b,R,null)}function I(L,x,D,V){let z=null;const W=D.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(W!==void 0)z=W;else if(z=D.isPointLight===!0?h:m,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const Q=z.uuid,Z=x.uuid;let re=p[Q];re===void 0&&(re={},p[Q]=re);let ae=re[Z];ae===void 0&&(ae=z.clone(),re[Z]=ae,x.addEventListener("dispose",B)),z=ae}if(z.visible=x.visible,z.wireframe=x.wireframe,V===nl?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:v[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,D.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const Q=r.properties.get(z);Q.light=D}return z}function O(L,x,D,V,z,W){if(L.visible===!1)return;if(L.layers.test(z)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&W===nl)&&(!L.frustumCulled||L.intersectsFrustum(a))){L.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,L.matrixWorld);const re=e.update(L),ae=L.material;if(Array.isArray(ae)){const N=re.groups;for(let U=0,q=N.length;U<q;U++){const $=N[U],fe=ae[$.materialIndex];if(fe&&fe.visible){const F=I(L,fe,V,W);L.onBeforeShadow(r,L,x,D,re,F,$),r.renderBufferDirect(D,null,re,F,L,$),L.onAfterShadow(r,L,x,D,re,F,$)}}}else if(ae.visible){const N=I(L,ae,V,W);L.onBeforeShadow(r,L,x,D,re,N,null),r.renderBufferDirect(D,null,re,N,L,null),L.onAfterShadow(r,L,x,D,re,N,null)}}const Z=L.children;for(let re=0,ae=Z.length;re<ae;re++)O(Z[re],x,D,V,z,W)}function B(L){L.target.removeEventListener("dispose",B);for(const D in p){const V=p[D],z=L.target.uuid;z in V&&(V[z].dispose(),delete V[z])}}}function HC(r,e){function i(){let H=!1;const pe=new jt;let Ee=null;const Re=new jt(0,0,0,0);return{setMask:function(Ie){Ee!==Ie&&!H&&(r.colorMask(Ie,Ie,Ie,Ie),Ee=Ie)},setLocked:function(Ie){H=Ie},setClear:function(Ie,Fe,Ke,Te,ot){ot===!0&&(Ie*=Te,Fe*=Te,Ke*=Te),pe.set(Ie,Fe,Ke,Te),Re.equals(pe)===!1&&(r.clearColor(Ie,Fe,Ke,Te),Re.copy(pe))},reset:function(){H=!1,Ee=null,Re.set(-1,0,0,0)}}}function a(){let H=!1,pe=!1,Ee=null,Re=null,Ie=null;return{setReversed:function(Fe){if(pe!==Fe){const Ke=e.get("EXT_clip_control");Fe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),pe=Fe;const Te=Ie;Ie=null,this.setClear(Te)}},getReversed:function(){return pe},setTest:function(Fe){Fe?Ce(r.DEPTH_TEST):We(r.DEPTH_TEST)},setMask:function(Fe){Ee!==Fe&&!H&&(r.depthMask(Fe),Ee=Fe)},setFunc:function(Fe){if(pe&&(Fe=KE[Fe]),Re!==Fe){switch(Fe){case Ah:r.depthFunc(r.NEVER);break;case wh:r.depthFunc(r.ALWAYS);break;case Rh:r.depthFunc(r.LESS);break;case ll:r.depthFunc(r.LEQUAL);break;case Ch:r.depthFunc(r.EQUAL);break;case Dh:r.depthFunc(r.GEQUAL);break;case Nh:r.depthFunc(r.GREATER);break;case Lh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=Fe}},setLocked:function(Fe){H=Fe},setClear:function(Fe){Ie!==Fe&&(Ie=Fe,pe&&(Fe=1-Fe),r.clearDepth(Fe))},reset:function(){H=!1,Ee=null,Re=null,Ie=null,pe=!1}}}function l(){let H=!1,pe=null,Ee=null,Re=null,Ie=null,Fe=null,Ke=null,Te=null,ot=null;return{setTest:function(Ye){H||(Ye?Ce(r.STENCIL_TEST):We(r.STENCIL_TEST))},setMask:function(Ye){pe!==Ye&&!H&&(r.stencilMask(Ye),pe=Ye)},setFunc:function(Ye,Be,lt){(Ee!==Ye||Re!==Be||Ie!==lt)&&(r.stencilFunc(Ye,Be,lt),Ee=Ye,Re=Be,Ie=lt)},setOp:function(Ye,Be,lt){(Fe!==Ye||Ke!==Be||Te!==lt)&&(r.stencilOp(Ye,Be,lt),Fe=Ye,Ke=Be,Te=lt)},setLocked:function(Ye){H=Ye},setClear:function(Ye){ot!==Ye&&(r.clearStencil(Ye),ot=Ye)},reset:function(){H=!1,pe=null,Ee=null,Re=null,Ie=null,Fe=null,Ke=null,Te=null,ot=null}}}const u=new i,f=new a,m=new l;let h={};const p=new WeakMap;let g={},v={},_={},b=new WeakMap,E=[],R=null,S=!1,M=null,C=null,I=null,O=null,B=null,L=null,x=null,D=new At(0,0,0),V=0,z=!1,W=null,Q=null,Z=null,re=null,ae=null;const N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,q=0;const $=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec($)[1]),U=q>=1):$.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),U=q>=2);let fe=null,F={};const ee=r.getParameter(r.SCISSOR_BOX),xe=r.getParameter(r.VIEWPORT),J=new jt().fromArray(ee),ye=new jt().fromArray(xe);function Ae(H,pe,Ee,Re){const Ie=new Uint8Array(4),Fe=r.createTexture();r.bindTexture(H,Fe),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ke=0;Ke<Ee;Ke++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(pe,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,Ie):r.texImage2D(pe+Ke,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ie);return Fe}const Oe={};Oe[r.TEXTURE_2D]=Ae(r.TEXTURE_2D,r.TEXTURE_2D,1),Oe[r.TEXTURE_CUBE_MAP]=Ae(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[r.TEXTURE_2D_ARRAY]=Ae(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Oe[r.TEXTURE_3D]=Ae(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),m.setClear(0),Ce(r.DEPTH_TEST),f.setFunc(ll),Gt(!1),Fn(kv),Ce(r.CULL_FACE),qt(Xr);function Ce(H){g[H]!==!0&&(r.enable(H),g[H]=!0)}function We(H){g[H]!==!1&&(r.disable(H),g[H]=!1)}function Xt(H,pe){return H===r.FRAMEBUFFER?_[r.DRAW_FRAMEBUFFER]===pe&&_[r.READ_FRAMEBUFFER]===pe?!1:(r.bindFramebuffer(r.FRAMEBUFFER,pe),_[r.DRAW_FRAMEBUFFER]=pe,_[r.READ_FRAMEBUFFER]=pe,!0):_[H]===pe?!1:(r.bindFramebuffer(H,pe),_[H]=pe,!0)}function $e(H){return H===r.FRAMEBUFFER&&(H=r.DRAW_FRAMEBUFFER),_[H]||null}function wt(H,pe){let Ee=E,Re=!1;if(H){Ee=b.get(pe),Ee===void 0&&(Ee=[],b.set(pe,Ee));const Ie=H.textures;if(Ee.length!==Ie.length||Ee[0]!==r.COLOR_ATTACHMENT0){for(let Fe=0,Ke=Ie.length;Fe<Ke;Fe++)Ee[Fe]=r.COLOR_ATTACHMENT0+Fe;Ee.length=Ie.length,Re=!0}}else Ee[0]!==r.BACK&&(Ee[0]=r.BACK,Re=!0);Re&&r.drawBuffers(Ee)}function Ht(H){return R!==H?(r.useProgram(H),R=H,!0):!1}const rt={[Wr]:r.FUNC_ADD,[xE]:r.FUNC_SUBTRACT,[yE]:r.FUNC_REVERSE_SUBTRACT};rt[SE]=r.MIN,rt[ME]=r.MAX;const sn={[bE]:r.ZERO,[EE]:r.ONE,[TE]:r.SRC_COLOR,[mx]:r.SRC_ALPHA,[NE]:r.SRC_ALPHA_SATURATE,[CE]:r.DST_COLOR,[wE]:r.DST_ALPHA,[AE]:r.ONE_MINUS_SRC_COLOR,[gx]:r.ONE_MINUS_SRC_ALPHA,[DE]:r.ONE_MINUS_DST_COLOR,[RE]:r.ONE_MINUS_DST_ALPHA,[LE]:r.CONSTANT_COLOR,[UE]:r.ONE_MINUS_CONSTANT_COLOR,[OE]:r.CONSTANT_ALPHA,[PE]:r.ONE_MINUS_CONSTANT_ALPHA};function qt(H,pe,Ee,Re,Ie,Fe,Ke,Te,ot,Ye){if(H===Xr){S===!0&&(We(r.BLEND),S=!1);return}if(S===!1&&(Ce(r.BLEND),S=!0),H!==_E){if(H!==M||Ye!==z){if((C!==Wr||B!==Wr)&&(r.blendEquation(r.FUNC_ADD),C=Wr,B=Wr),Ye)switch(H){case al:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vv:r.blendFunc(r.ONE,r.ONE);break;case Wv:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xv:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Nt("WebGLState: Invalid blending: ",H);break}else switch(H){case al:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vv:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Wv:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xv:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",H);break}I=null,O=null,L=null,x=null,D.set(0,0,0),V=0,M=H,z=Ye}return}Ie=Ie||pe,Fe=Fe||Ee,Ke=Ke||Re,(pe!==C||Ie!==B)&&(r.blendEquationSeparate(rt[pe],rt[Ie]),C=pe,B=Ie),(Ee!==I||Re!==O||Fe!==L||Ke!==x)&&(r.blendFuncSeparate(sn[Ee],sn[Re],sn[Fe],sn[Ke]),I=Ee,O=Re,L=Fe,x=Ke),(Te.equals(D)===!1||ot!==V)&&(r.blendColor(Te.r,Te.g,Te.b,ot),D.copy(Te),V=ot),M=H,z=!1}function Gn(H,pe){H.side===Ca?We(r.CULL_FACE):Ce(r.CULL_FACE);let Ee=H.side===ti;pe&&(Ee=!Ee),Gt(Ee),H.blending===al&&H.transparent===!1?qt(Xr):qt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),f.setFunc(H.depthFunc),f.setTest(H.depthTest),f.setMask(H.depthWrite),u.setMask(H.colorWrite);const Re=H.stencilWrite;m.setTest(Re),Re&&(m.setMask(H.stencilWriteMask),m.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),m.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),wn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ce(r.SAMPLE_ALPHA_TO_COVERAGE):We(r.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(H){W!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),W=H)}function Fn(H){H!==mE?(Ce(r.CULL_FACE),H!==Q&&(H===kv?r.cullFace(r.BACK):H===gE?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):We(r.CULL_FACE),Q=H}function rn(H){H!==Z&&(U&&r.lineWidth(H),Z=H)}function wn(H,pe,Ee){H?(Ce(r.POLYGON_OFFSET_FILL),(re!==pe||ae!==Ee)&&(re=pe,ae=Ee,f.getReversed()&&(pe=-pe,Ee=-Ee),r.polygonOffset(pe,Ee))):We(r.POLYGON_OFFSET_FILL)}function kn(H){H?Ce(r.SCISSOR_TEST):We(r.SCISSOR_TEST)}function Vn(H){H===void 0&&(H=r.TEXTURE0+N-1),fe!==H&&(r.activeTexture(H),fe=H)}function Y(H,pe,Ee){Ee===void 0&&(fe===null?Ee=r.TEXTURE0+N-1:Ee=fe);let Re=F[Ee];Re===void 0&&(Re={type:void 0,texture:void 0},F[Ee]=Re),(Re.type!==H||Re.texture!==pe)&&(fe!==Ee&&(r.activeTexture(Ee),fe=Ee),r.bindTexture(H,pe||Oe[H]),Re.type=H,Re.texture=pe)}function Wn(){const H=F[fe];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function kt(){try{r.compressedTexImage2D(...arguments)}catch(H){Nt("WebGLState:",H)}}function Vt(){try{r.compressedTexImage3D(...arguments)}catch(H){Nt("WebGLState:",H)}}function Ne(){try{r.texSubImage2D(...arguments)}catch(H){Nt("WebGLState:",H)}}function on(){try{r.texSubImage3D(...arguments)}catch(H){Nt("WebGLState:",H)}}function et(){try{r.compressedTexSubImage2D(...arguments)}catch(H){Nt("WebGLState:",H)}}function it(){try{r.compressedTexSubImage3D(...arguments)}catch(H){Nt("WebGLState:",H)}}function P(){try{r.texStorage2D(...arguments)}catch(H){Nt("WebGLState:",H)}}function T(){try{r.texStorage3D(...arguments)}catch(H){Nt("WebGLState:",H)}}function ne(){try{r.texImage2D(...arguments)}catch(H){Nt("WebGLState:",H)}}function be(){try{r.texImage3D(...arguments)}catch(H){Nt("WebGLState:",H)}}function me(H){return v[H]!==void 0?v[H]:r.getParameter(H)}function Le(H,pe){v[H]!==pe&&(r.pixelStorei(H,pe),v[H]=pe)}function Pe(H){J.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),J.copy(H))}function ve(H){ye.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),ye.copy(H))}function ge(H,pe){let Ee=p.get(pe);Ee===void 0&&(Ee=new WeakMap,p.set(pe,Ee));let Re=Ee.get(H);Re===void 0&&(Re=r.getUniformBlockIndex(pe,H.name),r.uniformBlockBinding(pe,Re,Re),Ee.set(H,Re))}function De(H,pe,Ee){const Ie=p.get(pe).get(H);h[Ie]!==Ee&&(r.bindBufferBase(r.UNIFORM_BUFFER,Ie,Ee),h[Ie]=Ee)}function Ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),g={},v={},fe=null,F={},_={},h={},b=new WeakMap,E=[],R=null,S=!1,M=null,C=null,I=null,O=null,B=null,L=null,x=null,D=new At(0,0,0),V=0,z=!1,W=null,Q=null,Z=null,re=null,ae=null,J.set(0,0,r.canvas.width,r.canvas.height),ye.set(0,0,r.canvas.width,r.canvas.height),u.reset(),f.reset(),m.reset()}return{buffers:{color:u,depth:f,stencil:m},enable:Ce,disable:We,bindFramebuffer:Xt,getBoundFramebuffer:$e,drawBuffers:wt,useProgram:Ht,setBlending:qt,setMaterial:Gn,setFlipSided:Gt,setCullFace:Fn,setLineWidth:rn,setPolygonOffset:wn,setScissorTest:kn,activeTexture:Vn,bindTexture:Y,unbindTexture:Wn,compressedTexImage2D:kt,compressedTexImage3D:Vt,texImage2D:ne,texImage3D:be,pixelStorei:Le,getParameter:me,updateUBOMapping:ge,uniformBlockBinding:De,texStorage2D:P,texStorage3D:T,texSubImage2D:Ne,texSubImage3D:on,compressedTexSubImage2D:et,compressedTexSubImage3D:it,scissor:Pe,viewport:ve,reset:Ve}}function GC(r,e,i,a,l,u,f){const m=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new je,g=new WeakMap,v=new Set;let _;const b=new WeakMap,E=new Set,R=new FinalizationRegistry(P=>E.delete(P));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,T){return S?new OffscreenCanvas(P,T):yc("canvas")}function C(P,T,ne){let be=1;const me=it(P);if((me.width>ne||me.height>ne)&&(be=ne/Math.max(me.width,me.height)),be<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Le=Math.floor(be*me.width),Pe=Math.floor(be*me.height);_===void 0&&(_=M(Le,Pe));const ve=T?M(Le,Pe):_;return ve.width=Le,ve.height=Pe,ve.getContext("2d").drawImage(P,0,0,Le,Pe),at("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Le+"x"+Pe+")."),ve}else return"data"in P&&at("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function I(P){return P.type===Fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function O(P){r.generateMipmap(P)}function B(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(P,T,ne,be,me,Le=!1){if(P!==null){if(r[P]!==void 0)return r[P];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;be&&(Pe=e.get("EXT_texture_norm16"),Pe||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=T;if(T===r.RED&&(ne===r.FLOAT&&(ve=r.R32F),ne===r.HALF_FLOAT&&(ve=r.R16F),ne===r.UNSIGNED_BYTE&&(ve=r.R8),ne===r.UNSIGNED_SHORT&&Pe&&(ve=Pe.R16_EXT),ne===r.SHORT&&Pe&&(ve=Pe.R16_SNORM_EXT)),T===r.RED_INTEGER&&(ne===r.UNSIGNED_BYTE&&(ve=r.R8UI),ne===r.UNSIGNED_SHORT&&(ve=r.R16UI),ne===r.UNSIGNED_INT&&(ve=r.R32UI),ne===r.BYTE&&(ve=r.R8I),ne===r.SHORT&&(ve=r.R16I),ne===r.INT&&(ve=r.R32I)),T===r.RG&&(ne===r.FLOAT&&(ve=r.RG32F),ne===r.HALF_FLOAT&&(ve=r.RG16F),ne===r.UNSIGNED_BYTE&&(ve=r.RG8),ne===r.UNSIGNED_SHORT&&Pe&&(ve=Pe.RG16_EXT),ne===r.SHORT&&Pe&&(ve=Pe.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(ne===r.UNSIGNED_BYTE&&(ve=r.RG8UI),ne===r.UNSIGNED_SHORT&&(ve=r.RG16UI),ne===r.UNSIGNED_INT&&(ve=r.RG32UI),ne===r.BYTE&&(ve=r.RG8I),ne===r.SHORT&&(ve=r.RG16I),ne===r.INT&&(ve=r.RG32I)),T===r.RGB_INTEGER&&(ne===r.UNSIGNED_BYTE&&(ve=r.RGB8UI),ne===r.UNSIGNED_SHORT&&(ve=r.RGB16UI),ne===r.UNSIGNED_INT&&(ve=r.RGB32UI),ne===r.BYTE&&(ve=r.RGB8I),ne===r.SHORT&&(ve=r.RGB16I),ne===r.INT&&(ve=r.RGB32I)),T===r.RGBA_INTEGER&&(ne===r.UNSIGNED_BYTE&&(ve=r.RGBA8UI),ne===r.UNSIGNED_SHORT&&(ve=r.RGBA16UI),ne===r.UNSIGNED_INT&&(ve=r.RGBA32UI),ne===r.BYTE&&(ve=r.RGBA8I),ne===r.SHORT&&(ve=r.RGBA16I),ne===r.INT&&(ve=r.RGBA32I)),T===r.RGB&&(ne===r.UNSIGNED_SHORT&&Pe&&(ve=Pe.RGB16_EXT),ne===r.SHORT&&Pe&&(ve=Pe.RGB16_SNORM_EXT),ne===r.UNSIGNED_INT_5_9_9_9_REV&&(ve=r.RGB9_E5),ne===r.UNSIGNED_INT_10F_11F_11F_REV&&(ve=r.R11F_G11F_B10F)),T===r.RGBA){const ge=Le?xc:Et.getTransfer(me);ne===r.FLOAT&&(ve=r.RGBA32F),ne===r.HALF_FLOAT&&(ve=r.RGBA16F),ne===r.UNSIGNED_BYTE&&(ve=ge===It?r.SRGB8_ALPHA8:r.RGBA8),ne===r.UNSIGNED_SHORT&&Pe&&(ve=Pe.RGBA16_EXT),ne===r.SHORT&&Pe&&(ve=Pe.RGBA16_SNORM_EXT),ne===r.UNSIGNED_SHORT_4_4_4_4&&(ve=r.RGBA4),ne===r.UNSIGNED_SHORT_5_5_5_1&&(ve=r.RGB5_A1)}return(ve===r.R16F||ve===r.R32F||ve===r.RG16F||ve===r.RG32F||ve===r.RGBA16F||ve===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function x(P,T){let ne;return P?T===null||T===Ki||T===Zr?ne=r.DEPTH24_STENCIL8:T===Fi?ne=r.DEPTH32F_STENCIL8:T===ul&&(ne=r.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===Zr?ne=r.DEPTH_COMPONENT24:T===Fi?ne=r.DEPTH_COMPONENT32F:T===ul&&(ne=r.DEPTH_COMPONENT16),ne}function D(P,T){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==ei?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function V(P){const T=new WeakRef(P);a.get(P).__ref=T,E.add(T),R.register(P,T,T)}function z(P){const T=a.get(P).__ref;T!==void 0&&(E.delete(T),R.unregister(T))}function W(P){Z(P.target)}function Q(P){re(P.target)}function Z(P){P.removeEventListener("dispose",W),z(P),N(P),P.isVideoTexture&&g.delete(P),P.isHTMLTexture&&v.delete(P)}function re(P){P.removeEventListener("dispose",Q),z(P),q(P)}function ae(){for(const P of E){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?re(T):Z(T))}E.clear(),v.clear()}function N(P){const T=a.get(P);if(T.__webglInit===void 0)return;const ne=P.source,be=b.get(ne);if(be){const me=be[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(P),Object.keys(be).length===0&&b.delete(ne)}a.remove(P)}function U(P){const T=a.get(P);r.deleteTexture(T.__webglTexture);const ne=P.source,be=b.get(ne);delete be[T.__cacheKey],f.memory.textures--}function q(P){const T=a.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ne=P.depthTexture;if(ne&&ne.renderTarget===P&&Z(ne),P.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let Le=0;Le<T.__webglFramebuffer[me].length;Le++)r.deleteFramebuffer(T.__webglFramebuffer[me][Le]);else r.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)r.deleteFramebuffer(T.__webglFramebuffer[me]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const be=P.textures;for(let me=0,Le=be.length;me<Le;me++){const Pe=a.get(be[me]);Pe.__webglTexture&&(r.deleteTexture(Pe.__webglTexture),f.memory.textures--),a.remove(be[me])}a.remove(P)}let $=0;function fe(){$=0}function F(){return $}function ee(P){$=P}function xe(){const P=$;return P>=l.maxTextures&&at("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),$+=1,P}function J(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ye(P,T){const ne=a.get(P);if(P.isVideoTexture&&on(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ne.__version!==P.version){const be=P.image;if(be===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(ne,P,T);return}}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,ne.__webglTexture,r.TEXTURE0+T)}function Ae(P,T){const ne=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){qt(ne,P,T);return}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,ne.__webglTexture,r.TEXTURE0+T)}function Oe(P,T){const ne=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){qt(ne,P,T);return}i.bindTexture(r.TEXTURE_3D,ne.__webglTexture,r.TEXTURE0+T)}function Ce(P,T){const ne=a.get(P);if(P.version>0&&ne.__version!==P.version){Gn(ne,P,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture,r.TEXTURE0+T)}const We={[Uh]:r.REPEAT,[Na]:r.CLAMP_TO_EDGE,[Oh]:r.MIRRORED_REPEAT},Xt={[an]:r.NEAREST,[Wd]:r.NEAREST_MIPMAP_NEAREST,[qv]:r.NEAREST_MIPMAP_LINEAR,[ei]:r.LINEAR,[BE]:r.LINEAR_MIPMAP_NEAREST,[Yr]:r.LINEAR_MIPMAP_LINEAR},$e={[kE]:r.NEVER,[Ox]:r.ALWAYS,[VE]:r.LESS,[Lx]:r.LEQUAL,[WE]:r.EQUAL,[Ux]:r.GEQUAL,[XE]:r.GREATER,[qE]:r.NOTEQUAL};function wt(P,T){let ne=T.magFilter,be=T.minFilter;if(T.type===Fi&&T.format!==Ba&&T.format!==Da&&e.has("OES_texture_float_linear")===!1&&((ne!==an||be!==an&&be!==Wd)&&La("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=an,be=be!==an&&be!==ei&&T.mipmaps.length>0?Wd:an),r.texParameteri(P,r.TEXTURE_WRAP_S,We[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,We[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,We[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Xt[ne]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Xt[be]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,$e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==qv&&T.minFilter!==Yr||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||a.get(T).__currentAnisotropy){const me=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),a.get(T).__currentAnisotropy=T.anisotropy}}}function Ht(P,T){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",W),V(T));const be=T.source;let me=b.get(be);me===void 0&&(me={},b.set(be,me));const Le=J(T);if(Le!==P.__cacheKey){me[Le]===void 0&&(me[Le]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,ne=!0),me[Le].usedTimes++;const Pe=me[P.__cacheKey];Pe!==void 0&&(me[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&U(T)),P.__cacheKey=Le,P.__webglTexture=me[Le].texture}return ne}function rt(P,T,ne){return Math.floor(Math.floor(P/ne)/T)}function sn(P,T,ne,be){const Le=P.updateRanges;if(Le.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,ne,be,T.data);else{Le.sort((Ve,H)=>Ve.start-H.start);let Pe=0;for(let Ve=1;Ve<Le.length;Ve++){const H=Le[Pe],pe=Le[Ve],Ee=H.start+H.count,Re=rt(pe.start,T.width,4),Ie=rt(H.start,T.width,4);pe.start<=Ee+1&&Re===Ie&&rt(pe.start+pe.count-1,T.width,4)===Re?H.count=Math.max(H.count,pe.start+pe.count-H.start):(++Pe,Le[Pe]=pe)}Le.length=Pe+1;const ve=i.getParameter(r.UNPACK_ROW_LENGTH),ge=i.getParameter(r.UNPACK_SKIP_PIXELS),De=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Ve=0,H=Le.length;Ve<H;Ve++){const pe=Le[Ve],Ee=Math.floor(pe.start/4),Re=Math.ceil(pe.count/4),Ie=Ee%T.width,Fe=Math.floor(Ee/T.width),Ke=Re,Te=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(r.UNPACK_SKIP_ROWS,Fe),i.texSubImage2D(r.TEXTURE_2D,0,Ie,Fe,Ke,Te,ne,be,T.data)}P.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,ve),i.pixelStorei(r.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(r.UNPACK_SKIP_ROWS,De)}}function qt(P,T,ne){let be=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(be=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(be=r.TEXTURE_3D);const me=Ht(P,T),Le=T.source;i.bindTexture(be,P.__webglTexture,r.TEXTURE0+ne);const Pe=a.get(Le);if(Le.version!==Pe.__version||me===!0){if(i.activeTexture(r.TEXTURE0+ne),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Te=Et.getPrimaries(Et.workingColorSpace),ot=T.colorSpace===gs?null:Et.getPrimaries(T.colorSpace),Ye=T.colorSpace===gs||Te===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}i.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let ge=C(T.image,!1,l.maxTextureSize);ge=et(T,ge);const De=u.convert(T.format,T.colorSpace),Ve=u.convert(T.type);let H=L(T.internalFormat,De,Ve,T.normalized,T.colorSpace,T.isVideoTexture);wt(be,T);let pe;const Ee=T.mipmaps,Re=T.isVideoTexture!==!0,Ie=Pe.__version===void 0||me===!0,Fe=Le.dataReady,Ke=D(T,ge);if(T.isDepthTexture)H=x(T.format===Da,T.type),Ie&&(Re?i.texStorage2D(r.TEXTURE_2D,1,H,ge.width,ge.height):i.texImage2D(r.TEXTURE_2D,0,H,ge.width,ge.height,0,De,Ve,null));else if(T.isDataTexture)if(Ee.length>0){Re&&Ie&&i.texStorage2D(r.TEXTURE_2D,Ke,H,Ee[0].width,Ee[0].height);for(let Te=0,ot=Ee.length;Te<ot;Te++)pe=Ee[Te],Re?Fe&&i.texSubImage2D(r.TEXTURE_2D,Te,0,0,pe.width,pe.height,De,Ve,pe.data):i.texImage2D(r.TEXTURE_2D,Te,H,pe.width,pe.height,0,De,Ve,pe.data);T.generateMipmaps=!1}else Re?(Ie&&i.texStorage2D(r.TEXTURE_2D,Ke,H,ge.width,ge.height),Fe&&sn(T,ge,De,Ve)):i.texImage2D(r.TEXTURE_2D,0,H,ge.width,ge.height,0,De,Ve,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Ie&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,H,Ee[0].width,Ee[0].height,ge.depth);for(let Te=0,ot=Ee.length;Te<ot;Te++)if(pe=Ee[Te],T.format!==ji)if(De!==null)if(Re){if(Fe)if(T.layerUpdates.size>0){const Ye=b_(pe.width,pe.height,T.format,T.type);for(const Be of T.layerUpdates){const lt=pe.data.subarray(Be*Ye/pe.data.BYTES_PER_ELEMENT,(Be+1)*Ye/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,Be,pe.width,pe.height,1,De,lt)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,0,pe.width,pe.height,ge.depth,De,pe.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Te,H,pe.width,pe.height,ge.depth,0,pe.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Fe&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,0,pe.width,pe.height,ge.depth,De,Ve,pe.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Te,H,pe.width,pe.height,ge.depth,0,De,Ve,pe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Re&&Ie&&i.texStorage2D(r.TEXTURE_2D,Ke,H,Ee[0].width,Ee[0].height);for(let Te=0,ot=Ee.length;Te<ot;Te++)pe=Ee[Te],T.format!==ji?De!==null?Re?Fe&&i.compressedTexSubImage2D(r.TEXTURE_2D,Te,0,0,pe.width,pe.height,De,pe.data):i.compressedTexImage2D(r.TEXTURE_2D,Te,H,pe.width,pe.height,0,pe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Fe&&i.texSubImage2D(r.TEXTURE_2D,Te,0,0,pe.width,pe.height,De,Ve,pe.data):i.texImage2D(r.TEXTURE_2D,Te,H,pe.width,pe.height,0,De,Ve,pe.data)}else if(T.isDataArrayTexture)if(Re){if(Ie&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,H,ge.width,ge.height,ge.depth),Fe)if(T.layerUpdates.size>0){const Te=b_(ge.width,ge.height,T.format,T.type);for(const ot of T.layerUpdates){const Ye=ge.data.subarray(ot*Te/ge.data.BYTES_PER_ELEMENT,(ot+1)*Te/ge.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ot,ge.width,ge.height,1,De,Ve,Ye)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,De,Ve,ge.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,H,ge.width,ge.height,ge.depth,0,De,Ve,ge.data);else if(T.isData3DTexture)Re?(Ie&&i.texStorage3D(r.TEXTURE_3D,Ke,H,ge.width,ge.height,ge.depth),Fe&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,De,Ve,ge.data)):i.texImage3D(r.TEXTURE_3D,0,H,ge.width,ge.height,ge.depth,0,De,Ve,ge.data);else if(T.isFramebufferTexture){if(Ie)if(Re)i.texStorage2D(r.TEXTURE_2D,Ke,H,ge.width,ge.height);else{let Te=ge.width,ot=ge.height;for(let Ye=0;Ye<Ke;Ye++)i.texImage2D(r.TEXTURE_2D,Ye,H,Te,ot,0,De,Ve,null),Te>>=1,ot>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const Te=r.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==Te){Te.appendChild(ge),v.add(T),Te.onpaint=lt=>{const Jt=lt.changedElements;for(const Xn of v)Jt.includes(Xn.image)&&(Xn.needsUpdate=!0)},Te.requestPaint();return}let ot;try{ot=Te.getElementImageDefaultSize(ge)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;Te.requestPaint();return}const Ye=Math.ceil(ot.width),Be=Math.ceil(ot.height);if(Ye===0||Be===0)return;(Ie||P.__width!==Ye||P.__height!==Be)&&(i.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Ye,Be,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=Ye,P.__height=Be),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ge,{width:Ye,height:Be}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Re&&Ie){const Te=it(Ee[0]);i.texStorage2D(r.TEXTURE_2D,Ke,H,Te.width,Te.height)}for(let Te=0,ot=Ee.length;Te<ot;Te++)pe=Ee[Te],Re?Fe&&i.texSubImage2D(r.TEXTURE_2D,Te,0,0,De,Ve,pe):i.texImage2D(r.TEXTURE_2D,Te,H,De,Ve,pe);T.generateMipmaps=!1}else if(Re){if(Ie){const Te=it(ge);i.texStorage2D(r.TEXTURE_2D,Ke,H,Te.width,Te.height)}Fe&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,De,Ve,ge)}else i.texImage2D(r.TEXTURE_2D,0,H,De,Ve,ge);I(T)&&T.mipmapsAutoUpdate===!0&&O(be),Pe.__version=Le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Gn(P,T,ne){if(T.image.length!==6)return;const be=Ht(P,T),me=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+ne);const Le=a.get(me);if(me.version!==Le.__version||be===!0){i.activeTexture(r.TEXTURE0+ne);const Pe=Et.getPrimaries(Et.workingColorSpace),ve=T.colorSpace===gs?null:Et.getPrimaries(T.colorSpace),ge=T.colorSpace===gs||Pe===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const De=T.isCompressedTexture||T.image[0].isCompressedTexture,Ve=T.image[0]&&T.image[0].isDataTexture,H=[];for(let Be=0;Be<6;Be++)!De&&!Ve?H[Be]=C(T.image[Be],!0,l.maxCubemapSize):H[Be]=Ve?T.image[Be].image:T.image[Be],H[Be]=et(T,H[Be]);const pe=H[0],Ee=u.convert(T.format,T.colorSpace),Re=u.convert(T.type);let Ie=L(T.internalFormat,Ee,Re,T.normalized,T.colorSpace);const Fe=T.isVideoTexture!==!0,Ke=Le.__version===void 0||be===!0,Te=me.dataReady;let ot=D(T,pe);wt(r.TEXTURE_CUBE_MAP,T);let Ye;if(T.isDepthTexture){if(Ie=x(T.format===Da,T.type),Ke)if(Fe)i.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ie,pe.width,pe.height);else for(let Be=0;Be<6;Be++)i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ie,pe.width,pe.height,0,Ee,Re,null)}else if(De){Fe&&Ke&&i.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Ie,pe.width,pe.height);for(let Be=0;Be<6;Be++){Ye=H[Be].mipmaps;for(let lt=0;lt<Ye.length;lt++){const Jt=Ye[lt];T.format!==ji?Ee!==null?Fe?Te&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt,0,0,Jt.width,Jt.height,Ee,Jt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt,Ie,Jt.width,Jt.height,0,Jt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt,0,0,Jt.width,Jt.height,Ee,Re,Jt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt,Ie,Jt.width,Jt.height,0,Ee,Re,Jt.data)}}}else{if(Ye=T.mipmaps,Fe&&Ke){Ye.length>0&&ot++;const Be=it(H[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Ie,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ve){Fe?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,H[Be].width,H[Be].height,Ee,Re,H[Be].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ie,H[Be].width,H[Be].height,0,Ee,Re,H[Be].data);for(let lt=0;lt<Ye.length;lt++){const Xn=Ye[lt].image[Be].image;Fe?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt+1,0,0,Xn.width,Xn.height,Ee,Re,Xn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt+1,Ie,Xn.width,Xn.height,0,Ee,Re,Xn.data)}}else{Fe?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ee,Re,H[Be]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ie,Ee,Re,H[Be]);for(let lt=0;lt<Ye.length;lt++){const Jt=Ye[lt];Fe?Te&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt+1,0,0,Ee,Re,Jt.image[Be]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,lt+1,Ie,Ee,Re,Jt.image[Be])}}}I(T)&&T.mipmapsAutoUpdate===!0&&O(r.TEXTURE_CUBE_MAP),Le.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Gt(P,T,ne,be,me,Le){const Pe=u.convert(ne.format,ne.colorSpace),ve=u.convert(ne.type),ge=L(ne.internalFormat,Pe,ve,ne.normalized,ne.colorSpace),De=a.get(T),Ve=a.get(ne);if(Ve.__renderTarget=T,!De.__hasExternalTextures){const H=Math.max(1,T.width>>Le),pe=Math.max(1,T.height>>Le);me===r.TEXTURE_3D||me===r.TEXTURE_2D_ARRAY?i.texImage3D(me,Le,ge,H,pe,T.depth,0,Pe,ve,null):i.texImage2D(me,Le,ge,H,pe,0,Pe,ve,null)}i.bindFramebuffer(r.FRAMEBUFFER,P),Ne(T)?m.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,be,me,Ve.__webglTexture,0,Vt(T)):(me===r.TEXTURE_2D||me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,be,me,Ve.__webglTexture,Le),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Fn(P,T,ne){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){const be=T.depthTexture,me=be&&be.isDepthTexture?be.type:null,Le=x(T.stencilBuffer,me),Pe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ne(T)?m.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Vt(T),Le,T.width,T.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt(T),Le,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Le,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,P)}else{const be=T.textures;for(let me=0;me<be.length;me++){const Le=be[me],Pe=u.convert(Le.format,Le.colorSpace),ve=u.convert(Le.type),ge=L(Le.internalFormat,Pe,ve,Le.normalized,Le.colorSpace);Ne(T)?m.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Vt(T),ge,T.width,T.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt(T),ge,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ge,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function rn(P,T,ne){const be=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=a.get(T.depthTexture);me.__renderTarget=T;const Le=be?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||Le.width!==T.width||Le.height!==T.height)&&(Le.width=T.width,Le.height=T.height,T.depthTexture.needsUpdate=!0),be?Ce(T.depthTexture,0):ye(T.depthTexture,0);const Pe=me.__webglTexture,ve=Vt(T),ge=be?r.TEXTURE_CUBE_MAP_POSITIVE_X+ne:r.TEXTURE_2D,De=T.depthTexture.format===Da?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ba)Ne(T)?m.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,De,ge,Pe,0,ve):r.framebufferTexture2D(r.FRAMEBUFFER,De,ge,Pe,0);else if(T.depthTexture.format===Da)Ne(T)?m.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,De,ge,Pe,0,ve):r.framebufferTexture2D(r.FRAMEBUFFER,De,ge,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wn(P){const T=a.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const be=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),be){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,be.removeEventListener("dispose",me)};be.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=be}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(ne)for(let be=0;be<6;be++)rn(T.__webglFramebuffer[be],P,be);else P.texture.mipmaps.length>0?rn(T.__webglFramebuffer[0],P,0):rn(T.__webglFramebuffer,P,0);else if(ne){T.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[be]),T.__webglDepthbuffer[be]===void 0)T.__webglDepthbuffer[be]=r.createRenderbuffer(),Fn(T.__webglDepthbuffer[be],P,!1);else{const me=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer[be];r.bindRenderbuffer(r.RENDERBUFFER,Le),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Le)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Fn(T.__webglDepthbuffer,P,!1);else{const me=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Le),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Le)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function kn(P,T,ne){const be=a.get(P);T!==void 0&&Gt(be.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ne!==void 0&&wn(P)}function Vn(P){const T=P.texture,ne=a.get(P),be=a.get(T);P.addEventListener("dispose",Q),V(P);const me=P.textures,Le=P.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(be.__webglTexture===void 0&&(be.__webglTexture=r.createTexture()),be.__version=T.version,f.memory.textures++),Le){ne.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps.length>0){ne.__webglFramebuffer[ve]=[];for(let ge=0;ge<T.mipmaps.length;ge++)ne.__webglFramebuffer[ve][ge]=r.createFramebuffer()}else ne.__webglFramebuffer[ve]=r.createFramebuffer()}else{if(T.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)ne.__webglFramebuffer[ve]=r.createFramebuffer()}else ne.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let ve=0,ge=me.length;ve<ge;ve++){const De=a.get(me[ve]);De.__webglTexture===void 0&&(De.__webglTexture=r.createTexture(),f.memory.textures++)}if(P.samples>0&&Ne(P)===!1){ne.__webglMultisampledFramebuffer=r.createFramebuffer(),ne.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ve=0;ve<me.length;ve++){const ge=me[ve];ne.__webglColorRenderbuffer[ve]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ne.__webglColorRenderbuffer[ve]);const De=u.convert(ge.format,ge.colorSpace),Ve=u.convert(ge.type),H=L(ge.internalFormat,De,Ve,ge.normalized,ge.colorSpace,P.isXRRenderTarget===!0),pe=Vt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,H,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,ne.__webglColorRenderbuffer[ve])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=r.createRenderbuffer(),Fn(ne.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Le){i.bindTexture(r.TEXTURE_CUBE_MAP,be.__webglTexture),wt(r.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)Gt(ne.__webglFramebuffer[ve][ge],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ge);else Gt(ne.__webglFramebuffer[ve],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);I(T)?O(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Pe){for(let ve=0,ge=me.length;ve<ge;ve++){const De=me[ve],Ve=a.get(De);let H=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(H,Ve.__webglTexture),wt(H,De),Gt(ne.__webglFramebuffer,P,De,r.COLOR_ATTACHMENT0+ve,H,0),I(De)&&O(H)}i.unbindTexture()}else{let ve=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(ve,be.__webglTexture),wt(ve,T),T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)Gt(ne.__webglFramebuffer[ge],P,T,r.COLOR_ATTACHMENT0,ve,ge);else Gt(ne.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,ve,0);I(T)?O(ve):T.mipmaps.length>0&&r.texParameteri(ve,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&wn(P)}function Y(P){const T=P.textures;for(let ne=0,be=T.length;ne<be;ne++){const me=T[ne];if(I(me)&&me.mipmapsAutoUpdate===!0){const Le=B(P),Pe=a.get(me).__webglTexture;i.bindTexture(Le,Pe),O(Le),i.unbindTexture()}}}const Wn=[];function kt(P){if(P.samples>0){if(Ne(P)===!1){const T=P.textures,ne=P.width,be=P.height;let me=r.COLOR_BUFFER_BIT;const Le=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=a.get(P),ve=T.length>1;if(ve)for(let De=0;De<T.length;De++)i.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let De=0;De<T.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=r.STENCIL_BUFFER_BIT)),ve){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);const Ve=a.get(T[De]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ve,0)}r.blitFramebuffer(0,0,ne,be,0,0,ne,be,me,r.NEAREST),h===!0&&(Wn.length=0,Wn.push(r.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Wn.push(Le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Wn))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ve)for(let De=0;De<T.length;De++){i.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[De]);const Ve=a.get(T[De]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,Ve,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){const T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Vt(P){return Math.min(l.maxSamples,P.samples)}function Ne(P){const T=a.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function on(P){const T=f.render.frame;g.get(P)!==T&&(g.set(P,T),P.update())}function et(P,T){const ne=P.colorSpace,be=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ne!==_c&&ne!==gs&&(Et.getTransfer(ne)===It?(be!==ji||me!==di)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",ne)),T}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=xe,this.resetTextureUnits=fe,this.getTextureUnits=F,this.setTextureUnits=ee,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=Oe,this.setTextureCube=Ce,this.rebindTextures=kn,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=wn,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Ne,this.dispose=ae}function kC(r,e){function i(a,l=gs){let u;const f=Et.getTransfer(l);if(a===di)return r.UNSIGNED_BYTE;if(a===Ap)return r.UNSIGNED_SHORT_4_4_4_4;if(a===wp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===wx)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===Rx)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===Tx)return r.BYTE;if(a===Ax)return r.SHORT;if(a===ul)return r.UNSIGNED_SHORT;if(a===Tp)return r.INT;if(a===Ki)return r.UNSIGNED_INT;if(a===Fi)return r.FLOAT;if(a===Qi)return r.HALF_FLOAT;if(a===Cx)return r.ALPHA;if(a===Dx)return r.RGB;if(a===ji)return r.RGBA;if(a===Ba)return r.DEPTH_COMPONENT;if(a===Da)return r.DEPTH_STENCIL;if(a===Nx)return r.RED;if(a===Rp)return r.RED_INTEGER;if(a===Ks)return r.RG;if(a===Cp)return r.RG_INTEGER;if(a===Dp)return r.RGBA_INTEGER;if(a===uc||a===cc||a===fc||a===dc)if(f===It)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===uc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===cc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===fc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===dc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===uc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===cc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===fc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===dc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Ph||a===Ih||a===Fh||a===Bh)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===Ph)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Ih)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Fh)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Bh)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===zh||a===Hh||a===Gh||a===kh||a===Vh||a===gc||a===Wh)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(a===zh||a===Hh)return f===It?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===Gh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(a===kh)return u.COMPRESSED_R11_EAC;if(a===Vh)return u.COMPRESSED_SIGNED_R11_EAC;if(a===gc)return u.COMPRESSED_RG11_EAC;if(a===Wh)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Xh||a===qh||a===Yh||a===Zh||a===jh||a===Jh||a===Kh||a===Qh||a===$h||a===ep||a===tp||a===np||a===ip||a===ap)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(a===Xh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===qh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Yh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Zh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===jh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Jh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Kh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Qh)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===$h)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===ep)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===tp)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===np)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===ip)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===ap)return f===It?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===sp||a===rp||a===op)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(a===sp)return f===It?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===rp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===op)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===lp||a===up||a===vc||a===cp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(a===lp)return u.COMPRESSED_RED_RGTC1_EXT;if(a===up)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===vc)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===cp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Zr?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:i}}const VC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class XC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const a=new Vx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,a=new Qs({vertexShader:VC,fragmentShader:WC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Tn(new Rc(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qC extends $s{constructor(e,i){super();const a=this;let l=null,u=1,f=null,m="local-floor",h=1,p=null,g=null,v=null,_=null,b=null,E=null;const R=typeof XRWebGLBinding<"u",S=new XC,M={},C=i.getContextAttributes();let I=null,O=null;const B=[],L=[],x=new je;let D=null,V=null;const z=new Ai;z.viewport=new jt;const W=new Ai;W.viewport=new jt;const Q=[z,W],Z=new eA;let re=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=B[J];return ye===void 0&&(ye=new th,B[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=B[J];return ye===void 0&&(ye=new th,B[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=B[J];return ye===void 0&&(ye=new th,B[J]=ye),ye.getHandSpace()};function N(J){const ye=L.indexOf(J.inputSource);if(ye===-1)return;const Ae=B[ye];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,p||f),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){l.removeEventListener("select",N),l.removeEventListener("selectstart",N),l.removeEventListener("selectend",N),l.removeEventListener("squeeze",N),l.removeEventListener("squeezestart",N),l.removeEventListener("squeezeend",N),l.removeEventListener("end",U),l.removeEventListener("inputsourceschange",q);for(let J=0;J<B.length;J++){const ye=L[J];ye!==null&&(L[J]=null,B[J].disconnect(ye))}re=null,ae=null,S.reset();for(const J in M)delete M[J];if(e.setRenderTarget(I),b=null,_=null,v=null,l=null,O=null,xe.stop(),a.isPresenting=!1,e.setPixelRatio(D),e.setSize(x.width,x.height,!1),V!==null){const J=V.camera;J.fov=V.fov,J.zoom=V.zoom,J.updateProjectionMatrix(),V=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){u=J,a.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){m=J,a.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return _!==null?_:b},this.getBinding=function(){return v===null&&R&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(J){if(l=J,l!==null){if(I=e.getRenderTarget(),l.addEventListener("select",N),l.addEventListener("selectstart",N),l.addEventListener("selectend",N),l.addEventListener("squeeze",N),l.addEventListener("squeezestart",N),l.addEventListener("squeezeend",N),l.addEventListener("end",U),l.addEventListener("inputsourceschange",q),C.xrCompatible!==!0&&await i.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(x),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Oe=null,Ce=null;C.depth&&(Ce=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=C.stencil?Da:Ba,Oe=C.stencil?Zr:Ki);const We={colorFormat:i.RGBA8,depthFormat:Ce,scaleFactor:u};v=this.getBinding(),_=v.createProjectionLayer(We),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),O=new Ji(_.textureWidth,_.textureHeight,{format:ji,type:di,depthTexture:new jr(_.textureWidth,_.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Ae={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:u};b=new XRWebGLLayer(l,i,Ae),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),O=new Ji(b.framebufferWidth,b.framebufferHeight,{format:ji,type:di,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(h),p=null,f=await l.requestReferenceSpace(m),xe.setContext(l),xe.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function q(J){for(let ye=0;ye<J.removed.length;ye++){const Ae=J.removed[ye],Oe=L.indexOf(Ae);Oe>=0&&(L[Oe]=null,B[Oe].disconnect(Ae))}for(let ye=0;ye<J.added.length;ye++){const Ae=J.added[ye];let Oe=L.indexOf(Ae);if(Oe===-1){for(let We=0;We<B.length;We++)if(We>=L.length){L.push(Ae),Oe=We;break}else if(L[We]===null){L[We]=Ae,Oe=We;break}if(Oe===-1)break}const Ce=B[Oe];Ce&&Ce.connect(Ae)}}function $(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(l===null)return;let ye=J.near,Ae=J.far;S.texture!==null&&(S.depthNear>0&&(ye=S.depthNear),S.depthFar>0&&(Ae=S.depthFar)),Z.near=W.near=z.near=ye,Z.far=W.far=z.far=Ae,(re!==Z.near||ae!==Z.far)&&(l.updateRenderState({depthNear:Z.near,depthFar:Z.far}),re=Z.near,ae=Z.far),Z.layers.mask=J.layers.mask|6,z.layers.mask=Z.layers.mask&-5,W.layers.mask=Z.layers.mask&-3;const Oe=J.parent,Ce=Z.cameras;$(Z,Oe);for(let We=0;We<Ce.length;We++)$(Ce[We],Oe);Z.projectionMatrix.copy(z.projectionMatrix),Z.projectionMatrixInverse.copy(z.projectionMatrixInverse),V===null&&J.isPerspectiveCamera&&(V={camera:J,fov:J.fov,zoom:J.zoom}),fe(J,Z,Oe)};function fe(J,ye,Ae){Ae===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=dp*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(_===null&&b===null))return h},this.setFoveation=function(J){h=J,_!==null&&(_.fixedFoveation=J),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=J)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Z)},this.getCameraTexture=function(J){return M[J]};let F=null;function ee(J,ye){if(g=ye.getViewerPose(p||f),E=ye,g!==null){const Ae=g.views;b!==null&&(e.setRenderTargetFramebuffer(O,b.framebuffer),e.setRenderTarget(O));let Oe=!1;Ae.length!==Z.cameras.length&&(Z.cameras.length=0,Oe=!0);for(let $e=0;$e<Ae.length;$e++){const wt=Ae[$e];let Ht=null;if(b!==null)Ht=b.getViewport(wt);else{const sn=v.getViewSubImage(_,wt);Ht=sn.viewport,$e===0&&(e.setRenderTargetTextures(O,sn.colorTexture,sn.depthStencilTexture),e.setRenderTarget(O))}let rt=Q[$e];rt===void 0&&(rt=new Ai,rt.layers.enable($e),rt.viewport=new jt,Q[$e]=rt),rt.matrix.fromArray(wt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(wt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),$e===0&&(Z.matrix.copy(rt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Oe===!0&&Z.cameras.push(rt)}const Ce=l.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){v=a.getBinding();const $e=v.getDepthInformation(Ae[0]);$e&&$e.isValid&&$e.texture&&S.init($e,l.renderState)}if(Ce&&Ce.includes("camera-access")&&R){e.state.unbindTexture(),v=a.getBinding();for(let $e=0;$e<Ae.length;$e++){const wt=Ae[$e].camera;if(wt){let Ht=M[wt];Ht||(Ht=new Vx,M[wt]=Ht);const rt=v.getCameraImage(wt);Ht.sourceTexture=rt}}}}for(let Ae=0;Ae<B.length;Ae++){const Oe=L[Ae],Ce=B[Ae];Oe!==null&&Ce!==void 0&&Ce.update(Oe,ye,p||f)}F&&F(J,ye),ye.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ye}),E=null}const xe=new Kx;xe.setAnimationLoop(ee),this.setAnimationLoop=function(J){F=J},this.dispose=function(){}}}const YC=new Qt,ly=new st;ly.set(-1,0,0,0,1,0,0,0,1);function ZC(r,e){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function a(S,M){M.color.getRGB(S.fogColor.value,Yx(r)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,C,I,O){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(S,M):M.isMeshLambertMaterial?(u(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(S,M),v(S,M)):M.isMeshPhongMaterial?(u(S,M),g(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(S,M),_(S,M),M.isMeshPhysicalMaterial&&b(S,M,O)):M.isMeshMatcapMaterial?(u(S,M),E(S,M)):M.isMeshDepthMaterial?u(S,M):M.isMeshDistanceMaterial?(u(S,M),R(S,M)):M.isMeshNormalMaterial?u(S,M):M.isLineBasicMaterial?(f(S,M),M.isLineDashedMaterial&&m(S,M)):M.isPointsMaterial?h(S,M,C,I):M.isSpriteMaterial?p(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===ti&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===ti&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const C=e.get(M),I=C.envMap,O=C.envMapRotation;I&&(S.envMap.value=I,S.envMapRotation.value.setFromMatrix4(YC.makeRotationFromEuler(O)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(ly),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function f(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function m(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function h(S,M,C,I){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*C,S.scale.value=I*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function p(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function g(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function v(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function _(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function b(S,M,C){S.ior.value=M.ior,M.diffuseRoughness>0&&(S.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=M.diffuseRoughnessMap,i(M.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ti&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.retroreflectivity>0&&(S.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=C.texture,S.transmissionSamplerSize.value.set(C.width,C.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,M){M.matcap&&(S.matcap.value=M.matcap)}function R(S,M){const C=e.get(M).light;S.referencePosition.value.setFromMatrixPosition(C.matrixWorld),S.nearDistance.value=C.shadow.camera.near,S.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:l}}function jC(r,e,i,a){let l={},u={};function f(C,I){const O=I.program;a.uniformBlockBinding(C,O,l[C.id])}function m(C,I){let O=l[C.id];O===void 0&&(E(C),O=h(C),l[C.id]=O,C.addEventListener("dispose",S));const B=I.program;a.updateUBOMapping(C,B);const L=e.render.frame;u[C.id]!==L&&(p(C),u[C.id]=L)}function h(C){const I=r.createBuffer(),O=C.__size,B=C.usage;return r.bindBuffer(r.UNIFORM_BUFFER,I),r.bufferData(r.UNIFORM_BUFFER,O,B),r.bindBuffer(r.UNIFORM_BUFFER,null),I}function p(C){const I=l[C.id],O=C.uniforms,B=C.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let L=0,x=O.length;L<x;L++){const D=O[L];if(Array.isArray(D))for(let V=0,z=D.length;V<z;V++)g(D[V],L,V,B);else g(D,L,0,B)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(C,I,O,B){if(_(C,I,O,B)===!0){const L=C.__offset,x=C.value;if(Array.isArray(x)){let D=0;for(let V=0;V<x.length;V++){const z=x[V],W=R(z,!0);v(z,C.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else v(x,C.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,L,C.__data)}}function v(C,I,O){typeof C=="number"||typeof C=="boolean"?I[O]=C:C.isMatrix3?(I[O]=C.elements[0],I[O+1]=C.elements[1],I[O+2]=C.elements[2],I[O+3]=0,I[O+4]=C.elements[3],I[O+5]=C.elements[4],I[O+6]=C.elements[5],I[O+7]=0,I[O+8]=C.elements[6],I[O+9]=C.elements[7],I[O+10]=C.elements[8],I[O+11]=0):ArrayBuffer.isView(C)?I.set(C.subarray(0,I.length-O),O):C.toArray(I,O)}function _(C,I,O,B){const L=C.value,x=I+"_"+O;if(Array.isArray(L)){B[x]===void 0&&(B[x]=[]);const D=B[x];let V=!1;for(let z=0;z<L.length;z++)b(L[z],D,z)===!0&&(V=!0);return V}return b(L,B,x)}function b(C,I,O){if(I[O]===void 0)return typeof C=="number"||typeof C=="boolean"?I[O]=C:ArrayBuffer.isView(C)?I[O]=C.slice():I[O]=C.clone(),!0;{const B=I[O];if(typeof C=="number"||typeof C=="boolean"){if(B!==C)return I[O]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(B.equals(C)===!1)return B.copy(C),!0}}return!1}function E(C){const I=C.uniforms;let O=0;const B=16;for(let x=0,D=I.length;x<D;x++){const V=Array.isArray(I[x])?I[x]:[I[x]];for(let z=0,W=V.length;z<W;z++){const Q=V[z],Z=Array.isArray(Q.value)?Q.value:[Q.value],re=Array.isArray(I[x])||Array.isArray(Q.value);let ae=O;for(let U=0,q=Z.length;U<q;U++){const $=Z[U],fe=R($,re),F=O%B,ee=F%fe.boundary,xe=F+ee;O+=ee,xe!==0&&B-xe<fe.storage&&(O+=B-xe),U===0&&(ae=O),O+=fe.storage}const N=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new N((O-ae)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=ae}}const L=O%B;return L>0&&(O+=B-L),C.__size=O,C.__cache={},this}function R(C,I){const O={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(O.boundary=4,O.storage=4):C.isVector2?(O.boundary=8,O.storage=8):C.isVector3||C.isColor?(O.boundary=16,O.storage=12):C.isVector4?(O.boundary=16,O.storage=16):C.isMatrix3?(O.boundary=16,O.storage=48):C.isMatrix4?(O.boundary=16,O.storage=64):C.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(O.boundary=16,O.storage=C.byteLength):at("WebGLRenderer: Unsupported uniform value type.",C),I===!0&&(O.boundary=16,O.storage=Math.ceil(O.storage/16)*16),O}function S(C){const I=C.target;I.removeEventListener("dispose",S),r.deleteBuffer(l[I.id]),delete l[I.id],delete u[I.id]}function M(){for(const C in l)r.deleteBuffer(l[C]);l={},u={}}return{bind:f,update:m,dispose:M}}const JC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function KC(){return Yi===null&&(Yi=new TT(JC,16,16,Ks,Qi),Yi.name="DFG_LUT",Yi.minFilter=ei,Yi.magFilter=ei,Yi.wrapS=Na,Yi.wrapT=Na,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class QC{constructor(e={}){const{canvas:i=jE(),context:a=null,depth:l=!0,stencil:u=!1,alpha:f=!1,antialias:m=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:b=di}=e;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=f;const R=b,S=new Set([Dp,Cp,Rp]),M=new Set([di,Ki,ul,Zr,Ap,wp]),C=new Uint32Array(4),I=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]};let B=null,L=null;const x=[],D=[];let V=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let W=!1,Q=null,Z=null,re=null,ae=null;this._outputColorSpace=Ti;let N=0,U=0,q=null,$=-1,fe=null;const F=new jt,ee=new jt;let xe=null;const J=new At(0);let ye=0,Ae=i.width,Oe=i.height,Ce=1,We=null,Xt=null;const $e=new jt(0,0,Ae,Oe),wt=new jt(0,0,Ae,Oe);let Ht=!1;const rt=new fl,sn=new Op;let qt=!1,Gn=!1;const Gt=new Qt,Fn=new K,rn=new jt,wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kn=!1;function Vn(){return q===null?Ce:1}let Y=a;function Wn(A,X){return i.getContext(A,X)}let kt,Vt,Ne,on,et,it,P,T,ne,be,me,Le,Pe,ve,ge,De,Ve,H,pe,Ee,Re,Ie,Fe;try{const A={alpha:!0,depth:l,stencil:u,antialias:m,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${bp}`),i.addEventListener("webglcontextlost",ot,!1),i.addEventListener("webglcontextrestored",Ye,!1),i.addEventListener("webglcontextcreationerror",Be,!1),Y===null){const X="webgl2";if(Y=Wn(X,A),Y===null)throw Wn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw i.removeEventListener("webglcontextlost",ot,!1),i.removeEventListener("webglcontextrestored",Ye,!1),i.removeEventListener("webglcontextcreationerror",Be,!1),Nt("WebGLRenderer: "+A.message),A}function Ke(){kt=new tR(Y),kt.init(),Re=new kC(Y,kt),Vt=new Ww(Y,kt,e,Re),Ne=new HC(Y,kt),Vt.reversedDepthBuffer&&_&&Ne.buffers.depth.setReversed(!0),Z=Y.createFramebuffer(),re=Y.createFramebuffer(),ae=Y.createFramebuffer(),on=new aR(Y),et=new AC,it=new GC(Y,kt,Ne,et,Vt,Re,on),P=new eR(z),T=new nA(Y),Ie=new kw(Y,T),ne=new nR(Y,T,on,Ie),be=new rR(Y,ne,T,Ie,on),H=new sR(Y,Vt,it),ge=new Xw(et),me=new TC(z,P,kt,Vt,Ie,ge),Le=new ZC(z,et),Pe=new RC,ve=new OC(kt),Ve=new Gw(z,P,Ne,be,E,h),De=new zC(z,be,Vt),Fe=new jC(Y,on,Vt,Ne),pe=new Vw(Y,kt,on),Ee=new iR(Y,kt,on),on.programs=me.programs,z.capabilities=Vt,z.extensions=kt,z.properties=et,z.renderLists=Pe,z.shadowMap=De,z.state=Ne,z.info=on}R!==di&&(V=new lR(R,i.width,i.height,m,l,u));const Te=new qC(z,Y);this.xr=Te,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(A){A===void 0||A===Ce||(Ce=A,this.setSize(Ae,Oe,!1))},this.getSize=function(A){return A.set(Ae,Oe)},this.setSize=function(A,X,de=!0){if(Te.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,Oe=X,i.width=Math.floor(A*Ce),i.height=Math.floor(X*Ce),de===!0&&(i.style.width=A+"px",i.style.height=X+"px"),V!==null&&V.setSize(i.width,i.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Ae*Ce,Oe*Ce).floor()},this.setDrawingBufferSize=function(A,X,de){Ae=A,Oe=X,Ce=de,i.width=Math.floor(A*de),i.height=Math.floor(X*de),V!==null&&V.setSize(i.width,i.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(R===di){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,X,de,ie){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,X,de,ie),Ne.viewport(F.copy($e).multiplyScalar(Vn()).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,X,de,ie){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,X,de,ie),Ne.scissor(ee.copy(wt).multiplyScalar(Vn()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){Ne.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){We=A},this.setTransparentSort=function(A){Xt=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,de=!0){let ie=0;if(A){let se=!1;if(q!==null){const Ue=q.texture.format;se=S.has(Ue)}if(se){const Ue=q.texture.type,Ge=M.has(Ue),we=Ve.getClearColor(),ze=Ve.getClearAlpha(),Je=we.r,tt=we.g,pt=we.b;Ge?(C[0]=Je,C[1]=tt,C[2]=pt,C[3]=ze,Y.clearBufferuiv(Y.COLOR,0,C)):(I[0]=Je,I[1]=tt,I[2]=pt,I[3]=ze,Y.clearBufferiv(Y.COLOR,0,I))}else ie|=Y.COLOR_BUFFER_BIT}X&&(ie|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ie|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Y.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Q=A},this.dispose=function(){i.removeEventListener("webglcontextlost",ot,!1),i.removeEventListener("webglcontextrestored",Ye,!1),i.removeEventListener("webglcontextcreationerror",Be,!1),V!==null&&V.dispose(),Ve.dispose(),Pe.dispose(),ve.dispose(),it.dispose(),et.dispose(),P.dispose(),be.dispose(),ne.dispose(),Ie.dispose(),Fe.dispose(),me.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Rn),Te.removeEventListener("sessionend",na),wi.stop()};function ot(A){A.preventDefault(),jv("WebGLRenderer: Context Lost."),W=!0}function Ye(){jv("WebGLRenderer: Context Restored."),W=!1;const A=on.autoReset,X=De.enabled,de=De.autoUpdate,ie=De.needsUpdate,se=De.type;Ke(),on.autoReset=A,De.enabled=X,De.autoUpdate=de,De.needsUpdate=ie,De.type=se}function Be(A){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){const X=A.target;X.removeEventListener("dispose",lt),Jt(X)}function Jt(A){Xn(A),et.remove(A)}function Xn(A){const X=et.get(A).programs;X!==void 0&&(X.forEach(function(de){me.releaseProgram(de)}),(A.isShaderMaterial||A.isNodeMaterial)&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,de,ie,se,Ue){X===null&&(X=wn);const Ge=se.isMesh&&se.matrixWorld.determinantAffine()<0,we=Sl(A,X,de,ie,se);Ne.setMaterial(ie,Ge);let ze=de.index,Je=1;if(ie.wireframe===!0){if(ze=ne.getWireframeAttribute(de),ze===void 0)return;Je=2}const tt=de.drawRange,pt=de.attributes.position;let Xe=tt.start*Je,dt=(tt.start+tt.count)*Je;Ue!==null&&(Xe=Math.max(Xe,Ue.start*Je),dt=Math.min(dt,(Ue.start+Ue.count)*Je)),ze!==null?(Xe=Math.max(Xe,0),dt=Math.min(dt,ze.count)):pt!=null&&(Xe=Math.max(Xe,0),dt=Math.min(dt,pt.count));const yt=dt-Xe;if(yt<0||yt===1/0)return;Ie.setup(se,ie,we,de,ze);let Lt,Ut=pe;if(ze!==null&&(Lt=T.get(ze),Ut=Ee,Ut.setIndex(Lt)),se.isMesh)ie.wireframe===!0?(Ne.setLineWidth(ie.wireframeLinewidth*Vn()),Ut.setMode(Y.LINES)):Ut.setMode(Y.TRIANGLES);else if(se.isLine){let fn=ie.linewidth;fn===void 0&&(fn=1),Ne.setLineWidth(fn*Vn()),se.isLineSegments?Ut.setMode(Y.LINES):se.isLineLoop?Ut.setMode(Y.LINE_LOOP):Ut.setMode(Y.LINE_STRIP)}else se.isPoints?Ut.setMode(Y.POINTS):se.isSprite&&Ut.setMode(Y.TRIANGLES);if(se.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const fn=se._multiDrawStarts,ke=se._multiDrawCounts,Mn=se._multiDrawCount,Tt=ze?T.get(ze).bytesPerElement:1,qn=et.get(ie).currentProgram.getUniforms();for(let bn=0;bn<Mn;bn++)qn.setValue(Y,"_gl_DrawID",bn),Ut.render(fn[bn]/Tt,ke[bn])}else if(se.isInstancedMesh)Ut.renderInstances(Xe,yt,se.count);else if(de.isInstancedBufferGeometry){const fn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,ke=Math.min(de.instanceCount,fn);Ut.renderInstances(Xe,yt,ke)}else Ut.render(Xe,yt)};function no(A,X,de,ie){Q!==null&&A.isNodeMaterial&&Q.setObject(ie,A),qt===!0&&ge.setState(A,de,!1),A.transparent===!0&&A.side===Ca&&A.forceSinglePass===!1?(A.side=ti,A.needsUpdate=!0,mi(A,X,ie),A.side=js,A.needsUpdate=!0,mi(A,X,ie),A.side=Ca):mi(A,X,ie)}this.compile=function(A,X,de=null){de===null&&(de=A),Q!==null&&Q.renderStart(A,X,de),L=ve.get(de),L.init(X),D.push(L),de.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),A!==de&&A.traverseVisible(function(se){se.isLight&&se.layers.test(X.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),L.setupLights(),Q!==null&&Q.updateLights(L.state.lightsArray),Gn=this.localClippingEnabled,qt=ge.init(this.clippingPlanes,Gn),qt===!0&&ge.setGlobalState(this.clippingPlanes,X),Q!==null&&De.render(L.state.shadowsArray,de,X);const ie=new Set;return A.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let Ge=0;Ge<Ue.length;Ge++){const we=Ue[Ge];no(we,de,X,se),ie.add(we)}else no(Ue,de,X,se),ie.add(Ue)}),L=D.pop(),Q!==null&&Q.renderEnd(),ie},this.compileAsync=function(A,X,de=null){const ie=this.compile(A,X,de);return new Promise(se=>{function Ue(){if(ie.forEach(function(Ge){const ze=et.get(Ge).currentProgram;(ze===void 0||ze.isReady())&&ie.delete(Ge)}),ie.size===0){se(A);return}setTimeout(Ue,10)}kt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let pi=null;function _n(A){pi&&pi(A)}function Rn(){wi.stop()}function na(){wi.start()}const wi=new Kx;wi.setAnimationLoop(_n),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){pi=A,Te.setAnimationLoop(A),A===null?wi.stop():wi.start()},Te.addEventListener("sessionstart",Rn),Te.addEventListener("sessionend",na),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Q!==null&&Q.renderStart(A,X);const de=Te.enabled===!0&&Te.isPresenting===!0,ie=V!==null&&(q===null||de)&&V.begin(z,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(X),X=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(z,A,X,q),L=ve.get(A,D.length),L.init(X),L.state.textureUnits=it.getTextureUnits(),D.push(L),Gt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?sn.setFromArrayCamera(X):rt.setFromProjectionMatrix(Gt,Bi,X.reversedDepth),Gn=this.localClippingEnabled,qt=ge.init(this.clippingPlanes,Gn),B=Pe.get(A,x.length),B.init(),x.push(B),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const Ge=z.xr.getDepthSensingMesh();Ge!==null&&io(Ge,X,-1/0,z.sortObjects)}io(A,X,0,z.sortObjects),B.finish(),Q!==null&&Q.updateLights(L.state.lightsArray),z.sortObjects===!0&&B.sort(We,Xt),kn=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,kn&&Ve.addToRenderList(B,A),this.info.autoReset===!0&&this.info.reset(),qt===!0&&ge.beginShadows();const se=L.state.shadowsArray;if(De.render(se,A,X),qt===!0&&ge.endShadows(),(ie&&V.hasRenderPass())===!1){const Ge=B.opaque,we=B.transmissive;if(L.setupLights(),X.isArrayCamera){const ze=X.cameras;if(we.length>0)for(let Je=0,tt=ze.length;Je<tt;Je++){const pt=ze[Je];ao(Ge,we,A,pt)}kn&&Ve.render(A);for(let Je=0,tt=ze.length;Je<tt;Je++){const pt=ze[Je];yl(B,A,pt,pt.viewport)}}else we.length>0&&ao(Ge,we,A,X),kn&&Ve.render(A),yl(B,A,X)}q!==null&&U===0&&(it.updateMultisampleRenderTarget(q),it.updateRenderTargetMipmap(q)),ie&&V.end(z),A.isScene===!0&&A.onAfterRender(z,A,X),Ie.resetDefaultState(),$=-1,fe=null,D.pop(),D.length>0?(L=D[D.length-1],it.setTextureUnits(L.state.textureUnits),qt===!0&&ge.setGlobalState(z.clippingPlanes,L.state.camera)):L=null,x.pop(),x.length>0?B=x[x.length-1]:B=null,Q!==null&&Q.renderEnd()};function io(A,X,de,ie){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)de=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)L.pushLight(A),A.castShadow&&L.pushShadow(A);else if(A.isSprite){const Ge=X.isArrayCamera?sn:rt;if(!A.frustumCulled||A.intersectsFrustum(Ge)){ie&&rn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);const we=be.update(A),ze=A.material;ze.visible&&B.push(A,we,ze,de,rn.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=X.isArrayCamera?sn:rt;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const we=be.update(A),ze=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),rn.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),rn.copy(we.boundingSphere.center)),rn.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(ze)){const Je=we.groups;for(let tt=0,pt=Je.length;tt<pt;tt++){const Xe=Je[tt],dt=ze[Xe.materialIndex];dt&&dt.visible&&B.push(A,we,dt,de,rn.z,Xe,X)}}else ze.visible&&B.push(A,we,ze,de,rn.z,null,X)}}}const Ue=A.children;for(let Ge=0,we=Ue.length;Ge<we;Ge++)io(Ue[Ge],X,de,ie)}function yl(A,X,de,ie){const{opaque:se,transmissive:Ue,transparent:Ge}=A;L.setupLightsView(de),qt===!0&&ge.setGlobalState(z.clippingPlanes,de),ie&&Ne.viewport(F.copy(ie)),se.length>0&&Hi(se,X,de),Ue.length>0&&Hi(Ue,X,de),Ge.length>0&&Hi(Ge,X,de),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function ao(A,X,de,ie){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ie.id]===void 0){const Xe=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ie.id]=new Ji(1,1,{generateMipmaps:!0,type:Xe?Qi:di,minFilter:Yr,samples:Math.max(4,Vt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Ue=L.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||F;Ue.setSize(Ge.z*z.transmissionResolutionScale,Ge.w*z.transmissionResolutionScale);const we=z.getRenderTarget(),ze=z.getActiveCubeFace(),Je=z.getActiveMipmapLevel();z.setRenderTarget(Ue),z.getClearColor(J),ye=z.getClearAlpha(),ye<1&&z.setClearColor(16777215,.5),z.clear(),kn&&Ve.render(de);const tt=z.toneMapping;z.toneMapping=Pa;const pt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),L.setupLightsView(ie),qt===!0&&ge.setGlobalState(z.clippingPlanes,ie),Hi(A,de,ie),it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let dt=0,yt=X.length;dt<yt;dt++){const Lt=X[dt],{object:Ut,geometry:fn,material:ke,group:Mn}=Lt;if(ke.side===Ca&&Ut.layers.test(ie.layers)){const Tt=ke.side;ke.side=ti,ke.needsUpdate=!0,er(Ut,de,ie,fn,ke,Mn),ke.side=Tt,ke.needsUpdate=!0,Xe=!0}}Xe===!0&&(it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue))}z.setRenderTarget(we,ze,Je),z.setClearColor(J,ye),pt!==void 0&&(ie.viewport=pt),z.toneMapping=tt}function Hi(A,X,de){const ie=X.isScene===!0?X.overrideMaterial:null;for(let se=0,Ue=A.length;se<Ue;se++){const Ge=A[se],{object:we,geometry:ze,group:Je}=Ge;let tt=Ge.material;tt.allowOverride===!0&&ie!==null&&(tt=ie),we.layers.test(de.layers)&&er(we,X,de,ze,tt,Je)}}function er(A,X,de,ie,se,Ue){Q!==null&&se.isNodeMaterial&&Q.setObject(A,se),A.onBeforeRender(z,X,de,ie,se,Ue),A.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),se.onBeforeRender(z,X,de,ie,A,Ue),se.transparent===!0&&se.side===Ca&&se.forceSinglePass===!1?(se.side=ti,se.needsUpdate=!0,z.renderBufferDirect(de,X,ie,se,A,Ue),se.side=js,se.needsUpdate=!0,z.renderBufferDirect(de,X,ie,se,A,Ue),se.side=Ca):z.renderBufferDirect(de,X,ie,se,A,Ue),A.onAfterRender(z,X,de,ie,se,Ue)}function ia(A){let X=0;for(const de of A)de.texture!==null&&X++;return X}function mi(A,X,de){X.isScene!==!0&&(X=wn);const ie=et.get(A),se=L.state.lights,Ue=L.state.shadowsArray,Ge=se.state.version,we=me.getParameters(A,se.state,Ue,X,de,L.state.lightProbeGridArray),ze=me.getProgramCacheKey(we);let Je=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,ie.fog=X.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=P.get(A.envMap||ie.environment,tt),ie.envMapRotation=ie.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",lt),Je=new Map,ie.programs=Je,ie.programVariants=new Map);let pt=Je.get(ze);if(pt!==void 0){if(ie.currentProgram===pt&&ie.lightsStateVersion===Ge)return ln(A,we),pt}else we.uniforms=me.getUniforms(A),Q!==null&&A.isNodeMaterial&&Q.build(A,de,we),A.onBeforeCompile(we,z),pt=me.acquireProgram(we,ze),Je.set(ze,pt),ie.uniforms=we.uniforms;const Xe=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=ge.uniform),ln(A,we),ie.needsLights=sa(A),ie.lightsStateVersion=Ge,ie.needsLights&&(Xe.ambientLightColor.value=se.state.ambient,Xe.sunLights.value=se.state.sun,Xe.sunLightShadows.value=se.state.sunShadow,Xe.directionalLights.value=se.state.directional,Xe.directionalLightShadows.value=se.state.directionalShadow,Xe.spotLights.value=se.state.spot,Xe.spotLightShadows.value=se.state.spotShadow,Xe.rectAreaLights.value=se.state.rectArea,Xe.ltc_1.value=se.state.rectAreaLTC1,Xe.ltc_2.value=se.state.rectAreaLTC2,Xe.pointLights.value=se.state.point,Xe.pointLightShadows.value=se.state.pointShadow,Xe.hemisphereLights.value=se.state.hemi,Xe.sunShadowMatrix.value=se.state.sunShadowMatrix,Xe.sunShadowCascade.value=se.state.sunShadowCascade,Xe.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Xe.spotLightMatrix.value=se.state.spotLightMatrix,Xe.spotLightMap.value=se.state.spotLightMap,Xe.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=ia(L.state.lightProbeGridArray),ie.currentProgram=pt,ie.uniformsList=null,pt}function bs(A,X,de,ie,se){const Ue=et.get(A),Ge=Ue.currentProgram.id+","+ie+","+se;let we=Ue.programVariants.get(Ge);return we===void 0?(we=mi(A,X,de),Ue.programVariants.set(Ge,we)):(Ue.currentProgram=we,Ue.uniformsList=null,Ue.outputColorSpace=ie,Ue.toneMapping=se),we}function aa(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=hc.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ln(A,X){const de=et.get(A);de.outputColorSpace=X.outputColorSpace,de.batching=X.batching,de.batchingColor=X.batchingColor,de.instancing=X.instancing,de.instancingColor=X.instancingColor,de.instancingMorph=X.instancingMorph,de.skinning=X.skinning,de.morphTargets=X.morphTargets,de.morphNormals=X.morphNormals,de.morphColors=X.morphColors,de.morphTargetsCount=X.morphTargetsCount,de.numClippingPlanes=X.numClippingPlanes,de.numIntersection=X.numClipIntersection,de.vertexAlphas=X.vertexAlphas,de.vertexTangents=X.vertexTangents,de.toneMapping=X.toneMapping}function Sl(A,X,de,ie,se){X.isScene!==!0&&(X=wn),it.resetTextureUnits();const Ue=X.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?X.environment:null,we=q===null?z.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Et.workingColorSpace,ze=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Je=P.get(ie.envMap||Ge,ze),tt=ie.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pt=!!de.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Xe=!!de.morphAttributes.position,dt=!!de.morphAttributes.normal,yt=!!de.morphAttributes.color;let Lt=Pa;ie.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Lt=z.toneMapping);const Ut=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,fn=Ut!==void 0?Ut.length:0,ke=et.get(ie),Mn=L.state.lights;if(qt===!0&&(Gn===!0||A!==fe)){const Mt=A===fe&&ie.id===$;ge.setState(ie,A,Mt)}let Tt=!1,qn=!1;ie.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Mn.state.version||se.isBatchedMesh&&ke.batching===!1||!se.isBatchedMesh&&ke.batching===!0||se.isBatchedMesh&&ke.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ke.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ke.instancing===!1||!se.isInstancedMesh&&ke.instancing===!0||se.isSkinnedMesh&&ke.skinning===!1||!se.isSkinnedMesh&&ke.skinning===!0||se.isInstancedMesh&&ke.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ke.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ke.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ke.instancingMorph===!1&&se.morphTexture!==null||ke.envMap!==Je||ie.fog===!0&&ke.fog!==Ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ge.numPlanes||ke.numIntersection!==ge.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==pt||ke.morphTargets!==Xe||ke.morphNormals!==dt||ke.morphColors!==yt||ke.morphTargetsCount!==fn||ke.numLightProbeGrids!==ia(L.state.lightProbeGridArray)?Tt=!0:(ke.outputColorSpace!==we||ke.toneMapping!==Lt)&&(qn=!0):(Tt=!0,ke.__version=ie.version);let bn=ke.currentProgram;(Tt===!0||qn===!0)&&(bn=qn===!0?bs(ie,X,se,we,Lt):mi(ie,X,se),Q&&ie.isNodeMaterial&&Q.onUpdateProgram(ie,bn,ke));let Es=!1,Ri=!1,Ci=!1;const St=bn.getUniforms(),dn=ke.uniforms;if(Ne.useProgram(bn.program)&&(Es=!0,Ri=!0,Ci=!0),ie.id!==$&&($=ie.id,Ri=!0),Es||fe!==A){Ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(Y,"projectionMatrix",A.projectionMatrix),St.setValue(Y,"viewMatrix",A.matrixWorldInverse);const $t=St.map.cameraPosition;$t!==void 0&&$t.setValue(Y,Fn.setFromMatrixPosition(A.matrixWorld)),Vt.logarithmicDepthBuffer&&St.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&St.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),fe!==A&&(fe=A,Ri=!0,Ci=!0)}if(ke.needsLights&&(Mn.state.sunShadowMap.length>0&&St.setValue(Y,"sunShadowMap",Mn.state.sunShadowMap,it),Mn.state.directionalShadowMap.length>0&&St.setValue(Y,"directionalShadowMap",Mn.state.directionalShadowMap,it),Mn.state.spotShadowMap.length>0&&St.setValue(Y,"spotShadowMap",Mn.state.spotShadowMap,it),Mn.state.pointShadowMap.length>0&&St.setValue(Y,"pointShadowMap",Mn.state.pointShadowMap,it)),se.isSkinnedMesh){St.setOptional(Y,se,"bindMatrix"),St.setOptional(Y,se,"bindMatrixInverse");const Mt=se.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),St.setValue(Y,"boneTexture",Mt.boneTexture,it))}se.isBatchedMesh&&(St.setOptional(Y,se,"batchingTexture"),St.setValue(Y,"batchingTexture",se._matricesTexture,it),St.setOptional(Y,se,"batchingIdTexture"),St.setValue(Y,"batchingIdTexture",se._indirectTexture,it),St.setOptional(Y,se,"batchingColorTexture"),se._colorsTexture!==null&&St.setValue(Y,"batchingColorTexture",se._colorsTexture,it));const Un=de.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&H.update(se,de,bn),(Ri||ke.receiveShadow!==se.receiveShadow)&&(ke.receiveShadow=se.receiveShadow,St.setValue(Y,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&X.environment!==null&&(dn.envMapIntensity.value=X.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=KC()),Ri){if(St.setValue(Y,"toneMappingExposure",z.toneMappingExposure),ke.needsLights&&Ml(dn,Ci),Ue&&ie.fog===!0&&Le.refreshFogUniforms(dn,Ue),Le.refreshMaterialUniforms(dn,ie,Ce,Oe,L.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Mt=O;let $t=0;for(const Yn of L.state.lightProbeGridArray)Yn.texture!==null&&(Mt.textures[$t]=Yn.texture,Mt.min[$t]=Yn.boundingBox.min,Mt.max[$t]=Yn.boundingBox.max,Mt.resolution[$t]=Yn.resolution,Mt.intensity[$t]=Yn.intensity,$t++);for(const Yn in Mt)Mt[Yn].length=$t;dn.probesSH.value=Mt.textures,dn.probesMin.value=Mt.min,dn.probesMax.value=Mt.max,dn.probesResolution.value=Mt.resolution,dn.probesIntensity.value=Mt.intensity}hc.upload(Y,aa(ke),dn,it)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(hc.upload(Y,aa(ke),dn,it),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&St.setValue(Y,"center",se.center),St.setValue(Y,"modelViewMatrix",se.modelViewMatrix),St.setValue(Y,"normalMatrix",se.normalMatrix),St.setValue(Y,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){const Mt=ie.uniformsGroups;for(let $t=0,Yn=Mt.length;$t<Yn;$t++){const oa=Mt[$t];Fe.update(oa,bn),Fe.bind(oa,bn)}}return bn}function Ml(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function sa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,X,de){const ie=et.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),et.get(A.texture).__webglTexture=X,et.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:de,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const de=et.get(A);de.__webglFramebuffer=X,de.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,de=0){q=A,N=X,U=de;let ie=null,se=!1,Ue=!1;if(A){const we=et.get(A);if(we.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(Y.FRAMEBUFFER,we.__webglFramebuffer),F.copy(A.viewport),ee.copy(A.scissor),xe=A.scissorTest,Ne.viewport(F),Ne.scissor(ee),Ne.setScissorTest(xe),$=-1;return}else if(we.__webglFramebuffer===void 0)it.setupRenderTarget(A);else if(we.__hasExternalTextures)it.rebindTextures(A,et.get(A.texture).__webglTexture,et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(we.__boundDepthTexture!==tt){if(tt!==null&&et.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(A)}}const ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);const Je=et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?ie=Je[X][de]:ie=Je[X],se=!0):A.samples>0&&it.useMultisampledRTT(A)===!1?ie=et.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?ie=Je[de]:ie=Je,F.copy(A.viewport),ee.copy(A.scissor),xe=A.scissorTest}else F.copy($e).multiplyScalar(Ce).round(),ee.copy(wt).multiplyScalar(Ce).round(),xe=Ht;if(de!==0&&(ie=Z),Ne.bindFramebuffer(Y.FRAMEBUFFER,ie)&&Ne.drawBuffers(A,ie),Ne.viewport(F),Ne.scissor(ee),Ne.setScissorTest(xe),se){const we=et.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,we.__webglTexture,de)}else if(Ue){const we=X;for(let ze=0;ze<A.textures.length;ze++){const Je=et.get(A.textures[ze]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ze,Je.__webglTexture,de,we)}}else if(A!==null&&de!==0){const we=et.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,we.__webglTexture,de)}$=-1};function ra(A){const X=et.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Vt.textureFormatReadable(A.format),X.__typeReadable=Vt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,de,ie,se,Ue,Ge,we=0){if(!(A&&A.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge]),Array.isArray(ze)&&(ze=ze[0]),ze){const Je=Ne.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,ze);try{const tt=A.textures[we],pt=tt.format,Xe=tt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+we);const dt=ra(tt);if(dt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ie&&de>=0&&de<=A.height-se&&Y.readPixels(X,de,ie,se,Re.convert(pt),Re.convert(Xe),Ue)}finally{Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,X,de,ie,se,Ue,Ge,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(ze=ze[Ge]),Array.isArray(ze)&&(ze=ze[0]),ze)if(X>=0&&X<=A.width-ie&&de>=0&&de<=A.height-se){const Je=Ne.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,ze);const tt=A.textures[we],pt=tt.format,Xe=tt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+we);const dt=ra(tt);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,yt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ue.byteLength,Y.STREAM_READ),Y.readPixels(X,de,ie,se,Re.convert(pt),Re.convert(Xe),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,Je);const Lt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await JE(Y,Lt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,yt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ue),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(yt),Y.deleteSync(Lt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,de=0){const ie=Math.pow(2,-de),se=Math.floor(A.image.width*ie),Ue=Math.floor(A.image.height*ie),Ge=X!==null?X.x:0,we=X!==null?X.y:0;it.setTexture2D(A,0),Ne.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,de,0,0,Ge,we,se,Ue),Ne.unbindTexture()},this.copyTextureToTexture=function(A,X,de=null,ie=null,se=0,Ue=0){let Ge,we,ze,Je,tt,pt,Xe,dt,yt;const Lt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(de!==null)Ge=de.max.x-de.min.x,we=de.max.y-de.min.y,ze=de.isBox3?de.max.z-de.min.z:1,Je=de.min.x,tt=de.min.y,pt=de.isBox3?de.min.z:0;else{const St=Math.pow(2,-se);Ge=Math.floor(A.width*St),we=Math.floor(A.height*St),A.isDataArrayTexture?ze=Lt.depth:A.isData3DTexture?ze=Math.floor(Lt.depth*St):ze=1,Je=0,tt=0,pt=0}ie!==null?(Xe=ie.x,dt=ie.y,yt=ie.z):(Xe=0,dt=0,yt=0);const Ut=Re.convert(X.format),fn=Re.convert(X.type);let ke;X.isData3DTexture?(it.setTexture3D(X,0),ke=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(it.setTexture2DArray(X,0),ke=Y.TEXTURE_2D_ARRAY):(it.setTexture2D(X,0),ke=Y.TEXTURE_2D),Ne.activeTexture(Y.TEXTURE0),Ne.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),Ne.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ne.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);const Mn=Ne.getParameter(Y.UNPACK_ROW_LENGTH),Tt=Ne.getParameter(Y.UNPACK_IMAGE_HEIGHT),qn=Ne.getParameter(Y.UNPACK_SKIP_PIXELS),bn=Ne.getParameter(Y.UNPACK_SKIP_ROWS),Es=Ne.getParameter(Y.UNPACK_SKIP_IMAGES);Ne.pixelStorei(Y.UNPACK_ROW_LENGTH,Lt.width),Ne.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Lt.height),Ne.pixelStorei(Y.UNPACK_SKIP_PIXELS,Je),Ne.pixelStorei(Y.UNPACK_SKIP_ROWS,tt),Ne.pixelStorei(Y.UNPACK_SKIP_IMAGES,pt);const Ri=A.isDataArrayTexture||A.isData3DTexture,Ci=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const St=et.get(A),dn=et.get(X),Un=et.get(St.__renderTarget),Mt=et.get(dn.__renderTarget);Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ne.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let $t=0;$t<ze;$t++)Ri&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,et.get(A).__webglTexture,se,pt+$t),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,et.get(X).__webglTexture,Ue,yt+$t)),Y.blitFramebuffer(Je,tt,Je+Ge,tt+we,Xe,dt,Xe+Ge,dt+we,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(se!==0||A.isRenderTargetTexture||et.has(A)){const St=et.get(A),dn=et.get(X);Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,re),Ne.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ae);for(let Un=0;Un<ze;Un++)Ri?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,St.__webglTexture,se,pt+Un):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,St.__webglTexture,se),Ci?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,dn.__webglTexture,Ue,yt+Un):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,dn.__webglTexture,Ue),se!==0?Y.blitFramebuffer(Je,tt,Je+Ge,tt+we,Xe,dt,Xe+Ge,dt+we,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ci?Y.copyTexSubImage3D(ke,Ue,Xe,dt,yt+Un,Je,tt,Ge,we):Y.copyTexSubImage2D(ke,Ue,Xe,dt,Je,tt,Ge,we);Ne.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ci?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(ke,Ue,Xe,dt,yt,Ge,we,ze,Ut,fn,Lt.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(ke,Ue,Xe,dt,yt,Lt.width,Lt.height,ze,Ut,Lt.data):Y.texSubImage3D(ke,Ue,Xe,dt,yt,Ge,we,ze,Ut,fn,Lt):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ue,Xe,dt,Ge,we,Ut,fn,Lt.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ue,Xe,dt,Lt.width,Lt.height,Ut,Lt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ue,Xe,dt,Ge,we,Ut,fn,Lt);Ne.pixelStorei(Y.UNPACK_ROW_LENGTH,Mn),Ne.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Tt),Ne.pixelStorei(Y.UNPACK_SKIP_PIXELS,qn),Ne.pixelStorei(Y.UNPACK_SKIP_ROWS,bn),Ne.pixelStorei(Y.UNPACK_SKIP_IMAGES,Es),Ue===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(ke),Ne.unbindTexture()},this.initRenderTarget=function(A){et.get(A).__webglFramebuffer===void 0&&it.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?it.setTextureCube(A,0):A.isData3DTexture?it.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?it.setTexture2DArray(A,0):it.setTexture2D(A,0),Ne.unbindTexture()},this.resetState=function(){N=0,U=0,q=null,Ne.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),i.unpackColorSpace=Et._getUnpackColorSpace()}}function $C(r){const e=new Ys,i=r?5593446:10027008,a=r?3882826:7274496,l=r?9146268:16762668,u=1444620,f=new $u({color:i,roughness:.64,metalness:.06}),m=new $u({color:a,roughness:.58,metalness:.08}),h=new $u({color:l,roughness:.3,metalness:r?.15:.48}),p=new $u({color:u,roughness:.95,metalness:0}),g=new Ys;g.rotation.z=-.1,g.rotation.x=.22,g.scale.setScalar(1.38);const v=new Tn(new qs(.36,.32,.28,40),m);v.position.y=-.1,g.add(v);const _=new Tn(new Pp(.305,36),p);_.rotation.x=Math.PI/2,_.position.y=-.241,g.add(_);const b=new Tn(new xs(.96,.052,.96),f);b.position.y=.055,b.rotation.y=Math.PI/4,g.add(b);const E=new Tn(new xs(.978,.014,.978),h);E.position.y=.032,E.rotation.y=Math.PI/4,g.add(E);const R=new Tn(new qs(.055,.06,.032,24),h);R.position.y=.092,g.add(R);const S=new Xx([new K(0,.096,0),new K(.21,.096,.21),new K(.365,.09,.355),new K(.41,.005,.39)]),M=new Tn(new Fp(S,22,.013,8,!1),h);g.add(M);const C=new Ys;C.position.set(.41,.005,.39);const I=new Tn(new qs(.012,.012,.25,10),h);I.position.y=-.125,C.add(I);const O=new Tn(new qs(.03,.03,.048,18),h);O.position.y=-.26,C.add(O);const B=new Tn(new qs(.028,.068,.25,20),h);B.position.y=-.395,C.add(B);const L=new Tn(new xs(.068,.05,.016),h);return L.position.set(-.036,-.22,.012),C.add(L),g.add(C),e.add(g),{root:e,tasselPivot:C}}function e2({className:r="h-48 w-48",interactive:e=!1,dimmed:i=!1}){const a=ue.useRef(null);return ue.useEffect(()=>{const l=a.current;if(!l)return;const u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=Math.max(l.clientWidth,120),m=Math.max(l.clientHeight,120),h=new pT,p=new Ai(34,f/m,.1,30);p.position.set(0,.2,4.1);let g;try{g=new QC({alpha:!0,antialias:!0})}catch{return}g.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),g.setSize(f,m),g.setClearColor(0,0),g.toneMapping=Ep,g.toneMappingExposure=1.18,l.appendChild(g.domElement),h.add(new $T(16777215,.68)),h.add(new jT(16774630,2501437,.9));const v=new M_(16775148,1.9);v.position.set(3.5,4.5,4.8),h.add(v);const _=new M_(10405375,1.15);_.position.set(-4,2.5,-3),h.add(_);const b=new KT(16764764,1.35,10);b.position.set(1.3,1.4,2.2),h.add(b);const{root:E,tasselPivot:R}=$C(i);E.position.y=.08,h.add(E);let S=!1,M=0,C=.35;const I=z=>{e&&(S=!0,M=z.clientX)},O=z=>{if(!e||!S)return;const W=z.clientX-M;M=z.clientX,C+=W*.012},B=()=>{S=!1};e&&(l.addEventListener("pointerdown",I),window.addEventListener("pointermove",O),window.addEventListener("pointerup",B));const L=new ResizeObserver(()=>{const z=Math.max(l.clientWidth,120),W=Math.max(l.clientHeight,120);p.aspect=z/W,p.updateProjectionMatrix(),g.setSize(z,W)});L.observe(l);let x=0;const D=performance.now(),V=z=>{const W=(z-D)/1e3;u?E.rotation.y=C:(S||(C+=e?.005:.011),E.rotation.y=C,E.position.y=.08+Math.sin(W*1.8)*.055,R.rotation.z=Math.sin(W*2.4)*.11,R.rotation.x=Math.cos(W*1.9)*.045),g.render(h,p),x=window.requestAnimationFrame(V)};return x=window.requestAnimationFrame(V),()=>{window.cancelAnimationFrame(x),L.disconnect(),e&&(l.removeEventListener("pointerdown",I),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",B)),h.traverse(z=>{z instanceof Tn&&(z.geometry.dispose(),Array.isArray(z.material)?z.material.forEach(W=>W.dispose()):z.material.dispose())}),g.dispose(),g.domElement.parentNode===l&&l.removeChild(g.domElement)}},[i,e]),G.jsx("div",{ref:a,className:`${r} ${e?"cursor-grab active:cursor-grabbing":"pointer-events-none"}`,"aria-hidden":!e})}const _s=ps.length,X_=360/_s,uy="radial-gradient(circle at 50% 38%, #262936 0%, #161822 58%, #0e1017 100%)";function pc({world:r,locked:e=!1,solved:i=!1,size:a="carousel"}){if(r.isFinal){const u=a==="detail"?"h-56 w-52 sm:h-64 sm:w-56":"h-48 w-44";return G.jsxs("div",{className:"relative flex flex-col items-center justify-center",children:[G.jsx(e2,{className:u,interactive:a==="detail"&&!e,dimmed:e}),e&&G.jsx("span",{"aria-label":"locked",className:"pointer-events-none absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm shadow-lg",children:G.jsxs("svg",{viewBox:"0 0 24 24",className:"h-5 w-5 fill-none stroke-current",strokeWidth:"2.2",children:[G.jsx("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),G.jsx("path",{d:"M8 11V8a4 4 0 0 1 8 0v3",strokeLinecap:"round"})]})}),i&&G.jsx("span",{"aria-label":"solved",className:"pointer-events-none absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-black text-white shadow ring-2 ring-slate-900",children:"✓"})]})}const l=a==="detail"?"h-20 w-20 rounded-2xl":"h-36 w-32 rounded-3xl";if(e)return G.jsx("div",{className:`${l} flex flex-col items-center justify-center border-2 border-dashed border-white/20 bg-white/[0.04] text-white/55 backdrop-blur-sm shadow-xl`,"aria-hidden":"true",children:G.jsxs("svg",{viewBox:"0 0 24 24",className:a==="detail"?"h-6 w-6 fill-none stroke-current":"h-8 w-8 fill-none stroke-current",strokeWidth:"2",children:[G.jsx("rect",{x:"5",y:"11",width:"14",height:"10",rx:"2"}),G.jsx("path",{d:"M8 11V8a4 4 0 0 1 8 0v3",strokeLinecap:"round"})]})});if(r.imageUrl){const u=a==="detail"?"h-28 w-28":"h-44 w-44";return G.jsxs("div",{className:"relative flex items-center justify-center",children:[G.jsx("img",{src:r.imageUrl,alt:`${r.title} emblem`,className:`${u} object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.55)]`}),i&&G.jsx("span",{"aria-label":"solved",className:"absolute right-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-black text-white shadow ring-2 ring-slate-900",children:"✓"})]})}return G.jsxs("div",{className:"relative",children:[G.jsxs("div",{className:`${l} flex flex-col items-center justify-center border-2 border-dashed border-white/30 bg-white/[0.07] text-white/80 backdrop-blur-md shadow-[0_20px_35px_rgba(0,0,0,0.45)]`,"aria-hidden":"true",children:[G.jsx("span",{className:a==="detail"?"text-xl font-black":"text-3xl font-black tracking-tight",children:r.numberLabel}),a==="carousel"&&G.jsx("span",{className:"mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/45",children:"3D Slot"})]}),i&&G.jsx("span",{"aria-label":"solved",className:"absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-black text-white shadow ring-2 ring-slate-900",children:"✓"})]})}function q_(r){return(r%_s+_s)%_s}function t2(r,e){let i=e-r;return i>_s/2?i-=_s:i<-_s/2&&(i+=_s),i}function n2({initialWorldId:r}){const e=ix(),i=ue.useMemo(()=>{if(!r)return 0;const N=ps.findIndex(U=>U.id===r);return N===-1?0:N},[r]),[a,l]=ue.useState(i),[u,f]=ue.useState(400),[m,h]=ue.useState(-8),[p,g]=ue.useState(null),[v,_]=ue.useState(null),[b,E]=ue.useState({solvedIds:[],unlockedIds:[...Eh]}),R=ue.useRef(null),S=ue.useRef(null),M=ue.useRef(0);ue.useEffect(()=>{let N=!1;return dE().then(U=>{N||(E(U.progress),U.status==="ok"&&g(U.user))}),()=>{N=!0}},[]);const C=ue.useCallback(async N=>{_(null);const U=await dx(N);U.status==="ok"?(g(U.user),E(U.progress)):_(U.message)},[]),I=ue.useCallback(async()=>{await hx(),g(null),E({solvedIds:[],unlockedIds:[...Eh]})},[]),O=ue.useMemo(()=>new Set(b.solvedIds),[b.solvedIds]),B=ue.useMemo(()=>new Set(b.unlockedIds),[b.unlockedIds]),L=q_(a),x=ps[L],D=B.has(x.id),V=O.has(x.id),z=ue.useCallback(N=>{l(U=>{const q=q_(U);return U+t2(q,N)})},[]),W=ue.useCallback(N=>{l(U=>U+N)},[]);ue.useEffect(()=>{const N=R.current;if(!N)return;const U=()=>{const $=N.clientWidth,fe=Math.max(210,Math.min(460,Math.round($*.36)));f(fe)};U();const q=new ResizeObserver(U);return q.observe(N),()=>q.disconnect()},[]),ue.useEffect(()=>{const N=U=>{U.key==="ArrowRight"?(U.preventDefault(),W(1)):U.key==="ArrowLeft"?(U.preventDefault(),W(-1)):U.key==="Enter"&&document.activeElement===document.body&&B.has(ps[L].id)&&e(`/ar-hunt/${ps[L].id}`)};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[L,e,W,B]),ue.useEffect(()=>{const N=R.current;if(!N)return;const U=q=>{const $=Math.abs(q.deltaX)>Math.abs(q.deltaY)?q.deltaX:q.deltaY;if(Math.abs($)<10)return;q.preventDefault();const fe=Date.now();fe-M.current<220||(M.current=fe,W($>0?1:-1))};return N.addEventListener("wheel",U,{passive:!1}),()=>N.removeEventListener("wheel",U)},[W]);const Q=N=>{S.current=N.clientX},Z=N=>{const U=R.current;if(!U)return;const q=U.getBoundingClientRect(),$=(N.clientY-q.top)/q.height*2-1;h(-8+$*-4)},re=N=>{const U=S.current;if(S.current=null,U===null)return;const q=N.clientX-U;q<-40?W(1):q>40&&W(-1)},ae=()=>{S.current=null,h(-8)};return G.jsxs("div",{ref:R,onPointerDown:Q,onPointerMove:Z,onPointerUp:re,onPointerLeave:ae,className:"relative flex min-h-screen w-full flex-col justify-between overflow-hidden select-none cursor-grab active:cursor-grabbing",style:{background:uy,touchAction:"pan-y"},children:[G.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.045] blur-3xl"}),G.jsxs("header",{className:"relative z-30 flex flex-wrap items-center justify-between gap-3 px-5 pt-4 sm:px-8",children:[G.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[G.jsx(Oa,{to:"/",className:"rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20",children:"← Site"}),p?G.jsxs("div",{className:"flex items-center gap-2 text-xs text-white/80",children:[p.picture&&G.jsx("img",{src:p.picture,alt:"",className:"h-6 w-6 rounded-full",referrerPolicy:"no-referrer"}),G.jsx("span",{className:"max-w-[140px] truncate font-medium text-white",children:p.displayName}),G.jsx("button",{type:"button",onClick:I,className:"text-white/50 hover:text-white hover:underline",children:"Sign out"})]}):G.jsx(px,{onCredential:C,size:"small"})]}),G.jsx("nav",{"aria-label":"Quick select world",className:"flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] p-1 backdrop-blur-md",children:ps.map((N,U)=>{const q=U===L,$=O.has(N.id);return B.has(N.id)?G.jsxs(Oa,{to:`/ar-hunt/${N.id}`,onMouseEnter:()=>z(U),"aria-label":`${N.title}${$?" (solved)":""}`,className:`inline-flex h-7 min-w-7 items-center justify-center gap-0.5 rounded-full px-2 text-xs font-bold transition ${q?"bg-white text-slate-950 shadow-sm":$?"bg-emerald-500/25 text-emerald-300 hover:bg-emerald-500/40":"text-white/80 hover:bg-white/15 hover:text-white"}`,children:[G.jsx("span",{children:N.numberLabel}),$&&G.jsx("span",{"aria-hidden":"true",className:"text-[10px]",children:"✓"})]},N.id):G.jsx("button",{type:"button",onClick:()=>z(U),"aria-label":`${N.title} (locked)`,className:`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-bold transition ${q?"bg-white/25 text-white":"text-white/35 hover:bg-white/10 hover:text-white/60"}`,children:N.numberLabel},N.id)})})]}),v&&G.jsx("p",{className:"relative z-30 mt-2 px-5 text-xs text-rose-300 sm:px-8",children:v}),G.jsxs("main",{className:"relative z-20 flex flex-1 items-center justify-center px-4",style:{perspective:"1300px"},children:[G.jsx("div",{className:"relative h-72 w-56 transition-transform duration-700 ease-out",style:{transformStyle:"preserve-3d",transform:`rotateX(${m}deg)`},children:ps.map((N,U)=>{const q=U*X_-a*X_,$=q*Math.PI/180,fe=(Math.cos($)+1)/2,F=U===L,ee=O.has(N.id),xe=B.has(N.id),J=xe?.26+fe*.74:.18+fe*.56,ye=.65+fe*.45,Ae=Math.round(fe*100),Oe=fe<.28?(.28-fe)*5:0;return G.jsx("div",{className:"absolute inset-0 flex items-center justify-center",style:{transformStyle:"preserve-3d",transform:`rotateY(${q}deg) translateZ(${u}px) rotateY(${-q}deg)`,transition:"transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",zIndex:Ae},children:G.jsx("button",{type:"button",onClick:()=>{F&&xe?e(`/ar-hunt/${N.id}`):F||z(U)},"aria-label":xe?F?`Enter ${N.title}`:`Rotate to ${N.title}`:`${N.title} (locked)`,className:"group flex flex-col items-center focus:outline-none",style:{transform:`scale(${ye})`,opacity:J,filter:Oe>0?`blur(${Oe.toFixed(2)}px)`:"none",transition:"transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, filter 420ms ease"},children:G.jsxs("span",{className:`flex flex-col items-center ${F&&xe&&!N.isFinal?"ar-hunt-active-bob":""}`,children:[G.jsx(pc,{world:N,locked:!xe,solved:ee,size:"carousel"}),G.jsx("span",{"aria-hidden":"true",className:"pointer-events-none mt-1 h-4 w-28 rounded-full bg-black/55 blur-md"}),G.jsxs("span",{className:`mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold tracking-wide shadow-md ${xe?F?"border-white/40 bg-white/15 text-white backdrop-blur-md":"border-white/15 bg-black/35 text-white/80":"border-white/10 bg-black/40 text-white/50"}`,children:[G.jsx("span",{children:N.title}),ee&&G.jsx("span",{"aria-label":"solved",className:"text-[11px] font-black text-emerald-400",children:"✓"}),!xe&&G.jsx("span",{className:"text-[10px] uppercase tracking-wider opacity-80",children:"Locked"})]})]})})},N.id)})}),G.jsx("button",{type:"button",onClick:()=>W(-1),"aria-label":"Rotate to previous world",className:"absolute top-1/2 left-4 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-base font-bold text-white shadow-lg backdrop-blur-md transition hover:bg-white/20 sm:left-8",children:"‹"}),G.jsx("button",{type:"button",onClick:()=>W(1),"aria-label":"Rotate to next world",className:"absolute top-1/2 right-4 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 p-3 text-base font-bold text-white shadow-lg backdrop-blur-md transition hover:bg-white/20 sm:right-8",children:"›"})]}),G.jsxs("footer",{className:"relative z-30 flex flex-col items-center gap-2 px-5 pb-6",children:[G.jsxs("div",{className:"flex w-full max-w-md items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.08] px-5 py-3.5 text-white shadow-xl backdrop-blur-lg",children:[G.jsxs("div",{className:"flex min-w-0 items-center gap-2.5",children:[G.jsx("span",{className:"inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white/15 px-1.5 text-xs font-extrabold text-white",children:x.numberLabel}),G.jsx("h2",{className:"truncate text-base font-extrabold tracking-tight",children:x.title}),V&&G.jsx("span",{className:"rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white",children:"✓ Solved"}),!D&&G.jsx("span",{className:"rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white/70",children:"Locked"})]}),D?G.jsx(Oa,{to:`/ar-hunt/${x.id}`,className:"shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-extrabold tracking-wide text-slate-950 shadow-md transition hover:scale-[1.03] hover:bg-white/90 active:scale-[0.98]",children:"Enter →"}):G.jsx("button",{type:"button",disabled:!0,className:"shrink-0 cursor-not-allowed rounded-xl bg-white/15 px-4 py-2 text-xs font-extrabold tracking-wide text-white/50",children:"Locked"})]}),G.jsx("p",{className:"text-[11px] font-medium tracking-wide text-white/45",children:"Scroll · Drag · Arrow Keys to rotate"})]})]})}function i2(r){return new Date(r).toLocaleTimeString([],{hour:"numeric",minute:"2-digit",second:"2-digit"})}function a2({world:r}){const[e,i]=ue.useState({status:"loading"}),[a,l]=ue.useState([]),[u,f]=ue.useState(!1),[m,h]=ue.useState(!1),[p,g]=ue.useState(""),[v,_]=ue.useState(!1),[b,E]=ue.useState(null),[R,S]=ue.useState(()=>Date.now()),[M,C]=ue.useState(null),[I,O]=ue.useState(null),B=ue.useCallback(async()=>{i({status:"loading"});const N=await Vd(r.id);i(N),N.status==="ok"?(l(N.guesses),f(N.hasMoreGuesses)):(l([]),f(!1))},[r.id]);ue.useEffect(()=>{let N=!1;return Vd(r.id).then(U=>{N||(i(U),U.status==="ok"&&(l(U.guesses),f(U.hasMoreGuesses)))}),()=>{N=!0}},[r.id]),ue.useEffect(()=>{if(b===null)return;const N=window.setInterval(()=>{const U=Date.now();S(U),U>=b&&E(null)},100);return()=>window.clearInterval(N)},[b]);const L=ue.useCallback(async N=>{O(null);const U=await dx(N);U.status==="ok"?await B():O(U.message)},[B]),x=ue.useCallback(async()=>{await hx(),l([]),f(!1),C(null),i({status:"unauthenticated",message:"Sign in with Google to view this puzzle."})},[]),D=ue.useCallback(async()=>{const N=a[a.length-1];if(!N||m)return;h(!0);const U=await Vd(r.id,{before:N.id});h(!1),U.status==="ok"&&(l(q=>[...q,...U.guesses]),f(U.hasMoreGuesses))},[a,m,r.id]),V=b===null?0:Math.max(0,b-R),z=V>0,W=Math.ceil(V/1e3),Q=N=>{if(N<=0){E(null);return}const U=Date.now();S(U),E(U+N)},Z=async N=>{N.preventDefault();const U=p.trim();if(!U||v||z||e.status!=="ok")return;_(!0);const q=await hE(U,r.id);if(C(q),_(!1),q.status==="unauthenticated"){i({status:"unauthenticated",message:q.message});return}if(q.status==="locked"){i({status:"locked",message:q.message,progress:q.progress});return}if(q.status==="cooldown"){Q(q.retryAfterMs);return}if(q.status==="correct"||q.status==="hint"||q.status==="incorrect"){if(q.guessEntry){const $=q.guessEntry;l(fe=>[$,...fe])}q.status==="correct"?(i($=>$.status==="ok"?{...$,solved:!0,progress:q.progress??$.progress}:$),g("")):q.status==="incorrect"&&g(""),Q(q.cooldownMs);return}q.status==="unconfigured"&&(g(""),Q(Th))},re=(()=>{if(!M)return"";switch(M.status){case"correct":return"text-emerald-400";case"hint":return"text-yellow-300";case"incorrect":case"error":case"locked":case"unauthenticated":return"text-rose-400";case"cooldown":case"unconfigured":return"text-white/60"}})(),ae=e.status==="ok"&&e.solved;return G.jsxs("div",{className:"min-h-screen w-full overflow-x-hidden text-white",style:{background:uy},children:[G.jsxs("header",{className:"mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 px-6 pt-6",children:[G.jsx(Oa,{to:"/ar-hunt",state:{focusWorldId:r.id},className:"text-xs font-semibold text-white/75 transition hover:text-white hover:underline",children:"← World Select"}),e.status==="ok"&&G.jsxs("div",{className:"flex items-center gap-2.5 text-xs text-white/75",children:[e.user.picture&&G.jsx("img",{src:e.user.picture,alt:"",className:"h-5 w-5 rounded-full",referrerPolicy:"no-referrer"}),G.jsx("span",{className:"max-w-[160px] truncate font-medium text-white",children:e.user.displayName}),G.jsx("button",{type:"button",onClick:x,className:"text-white/45 hover:text-white hover:underline",children:"Sign out"})]})]}),G.jsxs("main",{className:"mx-auto max-w-2xl px-6 pt-8 pb-20",children:[e.status==="loading"&&G.jsxs("p",{className:"py-12 text-center text-sm text-white/55",children:["Loading ",r.title,"..."]}),e.status==="unauthenticated"&&G.jsxs("div",{className:"py-10",children:[G.jsx("h1",{className:"text-2xl font-black tracking-tight",children:r.title}),G.jsx("p",{className:"mt-2 text-sm text-white/70",children:"Sign in with Google to view this puzzle and keep your guesses isolated to your account."}),G.jsx("div",{className:"mt-5",children:G.jsx(px,{onCredential:L})}),I&&G.jsx("p",{className:"mt-3 text-xs text-rose-400",children:I})]}),e.status==="locked"&&G.jsxs("div",{className:"py-10",children:[G.jsx("div",{className:"mb-5",children:G.jsx(pc,{world:r,locked:!0,size:"detail"})}),G.jsxs("h1",{className:"text-2xl font-black tracking-tight",children:[r.title," is Locked"]}),G.jsx("p",{className:"mt-2 text-sm text-white/65",children:e.message}),G.jsx(Oa,{to:"/ar-hunt",state:{focusWorldId:r.id},className:"mt-5 inline-block text-xs font-bold text-white/85 underline hover:text-white",children:"← Back to World Select"})]}),(e.status==="unconfigured"||e.status==="error")&&G.jsxs("div",{className:"py-10",children:[G.jsx("h1",{className:"text-2xl font-black tracking-tight",children:r.title}),G.jsx("p",{className:"mt-2 text-sm text-white/70",children:e.message})]}),e.status==="ok"&&G.jsxs(G.Fragment,{children:[G.jsxs("section",{children:[G.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4",children:[G.jsx("div",{children:G.jsxs("div",{className:"flex items-baseline gap-2.5",children:[G.jsx("h1",{className:"text-2xl font-black tracking-tight",children:r.title}),ae&&G.jsx("span",{className:"text-xs font-bold text-emerald-400",children:"✓ Solved"})]})}),r.isFinal?G.jsxs("div",{className:"flex flex-col items-center",children:[G.jsx(pc,{world:r,solved:ae,size:"detail"}),G.jsx("span",{className:"text-[11px] text-white/40",children:"Drag to spin"})]}):G.jsx(pc,{world:r,solved:ae,size:"detail"})]}),G.jsx("p",{className:"mt-6 text-[15px] leading-relaxed text-white/95",children:e.prompt}),e.guidelines.length>0&&G.jsx("ul",{className:"mt-4 list-disc space-y-1 pl-5 text-xs leading-relaxed text-white/60",children:e.guidelines.map((N,U)=>G.jsx("li",{children:N},U))}),e.essayParagraphs&&e.essayParagraphs.length>0&&G.jsx("div",{className:"mt-6 space-y-4 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/85",children:e.essayParagraphs.map((N,U)=>G.jsx("p",{children:N},U))})]}),G.jsxs("form",{onSubmit:Z,className:"mt-8 flex items-baseline gap-4 border-t border-white/15 pt-6",children:[G.jsx("label",{htmlFor:"ar-hunt-guess",className:"sr-only",children:"Your guess"}),G.jsx("input",{id:"ar-hunt-guess",type:"text",value:p,onChange:N=>g(N.target.value),placeholder:"Type your guess...",autoComplete:"off",disabled:v||z,className:"flex-1 border-b border-white/30 bg-transparent py-2 text-sm text-white placeholder:text-white/35 focus:border-white focus:outline-none disabled:opacity-50"}),G.jsx("button",{type:"submit",disabled:v||z||!p.trim(),className:"shrink-0 py-2 text-sm font-bold text-white transition hover:text-white/75 disabled:cursor-not-allowed disabled:text-white/30",children:v?"Checking...":z?`Wait ${W}s`:"Guess"})]}),G.jsx("div",{"aria-live":"polite",className:"mt-2 min-h-5 text-xs font-medium",children:M&&G.jsx("p",{className:re,children:M.message})}),G.jsxs("section",{className:"mt-6",children:[a.length===0?G.jsx("p",{className:"text-xs text-white/40",children:"No guesses yet."}):G.jsx("ul",{className:"divide-y divide-white/[0.08]",children:a.map(N=>{const U=N.status==="correct"?"text-emerald-400":N.status==="hint"?"text-yellow-300":"text-rose-400";return G.jsxs("li",{className:"flex items-baseline justify-between gap-4 py-2.5 text-sm",children:[G.jsxs("div",{className:"min-w-0",children:[G.jsx("span",{className:`font-semibold break-words ${U}`,children:N.guess}),N.status!=="incorrect"&&N.message&&G.jsx("span",{className:"ml-2 text-xs text-white/45",children:N.message})]}),G.jsx("time",{dateTime:new Date(N.timestamp).toISOString(),className:"shrink-0 text-xs tabular-nums text-white/40",children:i2(N.timestamp)})]},N.id)})}),u&&G.jsx("button",{type:"button",onClick:D,disabled:m,className:"mt-4 text-xs text-white/55 hover:text-white hover:underline disabled:opacity-40",children:m?"Loading...":"Load older guesses"})]})]})]})]})}function s2(){const{worldId:r}=XM(),i=Ms().state??null,a=fE(r);return a?G.jsx(a2,{world:a},a.id):G.jsx(n2,{initialWorldId:r??i?.focusWorldId})}function Y_(){return G.jsx(s2,{})}Xb.createRoot(document.getElementById("root")).render(G.jsx(Cb,{children:G.jsxs(rb,{children:[G.jsx(hs,{path:"/",element:G.jsx(ue.StrictMode,{children:G.jsx(jb,{})})}),G.jsx(hs,{path:"/cafe",element:G.jsx(Qb,{})}),G.jsx(hs,{path:"/blog",element:G.jsx(tE,{})}),G.jsx(hs,{path:"/whoami",element:G.jsx(iE,{})}),G.jsx(hs,{path:"/songs",element:G.jsx(lE,{})}),G.jsx(hs,{path:"/ar-hunt",element:G.jsx(Y_,{})}),G.jsx(hs,{path:"/ar-hunt/:worldId",element:G.jsx(Y_,{})})]})}));
