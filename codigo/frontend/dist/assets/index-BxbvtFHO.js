(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function eS(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Ph={exports:{}},yl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function UE(){if(Lv)return yl;Lv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return yl.Fragment=e,yl.jsx=i,yl.jsxs=i,yl}var Uv;function OE(){return Uv||(Uv=1,Ph.exports=UE()),Ph.exports}var E=OE(),zh={exports:{}},pe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ov;function PE(){if(Ov)return pe;Ov=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(L){return L===null||typeof L!="object"?null:(L=b&&L[b]||L["@@iterator"],typeof L=="function"?L:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function N(L,tt,St){this.props=L,this.context=tt,this.refs=S,this.updater=St||w}N.prototype.isReactComponent={},N.prototype.setState=function(L,tt){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,tt,"setState")},N.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function B(){}B.prototype=N.prototype;function U(L,tt,St){this.props=L,this.context=tt,this.refs=S,this.updater=St||w}var z=U.prototype=new B;z.constructor=U,y(z,N.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function M(){}var D={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function H(L,tt,St){var bt=St.ref;return{$$typeof:o,type:L,key:tt,ref:bt!==void 0?bt:null,props:St}}function V(L,tt){return H(L.type,tt,L.props)}function K(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function ct(L){var tt={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(St){return tt[St]})}var k=/\/+/g;function it(L,tt){return typeof L=="object"&&L!==null&&L.key!=null?ct(""+L.key):tt.toString(36)}function Y(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(M,M):(L.status="pending",L.then(function(tt){L.status==="pending"&&(L.status="fulfilled",L.value=tt)},function(tt){L.status==="pending"&&(L.status="rejected",L.reason=tt)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function q(L,tt,St,bt,Tt){var Et=typeof L;(Et==="undefined"||Et==="boolean")&&(L=null);var kt=!1;if(L===null)kt=!0;else switch(Et){case"bigint":case"string":case"number":kt=!0;break;case"object":switch(L.$$typeof){case o:case e:kt=!0;break;case x:return kt=L._init,q(kt(L._payload),tt,St,bt,Tt)}}if(kt)return Tt=Tt(L),kt=bt===""?"."+it(L,0):bt,O(Tt)?(St="",kt!=null&&(St=kt.replace(k,"$&/")+"/"),q(Tt,tt,St,"",function(le){return le})):Tt!=null&&(K(Tt)&&(Tt=V(Tt,St+(Tt.key==null||L&&L.key===Tt.key?"":(""+Tt.key).replace(k,"$&/")+"/")+kt)),tt.push(Tt)),1;kt=0;var yt=bt===""?".":bt+":";if(O(L))for(var wt=0;wt<L.length;wt++)bt=L[wt],Et=yt+it(bt,wt),kt+=q(bt,tt,St,Et,Tt);else if(wt=T(L),typeof wt=="function")for(L=wt.call(L),wt=0;!(bt=L.next()).done;)bt=bt.value,Et=yt+it(bt,wt++),kt+=q(bt,tt,St,Et,Tt);else if(Et==="object"){if(typeof L.then=="function")return q(Y(L),tt,St,bt,Tt);throw tt=String(L),Error("Objects are not valid as a React child (found: "+(tt==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":tt)+"). If you meant to render a collection of children, use an array instead.")}return kt}function dt(L,tt,St){if(L==null)return L;var bt=[],Tt=0;return q(L,bt,"","",function(Et){return tt.call(St,Et,Tt++)}),bt}function nt(L){if(L._status===-1){var tt=L._result,St=tt();St.then(function(bt){(L._status===0||L._status===-1)&&(L._status=1,L._result=bt,St.status===void 0&&(St.status="fulfilled",St.value=bt))},function(bt){(L._status===0||L._status===-1)&&(L._status=2,L._result=bt,St.status===void 0&&(St.status="rejected",St.reason=bt))}),L._status===-1&&(L._status=0,L._result=St)}if(L._status===1)return L._result.default;throw L._result}var F=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var tt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(tt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function mt(L){var tt=D.T,St={};St.types=tt!==null?tt.types:null,D.T=St;try{var bt=L(),Tt=D.S;Tt!==null&&Tt(St,bt),typeof bt=="object"&&bt!==null&&typeof bt.then=="function"&&bt.then(M,F)}catch(Et){F(Et)}finally{tt!==null&&St.types!==null&&(tt.types=St.types),D.T=tt}}function It(L){var tt=D.T;if(tt!==null){var St=tt.types;St===null?tt.types=[L]:St.indexOf(L)===-1&&St.push(L)}else mt(It.bind(null,L))}var $t={map:dt,forEach:function(L,tt,St){dt(L,function(){tt.apply(this,arguments)},St)},count:function(L){var tt=0;return dt(L,function(){tt++}),tt},toArray:function(L){return dt(L,function(tt){return tt})||[]},only:function(L){if(!K(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return pe.Activity=_,pe.Children=$t,pe.Component=N,pe.Fragment=i,pe.Profiler=l,pe.PureComponent=U,pe.StrictMode=s,pe.Suspense=m,pe.ViewTransition=v,pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=D,pe.__COMPILER_RUNTIME={__proto__:null,c:function(L){return D.H.useMemoCache(L)}},pe.addTransitionType=It,pe.cache=function(L){return function(){return L.apply(null,arguments)}},pe.cacheSignal=function(){return null},pe.cloneElement=function(L,tt,St){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var bt=y({},L.props),Tt=L.key;if(tt!=null)for(Et in tt.key!==void 0&&(Tt=""+tt.key),tt)!W.call(tt,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&tt.ref===void 0||(bt[Et]=tt[Et]);var Et=arguments.length-2;if(Et===1)bt.children=St;else if(1<Et){for(var kt=Array(Et),yt=0;yt<Et;yt++)kt[yt]=arguments[yt+2];bt.children=kt}return H(L.type,Tt,bt)},pe.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},pe.createElement=function(L,tt,St){var bt,Tt={},Et=null;if(tt!=null)for(bt in tt.key!==void 0&&(Et=""+tt.key),tt)W.call(tt,bt)&&bt!=="key"&&bt!=="__self"&&bt!=="__source"&&(Tt[bt]=tt[bt]);var kt=arguments.length-2;if(kt===1)Tt.children=St;else if(1<kt){for(var yt=Array(kt),wt=0;wt<kt;wt++)yt[wt]=arguments[wt+2];Tt.children=yt}if(L&&L.defaultProps)for(bt in kt=L.defaultProps,kt)Tt[bt]===void 0&&(Tt[bt]=kt[bt]);return H(L,Et,Tt)},pe.createRef=function(){return{current:null}},pe.forwardRef=function(L){return{$$typeof:h,render:L}},pe.isValidElement=K,pe.lazy=function(L){return{$$typeof:x,_payload:{_status:-1,_result:L},_init:nt}},pe.memo=function(L,tt){return{$$typeof:p,type:L,compare:tt===void 0?null:tt}},pe.startTransition=mt,pe.unstable_useCacheRefresh=function(){return D.H.useCacheRefresh()},pe.use=function(L){return D.H.use(L)},pe.useActionState=function(L,tt,St){return D.H.useActionState(L,tt,St)},pe.useCallback=function(L,tt){return D.H.useCallback(L,tt)},pe.useContext=function(L){return D.H.useContext(L)},pe.useDebugValue=function(){},pe.useDeferredValue=function(L,tt){return D.H.useDeferredValue(L,tt)},pe.useEffect=function(L,tt){return D.H.useEffect(L,tt)},pe.useEffectEvent=function(L){return D.H.useEffectEvent(L)},pe.useId=function(){return D.H.useId()},pe.useImperativeHandle=function(L,tt,St){return D.H.useImperativeHandle(L,tt,St)},pe.useInsertionEffect=function(L,tt){return D.H.useInsertionEffect(L,tt)},pe.useLayoutEffect=function(L,tt){return D.H.useLayoutEffect(L,tt)},pe.useMemo=function(L,tt){return D.H.useMemo(L,tt)},pe.useOptimistic=function(L,tt){return D.H.useOptimistic(L,tt)},pe.useReducer=function(L,tt,St){return D.H.useReducer(L,tt,St)},pe.useRef=function(L){return D.H.useRef(L)},pe.useState=function(L){return D.H.useState(L)},pe.useSyncExternalStore=function(L,tt,St){return D.H.useSyncExternalStore(L,tt,St)},pe.useTransition=function(){return D.H.useTransition()},pe.version="19.3.1",pe}var Pv;function dm(){return Pv||(Pv=1,zh.exports=PE()),zh.exports}var Ye=dm();const zE=eS(Ye);var Ih={exports:{}},Ml={},Bh={exports:{}},Fh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function IE(){return zv||(zv=1,(function(o){function e(Y,q){var dt=Y.length;Y.push(q);t:for(;0<dt;){var nt=dt-1>>>1,F=Y[nt];if(0<l(F,q))Y[nt]=q,Y[dt]=F,dt=nt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var q=Y[0],dt=Y.pop();if(dt!==q){Y[0]=dt;t:for(var nt=0,F=Y.length,mt=F>>>1;nt<mt;){var It=2*(nt+1)-1,$t=Y[It],L=It+1,tt=Y[L];if(0>l($t,dt))L<F&&0>l(tt,$t)?(Y[nt]=tt,Y[L]=dt,nt=L):(Y[nt]=$t,Y[It]=dt,nt=It);else if(L<F&&0>l(tt,dt))Y[nt]=tt,Y[L]=dt,nt=L;else break t}}return q}function l(Y,q){var dt=Y.sortIndex-q.sortIndex;return dt!==0?dt:Y.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],x=1,_=null,v=3,b=!1,T=!1,w=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function U(Y){for(var q=i(p);q!==null;){if(q.callback===null)s(p);else if(q.startTime<=Y)s(p),q.sortIndex=q.expirationTime,e(m,q);else break;q=i(p)}}function z(Y){if(w=!1,U(Y),!T)if(i(m)!==null)T=!0,O||(O=!0,K());else{var q=i(p);q!==null&&it(z,q.startTime-Y)}}var O=!1,M=-1,D=5,W=-1;function H(){return y?!0:!(o.unstable_now()-W<D)}function V(){if(y=!1,O){var Y=o.unstable_now();W=Y;var q=!0;try{t:{T=!1,w&&(w=!1,N(M),M=-1),b=!0;var dt=v;try{e:{for(U(Y),_=i(m);_!==null&&!(_.expirationTime>Y&&H());){var nt=_.callback;if(typeof nt=="function"){_.callback=null,v=_.priorityLevel;var F=nt(_.expirationTime<=Y);if(Y=o.unstable_now(),typeof F=="function"){_.callback=F,U(Y),q=!0;break e}_===i(m)&&s(m),U(Y)}else s(m);_=i(m)}if(_!==null)q=!0;else{var mt=i(p);mt!==null&&it(z,mt.startTime-Y),q=!1}}break t}finally{_=null,v=dt,b=!1}q=void 0}}finally{q?K():O=!1}}}var K;if(typeof B=="function")K=function(){B(V)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,k=ct.port2;ct.port1.onmessage=V,K=function(){k.postMessage(null)}}else K=function(){S(V,0)};function it(Y,q){M=S(function(){Y(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(Y){switch(v){case 1:case 2:case 3:var q=3;break;default:q=v}var dt=v;v=q;try{return Y()}finally{v=dt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,q){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var dt=v;v=Y;try{return q()}finally{v=dt}},o.unstable_scheduleCallback=function(Y,q,dt){var nt=o.unstable_now();switch(typeof dt=="object"&&dt!==null?(dt=dt.delay,dt=typeof dt=="number"&&0<dt?nt+dt:nt):dt=nt,Y){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=dt+F,Y={id:x++,callback:q,priorityLevel:Y,startTime:dt,expirationTime:F,sortIndex:-1},dt>nt?(Y.sortIndex=dt,e(p,Y),i(m)===null&&Y===i(p)&&(w?(N(M),M=-1):w=!0,it(z,dt-nt))):(Y.sortIndex=F,e(m,Y),T||b||(T=!0,O||(O=!0,K()))),Y},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(Y){var q=v;return function(){var dt=v;v=q;try{return Y.apply(this,arguments)}finally{v=dt}}}})(Fh)),Fh}var Iv;function BE(){return Iv||(Iv=1,Bh.exports=IE()),Bh.exports}var Hh={exports:{}},kn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bv;function FE(){if(Bv)return kn;Bv=1;var o=dm();function e(x){var _="https://react.dev/errors/"+x;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+x+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(x,_,v){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:x,containerInfo:_,implementation:v}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(x,_){if(x==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return kn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,kn.browser=function(x){return{$$typeof:u,_reason:x}},kn.createPortal=function(x,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(x,_,null,v)},kn.flushSync=function(x){var _=m.T,v=s.p;try{if(m.T=null,s.p=2,x)return x()}finally{m.T=_,s.p=v,s.d.f()}},kn.preconnect=function(x,_){typeof x=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(x,_))},kn.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},kn.preinit=function(x,_){if(typeof x=="string"&&_&&typeof _.as=="string"){var v=_.as,b=p(v,_.crossOrigin),T=typeof _.integrity=="string"?_.integrity:void 0,w=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(x,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:w}):v==="script"&&s.d.X(x,{crossOrigin:b,integrity:T,fetchPriority:w,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},kn.preinitModule=function(x,_){if(typeof x=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=p(_.as,_.crossOrigin);s.d.M(x,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(x)},kn.preload=function(x,_){if(typeof x=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,b=p(v,_.crossOrigin);s.d.L(x,v,{crossOrigin:b,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},kn.preloadModule=function(x,_){if(typeof x=="string")if(_){var v=p(_.as,_.crossOrigin);s.d.m(x,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(x)},kn.requestFormReset=function(x){s.d.r(x)},kn.unstable_batchedUpdates=function(x,_){return x(_)},kn.useFormState=function(x,_,v){return m.H.useFormState(x,_,v)},kn.useFormStatus=function(){return m.H.useHostTransitionStatus()},kn.version="19.3.1",kn}var Fv;function HE(){if(Fv)return Hh.exports;Fv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Hh.exports=FE(),Hh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hv;function GE(){if(Hv)return Ml;Hv=1;var o=BE(),e=dm(),i=HE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===r)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var g=!1,R=c.child;R;){if(R===a){g=!0,a=c,r=f;break}if(R===r){g=!0,r=c,a=f;break}R=R.sibling}if(!g){for(R=f.child;R;){if(R===a){g=!0,a=f,r=c;break}if(R===r){g=!0,r=f,a=c;break}R=R.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function x(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=x(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=v(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,N=null;function B(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function U(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(S=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var M=Object.assign,D=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),k=Symbol.for("react.consumer"),it=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),dt=Symbol.for("react.suspense_list"),nt=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),mt=Symbol.for("react.activity"),It=Symbol.for("react.legacy_hidden"),$t=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),tt=Symbol.for("react.recoverable"),St=Symbol.iterator;function bt(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Et(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ct:return"Profiler";case K:return"StrictMode";case q:return"Suspense";case dt:return"SuspenseList";case mt:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case H:return"Portal";case it:return t.displayName||"Context";case k:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case nt:return n=t.displayName||null,n!==null?n:Et(t.type)||"Memo";case F:n=t._payload,t=t._init;try{return Et(t(n))}catch{}}return null}var kt=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},Jt=[],se=-1;function ce(t){return{current:t}}function ue(t){0>se||(t.current=Jt[se],Jt[se]=null,se--)}function ne(t,n){se++,Jt[se]=t.current,t.current=n}var ze=ce(null),Je=ce(null),sn=ce(null),Pn=ce(null);function zn(t,n){switch(ne(sn,n),ne(Je,t),ne(ze,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?G_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=G_(n),t=V_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ue(ze),ne(ze,t)}function Z(){ue(ze),ue(Je),ue(sn)}function jn(t){var n=t.memoizedState;n!==null&&(Kr._currentValue=n.memoizedState,ne(Pn,t)),n=ze.current;var a=V_(n,t.type);n!==a&&(ne(Je,t),ne(ze,a))}function Ve(t){Je.current===t&&(ue(ze),ue(Je)),Pn.current===t&&(ue(Pn),Kr._currentValue=le)}var Ze,Ft;function Ke(t){if(Ze===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ze=n&&n[1]||"",Ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ze+t+Ft}var ee=!1;function fe(t,n){if(!t||ee)return"";ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Gt){var Q=Gt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Gt){Q=Gt}xt=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(Gt){Q=Gt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Gt){if(Gt&&Q&&typeof Gt.stack=="string")return[Gt.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),g=f[0],R=f[1];if(g&&R){var I=g.split(`
`),$=R.split(`
`);for(c=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(r===I.length||c===$.length)for(r=I.length-1,c=$.length-1;1<=r&&0<=c&&I[r]!==$[c];)c--;for(;1<=r&&0<=c;r--,c--)if(I[r]!==$[c]){if(r!==1||c!==1)do if(r--,c--,0>c||I[r]!==$[c]){var ut=`
`+I[r].replace(" at new "," at ");return t.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",t.displayName)),ut}while(1<=r&&0<=c);break}}}finally{ee=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ke(a):""}function P(t,n){switch(t.tag){case 26:case 27:case 5:return Ke(t.type);case 16:return Ke("Lazy");case 13:return t.child!==n&&n!==null?Ke("Suspense Fallback"):Ke("Suspense");case 19:return Ke("SuspenseList");case 0:case 15:return fe(t.type,!1);case 11:return fe(t.type.render,!1);case 1:return fe(t.type,!0);case 31:return Ke("Activity");case 30:return Ke("ViewTransition");default:return""}}function A(t){try{var n="",a=null;do n+=P(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var st=Object.prototype.hasOwnProperty,Rt=o.unstable_scheduleCallback,Mt=o.unstable_cancelCallback,Lt=o.unstable_shouldYield,zt=o.unstable_requestPaint,ht=o.unstable_now,_t=o.unstable_getCurrentPriorityLevel,Ut=o.unstable_ImmediatePriority,G=o.unstable_UserBlockingPriority,gt=o.unstable_NormalPriority,pt=o.unstable_LowPriority,Ot=o.unstable_IdlePriority,Ct=o.log,Pt=o.unstable_setDisableYieldValue,Qt=null,ie=null;function At(t){if(typeof Ct=="function"&&Pt(t),ie&&typeof ie.setStrictMode=="function")try{ie.setStrictMode(Qt,t)}catch{}}var Wt=Math.clz32?Math.clz32:Ie,ge=Math.log,Vt=Math.LN2;function Ie(t){return t>>>=0,t===0?32:31-(ge(t)/Vt|0)|0}var on=256,di=262144,Ls=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function cr(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?c=Bi(r):(g&=R,g!==0?c=Bi(g):a||(a=R&~t,a!==0&&(c=Bi(a))))):(R=r&~f,R!==0?c=Bi(R):g!==0?c=Bi(g):a||(a=r&~t,a!==0&&(c=Bi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Xa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Co(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Wt(a),c=1<<r;n|=t[r],a&=~c}return n}function xa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ur(){var t=Ls;return Ls<<=1,(Ls&62914560)===0&&(Ls=4194304),t}function fr(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ja(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function dr(t,n,a,r,c,f){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,I=t.expirationTimes,$=t.hiddenUpdates;for(a=g&~a;0<a;){var ut=31-Wt(a),xt=1<<ut;R[ut]=0,I[ut]=-1;var Q=$[ut];if(Q!==null)for($[ut]=null,ut=0;ut<Q.length;ut++){var lt=Q[ut];lt!==null&&(lt.lane&=-536870913)}a&=~xt}r!==0&&wo(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(g&~n))}function wo(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Wt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Do(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Wt(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Wa(t,n){var a=n&-n;return a=(a&42)!==0?1:No(a),(a&(t.suspendedLanes|n))!==0?0:a}function No(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function hr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Lo(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:Tv(t.type))}function kl(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var Fi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Fi,In="__reactProps$"+Fi,C="__reactContainer$"+Fi,X="__reactEvents$"+Fi,ft="__reactListeners$"+Fi,rt="__reactHandles$"+Fi,ot="__reactResources$"+Fi,Dt="__reactMarker$"+Fi,jt="__reactLoad$"+Fi;function Nt(t){delete t[Mn],delete t[In],delete t[ft],delete t[rt]}function Ht(t){var n;if(n=t[Mn])return n;for(var a=t.parentNode;a;){if(n=a[C]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=sv(t);t!==null;){if(a=t[Mn])return a;t=sv(t)}return n}t=a,a=t.parentNode}return null}function Yt(t){if(t=t[Mn]||t[C]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function re(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function _e(t){var n=t[ot];return n||(n=t[ot]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Bt(t){t[Dt]=!0}function Ee(t){t[jt]=void 0}var ln=new Set,ke={};function Ne(t,n){cn(t,n),cn(t+"Capture",n)}function cn(t,n){for(ke[t]=n,t=0;t<n.length;t++)ln.add(n[t])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Ue={};function Sa(t){return st.call(Ue,t)?!0:st.call(Rn,t)?!1:Zt.test(t)?Ue[t]=!0:(Rn[t]=!0,!1)}var de=!1;function Us(){var t=de;return de=!1,t}function hi(t,n,a){if(Sa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ti(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ve(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Be(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ii(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function nn(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,f.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function dn(t){if(!t._valueTracker){var n=ii(t)?"checked":"value";t._valueTracker=nn(t,n,""+t[n])}}function Ai(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=ii(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Xl=/[\n"\\]/g;function Ri(t){return t.replace(Xl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function df(t,n,a,r,c,f,g,R){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Be(n)):t.value!==""+Be(n)&&(t.value=""+Be(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?hf(t,Be(t.value)):hf(t,Be(n)):a!=null?hf(t,Be(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Be(R):t.removeAttribute("name")}function Dm(t,n,a,r,c,f,g,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){dn(t);return}a=a!=null?""+Be(a):"",n=n!=null?""+Be(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=R?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),dn(t)}function hf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function pr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Be(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Nm(t,n,a){if(n!=null&&(n=""+Be(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Be(a):""}function Lm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(kt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Be(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),dn(t)}function mr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ey=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Um(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||ey.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Om(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",de=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Um(t,c,r),de=!0)}else for(var f in n)n.hasOwnProperty(f)&&Um(t,f,n[f])}function pf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ny=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jl(t){return iy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ta(){}var mf=null;function gf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gr=null,_r=null;function Pm(t){var n=Yt(t);if(n&&(t=n.stateNode)){var a=t[In]||null;t:switch(t=n.stateNode,n.type){case"input":if(df(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ri(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[In]||null;if(!c)throw Error(s(90));df(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Ai(r)}break t;case"textarea":Nm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&pr(t,!!a.multiple,n,!1)}}}var _f=!1;function zm(t,n,a){if(_f)return t(n,a);_f=!0;try{var r=t(n);return r}finally{if(_f=!1,(gr!==null||_r!==null)&&(jc(),gr&&(n=gr,t=_r,_r=gr=null,Pm(n),t)))for(n=0;n<t.length;n++)Pm(t[n])}}function Uo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[In]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vf=!1;if(ya)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){vf=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{vf=!1}var qa=null,xf=null,Wl=null;function Im(){if(Wl)return Wl;var t,n=xf,a=n.length,r,c="value"in qa?qa.value:qa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===c[f-r];r++);return Wl=c.slice(t,1<r?1-r:void 0)}function ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Yl(){return!0}function Bm(){return!1}function Kn(t){function n(a,r,c,f,g){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=g,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Yl:Bm,this.isPropagationStopped=Bm,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Yl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Yl)},persist:function(){},isPersistent:Yl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=Kn(Ya),Po=M({},Ya,{view:0,detail:0}),ay=Kn(Po),Sf,yf,zo,Kl=M({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(Sf=t.screenX-zo.screenX,yf=t.screenY-zo.screenY):yf=Sf=0,zo=t),Sf)},movementY:function(t){return"movementY"in t?t.movementY:yf}}),Fm=Kn(Kl),sy=M({},Kl,{dataTransfer:0}),ry=Kn(sy),oy=M({},Po,{relatedTarget:0}),Mf=Kn(oy),ly=M({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),cy=Kn(ly),uy=M({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),fy=Kn(uy),dy=M({},Ya,{data:0}),Hm=Kn(dy),hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},py={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},my={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=my[t])?!!n[t]:!1}function Ef(){return gy}var _y=M({},Po,{key:function(t){if(t.key){var n=hy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?py[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ef,charCode:function(t){return t.type==="keypress"?ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vy=Kn(_y),xy=M({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gm=Kn(xy),Sy=M({},Ya,{submitter:0}),yy=Kn(Sy),My=M({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ef}),Ey=Kn(My),by=M({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ty=Kn(by),Ay=M({},Kl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ry=Kn(Ay),Cy=M({},Ya,{newState:0,oldState:0,source:0}),wy=Kn(Cy),Dy=[9,13,27,32],bf=ya&&"CompositionEvent"in window,Io=null;ya&&"documentMode"in document&&(Io=document.documentMode);var Ny=ya&&"TextEvent"in window&&!Io,Vm=ya&&(!bf||Io&&8<Io&&11>=Io),km=" ",Xm=!1;function jm(t,n){switch(t){case"keyup":return Dy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vr=!1;function Ly(t,n){switch(t){case"compositionend":return Wm(n);case"keypress":return n.which!==32?null:(Xm=!0,km);case"textInput":return t=n.data,t===km&&Xm?null:t;default:return null}}function Uy(t,n){if(vr)return t==="compositionend"||!bf&&jm(t,n)?(t=Im(),Wl=xf=qa=null,vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vm&&n.locale!=="ko"?null:n.data;default:return null}}var Oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Oy[t.type]:n==="textarea"}function Ym(t,n,a,r){gr?_r?_r.push(r):_r=[r]:gr=r,n=Qc(n,"onChange"),0<n.length&&(a=new Zl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Bo=null,Fo=null;function Py(t){P_(t,0)}function Ql(t){var n=re(t);if(Ai(n))return t}function Zm(t,n){if(t==="change")return n}var Km=!1;if(ya){var Tf;if(ya){var Af="oninput"in document;if(!Af){var Qm=document.createElement("div");Qm.setAttribute("oninput","return;"),Af=typeof Qm.oninput=="function"}Tf=Af}else Tf=!1;Km=Tf&&(!document.documentMode||9<document.documentMode)}function Jm(){Bo&&(Bo.detachEvent("onpropertychange",$m),Fo=Bo=null)}function $m(t){if(t.propertyName==="value"&&Ql(Fo)){var n=[];Ym(n,Fo,t,gf(t)),zm(Py,n)}}function zy(t,n,a){t==="focusin"?(Jm(),Bo=n,Fo=a,Bo.attachEvent("onpropertychange",$m)):t==="focusout"&&Jm()}function Iy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ql(Fo)}function By(t,n){if(t==="click")return Ql(n)}function Fy(t,n){if(t==="input"||t==="change")return Ql(n)}function Hy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var pi=typeof Object.is=="function"?Object.is:Hy;function Ho(t,n){if(pi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!st.call(n,c)||!pi(t[c],n[c]))return!1}return!0}function Rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function t0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function e0(t,n){var a=t0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=t0(a)}}function n0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?n0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function i0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Rf(t.document)}return n}function Cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Gy=ya&&"documentMode"in document&&11>=document.documentMode,xr=null,wf=null,Go=null,Df=!1;function a0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Df||xr==null||xr!==Rf(r)||(r=xr,"selectionStart"in r&&Cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Go&&Ho(Go,r)||(Go=r,r=Qc(wf,"onSelect"),0<r.length&&(n=new Zl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=xr)))}function Os(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Sr={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},Nf={},s0={};ya&&(s0=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function Ps(t){if(Nf[t])return Nf[t];if(!Sr[t])return t;var n=Sr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in s0)return Nf[t]=n[a];return t}var r0=Ps("animationend"),o0=Ps("animationiteration"),l0=Ps("animationstart"),Vy=Ps("transitionrun"),ky=Ps("transitionstart"),Xy=Ps("transitioncancel"),c0=Ps("transitionend"),u0=new Map,Lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Lf.push("scrollEnd");function Hi(t,n){u0.set(t,n),Ne(n,[t])}var jy=0;function Ma(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Xi.identifierPrefix;var a=jy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function f0(t){if(t==null||typeof t=="string")return t;var n=null,a=Hr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Ea(t,n){return t=f0(t),n=f0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Jl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ci=[],yr=0,Uf=0;function $l(){for(var t=yr,n=Uf=yr=0;n<t;){var a=Ci[n];Ci[n++]=null;var r=Ci[n];Ci[n++]=null;var c=Ci[n];Ci[n++]=null;var f=Ci[n];if(Ci[n++]=null,r!==null&&c!==null){var g=r.pending;g===null?c.next=c:(c.next=g.next,g.next=c),r.pending=c}f!==0&&d0(a,c,f)}}function tc(t,n,a,r){Ci[yr++]=t,Ci[yr++]=n,Ci[yr++]=a,Ci[yr++]=r,Uf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Of(t,n,a,r){return tc(t,n,a,r),ec(t)}function zs(t,n){return tc(t,null,null,n),ec(t)}function d0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Wt(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function ec(t){if(50<cl)throw cl=0,Xc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Mr={};function Wy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(t,n,a,r){return new Wy(t,n,a,r)}function Pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ba(t,n){var a=t.alternate;return a===null?(a=ai(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function h0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function nc(t,n,a,r,c,f){var g=0;if(r=t,typeof r=="function")Pf(r)&&(g=1);else if(typeof r=="string")g=SE(t,a,ze.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case mt:return t=ai(31,a,n,c),t.elementType=mt,t.lanes=f,t;case V:return Is(a.children,c,f,n);case K:g=8,c|=24;break;case ct:return t=ai(12,a,n,c|2),t.elementType=ct,t.lanes=f,t;case q:return t=ai(13,a,n,c),t.elementType=q,t.lanes=f,t;case dt:return t=ai(19,a,n,c),t.elementType=dt,t.lanes=f,t;case It:case L:return t=c|32,t=ai(30,a,n,t),t.elementType=L,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case it:g=10;break t;case k:g=9;break t;case Y:g=11;break t;case nt:g=14;break t;case F:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ai(g,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Is(t,n,a,r){return t=ai(7,t,r,n),t.lanes=a,t}function zf(t,n,a){return t=ai(6,t,null,n),t.lanes=a,t}function p0(t){var n=ai(18,null,null,0);return n.stateNode=t,n}function If(t,n,a){return n=ai(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var m0=new WeakMap;function wi(t,n){if(typeof t=="object"&&t!==null){var a=m0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:A(n)},m0.set(t,n),n)}return{value:t,source:n,stack:A(n)}}var Er=[],br=0,ic=null,Vo=0,Di=[],Ni=0,Za=null,ea=1,na="";function Ta(t,n){Er[br++]=Vo,Er[br++]=ic,ic=t,Vo=n}function g0(t,n,a){Di[Ni++]=ea,Di[Ni++]=na,Di[Ni++]=Za,Za=t;var r=ea;t=na;var c=32-Wt(r)-1;r&=~(1<<c),a+=1;var f=32-Wt(n)+c;if(30<f){var g=c-c%5;f=(r&(1<<g)-1).toString(32),r>>=g,c-=g,ea=1<<32-Wt(n)+c|a<<c|r,na=f+t}else ea=1<<f|a<<c|r,na=t}function ac(t){t.return!==null&&(Ta(t,1),g0(t,1,0))}function Bf(t){for(;t===ic;)ic=Er[--br],Er[br]=null,Vo=Er[--br],Er[br]=null;for(;t===Za;)Za=Di[--Ni],Di[Ni]=null,na=Di[--Ni],Di[Ni]=null,ea=Di[--Ni],Di[Ni]=null}function _0(t,n){Di[Ni++]=ea,Di[Ni++]=na,Di[Ni++]=Za,ea=n.id,na=n.overflow,Za=t}var Cn=null,tn=null,be=!1,Ka=null,Li=!1,Ff=Error(s(519));function Qa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(wi(n,t)),Ff}function v0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Mn]=t,n[In]=r,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<fl.length;a++)Ae(fl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),Dm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),Lm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||F_(n.textContent,a)?(r.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),r.onScroll!=null&&Ae("scroll",n),r.onScrollEnd!=null&&Ae("scrollend",n),r.onClick!=null&&(n.onclick=ta),n=!0):n=!1,n||Qa(t,!0)}function sc(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:Cn=Cn.return}}function Tr(t){if(t!==Cn)return!1;if(!be)return sc(t),be=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||mh(t.type,t.memoizedProps)),a=!a),a&&tn&&Qa(t),sc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=av(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=av(t)}else n===27?(n=tn,hs(t.type)?(t=bh,bh=null,tn=t):tn=n):tn=Cn?Oi(t.stateNode.nextSibling):null;return!0}function Bs(){tn=Cn=null,be=!1}function Hf(){var t=Ka;return t!==null&&(oi===null?oi=t:oi.push.apply(oi,t),Ka=null),t}function ko(t){Ka===null?Ka=[t]:Ka.push(t)}var Gf=ce(null),Fs=null,Aa=null;function Ja(t,n,a){ne(Gf,n._currentValue),n._currentValue=a}function Ra(t){t._currentValue=Gf.current,ue(Gf)}function rc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Vf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var g=c.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=c;for(var I=0;I<n.length;I++)if(R.context===n[I]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),rc(f.return,a,t),r||(g=null);break t}f=R.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(s(341));g.lanes|=a,f=g.alternate,f!==null&&(f.lanes|=a),rc(g,a,t),g=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,g=c.alternate,g!==null&&(g.lanes|=a),rc(c.return,a,t),g=c.child,g=g!==null?g.sibling:null):g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function Hs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var R=c.type;pi(c.pendingProps.value,g.value)||(t!==null?t.push(R):t=[R])}}else if(c===Pn.current){if(g=c.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Kr):t=[Kr])}c=c.return}return t!==null&&Vf(n,t,a,r),n.flags|=262144,t!==null}function oc(t){for(t=t.firstContext;t!==null;){if(!pi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Gs(t){Fs=t,Aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Bn(t){return x0(Fs,t)}function lc(t,n){return Fs===null&&Gs(t),x0(t,n)}function x0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Aa===null){if(t===null)throw Error(s(308));Aa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Aa=Aa.next=n;return a}var qy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Yy=o.unstable_scheduleCallback,Zy=o.unstable_NormalPriority,_n={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kf(){return{controller:new qy,data:new Map,refCount:0}}function Xo(t){t.refCount--,t.refCount===0&&Yy(Zy,function(){t.controller.abort()})}function S0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var jo=null;function Ky(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Xf=0,Vs=0,Ar=null;function Qy(t,n){if(Wo===null){var a=Wo=[];Xf=0,Vs=rh(),Ar={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Xf++,n.then(y0,y0),n}function y0(){if(--Xf===0&&(jo=null,Wo!==null)){Ar!==null&&(Ar.status="fulfilled");var t=Wo;Wo=null,Vs=0,Ar=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Jy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var M0=yt.S;yt.S=function(t,n){if(p_=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Qy(t,n),jo!==null)for(var a=Xr;a!==null;)S0(a,jo),a=a.next;if(a=t.types,a!==null){for(var r=Xr;r!==null;)S0(r,a),r=r.next;if(Vs!==0){r=jo,r===null&&(r=jo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}M0!==null&&M0(t,n)};var ks=ce(null);function jf(){var t=ks.current;return t!==null?t:$e.pooledCache}function cc(t,n){n===null?ne(ks,ks.current):ne(ks,n.pool)}function E0(){var t=jf();return t===null?null:{parent:_n._currentValue,pool:t}}var Rr=Error(s(460)),Wf=Error(s(474)),uc=Error(s(542)),fc={then:function(){}};function b0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function T0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ta,ta),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,R0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ta,ta);else{if(t=$e,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,R0(t),t}throw js=n,Rr}}function Xs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(js=a,Rr):a}}var js=null;function A0(){if(js===null)throw Error(s(459));var t=js;return js=null,t}function R0(t){if(t===Rr||t===uc)throw Error(s(483))}var Cr=null,qo=0;function dc(t){var n=qo;return qo+=1,Cr===null&&(Cr=[]),T0(Cr,t,n)}function $a(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function hc(t,n){throw n.$$typeof===D?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function C0(t){function n(J,j){if(t){var at=J.deletions;at===null?(J.deletions=[j],J.flags|=16):at.push(j)}}function a(J,j){if(!t)return null;for(;j!==null;)n(J,j),j=j.sibling;return null}function r(J){for(var j=new Map;J!==null;)J.key===null?j.set(J.index,J):j.set(J.key,J),J=J.sibling;return j}function c(J,j){return J=ba(J,j),J.index=0,J.sibling=null,J}function f(J,j,at){return J.index=at,t?(at=J.alternate,at!==null?(at=at.index,at<j?(J.flags|=2,j):at):(J.flags|=134217730,j)):(J.flags|=1048576,j)}function g(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function R(J,j,at,vt){return j===null||j.tag!==6?(j=zf(at,J.mode,vt),j.return=J,j):(j=c(j,at),j.return=J,j)}function I(J,j,at,vt){var qt=at.type;return qt===V?(J=ut(J,j,at.props.children,vt,at.key),$a(J,at),J):j!==null&&(j.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===F&&Xs(qt)===j.type)?(j=c(j,at.props),$a(j,at),j.return=J,j):(j=nc(at.type,at.key,at.props,null,J.mode,vt),$a(j,at),j.return=J,j)}function $(J,j,at,vt){return j===null||j.tag!==4||j.stateNode.containerInfo!==at.containerInfo||j.stateNode.implementation!==at.implementation?(j=If(at,J.mode,vt),j.return=J,j):(j=c(j,at.children||[]),j.return=J,j)}function ut(J,j,at,vt,qt){return j===null||j.tag!==7?(j=Is(at,J.mode,vt,qt),j.return=J,j):(j=c(j,at),j.return=J,j)}function xt(J,j,at){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=zf(""+j,J.mode,at),j.return=J,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case W:return at=nc(j.type,j.key,j.props,null,J.mode,at),$a(at,j),at.return=J,at;case H:return j=If(j,J.mode,at),j.return=J,j;case F:return j=Xs(j),xt(J,j,at)}if(kt(j)||bt(j))return j=Is(j,J.mode,at,null),j.return=J,j;if(typeof j.then=="function")return xt(J,dc(j),at);if(j.$$typeof===it)return xt(J,lc(J,j),at);hc(J,j)}return null}function Q(J,j,at,vt){var qt=j!==null?j.key:null;if(typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint")return qt!==null?null:R(J,j,""+at,vt);if(typeof at=="object"&&at!==null){switch(at.$$typeof){case W:return at.key===qt?I(J,j,at,vt):null;case H:return at.key===qt?$(J,j,at,vt):null;case F:return at=Xs(at),Q(J,j,at,vt)}if(kt(at)||bt(at))return qt!==null?null:ut(J,j,at,vt,null);if(typeof at.then=="function")return Q(J,j,dc(at),vt);if(at.$$typeof===it)return Q(J,j,lc(J,at),vt);hc(J,at)}return null}function lt(J,j,at,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return J=J.get(at)||null,R(j,J,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case W:return J=J.get(vt.key===null?at:vt.key)||null,I(j,J,vt,qt);case H:return J=J.get(vt.key===null?at:vt.key)||null,$(j,J,vt,qt);case F:return vt=Xs(vt),lt(J,j,at,vt,qt)}if(kt(vt)||bt(vt))return J=J.get(at)||null,ut(j,J,vt,qt,null);if(typeof vt.then=="function")return lt(J,j,at,dc(vt),qt);if(vt.$$typeof===it)return lt(J,j,at,lc(j,vt),qt);hc(j,vt)}return null}function Gt(J,j,at,vt){for(var qt=null,we=null,te=j,oe=j=0,Sn=null;te!==null&&oe<at.length;oe++){te.index>oe?(Sn=te,te=null):Sn=te.sibling;var Oe=Q(J,te,at[oe],vt);if(Oe===null){te===null&&(te=Sn);break}t&&te&&Oe.alternate===null&&n(J,te),j=f(Oe,j,oe),we===null?qt=Oe:we.sibling=Oe,we=Oe,te=Sn}if(oe===at.length)return a(J,te),be&&Ta(J,oe),qt;if(te===null){for(;oe<at.length;oe++)te=xt(J,at[oe],vt),te!==null&&(j=f(te,j,oe),we===null?qt=te:we.sibling=te,we=te);return be&&Ta(J,oe),qt}for(te=r(te);oe<at.length;oe++)Sn=lt(te,J,oe,at[oe],vt),Sn!==null&&(t&&(Oe=Sn.alternate,Oe!==null&&te.delete(Oe.key===null?oe:Oe.key)),j=f(Sn,j,oe),we===null?qt=Sn:we.sibling=Sn,we=Sn);return t&&te.forEach(function(vs){return n(J,vs)}),be&&Ta(J,oe),qt}function Kt(J,j,at,vt){if(at==null)throw Error(s(151));for(var qt=null,we=null,te=j,oe=j=0,Sn=null,Oe=at.next();te!==null&&!Oe.done;oe++,Oe=at.next()){te.index>oe?(Sn=te,te=null):Sn=te.sibling;var vs=Q(J,te,Oe.value,vt);if(vs===null){te===null&&(te=Sn);break}t&&te&&vs.alternate===null&&n(J,te),j=f(vs,j,oe),we===null?qt=vs:we.sibling=vs,we=vs,te=Sn}if(Oe.done)return a(J,te),be&&Ta(J,oe),qt;if(te===null){for(;!Oe.done;oe++,Oe=at.next())Oe=xt(J,Oe.value,vt),Oe!==null&&(j=f(Oe,j,oe),we===null?qt=Oe:we.sibling=Oe,we=Oe);return be&&Ta(J,oe),qt}for(te=r(te);!Oe.done;oe++,Oe=at.next())Oe=lt(te,J,oe,Oe.value,vt),Oe!==null&&(t&&(Sn=Oe.alternate,Sn!==null&&te.delete(Sn.key===null?oe:Sn.key)),j=f(Oe,j,oe),we===null?qt=Oe:we.sibling=Oe,we=Oe);return t&&te.forEach(function(LE){return n(J,LE)}),be&&Ta(J,oe),qt}function Se(J,j,at,vt){if(typeof at=="object"&&at!==null&&at.type===V&&at.key===null&&at.props.ref===void 0&&(at=at.props.children),typeof at=="object"&&at!==null){switch(at.$$typeof){case W:t:{for(var qt=at.key;j!==null;){if(j.key===qt){if(qt=at.type,qt===V){if(j.tag===7){a(J,j.sibling),vt=c(j,at.props.children),$a(vt,at),vt.return=J,J=vt;break t}}else if(j.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===F&&Xs(qt)===j.type){a(J,j.sibling),vt=c(j,at.props),$a(vt,at),vt.return=J,J=vt;break t}a(J,j);break}else n(J,j);j=j.sibling}at.type===V?(vt=Is(at.props.children,J.mode,vt,at.key),$a(vt,at),vt.return=J,J=vt):(vt=nc(at.type,at.key,at.props,null,J.mode,vt),$a(vt,at),vt.return=J,J=vt)}return g(J);case H:t:{for(qt=at.key;j!==null;){if(j.key===qt)if(j.tag===4&&j.stateNode.containerInfo===at.containerInfo&&j.stateNode.implementation===at.implementation){a(J,j.sibling),vt=c(j,at.children||[]),vt.return=J,J=vt;break t}else{a(J,j);break}else n(J,j);j=j.sibling}vt=If(at,J.mode,vt),vt.return=J,J=vt}return g(J);case F:return at=Xs(at),Se(J,j,at,vt)}if(kt(at))return Gt(J,j,at,vt);if(bt(at)){if(qt=bt(at),typeof qt!="function")throw Error(s(150));return at=qt.call(at),Kt(J,j,at,vt)}if(typeof at.then=="function")return Se(J,j,dc(at),vt);if(at.$$typeof===it)return Se(J,j,lc(J,at),vt);hc(J,at)}return typeof at=="string"&&at!==""||typeof at=="number"||typeof at=="bigint"?(at=""+at,j!==null&&j.tag===6?(a(J,j.sibling),vt=c(j,at),vt.return=J,J=vt):(a(J,j),vt=zf(at,J.mode,vt),vt.return=J,J=vt),g(J)):a(J,j)}return function(J,j,at,vt){try{qo=0;var qt=Se(J,j,at,vt);return Cr=null,qt}catch(te){if(te===Rr||te===uc)throw te;var we=ai(29,te,null,J.mode);return we.lanes=vt,we.return=J,we}finally{}}}var Ws=C0(!0),w0=C0(!1),ts=!1;function qf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function es(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ns(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Fe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ec(t),d0(t,null,a),n}return tc(t,r,n,a),ec(t)}function Yo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Do(t,a)}}function Zf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=g:f=f.next=g,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Kf=!1;function Zo(){if(Kf){var t=Ar;if(t!==null)throw t}}function Ko(t,n,a,r){Kf=!1;var c=t.updateQueue;ts=!1;var f=c.firstBaseUpdate,g=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var I=R,$=I.next;I.next=null,g===null?f=$:g.next=$,g=I;var ut=t.alternate;ut!==null&&(ut=ut.updateQueue,R=ut.lastBaseUpdate,R!==g&&(R===null?ut.firstBaseUpdate=$:R.next=$,ut.lastBaseUpdate=I))}if(f!==null){var xt=c.baseState;g=0,ut=$=I=null,R=f;do{var Q=R.lane&-536870913,lt=Q!==R.lane;if(lt?(Ce&Q)===Q:(r&Q)===Q){Q!==0&&Q===Vs&&(Kf=!0),ut!==null&&(ut=ut.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Gt=t,Kt=R;Q=n;var Se=a;switch(Kt.tag){case 1:if(Gt=Kt.payload,typeof Gt=="function"){xt=Gt.call(Se,xt,Q);break t}xt=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Kt.payload,Q=typeof Gt=="function"?Gt.call(Se,xt,Q):Gt,Q==null)break t;xt=M({},xt,Q);break t;case 2:ts=!0}}Q=R.callback,Q!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=c.callbacks,lt===null?c.callbacks=[Q]:lt.push(Q))}else lt={lane:Q,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ut===null?($=ut=lt,I=xt):ut=ut.next=lt,g|=Q;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;lt=R,R=lt.next,lt.next=null,c.lastBaseUpdate=lt,c.shared.pending=null}}while(!0);ut===null&&(I=xt),c.baseState=I,c.firstBaseUpdate=$,c.lastBaseUpdate=ut,f===null&&(c.shared.lanes=0),cs|=g,t.lanes=g,t.memoizedState=xt}}function D0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function N0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)D0(a[t],n)}var is=ce(null),pc=ce(0);function L0(t,n){t=La,ne(pc,t),ne(is,n),La=t|n.baseLanes}function Qf(){ne(pc,La),ne(is,is.current)}function Jf(){La=pc.current,ue(is),ue(pc)}var Fn=ce(null),Wn=null;function as(t){var n=t.alternate;ne(Hn,Hn.current&1),ne(Fn,t),Wn===null&&(n===null||is.current!==null||n.memoizedState!==null)&&(Wn=t)}function $f(t){ne(Hn,Hn.current),ne(Fn,t),Wn===null&&(Wn=t)}function U0(t){t.tag===22?(ne(Hn,Hn.current),ne(Fn,t),Wn===null&&(Wn=t)):ss()}function ss(){ne(Hn,Hn.current),ne(Fn,Fn.current)}function mi(t){ue(Fn),Wn===t&&(Wn=null),ue(Hn)}var Hn=ce(0);function Qo(t,n){ne(Fn,Fn.current),ne(Hn,n)}function td(t){ue(Hn),ue(Fn),Wn===t&&(Wn=null)}function mc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Mh(a)||Eh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ca=0,xe=null,Qe=null,vn=null,gc=!1,wr=!1,qs=!1,_c=0,Jo=0,Dr=null,$y=0;function hn(){throw Error(s(321))}function ed(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!pi(t[a],n[a]))return!1;return!0}function nd(t,n,a,r,c,f){return Ca=f,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?gg:_g,qs=!1,f=a(r,c),qs=!1,wr&&(f=P0(n,a,r,c)),O0(t),f}function O0(t){yt.H=bc;var n=Qe!==null&&Qe.next!==null;if(Ca=0,vn=Qe=xe=null,gc=!1,Jo=0,Dr=null,n)throw Error(s(300));t===null||xn||(t=t.dependencies,t!==null&&oc(t)&&(xn=!0))}function P0(t,n,a,r){xe=t;var c=0;do{if(wr&&(Dr=null),Jo=0,wr=!1,25<=c)throw Error(s(301));if(c+=1,vn=Qe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}yt.H=oM,f=n(a,r)}while(wr);return f}function tM(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?$o(n):n,t=t.useState()[0],(Qe!==null?Qe.memoizedState:null)!==t&&(xe.flags|=1024),n}function id(){var t=_c!==0;return _c=0,t}function ad(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function sd(t){if(gc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}gc=!1}Ca=0,vn=Qe=xe=null,wr=!1,Jo=_c=0,Dr=null}function Qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?xe.memoizedState=vn=t:vn=vn.next=t,vn}function mn(){if(Qe===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=Qe.next;var n=vn===null?xe.memoizedState:vn.next;if(n!==null)vn=n,Qe=t;else{if(t===null)throw xe.alternate===null?Error(s(467)):Error(s(310));Qe=t,t={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},vn===null?xe.memoizedState=vn=t:vn=vn.next=t}return vn}function vc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(t){var n=Jo;return Jo+=1,Dr===null&&(Dr=[]),t=T0(Dr,t,n),n=xe,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?gg:_g),t}function xc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $o(t);if(t.$$typeof===tt)return;if(t.$$typeof===it)return Bn(t)}throw Error(s(438,String(t)))}function rd(t){var n=null,a=xe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=xe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=vc(),xe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=$t;return n.index++,a}function wa(t,n){return typeof n=="function"?n(t):n}function Sc(t){var n=mn();return od(n,Qe,t)}function od(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var g=c.next;c.next=f.next,f.next=g}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var R=g=null,I=null,$=n,ut=!1;do{var xt=$.lane&-536870913;if(xt!==$.lane?(Ce&xt)===xt:(Ca&xt)===xt){var Q=$.revertLane;if(Q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),xt===Vs&&(ut=!0);else if((Ca&Q)===Q){$=$.next,Q===Vs&&(ut=!0);continue}else xt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(R=I=xt,g=f):I=I.next=xt,xe.lanes|=Q,cs|=Q;xt=$.action,qs&&a(f,xt),f=$.hasEagerState?$.eagerState:a(f,xt)}else Q={lane:xt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(R=I=Q,g=f):I=I.next=Q,xe.lanes|=xt,cs|=xt;$=$.next}while($!==null&&$!==n);if(I===null?g=f:I.next=R,!pi(f,t.memoizedState)&&(xn=!0,ut&&(a=Ar,a!==null)))throw a;t.memoizedState=f,t.baseState=g,t.baseQueue=I,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function ld(t){var n=mn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do f=t(f,g.action),g=g.next;while(g!==c);pi(f,n.memoizedState)||(xn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function z0(t,n,a){var r=xe,c=mn(),f=be;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!pi((Qe||c).memoizedState,a);if(g&&(c.memoizedState=a,xn=!0),c=c.queue,fd(F0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||g||vn!==null&&(vn.memoizedState.tag&1)!==0,Nr(t?9:8,{destroy:void 0},B0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,$e===null)throw Error(s(349));f||(Ca&127)!==0||I0(r,n,a)}return a}function I0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=xe.updateQueue,n===null?(n=vc(),xe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function B0(t,n,a,r){n.value=a,n.getSnapshot=r,H0(n)&&G0(t)}function F0(t,n,a){return a(function(){H0(n)&&G0(t)})}function H0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!pi(t,a)}catch{return!0}}function G0(t){var n=zs(t,2);n!==null&&li(n,t,2)}function cd(t){var n=Qn();if(typeof t=="function"){var a=t;if(t=a(),qs){At(!0);try{a()}finally{At(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:t},n}function V0(t,n,a,r){return t.baseState=a,od(t,Qe,typeof r=="function"?r:wa)}function eM(t,n,a,r,c){if(Ec(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){f.listeners.push(g)}};yt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,k0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function k0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=yt.T,g={};g.types=f!==null?f.types:null,yt.T=g;try{var R=a(c,r),I=yt.S;I!==null&&I(g,R),X0(t,n,R)}catch($){ud(t,n,$)}finally{f!==null&&g.types!==null&&(f.types=g.types),yt.T=f}}else try{f=a(c,r),X0(t,n,f)}catch($){ud(t,n,$)}}function X0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){j0(t,n,r)},function(r){return ud(t,n,r)}):j0(t,n,a)}function j0(t,n,a){n.status="fulfilled",n.value=a,W0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,k0(t,a)))}function ud(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,W0(n),n=n.next;while(n!==r)}t.action=null}function W0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function q0(t,n){return n}function Y0(t,n){if(be){var a=$e.formState;if(a!==null){t:{var r=xe;if(be){if(tn){e:{for(var c=tn,f=Li;c.nodeType!==8;){if(!f){c=null;break e}if(c=Oi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){tn=Oi(c.nextSibling),r=c.data==="F!";break t}}Qa(r)}r=!1}r&&(n=a[0])}}return a=Qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:q0,lastRenderedState:n},a.queue=r,a=hg.bind(null,xe,r),r.dispatch=a,r=cd(!1),f=gd.bind(null,xe,!1,r.queue),r=Qn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=eM.bind(null,xe,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Z0(t){var n=mn();return K0(n,Qe,t)}function K0(t,n,a){if(n=od(t,n,q0)[0],t=Sc(wa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=$o(n)}catch(g){throw g===Rr?uc:g}else r=n;n=mn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(xe.flags|=2048,Nr(9,{destroy:void 0},nM.bind(null,c,a),null)),[r,f,t]}function nM(t,n){t.action=n}function Q0(t){var n=mn(),a=Qe;if(a!==null)return K0(n,a,t);mn(),n=n.memoizedState,a=mn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Nr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=xe.updateQueue,n===null&&(n=vc(),xe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function J0(){return mn().memoizedState}function yc(t,n,a,r){var c=Qn();xe.flags|=t,c.memoizedState=Nr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Mc(t,n,a,r){var c=mn();r=r===void 0?null:r;var f=c.memoizedState.inst;Qe!==null&&r!==null&&ed(r,Qe.memoizedState.deps)?c.memoizedState=Nr(n,f,a,r):(xe.flags|=t,c.memoizedState=Nr(1|n,f,a,r))}function $0(t,n){yc(8390656,8,t,n)}function fd(t,n){Mc(2048,8,t,n)}function iM(t){xe.flags|=4;var n=xe.updateQueue;if(n===null)n=vc(),xe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function tg(t){var n=mn().memoizedState;return iM({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function eg(t,n){return Mc(4,2,t,n)}function ng(t,n){return Mc(4,4,t,n)}function ig(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function ag(t,n,a){a=a!=null?a.concat([t]):null,Mc(4,4,ig.bind(null,n,t),a)}function dd(){}function sg(t,n){var a=mn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&ed(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function rg(t,n){var a=mn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&ed(n,r[1]))return r[0];if(r=t(),qs){At(!0);try{t()}finally{At(!1)}}return a.memoizedState=[r,n],r}function hd(t,n,a){return a===void 0||(Ca&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=g_(),xe.lanes|=t,cs|=t,a)}function og(t,n,a,r){return pi(a,n)?a:is.current!==null?(t=hd(t,a,r),pi(t,n)||(xn=!0),t):(Ca&106)===0||(Ca&1073741824)!==0&&(Ce&261930)===0?(xn=!0,t.memoizedState=a):(t=g_(),xe.lanes|=t,cs|=t,n)}function lg(t,n,a,r,c){var f=wt.p;wt.p=f!==0&&8>f?f:8;var g=yt.T,R={};R.types=g!==null?g.types:null,yt.T=R,gd(t,!1,n,a);try{var I=c(),$=yt.S;if($!==null&&$(R,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ut=Jy(I,r);tl(t,n,ut,xi(t))}else tl(t,n,r,xi(t))}catch(xt){tl(t,n,{then:function(){},status:"rejected",reason:xt},xi())}finally{wt.p=f,g!==null&&R.types!==null&&(g.types=R.types),yt.T=g}}function aM(){}function pd(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=cg(t).queue;lg(t,c,n,le,a===null?aM:function(){return ug(t),a(r)})}function cg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function ug(t){var n=cg(t);n.next===null&&(n=t.alternate.memoizedState),tl(t,n.next.queue,{},xi())}function md(){return Bn(Kr)}function fg(){return mn().memoizedState}function dg(){return mn().memoizedState}function sM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=xi();t=es(a);var r=ns(n,t,a);r!==null&&(li(r,n,a),Yo(r,n,a)),n={cache:kf()},t.payload=n;return}n=n.return}}function rM(t,n,a){var r=xi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ec(t)?pg(n,a):(a=Of(t,n,a,r),a!==null&&(li(a,t,r),mg(a,n,r)))}function hg(t,n,a){var r=xi();tl(t,n,a,r)}function tl(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ec(t))pg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var g=n.lastRenderedState,R=f(g,a);if(c.hasEagerState=!0,c.eagerState=R,pi(R,g))return tc(t,n,c,0),$e===null&&$l(),!1}catch{}finally{}if(a=Of(t,n,c,r),a!==null)return li(a,t,r),mg(a,n,r),!0}return!1}function gd(t,n,a,r){if(r={lane:2,revertLane:rh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ec(t)){if(n)throw Error(s(479))}else n=Of(t,a,r,2),n!==null&&li(n,t,2)}function Ec(t){var n=t.alternate;return t===xe||n!==null&&n===xe}function pg(t,n){wr=gc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function mg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Do(t,a)}}var bc={readContext:Bn,use:xc,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},gg={readContext:Bn,use:xc,useCallback:function(t,n){return Qn().memoizedState=[t,n===void 0?null:n],t},useContext:Bn,useEffect:$0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,yc(4194308,4,ig.bind(null,n,t),a)},useLayoutEffect:function(t,n){return yc(4194308,4,t,n)},useInsertionEffect:function(t,n){yc(4,2,t,n)},useMemo:function(t,n){var a=Qn();n=n===void 0?null:n;var r=t();if(qs){At(!0);try{t()}finally{At(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Qn();if(a!==void 0){var c=a(n);if(qs){At(!0);try{a(n)}finally{At(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=rM.bind(null,xe,t),[r.memoizedState,t]},useRef:function(t){var n=Qn();return t={current:t},n.memoizedState=t},useState:function(t){t=cd(t);var n=t.queue,a=hg.bind(null,xe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:dd,useDeferredValue:function(t,n){var a=Qn();return hd(a,t,n)},useTransition:function(){var t=cd(!1);return t=lg.bind(null,xe,t.queue,!0,!1),Qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=xe,c=Qn();if(be){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),$e===null)throw Error(s(349));(Ce&127)!==0||I0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,$0(F0.bind(null,r,f,t),[t]),r.flags|=2048,Nr(9,{destroy:void 0},B0.bind(null,r,f,a,n),null),a},useId:function(){var t=Qn(),n=$e.identifierPrefix;if(be){var a=na,r=ea;a=(r&~(1<<32-Wt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_c++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=$y++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:md,useFormState:Y0,useActionState:Y0,useOptimistic:function(t){var n=Qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=gd.bind(null,xe,!0,a),a.dispatch=n,[t,n]},useMemoCache:rd,useCacheRefresh:function(){return Qn().memoizedState=sM.bind(null,xe)},useEffectEvent:function(t){var n=Qn(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},_g={readContext:Bn,use:xc,useCallback:sg,useContext:Bn,useEffect:fd,useImperativeHandle:ag,useInsertionEffect:eg,useLayoutEffect:ng,useMemo:rg,useReducer:Sc,useRef:J0,useState:function(){return Sc(wa)},useDebugValue:dd,useDeferredValue:function(t,n){var a=mn();return og(a,Qe.memoizedState,t,n)},useTransition:function(){var t=Sc(wa)[0],n=mn().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:z0,useId:fg,useHostTransitionStatus:md,useFormState:Z0,useActionState:Z0,useOptimistic:function(t,n){var a=mn();return V0(a,Qe,t,n)},useMemoCache:rd,useCacheRefresh:dg,useEffectEvent:tg},oM={readContext:Bn,use:xc,useCallback:sg,useContext:Bn,useEffect:fd,useImperativeHandle:ag,useInsertionEffect:eg,useLayoutEffect:ng,useMemo:rg,useReducer:ld,useRef:J0,useState:function(){return ld(wa)},useDebugValue:dd,useDeferredValue:function(t,n){var a=mn();return Qe===null?hd(a,t,n):og(a,Qe.memoizedState,t,n)},useTransition:function(){var t=ld(wa)[0],n=mn().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:z0,useId:fg,useHostTransitionStatus:md,useFormState:Q0,useActionState:Q0,useOptimistic:function(t,n){var a=mn();return Qe!==null?V0(a,Qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:rd,useCacheRefresh:dg,useEffectEvent:tg};function _d(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var vd={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=xi(),c=es(r);c.payload=n,a!=null&&(c.callback=a),n=ns(t,c,r),n!==null&&(li(n,t,r),Yo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=xi(),c=es(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ns(t,c,r),n!==null&&(li(n,t,r),Yo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=xi(),r=es(a);r.tag=2,n!=null&&(r.callback=n),n=ns(t,r,a),n!==null&&(li(n,t,a),Yo(n,t,a))}};function vg(t,n,a,r,c,f,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,g):n.prototype&&n.prototype.isPureReactComponent?!Ho(a,r)||!Ho(c,f):!0}function xg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&vd.enqueueReplaceState(n,n.state,null)}function Ys(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=M({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Sg(t){Jl(t)}function yg(t){console.error(t)}function Mg(t){Jl(t)}function Tc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Eg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function xd(t,n,a){return a=es(a),a.tag=3,a.payload={element:null},a.callback=function(){Tc(t,n)},a}function bg(t){return t=es(t),t.tag=3,t}function Tg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Eg(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Eg(n,a,r),typeof c!="function"&&(us===null?us=new Set([this]):us.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function lM(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,c,!0),a=Fn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Wn===null?Wc():a.alternate===null&&pn===0&&(pn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===fc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),ih(t,r,c)),!1;case 22:return a.flags|=65536,r===fc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),ih(t,r,c)),!1}throw Error(s(435,a.tag))}return ih(t,r,c),Wc(),!1}if(be)return n=Fn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Ff&&(t=Error(s(422),{cause:r}),ko(wi(t,a)))):(r!==Ff&&(n=Error(s(423),{cause:r}),ko(wi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=wi(r,a),c=xd(t.stateNode,r,c),Zf(t,c),pn!==4&&(pn=2)),!1;var f=Error(s(520),{cause:r});if(f=wi(f,a),ll===null?ll=[f]:ll.push(f),pn!==4&&(pn=2),n===null)return!0;r=wi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=xd(a.stateNode,r,t),Zf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(us===null||!us.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=bg(c),Tg(c,t,a,r),Zf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Sd=Error(s(461)),xn=!1;function En(t,n,a,r){n.child=t===null?w0(n,null,a,r):Ws(n,t.child,a,r)}function Ag(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var g={};for(var R in r)R!=="ref"&&(g[R]=r[R])}else g=r;return Gs(n),r=nd(t,n,a,g,f,c),R=id(),t!==null&&!xn?(ad(t,n,c),Da(t,n,c)):(be&&R&&ac(n),n.flags|=1,En(t,n,r,c),n.child)}function Rg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Pf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Cg(t,n,f,r,c)):(t=nc(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Cd(t,c)){var g=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(g,r)&&t.ref===n.ref)return Da(t,n,c)}return n.flags|=1,t=ba(f,r),t.ref=n.ref,t.return=n,n.child=t}function Cg(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Ho(f,r)&&t.ref===n.ref)if(xn=!1,n.pendingProps=r=f,Cd(t,c))(t.flags&131072)!==0&&(xn=!0);else return n.lanes=t.lanes,Da(t,n,c)}return yd(t,n,a,r,c)}function wg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Dg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&cc(n,f!==null?f.cachePool:null),f!==null?L0(n,f):Qf(),U0(n);else return r=n.lanes=536870912,Dg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(cc(n,f.cachePool),L0(n,f),ss(),n.memoizedState=null):(t!==null&&cc(n,null),Qf(),ss());return En(t,n,c,a),n.child}function el(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Dg(t,n,a,r,c){var f=jf();return f=f===null?null:{parent:_n._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&cc(n,null),Qf(),U0(n),t!==null&&Hs(t,n,r,!0),n.childLanes=c,null}function Ac(t,n){return n=Rc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Ng(t,n,a){return Ws(n,t.child,null,a),t=Ac(n,n.pendingProps),t.flags|=2,mi(n),n.memoizedState=null,t}function cM(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(be){if(r.mode==="hidden")return t=Ac(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},el(null,t);if($f(n),(t=tn)?(t=iv(t,Li),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=p0(t),a.return=n,n.child=a,Cn=n,tn=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return Ac(n,r)}var f=t.memoizedState;if(f!==null){var g=f.dehydrated;if($f(n),c)if(n.flags&256)n.flags&=-257,n=Ng(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(xn||Hs(t,n,a,!1),c=(a&t.childLanes)!==0,xn||c){if(is.current===null){if(r=$e,r!==null&&(g=Wa(r,a),g!==0&&g!==f.retryLane))throw f.retryLane=g,zs(t,g),li(r,t,g),Sd;Wc()}n=Ng(t,n,a)}else t=f.treeContext,tn=Oi(g.nextSibling),Cn=n,be=!0,Ka=null,Li=!1,t!==null&&_0(n,t),n=Ac(n,r),n.flags|=134221824;return n}return t=ba(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Lr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function yd(t,n,a,r,c){return Gs(n),a=nd(t,n,a,r,void 0,c),r=id(),t!==null&&!xn?(ad(t,n,c),Da(t,n,c)):(be&&r&&ac(n),n.flags|=1,En(t,n,a,c),n.child)}function Lg(t,n,a,r,c,f){return Gs(n),n.updateQueue=null,a=P0(n,r,a,c),O0(t),r=id(),t!==null&&!xn?(ad(t,n,f),Da(t,n,f)):(be&&r&&ac(n),n.flags|=1,En(t,n,a,f),n.child)}function Ug(t,n,a,r,c){if(Gs(n),n.stateNode===null){var f=Mr,g=a.contextType;typeof g=="object"&&g!==null&&(f=Bn(g)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=vd,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},qf(n),g=a.contextType,f.context=typeof g=="object"&&g!==null?Bn(g):Mr,f.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(_d(n,a,g,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(g=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),g!==f.state&&vd.enqueueReplaceState(f,f.state,null),Ko(n,r,f,c),Zo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,I=Ys(a,R);f.props=I;var $=f.context,ut=a.contextType;g=Mr,typeof ut=="object"&&ut!==null&&(g=Bn(ut));var xt=a.getDerivedStateFromProps;ut=typeof xt=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ut||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||$!==g)&&xg(n,f,r,g),ts=!1;var Q=n.memoizedState;f.state=Q,Ko(n,r,f,c),Zo(),$=n.memoizedState,R||Q!==$||ts?(typeof xt=="function"&&(_d(n,a,xt,r),$=n.memoizedState),(I=ts||vg(n,a,I,r,Q,$,g))?(ut||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=g,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Yf(t,n),g=n.memoizedProps,ut=Ys(a,g),f.props=ut,xt=n.pendingProps,Q=f.context,$=a.contextType,I=Mr,typeof $=="object"&&$!==null&&(I=Bn($)),R=a.getDerivedStateFromProps,($=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(g!==xt||Q!==I)&&xg(n,f,r,I),ts=!1,Q=n.memoizedState,f.state=Q,Ko(n,r,f,c),Zo();var lt=n.memoizedState;g!==xt||Q!==lt||ts||t!==null&&t.dependencies!==null&&oc(t.dependencies)?(typeof R=="function"&&(_d(n,a,R,r),lt=n.memoizedState),(ut=ts||vg(n,a,ut,r,Q,lt,I)||t!==null&&t.dependencies!==null&&oc(t.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,lt,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,lt,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),f.props=r,f.state=lt,f.context=I,r=ut):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Lr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ws(n,t.child,null,c),n.child=Ws(n,null,a,c)):En(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Da(t,n,c),t}function Og(t,n,a,r){return Bs(),n.flags|=256,En(t,n,a,r),n.child}var Md={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ed(t){return{baseLanes:t,cachePool:E0()}}function bd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=vi),t}function Pg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,g;if((g=f)||(g=t!==null&&t.memoizedState===null?!1:(Hn.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(be){if(c?as(n):ss(),(t=tn)?(t=iv(t,Li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=p0(t),a.return=n,n.child=a,Cn=n,tn=null)):t=null,t===null)throw Qa(n);return Eh(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ss(),c=n.mode,f=Rc({mode:"hidden",children:f},c),r=Is(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Ed(a),r.childLanes=bd(t,g,a),n.memoizedState=Md,el(null,r)):(as(n),Td(n,f))}var R=t.memoizedState;if(R!==null){var I=R.dehydrated;if(I!==null)return uM(t,n,f,g,r,I,R,a)}return c?(ss(),c=r.fallback,f=n.mode,R=t.child,I=R.sibling,r=ba(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,I!==null?c=ba(I,c):(c=Is(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,el(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Ed(a):(f=c.cachePool,f!==null?(R=_n._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=E0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=bd(t,g,a),n.memoizedState=Md,el(t.child,r)):(as(n),a=t.child,t=a.sibling,a=ba(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function Td(t,n){return n=Rc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Rc(t,n){return t=ai(22,t,null,n),t.lanes=0,t}function Cc(t,n,a){return Ws(n,t.child,null,a),t=Td(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function uM(t,n,a,r,c,f,g,R){if(a)return n.flags&256?(as(n),n.flags&=-257,Cc(t,n,R)):n.memoizedState!==null?(ss(),n.child=t.child,n.flags|=128,null):(ss(),f=c.fallback,g=n.mode,c=Rc({mode:"visible",children:c.children},g),f=Is(f,g,R,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Ws(n,t.child,null,R),c=n.child,c.memoizedState=Ed(R),c.childLanes=bd(t,r,R),n.memoizedState=Md,el(null,c));if(as(n),Eh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,ko({value:c,source:null,stack:null})),Cc(t,n,R)}if(xn||Hs(t,n,R,!1),r=(R&t.childLanes)!==0,xn||r){if(is.current!==null)return Cc(t,n,R);if(r=$e,r!==null&&(c=Wa(r,R),c!==0&&c!==g.retryLane))throw g.retryLane=c,zs(t,c),li(r,t,c),Sd;return Mh(f)||Wc(),Cc(t,n,R)}return Mh(f)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,tn=Oi(f.nextSibling),Cn=n,be=!0,Ka=null,Li=!1,t!==null&&_0(n,t),n=Td(n,c.children),n.flags|=134221824,n)}function zg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),rc(t.return,n,a)}function Ig(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&mc(a)===null&&(n=t),t=t.sibling}return n}function wc(t,n,a,r,c,f){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=c,g.treeForkCount=f)}function Ad(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Rd(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var g=Hn.current;if(n.flags&128)return Qo(n,g),null;var R=(g&2)!==0;if(R?(g=g&1|2,n.flags|=128):g&=1,Qo(n,g),c==="backwards"&&t!==null?(Ad(t),En(t,n,r,a),Ad(t)):En(t,n,r,a),r=be?Vo:0,!R&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zg(t,a,n);else if(t.tag===19)zg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Ig(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Ad(n)),wc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&mc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}wc(n,!0,a,null,f,r);break;case"together":wc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Ig(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),wc(n,!1,c,a,f,r)}return n.child}function Bg(t,n,a){var r=n.pendingProps;return Ja(n,n.type,r.value),En(t,n,r.children,a),n.child}function Da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),cs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Hs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ba(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ba(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Cd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&oc(t)))}function fM(t,n,a){switch(n.tag){case 3:zn(n,n.stateNode.containerInfo),Ja(n,_n,t.memoizedState.cache),Bs();break;case 27:case 5:jn(n);break;case 4:zn(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,$f(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return as(n),n.flags|=128,null;r=Hs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Pg(t,n,a):(as(n),t=Da(t,n,a),t!==null?t.sibling:null)}as(n);break;case 19:if(n.flags&128)return Rd(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Hs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Rd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Qo(n,Hn.current),r)break;return null;case 22:return n.lanes=0,wg(t,n,a,n.pendingProps);case 24:Ja(n,_n,t.memoizedState.cache)}return Da(t,n,a)}function Fg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)xn=!0;else{if(!Cd(t,a)&&(n.flags&128)===0)return xn=!1,fM(t,n,a);xn=(t.flags&131072)!==0}else xn=!1,be&&(n.flags&1048576)!==0&&g0(n,Vo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Xs(n.elementType),n.type=t,typeof t=="function")Pf(t)?(r=Ys(t,r),n.tag=1,n=Ug(null,n,t,r,a)):(n.tag=0,n=yd(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===Y){n.tag=11,n=Ag(null,n,t,r,a);break t}else if(c===nt){n.tag=14,n=Rg(null,n,t,r,a);break t}else if(c===it){n.tag=10,n.type=t,n=Bg(null,n,a);break t}}throw n=Et(t)||t,Error(s(306,n,""))}}return n;case 0:return yd(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ys(r,n.pendingProps),Ug(t,n,r,c,a);case 3:t:{if(zn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Yf(t,n),Ko(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Ja(n,_n,r),r!==f.cache&&Vf(n,[_n],a,!0),Zo(),r=g.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Og(t,n,r,a);break t}else if(r!==c){c=wi(Error(s(424)),n),ko(c),n=Og(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(tn=Oi(t.firstChild),Cn=n,be=!0,Ka=null,Li=!0,a=w0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Bs(),r===c){n=Da(t,n,a);break t}En(t,n,r,a)}n=n.child}return n;case 26:return Lr(t,n),t===null?(a=uv(n.type,null,n.pendingProps,null))?n.memoizedState=a:be||(n.stateNode=k_(n.type,n.pendingProps,sn.current,n)):n.memoizedState=uv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return jn(n),t===null&&be&&(r=n.stateNode=rv(n.type,n.pendingProps,sn.current),Cn=n,Li=!0,c=tn,hs(n.type)?(bh=c,tn=Oi(r.firstChild)):tn=c),En(t,n,n.pendingProps.children,a),Lr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&be&&((c=r=tn)&&(r=sE(r,n.type,n.pendingProps,Li),r!==null?(n.stateNode=r,Cn=n,tn=Oi(r.firstChild),Li=!1,c=!0):c=!1),c||Qa(n)),jn(n),c=n.type,f=n.pendingProps,g=t!==null?t.memoizedProps:null,r=f.children,mh(c,f)?r=null:g!==null&&mh(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=nd(t,n,tM,null,null,a),Kr._currentValue=c),Lr(t,n),En(t,n,r,a),n.child;case 6:return t===null&&be&&((t=a=tn)&&(a=rE(a,n.pendingProps,Li),a!==null?(n.stateNode=a,Cn=n,tn=null,t=!0):t=!1),t||Qa(n)),null;case 13:return Pg(t,n,a);case 4:return zn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ws(n,null,r,a):En(t,n,r,a),n.child;case 11:return Ag(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Lr(t,n),En(t,n,r,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return Bg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Gs(n),c=Bn(c),r=r(c),n.flags|=1,En(t,n,r,a),n.child;case 14:return Rg(t,n,n.type,n.pendingProps,a);case 15:return Cg(t,n,n.type,n.pendingProps,a);case 19:return Rd(t,n,a);case 31:return cM(t,n,a);case 22:return wg(t,n,a,n.pendingProps);case 24:return Gs(n),r=Bn(_n),t===null?(c=jf(),c===null&&(c=$e,f=kf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},qf(n),Ja(n,_n,c)):((t.lanes&a)!==0&&(Yf(t,n),Ko(n,null,null,a),Zo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ja(n,_n,r)):(r=f.cache,Ja(n,_n,r),r!==c.cache&&Vf(n,[_n],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:be&&ac(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Lr(t,n),En(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Na(t){t.flags|=4}function wd(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?pv(n,r):pv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(S_())t.flags|=8192;else throw js=fc,Wf}else t.flags&=-16777217}function Hg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!mv(n))if(S_())t.flags|=8192;else throw js=fc,Wf}function Dc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ur():536870912,t.lanes|=n,Ir|=n)}function nl(t,n){if(!be)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function dM(t,n,a){var r=n.pendingProps;switch(Bf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ra(_n),Z(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Tr(n)?Na(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Hf())),en(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Na(n),f!==null?(en(n),Hg(n,f)):(en(n),wd(n,c,null,r,a))):f?f!==t.memoizedState?(Na(n),en(n),Hg(n,f)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Na(n),en(n),wd(n,c,t,r,a)),null;case 27:if(Ve(n),a=sn.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}t=ze.current,Tr(n)?v0(n):(t=rv(c,r,a),n.stateNode=t,Na(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(Ve(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}if(f=ze.current,Tr(n))v0(n);else{var g=hl(sn.current);switch(f){case 1:f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=g.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?g.createElement(c,{is:r.is}):g.createElement(c)}}f[Mn]=n,f[In]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)f.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=f;t:switch(Vn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Na(n)}}return en(n),n.subtreeFlags&=-33554433,wd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Na(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=sn.current,Tr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Cn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Mn]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||F_(t.nodeValue,a)),t||Qa(n,!0)}else t=hl(t).createTextNode(r),t[Mn]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Tr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Mn]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=Hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(mi(n),n):(mi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return en(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Tr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Mn]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),c=!1}else c=Hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(mi(n),n):(mi(n),null)}return mi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Dc(n,n.updateQueue),en(n),null);case 4:return Z(),t===null&&uh(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Ra(n.type),en(n),null;case 19:if(td(n),r=n.memoizedState,r===null)return en(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)nl(r,!1);else{if(pn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=mc(t),f!==null){for(n.flags|=128,nl(r,!1),t=f.updateQueue,n.updateQueue=t,Dc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)h0(a,t),a=a.sibling;return Qo(n,Hn.current&1|2),be&&Ta(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&ht()>Vc&&(n.flags|=128,c=!0,nl(r,!1),n.lanes=4194304)}else{if(!c)if(t=mc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Dc(n,t),nl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!be)return en(n),null}else 2*ht()-r.renderingStartTime>Vc&&a!==536870912&&(n.flags|=128,c=!0,nl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ht(),t.sibling=null,f=Hn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||be?Qo(n,f):(a=f,ne(Fn,n),ne(Hn,a),Wn===null&&(Wn=n)),be&&Ta(n,r.treeForkCount),t}return en(n),null;case 22:case 23:return mi(n),Jf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Dc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ue(ks),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ra(_n),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(s(156,n.tag))}function hM(t,n){switch(Bf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ra(_n),Z(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ve(n),null;case 31:if(n.memoizedState!==null){if(mi(n),n.alternate===null)throw Error(s(340));Bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(mi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return td(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Z(),null;case 10:return Ra(n.type),null;case 22:case 23:return mi(n),Jf(),t!==null&&ue(ks),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ra(_n),null;case 25:return null;default:return null}}function Gg(t,n){switch(Bf(n),n.tag){case 3:Ra(_n),Z();break;case 26:case 27:case 5:Ve(n);break;case 4:Z();break;case 31:n.memoizedState!==null&&mi(n);break;case 13:mi(n);break;case 19:td(n);break;case 10:Ra(n.type);break;case 22:case 23:mi(n),Jf(),t!==null&&ue(ks);break;case 24:Ra(_n)}}function il(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,g=a.inst;r=f(),g.destroy=r}a=a.next}while(a!==c)}}catch(R){je(n,n.return,R)}}function rs(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var g=r.inst,R=g.destroy;if(R!==void 0){g.destroy=void 0,c=n;var I=a,$=R;try{$()}catch(ut){je(c,I,ut)}}}r=r.next}while(r!==f)}}catch(ut){je(n,n.return,ut)}}function Vg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{N0(n,a)}catch(r){je(t,t.return,r)}}}function kg(t,n,a){a.props=Ys(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){je(t,n,r)}}function ia(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=Ma(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=K_(f)),r=c.ref;break;case 7:if(t.stateNode===null){var g=new Si(t);_(t.child,!1,iE,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(R){je(t,n,R)}}function Gn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){je(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){je(t,n,c)}else a.current=null}function Nc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)nv(t.stateNode,n[a])}function Xg(t){for(var n=t.return;n!==null&&(Nd(n)&&nv(t.stateNode,n.stateNode),!Dd(n));)n=n.return}function al(t){for(var n=t.return;n!==null&&(Nd(n)&&aE(t.stateNode,n.stateNode),!Dd(n));)n=n.return}function Dd(t){return t.tag===5||t.tag===3||t.tag===27}function Nd(t){return t&&t.tag===7&&t.stateNode!==null}function Ld(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){je(t,t.return,c)}}function Ud(t,n,a){try{var r=t.stateNode;FM(r,t.type,a,n),r[In]=n}catch(c){je(t,t.return,c)}}function jg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&hs(t.type)||t.tag===4}function Od(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||jg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&hs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Pd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ta)),Nc(t,r),de=!0;else if(c!==4&&(c===27&&(Nc(t,r),r=null,hs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Pd(t,n,a,r),t=t.sibling;t!==null;)Pd(t,n,a,r),t=t.sibling}function Lc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Nc(t,r),de=!0;else if(c!==4&&(c===27&&(Nc(t,r),r=null,hs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Lc(t,n,a,r),t=t.sibling;t!==null;)Lc(t,n,a,r),t=t.sibling}function Wg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Vn(n,r,a),n[Mn]=t,n[In]=a}catch(f){je(t,t.return,f)}}var Uc=!1,gi=null;function qg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Uc=!0)}var aa=null;function Yg(){var t=aa;return aa=null,t}var si=0;function Ur(t,n,a,r,c){return si=0,Zg(t.child,n,a,r,c)}function Zg(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var R=vh(g);r.push(R),R.view&&(f=!0)}else f||vh(g).view&&(f=!0);Uc=!0,Y_(g,si===0?n:n+"_"+si,a),si++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Zg(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function sa(t,n){for(;t!==null;)t.tag===5?Z_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||sa(t.child,n)),t=t.sibling}function Oc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Oc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ea(n.default,n.share),n!=="none"&&(Ur(t,a,n,null,!1)||sa(t.child,!1))}t=t.sibling}}function zd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=Ma(r,a),f=Ea(r.default,a.paired?r.share:r.enter);f!=="none"?Ur(t,c,f,null,!1)?(Oc(t),a.paired||n||Gr(t,r.onEnter)):sa(t.child,!1):Oc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zd(t,n),t=t.sibling;else Oc(t)}function Id(t){if(gi!==null&&gi.size!==0){var n=gi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=Ea(a.default,a.share);if(f!=="none"&&(Ur(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Gr(t,a.onShare)):sa(t.child,!1)),n.delete(r),n.size===0)break}}}Id(t)}t=t.sibling}}}function Bd(t){if(t.tag===30){var n=t.memoizedProps,a=Ma(n,t.stateNode),r=gi!==null?gi.get(a):void 0,c=Ea(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Ur(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,gi.delete(a),Gr(t,n.onShare)):Gr(t,n.onExit):sa(t.child,!1)),gi!==null&&Id(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bd(t),t=t.sibling;else gi!==null&&Id(t)}function Kg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Ma(n,t.stateNode);n=Ea(n.default,n.update),t.flags&=-5,n!=="none"&&Ur(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Kg(t);t=t.sibling}}function Fd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,sa(t.child,!1))}Fd(t)}t=t.sibling}}function Pc(t){if(t.tag===30)t.stateNode.paired=null,sa(t.child,!1),Fd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Pc(t),t=t.sibling;else Fd(t)}function Qg(t){for(t=t.child;t!==null;)t.tag===30?sa(t.child,!1):(t.subtreeFlags&33554432)!==0&&Qg(t),t=t.sibling}function Hd(t,n,a,r,c,f,g){for(var R=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&si<f.length){var $=f[si],ut=vh(I);($.view||ut.view)&&(R=!0);var xt;if(xt=(t.flags&4)===0)if(ut.clip)xt=!0;else{xt=$.rect;var Q=ut.rect;xt=xt.y!==Q.y||xt.x!==Q.x||xt.height!==Q.height||xt.width!==Q.width}xt&&(t.flags|=4),ut.abs?ut=!$.abs:($=$.rect,ut=ut.rect,ut=$.height!==ut.height||$.width!==ut.width),ut&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Y_(I,si===0?a:a+"_"+si,c),R&&(t.flags&4)!==0||(aa===null&&(aa=[]),aa.push(I,si===0?r:r+"_"+si,n.memoizedProps)),si++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:Hd(t,n.child,a,r,c,f,g)&&(R=!0));n=n.sibling}return R}function Jg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=Ma(a,r),f=Ea(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var R=t.child;si=0,c=Hd(r,R,c,c,f,g,!1),(t.flags&4)!==0&&c&&Gr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Jg(t);t=t.sibling}}var wn=!1,Ge=!1,ra=!1,Gd=!1,$g=typeof WeakSet=="function"?WeakSet:Set,Dn=null,oa=!1,sl=!1,zc=!1,Vd=!1;function pM(t,n,a){if(t=t.containerInfo,hh=Qr,t=i0(t),Cf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var R=0,I=-1,$=-1,ut=0,xt=0,Q=t,lt=null;e:for(;;){for(var Gt;Q!==r||f!==0&&Q.nodeType!==3||(I=R+f),Q!==g||c!==0&&Q.nodeType!==3||($=R+c),Q.nodeType===3&&(R+=Q.nodeValue.length),(Gt=Q.firstChild)!==null;)lt=Q,Q=Gt;for(;;){if(Q===t)break e;if(lt===r&&++ut===f&&(I=R),lt===g&&++xt===c&&($=R),(Gt=Q.nextSibling)!==null)break;Q=lt,lt=Q.parentNode}Q=Gt}r=I===-1||$===-1?null:{start:I,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(ph={focusedElem:t,selectionRange:r},Qr=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(t=Dn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Bd(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&qg(t),Ic(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Bd(r),Ic(a);continue}else if(r!==null&&r.memoizedState!==null){a&&qg(t),Ic(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Dn=r):(a&&Kg(t),Ic(a))}}gi=null}function Ic(t){for(;Dn!==null;){var n=Dn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var g=Ys(n.type,c);a=f.getSnapshotBeforeUpdate(g,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){je(n,n.return,R)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)yh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":yh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Ma(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Ea(c.default,c.update),c!=="none"&&Ur(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Dn=r;break}Dn=n.return}}function t_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:la(t,a),r&4&&il(5,a);break;case 1:if(la(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){je(a,a.return,g)}else{var c=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){je(a,a.return,g)}}r&64&&Vg(a),r&512&&ia(a,a.return);break;case 3:if(la(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{N0(t,n)}catch(g){je(a,a.return,g)}}break;case 27:n===null&&r&4&&Wg(a);case 26:case 5:la(t,a),n===null&&r&4&&Ld(a),r&512&&ia(a,a.return);break;case 12:la(t,a);break;case 31:la(t,a),r&4&&a_(t,a);break;case 13:la(t,a),r&4&&s_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=AM.bind(null,a),oE(t,a))));break;case 22:if(r=a.memoizedState!==null||wn,!r){var f=n!==null&&n.memoizedState!==null||Ge;n=wn,c=Ge,wn=r,(Ge=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),ki(t,a,r)):la(t,a),wn=n,Ge=c}break;case 30:la(t,a),r&512&&ia(a,a.return);break;case 7:r&512&&ia(a,a.return);default:la(t,a)}}function kd(t,n){for(t=t.child;t!==null;)e_(t,n),t=t.sibling}function e_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,g=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){je(t,t.return,I)}Xd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,de=!0}catch(I){je(t,t.return,I)}break;case 18:try{var R=t.stateNode;n?q_(R,!0):q_(t.stateNode,!1)}catch(I){je(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&kd(t,n);break;default:kd(t,n)}}function Xd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:e_(a,r);break t;case 22:a.memoizedState===null&&Xd(a,r);break t;default:Xd(a,r)}}t=t.sibling}}function n_(t){var n=t.alternate;n!==null&&(t.alternate=null,n_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Nt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rn=null,ri=!1;function Gi(t,n,a){for(a=a.child;a!==null;)i_(t,n,a),a=a.sibling}function i_(t,n,a){if(ie&&typeof ie.onCommitFiberUnmount=="function")try{ie.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:Ge||Gn(a,n),Gi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ge||Gn(a,n),al(a);var r=rn,c=ri;hs(a.type)&&(rn=a.stateNode,ri=!1),Gi(t,n,a),ov(a.stateNode,a.type,a.memoizedProps),rn=r,ri=c;break;case 5:Ge||Gn(a,n),al(a);case 6:if(a.tag===6&&al(a),r=rn,c=ri,rn=null,Gi(t,n,a),rn=r,ri=c,rn!==null)if(ri)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),de=!0}catch(f){je(a,n,f)}else try{rn.removeChild(a.stateNode),de=!0}catch(f){je(a,n,f)}break;case 18:rn!==null&&(ri?(t=rn,W_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Jr(t)):W_(rn,a.stateNode));break;case 4:r=rn,c=ri,rn=a.stateNode.containerInfo,ri=!0,Gi(t,n,a),rn=r,ri=c;break;case 0:case 11:case 14:case 15:rs(2,a,n),Ge||rs(4,a,n),Gi(t,n,a);break;case 1:Ge||(Gn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&kg(a,n,r)),Gi(t,n,a);break;case 21:Gi(t,n,a);break;case 22:Ge=(r=Ge)||a.memoizedState!==null,Gi(t,n,a),Ge=r;break;case 30:Gn(a,n),Gi(t,n,a);break;case 7:Ge||Gn(a,n),Gi(t,n,a);break;default:Gi(t,n,a)}}function a_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Jr(t)}catch(a){je(n,n.return,a)}}}function s_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Jr(t)}catch(a){je(n,n.return,a)}}function mM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new $g),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new $g),n;default:throw Error(s(435,t.tag))}}function Bc(t,n){var a=mM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=RM.bind(null,t,r);r.then(c,c)}})}function Jn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],g=t,R=n,I=R;t:for(;I!==null;){switch(I.tag){case 27:if(hs(I.type)){rn=I.stateNode,ri=!1;break t}break;case 5:rn=I.stateNode,ri=!1;break t;case 3:case 4:rn=I.stateNode.containerInfo,ri=!0;break t}I=I.return}if(rn===null)throw Error(s(160));i_(g,R,f),rn=null,ri=!1,g=f.alternate,g!==null&&(g.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)r_(n,t,a),n=n.sibling}var Vi=null;function r_(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var g=r[f];g.ref.impl=g.nextImpl}Jn(n,t,a),$n(t),c&4&&(rs(3,t,t.return),il(3,t),rs(5,t,t.return));break;case 1:Jn(n,t,a),$n(t),c&512&&(Ge||r===null||Gn(r,r.return)),c&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Vi,Jn(n,t,a),$n(t),c&512&&(Ge||r===null||Gn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=k_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Dt]||r[Mn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Vn(r,n,a),r[Mn]=t,Bt(r),n=r;break t;case"link":if(f=hv("link","href",c).get(n+(a.href||""))){for(g=0;g<f.length;g++)if(r=f[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(g,1);break e}}r=c.createElement(n),Vn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=hv("meta","content",c).get(n+(a.content||""))){for(g=0;g<f.length;g++)if(r=f[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(g,1);break e}}r=c.createElement(n),Vn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Mn]=t,Bt(r),n=r}t.stateNode=n}else wn||Ch(f,t.type,t.stateNode);else t.stateNode=dv(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ge||n.parentNode.removeChild(n)):c.count--,a===null?wn||Ch(f,t.type,t.stateNode):dv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ud(t,t.memoizedProps,r.memoizedProps);break;case 27:Jn(n,t,a),$n(t),c&512&&(Ge||r===null||Gn(r,r.return)),r!==null&&c&4&&Ud(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ra,ra=!1,Jn(n,t,a),ra=f,$n(t),c&512&&(Ge||r===null||Gn(r,r.return)),t.flags&32){n=t.stateNode;try{mr(n,""),de=!0}catch(ut){je(t,t.return,ut)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Ud(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Gd=!0);break;case 6:if(Jn(n,t,a),$n(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,de=!0}catch(ut){je(t,t.return,ut)}}break;case 3:if(de=!1,$c=null,f=Vi,Vi=pl(n.containerInfo),Jn(n,t,a),Vi=f,$n(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(ut){je(t,t.return,ut)}Gd&&(Gd=!1,o_(t)),de=!1;break;case 4:c=ra,ra=wn,r=Us(),f=Vi,Vi=pl(t.stateNode.containerInfo),Jn(n,t,a),$n(t),Vi=f,de&&sl&&(zc=!0),de=r,ra=c;break;case 12:Jn(n,t,a),$n(t);break;case 31:Jn(n,t,a),$n(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bc(t,n)));break;case 13:Jn(n,t,a),$n(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Gc=ht()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bc(t,n)));break;case 22:f=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var R=wn,I=Ge,$=ra;wn=R||f,ra=$||f,Ge=I||g,Jn(n,t,a),Ge=I,ra=$,wn=R,$n(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||g||wn||Ge||(n=g||Ge,a=wn,r=Ge,wn=f||wn,Ge=n,os(t,2),wn=a,Ge=r),!f&&ra||kd(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Bc(t,a))));break;case 19:Jn(n,t,a),$n(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Bc(t,n)));break;case 30:c&512&&(Ge||r===null||Gn(r,r.return)),c=Us(),f=sl,g=(a&335544064)===a,R=t.memoizedProps,sl=g&&Ea(R.default,R.update)!=="none",Jn(n,t,a),$n(t),g&&r!==null&&de&&(t.flags|=4),sl=f,de=c;break;case 21:break;case 7:c&512&&(Ge||r===null||Gn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Jn(n,t,a),$n(t)}}function $n(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(jg(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Nd(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Dd(c))break;c=c.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,I=Od(t);Lc(t,I,R,g);break;case 5:var $=a.stateNode;a.flags&32&&(mr($,""),a.flags&=-33);var ut=Od(t);Lc(t,ut,$,g);break;case 3:case 4:var xt=a.stateNode.containerInfo,Q=Od(t);Pd(t,Q,xt,g);break;default:throw Error(s(161))}}catch(lt){je(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function o_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;o_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qr=!0,n.reset(),Qr=!1),t=t.sibling}}function Or(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)l_(n,t),n=n.sibling;else Jg(n)}function l_(t,n){var a=t.alternate;if(a===null)zd(t,!1);else switch(t.tag){case 3:if(Vd=oa=!1,Yg(),Or(n,t),!oa&&!zc){if(t=aa,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Z_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Vd=!0}aa=null;break;case 5:Or(n,t);break;case 4:r=oa,oa=!1,Or(n,t),oa&&(zc=!0),oa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?zd(t,!1):Or(n,t));break;case 30:r=oa,c=Yg(),oa=!1,Or(n,t),oa&&(t.flags|=4);var f=t.memoizedProps,g=t.stateNode;n=Ma(f,g),g=Ma(a.memoizedProps,g);var R=Ea(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,si=0,n=Hd(t,a,n,g,R,f,!0),si!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gr(t,t.memoizedProps.onUpdate),aa=c):c!==null&&(c.push.apply(c,aa),aa=c),oa=(t.flags&32)!==0?!0:r;break;default:Or(n,t)}}function la(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)t_(t,n.alternate,n),n=n.sibling}function os(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:rs(4,a,a.return),os(a,r);break;case 1:Gn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&kg(a,a.return,c),os(a,r);break;case 27:(r&2)!==0&&ov(a.stateNode,a.type,a.memoizedProps);case 5:Gn(a,a.return),a.tag!==5&&a.tag!==27||al(a),os(a,r);break;case 6:al(a);break;case 26:Gn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ge||c.parentNode.removeChild(c),os(a,r);break;case 22:a.memoizedState===null&&os(a,r);break;case 30:Gn(a,a.return),os(a,r);break;case 7:Gn(a,a.return);default:os(a,r)}t=t.sibling}}function ki(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,g=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:ki(c,f,a),il(4,f);break;case 1:if(ki(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ut){je(r,r.return,ut)}if(r=f,c=r.updateQueue,c!==null){var I=r.stateNode;try{var $=c.shared.hiddenCallbacks;if($!==null)for(c.shared.hiddenCallbacks=null,c=0;c<$.length;c++)D0($[c],I)}catch(ut){je(r,r.return,ut)}}R&&g&64&&Vg(f),ia(f,f.return);break;case 27:(a&2)!==0&&Wg(f);case 5:f.tag!==5&&f.tag!==27||Xg(f),ki(c,f,a),R&&r===null&&g&4&&Ld(f),ia(f,f.return);break;case 6:Xg(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||wn||Ch(pl(I.ownerDocument),f.type,I),ki(c,f,a),R&&r===null&&g&4&&Ld(f),ia(f,f.return);break;case 12:ki(c,f,a);break;case 31:ki(c,f,a),R&&g&4&&a_(c,f);break;case 13:ki(c,f,a),R&&g&4&&s_(c,f);break;case 22:f.memoizedState===null&&ki(c,f,a),ia(f,f.return);break;case 30:ki(c,f,a),ia(f,f.return);break;case 7:ia(f,f.return);default:ki(c,f,a)}n=n.sibling}}function jd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Xo(a))}function Wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Xo(t))}function Ui(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)c_(t,n,a,r),n=n.sibling;else c&&Qg(n)}function c_(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Pc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ui(t,n,a,r),f&2048&&il(9,n);break;case 1:Ui(t,n,a,r);break;case 3:Ui(t,n,a,r),c&&Vd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Xo(f)));break;case 12:if(f&2048){Ui(t,n,a,r),f=n.stateNode;try{var g=n.memoizedProps,R=g.id,I=g.onPostCommit;typeof I=="function"&&I(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){je(n,n.return,$)}}else Ui(t,n,a,r);break;case 31:Ui(t,n,a,r);break;case 13:Ui(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,R=n.alternate,n.memoizedState!==null?(c&&R!==null&&R.memoizedState===null&&Pc(R),g._visibility&2?Ui(t,n,a,r):rl(t,n)):(c&&R!==null&&R.memoizedState!==null&&Pc(n),g._visibility&2?Ui(t,n,a,r):(g._visibility|=2,Pr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&jd(R,n);break;case 24:Ui(t,n,a,r),f&2048&&Wd(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(sa(f.child,!0),sa(n.child,!0))),Ui(t,n,a,r);break;default:Ui(t,n,a,r)}}function Pr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,g=n,R=a,I=r,$=g.flags;switch(g.tag){case 0:case 11:case 15:Pr(f,g,R,I,c),il(8,g);break;case 23:break;case 22:var ut=g.stateNode;g.memoizedState!==null?ut._visibility&2?Pr(f,g,R,I,c):rl(f,g):(ut._visibility|=2,Pr(f,g,R,I,c)),c&&$&2048&&jd(g.alternate,g);break;case 24:Pr(f,g,R,I,c),c&&$&2048&&Wd(g.alternate,g);break;default:Pr(f,g,R,I,c)}n=n.sibling}}function rl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:rl(a,r),c&2048&&jd(r.alternate,r);break;case 24:rl(a,r),c&2048&&Wd(r.alternate,r);break;default:rl(a,r)}n=n.sibling}}var Zs=8192;function Ks(t,n,a){if(t.subtreeFlags&Zs)for(t=t.child;t!==null;)u_(t,n,a),t=t.sibling}function u_(t,n,a){switch(t.tag){case 26:Ks(t,n,a),t.flags&Zs&&(t.memoizedState!==null?yE(a,Vi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&_v(a,t)));break;case 5:Ks(t,n,a),t.flags&Zs&&(t=t.stateNode,(n&335544128)===n&&_v(a,t));break;case 3:case 4:var r=Vi;Vi=pl(t.stateNode.containerInfo),Ks(t,n,a),Vi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Ks(t,n,a),Zs=r):Ks(t,n,a));break;case 30:if((t.flags&Zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,gi===null&&(gi=new Map),gi.set(r,c)}Ks(t,n,a);break;default:Ks(t,n,a)}}function f_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ol(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,h_(r,t)}f_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)d_(t),t=t.sibling}function d_(t){switch(t.tag){case 0:case 11:case 15:ol(t),t.flags&2048&&rs(9,t,t.return);break;case 3:ol(t);break;case 12:ol(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Fc(t)):ol(t);break;default:ol(t)}}function Fc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,h_(r,t)}f_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rs(8,n,n.return),Fc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Fc(n));break;default:Fc(n)}t=t.sibling}}function h_(t,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:rs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Xo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Dn=r;else t:for(a=t;Dn!==null;){r=Dn;var c=r.sibling,f=r.return;if(n_(r),r===a){Dn=null;break t}if(c!==null){c.return=f,Dn=c;break t}Dn=f}}}var gM={getCacheForType:function(t){var n=Bn(_n),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Bn(_n).controller.signal}},_M=typeof WeakMap=="function"?WeakMap:Map,Fe=0,$e=null,Te=null,Ce=0,Xe=0,_i=null,ls=!1,zr=!1,qd=!1,La=0,pn=0,cs=0,Qs=0,Hc=0,vi=0,Ir=0,ll=null,oi=null,Yd=!1,Gc=0,p_=0,Vc=1/0,kc=null,us=null,un=0,Xi=null,Js=null,ca=0,Zd=0,Kd=null,m_=null,Br=null,Fr=null,Hr=null,cl=0,Xc=null;function xi(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:yt.T!==null?rh():Lo()}function g_(){if(vi===0)if((Ce&536870912)===0||be){var t=di;di<<=1,(di&3932160)===0&&(di=262144),vi=t}else vi=536870912;return t=Fn.current,t!==null&&(t.flags|=32),vi}function Gr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=K_(Ma(t.memoizedProps,a))),Fr===null&&(Fr=[]),Fr.push(n.bind(null,r))}}function li(t,n,a){(t===$e&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)&&(Vr(t,0),fs(t,Ce,vi,!1)),ja(t,a),((Fe&2)===0||t!==$e)&&(t===$e&&((Fe&2)===0&&(Qs|=a),pn===4&&fs(t,Ce,vi,!1)),ua(t))}function __(t,n,a){if((Fe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Xa(t,n),c=r?SM(t,n):Jd(t,n,!0),f=r;do{if(c===0){zr&&!r&&fs(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!vM(a)){c=Jd(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var R=t;c=ll;var I=R.current.memoizedState.isDehydrated;if(I&&(Vr(R,g).flags|=256),g=Jd(R,g,!1),g!==2&&g!==6){if(qd&&!I){R.errorRecoveryDisabledLanes|=f,Qs|=f,c=4;break t}f=oi,oi=c,f!==null&&(oi===null?oi=f:oi.push.apply(oi,f))}c=g}if(f=!1,c!==2)continue}}if(c===1){Vr(t,0),fs(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fs(r,n,vi,!ls);break t;case 2:oi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Gc+300-ht(),10<c)){if(fs(r,n,vi,!ls),cr(r,0,!0)!==0)break t;ca=n,r.timeoutHandle=_h(v_.bind(null,r,a,oi,kc,Yd,n,vi,Qs,Ir,ls,f,"Throttled",-0,0),c);break t}v_(r,a,oi,kc,Yd,n,vi,Qs,Ir,ls,f,null,-0,0)}}break}while(!0);ua(t)}function v_(t,n,a,r,c,f,g,R,I,$,ut,xt,Q,lt){t.timeoutHandle=-1;var Gt=n.subtreeFlags,Kt=(f&335544064)===f;if(xt=null,(Kt||Gt&8192||(Gt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},gi=null,u_(n,f,xt),Kt&&(Gt=xt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Gt.count++,Gt.waitingForViewTransition=!0,Gt=_l.bind(Gt),Kt.finished.then(Gt,Gt))),Gt=(f&62914560)===f?Gc-ht():(f&4194048)===f?p_-ht():0,Gt=ME(xt,Gt),Gt!==null)){ca=f,t.cancelPendingCommit=Gt(A_.bind(null,t,n,f,a,r,c,g,R,I,$,ut,xt,null,Q,lt)),fs(t,f,g,!$);return}A_(t,n,f,a,r,c,g,R,I,$,ut,xt)}function vM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!pi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fs(t,n,a,r){n=Co(t,n),n&=~Hc,n&=~Qs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Wt(c),g=1<<f;r[f]=-1,c&=~g}a!==0&&wo(t,a,n)}function jc(){return(Fe&6)===0?(ul(0),!1):!0}function Qd(){if(Te!==null){if(Xe===0)var t=Te.return;else t=Te,Aa=Fs=null,sd(t),Cr=null,qo=0,t=Te;for(;t!==null;)Gg(t.alternate,t),t=t.return;Te=null}}function Vr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,VM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ca=0,Qd(),$e=t,Te=a=ba(t.current,null),Ce=n,Xe=0,_i=null,ls=!1,zr=Xa(t,n),qd=!1,Ir=vi=Hc=Qs=cs=pn=0,oi=ll=null,Yd=!1,La=Co(t,n),$l(),a}function x_(t,n){xe=null,yt.H=bc,n===Rr||n===uc?(n=A0(),Xe=3):n===Wf?(n=A0(),Xe=4):Xe=n===Sd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,_i=n,Te===null&&(pn=1,Tc(t,wi(n,t.current)))}function S_(){var t=Fn.current;return t===null?!0:(Ce&4194048)===Ce?Wn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Wn:!1}function y_(){var t=yt.H;return yt.H=bc,t===null?bc:t}function M_(){var t=yt.A;return yt.A=gM,t}function Wc(){pn=4,ls||(Ce&4194048)!==Ce&&Fn.current!==null||(zr=!0),(cs&134217727)===0&&(Qs&134217727)===0||$e===null||fs($e,Ce,vi,!1)}function Jd(t,n,a){var r=Fe;Fe|=2;var c=y_(),f=M_();($e!==t||Ce!==n)&&(kc=null,Vr(t,n)),n=!1;var g=pn;t:do try{if(Xe!==0&&Te!==null){var R=Te,I=_i;switch(Xe){case 8:Qd(),g=6;break t;case 3:case 2:case 9:case 6:Fn.current===null&&(n=!0);var $=Xe;if(Xe=0,_i=null,kr(t,R,I,$),a&&zr){g=0;break t}break;default:$=Xe,Xe=0,_i=null,kr(t,R,I,$)}}xM(),g=pn;break}catch(ut){x_(t,ut)}while(!0);return n&&t.shellSuspendCounter++,Aa=Fs=null,Fe=r,yt.H=c,yt.A=f,Te===null&&($e=null,Ce=0,$l()),g}function xM(){for(;Te!==null;)E_(Te)}function SM(t,n){var a=Fe;Fe|=2;var r=y_(),c=M_();$e!==t||Ce!==n?(kc=null,Vc=ht()+500,Vr(t,n)):zr=Xa(t,n);t:do try{if(Xe!==0&&Te!==null){n=Te;var f=_i;e:switch(Xe){case 1:Xe=0,_i=null,kr(t,n,f,1);break;case 2:case 9:if(b0(f)){Xe=0,_i=null,b_(n);break}n=function(){Xe!==2&&Xe!==9||$e!==t||(Xe=7),ua(t)},f.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:b0(f)?(Xe=0,_i=null,b_(n)):(Xe=0,_i=null,kr(t,n,f,7));break;case 5:var g=null;switch(Te.tag){case 26:g=Te.memoizedState;case 5:case 27:var R=Te;if(g?mv(g):R.stateNode.complete){Xe=0,_i=null;var I=R.sibling;if(I!==null)Te=I;else{var $=R.return;$!==null?(Te=$,qc($)):Te=null}break e}}Xe=0,_i=null,kr(t,n,f,5);break;case 6:Xe=0,_i=null,kr(t,n,f,6);break;case 8:Qd(),pn=6;break t;default:throw Error(s(462))}}yM();break}catch(ut){x_(t,ut)}while(!0);return Aa=Fs=null,yt.H=r,yt.A=c,Fe=a,Te!==null?0:($e=null,Ce=0,$l(),pn)}function yM(){for(;Te!==null&&!Lt();)E_(Te)}function E_(t){var n=Fg(t.alternate,t,La);t.memoizedProps=t.pendingProps,n===null?qc(t):Te=n}function b_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Lg(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=Lg(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:sd(n);var r=n;r===Cn&&(be?(sc(r),r.tag===5&&r.stateNode!=null&&(tn=r.stateNode)):(sc(r),be=!0));default:Gg(a,n),n=Te=h0(n,La),n=Fg(a,n,La)}t.memoizedProps=t.pendingProps,n===null?qc(t):Te=n}function kr(t,n,a,r){Aa=Fs=null,sd(n),Cr=null,qo=0;var c=n.return;try{if(lM(t,c,n,a,Ce)){pn=1,Tc(t,wi(a,t.current)),Te=null;return}}catch(f){if(c!==null)throw Te=c,f;pn=1,Tc(t,wi(a,t.current)),Te=null;return}n.flags&32768?(be||r===1?t=!0:zr||(Ce&536870912)!==0?t=!1:(ls=t=!0,(r===2||r===9||r===3||r===6)&&(r=Fn.current,r!==null&&r.tag===13&&(r.flags|=16384))),T_(n,t)):qc(n)}function qc(t){var n=t;do{if((n.flags&32768)!==0){T_(n,ls);return}t=n.return;var a=dM(n.alternate,n,La);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=t}while(n!==null);pn===0&&(pn=5)}function T_(t,n){do{var a=hM(t.alternate,t);if(a!==null){a.flags&=32767,Te=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Te=t;return}Te=t=a}while(t!==null);pn=6,Te=null}function A_(t,n,a,r,c,f,g,R,I,$,ut,xt){t.cancelPendingCommit=null;do Yc();while(un!==0);if((Fe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===$e&&(Te=$e=null,Ce=0),Js=n,Xi=t,ca=a,Kd=c,m_=r,MM(t,n,a,g,R,I,xt)}}function MM(t,n,a,r,c,f,g){var R=n.lanes|n.childLanes;if(Zd=R,R|=Uf,dr(t,a,R,r,c,f),Fr=null,(a&335544064)===a?(Hr=Ky(t),r=10262):(Hr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,CM(gt,function(){return nh(),null})):(t.callbackNode=null,t.callbackPriority=0),Uc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,c=wt.p,wt.p=2,f=Fe,Fe|=4;try{pM(t,n,a)}finally{Fe=f,wt.p=c,yt.T=r}}un=1,Uc?Br=YM(g,t.containerInfo,Hr,$d,th,bM,eh,nh,EM):($d(),th(),eh())}function EM(t){if(un!==0){var n=Xi.onRecoverableError;n(t,{componentStack:null})}}function bM(){un===3&&(un=0,l_(Js,Xi),un=4)}function $d(){if(un===1){un=0;var t=Xi,n=Js,a=ca,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var c=wt.p;wt.p=2;var f=Fe;Fe|=4;try{sl=zc=!1,r_(n,t,a),a=ph;var g=i0(t.containerInfo),R=a.focusedElem,I=a.selectionRange;if(g!==R&&R&&R.ownerDocument&&n0(R.ownerDocument.documentElement,R)){if(I!==null&&Cf(R)){var $=I.start,ut=I.end;if(ut===void 0&&(ut=$),"selectionStart"in R)R.selectionStart=$,R.selectionEnd=Math.min(ut,R.value.length);else{var xt=R.ownerDocument||document,Q=xt&&xt.defaultView||window;if(Q.getSelection){var lt=Q.getSelection(),Gt=R.textContent.length,Kt=Math.min(I.start,Gt),Se=I.end===void 0?Kt:Math.min(I.end,Gt);!lt.extend&&Kt>Se&&(g=Se,Se=Kt,Kt=g);var J=e0(R,Kt),j=e0(R,Se);if(J&&j&&(lt.rangeCount!==1||lt.anchorNode!==J.node||lt.anchorOffset!==J.offset||lt.focusNode!==j.node||lt.focusOffset!==j.offset)){var at=xt.createRange();at.setStart(J.node,J.offset),lt.removeAllRanges(),Kt>Se?(lt.addRange(at),lt.extend(j.node,j.offset)):(at.setEnd(j.node,j.offset),lt.addRange(at))}}}}for(xt=[],lt=R;lt=lt.parentNode;)lt.nodeType===1&&xt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<xt.length;R++){var vt=xt[R];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Qr=!!hh,ph=hh=null}finally{Fe=f,wt.p=c,yt.T=r}}t.current=n,un=2}}function th(){if(un===2){un=0;var t=Xi,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var r=wt.p;wt.p=2;var c=Fe;Fe|=4;try{t_(t,n.alternate,n)}finally{Fe=c,wt.p=r,yt.T=a}}un=3}}function eh(){if(un===4||un===3){un=0;var t=Br;Br=null,zt();var n=Xi,a=Js,r=ca,c=m_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?un=5:(un=0,Js=Xi=null,R_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(us=null),hr(r),a=a.stateNode,ie&&typeof ie.onCommitFiberRoot=="function")try{ie.onCommitFiberRoot(Qt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=yt.T,f=wt.p,wt.p=2,yt.T=null;try{for(var g=n.onRecoverableError,R=0;R<c.length;R++){var I=c[R];g(I.value,{componentStack:I.stack})}}finally{yt.T=a,wt.p=f}}if(c=Fr,g=Hr,Hr=null,c!==null&&(Fr=null,g===null&&(g=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(g),a!==void 0&&t.finished.finally(a);(ca&3)!==0&&Yc(),ua(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Xc?cl++:(cl=0,Xc=n):(cl=0,Xc=null),ul(0)}}function R_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Xo(n)))}function Yc(){return Br!==null&&(Br.skipTransition(),Br=null),$d(),th(),eh(),nh()}function nh(){if(un!==5)return!1;var t=Xi,n=Zd;Zd=0;var a=hr(ca),r=yt.T,c=wt.p;try{wt.p=32>a?32:a,yt.T=null,a=Kd,Kd=null;var f=Xi,g=ca;if(un=0,Js=Xi=null,ca=0,(Fe&6)!==0)throw Error(s(331));var R=Fe;if(Fe|=4,d_(f.current),c_(f,f.current,g,a),Fe=R,ul(0,!1),ie&&typeof ie.onPostCommitFiberRoot=="function")try{ie.onPostCommitFiberRoot(Qt,f)}catch{}return!0}finally{wt.p=c,yt.T=r,R_(t,n)}}function C_(t,n,a){n=wi(a,n),n=xd(t.stateNode,n,2),t=ns(t,n,2),t!==null&&(ja(t,2),ua(t))}function je(t,n,a){if(t.tag===3)C_(t,t,a);else for(;n!==null;){if(n.tag===3){C_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(us===null||!us.has(r))){t=wi(a,t),a=bg(2),r=ns(n,a,2),r!==null&&(Tg(a,r,n,t),ja(r,2),ua(r));break}}n=n.return}}function ih(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new _M;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(qd=!0,c.add(a),t=TM.bind(null,t,n,a),n.then(t,t))}function TM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,$e===t&&(Ce&a)===a&&((pn===4||pn===3&&(Ce&62914560)===Ce&&300>ht()-Gc)&&(Fe&2)===0?Vr(t,0):Hc|=a,Ir===Ce&&(Ir=0)),ua(t)}function w_(t,n){n===0&&(n=ur()),t=zs(t,n),t!==null&&(ja(t,n),ua(t))}function AM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),w_(t,a)}function RM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),w_(t,a)}function CM(t,n){return Rt(t,n)}var Xr=null,jr=null,ah=!1,Zc=!1,sh=!1,ds=0;function ua(t){t!==jr&&t.next===null&&(jr===null?Xr=jr=t:jr=jr.next=t),Zc=!0,ah||(ah=!0,DM())}function ul(t,n){if(!sh&&Zc){sh=!0;do for(var a=!1,r=Xr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var g=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Wt(42|t)+1)-1,f&=c&~(g&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,U_(r,f))}else f=Ce,f=cr(r,r===$e?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Xa(r,f)||(a=!0,U_(r,f));r=r.next}while(a);sh=!1}}function wM(){D_()}function D_(){Zc=ah=!1;var t=0;ds!==0&&GM()&&(t=ds);for(var n=ht(),a=null,r=Xr;r!==null;){var c=r.next,f=N_(r,n);f===0?(r.next=null,a===null?Xr=c:a.next=c,c===null&&(jr=a)):(a=r,(t!==0||(f&3)!==0)&&(Zc=!0)),r=c}un!==0&&un!==5||ul(t),ds!==0&&(ds=0)}function N_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var g=31-Wt(f),R=1<<g,I=c[g];I===-1?((R&a)===0||(R&r)!==0)&&(c[g]=xa(R,n)):I<=n&&(t.expiredLanes|=R),f&=~R}if(n=$e,a=Ce,a=cr(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Mt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Xa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Mt(r),hr(a)){case 2:case 8:a=G;break;case 32:a=gt;break;case 268435456:a=Ot;break;default:a=gt}return r=L_.bind(null,t),a=Rt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Mt(r),t.callbackPriority=2,t.callbackNode=null,2}function L_(t,n){if(un!==0&&un!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Yc()&&t.callbackNode!==a)return null;var r=Ce;return r=cr(t,t===$e?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(__(t,r,n),N_(t,ht()),t.callbackNode!=null&&t.callbackNode===a?L_.bind(null,t):null)}function U_(t,n){if(Yc())return null;__(t,n,!0)}function DM(){kM(function(){(Fe&6)!==0?Rt(Ut,wM):D_()})}function rh(){if(ds===0){var t=Vs;t===0&&(t=on,on<<=1,(on&261888)===0&&(on=256)),ds=t}return ds}function O_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:jl(t)}function NM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=O_((c[In]||null).action),g=r.submitter;g&&(n=(n=g[In]||null)?O_(n.formAction):g.getAttribute("formAction"),n!==null&&(f=n,g=null));var R=new Zl("action","action",null,r,c);t.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ds!==0){var I=new FormData(c,g);pd(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(R.preventDefault(),I=new FormData(c,g),pd(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var oh=0;oh<Lf.length;oh++){var lh=Lf[oh],LM=lh.toLowerCase(),UM=lh[0].toUpperCase()+lh.slice(1);Hi(LM,"on"+UM)}Hi(r0,"onAnimationEnd"),Hi(o0,"onAnimationIteration"),Hi(l0,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(Vy,"onTransitionRun"),Hi(ky,"onTransitionStart"),Hi(Xy,"onTransitionCancel"),Hi(c0,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Ne("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ne("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ne("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ne("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ne("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));function P_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var g=r.length-1;0<=g;g--){var R=r[g],I=R.instance,$=R.currentTarget;if(R=R.listener,I!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=$;try{f(c)}catch(ut){Jl(ut)}c.currentTarget=null,f=I}else for(g=0;g<r.length;g++){if(R=r[g],I=R.instance,$=R.currentTarget,R=R.listener,I!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=$;try{f(c)}catch(ut){Jl(ut)}c.currentTarget=null,f=I}}}}function Ae(t,n){var a=n[X];a===void 0&&(a=n[X]=new Set);var r=t+"__bubble";a.has(r)||(z_(n,t,2,!1),a.add(r))}function ch(t,n,a){var r=0;n&&(r|=4),z_(a,t,r,n)}var Kc="_reactListening"+Math.random().toString(36).slice(2);function uh(t){if(!t[Kc]){t[Kc]=!0,ln.forEach(function(a){a!=="selectionchange"&&(OM.has(a)||ch(a,!1,t),ch(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Kc]||(n[Kc]=!0,ch("selectionchange",!1,n))}}function z_(t,n,a,r){switch(Tv(n)){case 2:var c=AE;break;case 8:c=RE;break;default:c=Dh}a=c.bind(null,n,a,t),c=void 0,!vf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function fh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var R=r.stateNode.containerInfo;if(R===c)break;if(g===4)for(g=r.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;R!==null;){if(g=Ht(R),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){r=f=g;continue t}R=R.parentNode}}r=r.return}zm(function(){var $=f,ut=gf(a),xt=[];t:{var Q=u0.get(t);if(Q!==void 0){var lt=Zl,Gt=t;switch(t){case"keypress":if(ql(a)===0)break t;case"keydown":case"keyup":lt=vy;break;case"focusin":Gt="focus",lt=Mf;break;case"focusout":Gt="blur",lt=Mf;break;case"beforeblur":case"afterblur":lt=Mf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Fm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=ry;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Ey;break;case r0:case o0:case l0:lt=cy;break;case c0:lt=Ty;break;case"scroll":case"scrollend":lt=ay;break;case"wheel":lt=Ry;break;case"copy":case"cut":case"paste":lt=fy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Gm;break;case"submit":lt=yy;break;case"toggle":case"beforetoggle":lt=wy}var Kt=(n&4)!==0,Se=!Kt&&(t==="scroll"||t==="scrollend"),J=Kt?Q!==null?Q+"Capture":null:Q;Kt=[];for(var j=$,at;j!==null;){var vt=j;if(at=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||at===null||J===null||(vt=Uo(j,J),vt!=null&&Kt.push(dl(j,vt,at))),Se)break;j=j.return}0<Kt.length&&(Q=new lt(Q,Gt,null,a,ut),xt.push({event:Q,listeners:Kt}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",Q=t==="mouseout"||t==="pointerout",lt&&a!==mf&&(Gt=a.relatedTarget||a.fromElement)&&(Ht(Gt)||Gt[C]))break t;(Q||lt)&&(Gt=ut.window===ut?ut:(lt=ut.ownerDocument)?lt.defaultView||lt.parentWindow:window,Q?(lt=a.relatedTarget||a.toElement,Q=$,lt=lt?Ht(lt):null,lt!==null&&(Se=u(lt),Kt=lt.tag,lt!==Se||Kt!==5&&Kt!==27&&Kt!==6)&&(lt=null)):(Q=null,lt=$),Q!==lt&&(Kt=Fm,vt="onMouseLeave",J="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Gm,vt="onPointerLeave",J="onPointerEnter",j="pointer"),Se=Q==null?Gt:re(Q),at=lt==null?Gt:re(lt),Gt=new Kt(vt,j+"leave",Q,a,ut),Gt.target=Se,Gt.relatedTarget=at,vt=null,Ht(ut)===$&&(Kt=new Kt(J,j+"enter",lt,a,ut),Kt.target=at,Kt.relatedTarget=Se,vt=Kt),Se=vt,Kt=Q&&lt?O(Q,lt,PM):null,Q!==null&&I_(xt,Gt,Q,Kt,!1),lt!==null&&Se!==null&&I_(xt,Se,lt,Kt,!0)))}t:{if(Q=$?re($):window,lt=Q.nodeName&&Q.nodeName.toLowerCase(),lt==="select"||lt==="input"&&Q.type==="file")var qt=Zm;else if(qm(Q))if(Km)qt=Fy;else{qt=Iy;var we=zy}else lt=Q.nodeName,!lt||lt.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?$&&pf($.elementType)&&(qt=Zm):qt=By;if(qt&&(qt=qt(t,$))){Ym(xt,qt,a,ut);break t}we&&we(t,Q,$)}switch(we=$?re($):window,t){case"focusin":(qm(we)||we.contentEditable==="true")&&(xr=we,wf=$,Go=null);break;case"focusout":Go=wf=xr=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,a0(xt,a,ut);break;case"selectionchange":if(Gy)break;case"keydown":case"keyup":a0(xt,a,ut)}var te;if(bf)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else vr?jm(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(Vm&&a.locale!=="ko"&&(vr||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&vr&&(te=Im()):(qa=ut,xf="value"in qa?qa.value:qa.textContent,vr=!0)),we=Qc($,oe),0<we.length&&(oe=new Hm(oe,t,null,a,ut),xt.push({event:oe,listeners:we}),te?oe.data=te:(te=Wm(a),te!==null&&(oe.data=te)))),(te=Ny?Ly(t,a):Uy(t,a))&&(oe=Qc($,"onBeforeInput"),0<oe.length&&(we=new Hm("onBeforeInput","beforeinput",null,a,ut),xt.push({event:we,listeners:oe}),we.data=te)),NM(xt,t,$,a,ut)}P_(xt,n)})}function dl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Qc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Uo(t,a),c!=null&&r.unshift(dl(t,c,f)),c=Uo(t,n),c!=null&&r.push(dl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function PM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function I_(t,n,a,r,c){for(var f=n._reactName,g=[];a!==null&&a!==r;){var R=a,I=R.alternate,$=R.stateNode;if(R=R.tag,I!==null&&I===r)break;R!==5&&R!==26&&R!==27||$===null||(I=$,c?($=Uo(a,f),$!=null&&g.unshift(dl(a,$,I))):c||($=Uo(a,f),$!=null&&g.push(dl(a,$,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var zM=/\r\n?/g,IM=/\u0000|\uFFFD/g;function B_(t){return(typeof t=="string"?t:""+t).replace(zM,`
`).replace(IM,"")}function F_(t,n){return n=B_(n),B_(t)===n}function We(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||mr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&mr(t,""+r);else return;break;case"className":Ti(t,"class",r);break;case"tabIndex":Ti(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ti(t,a,r);break;case"style":Om(t,r,f);return;case"data":if(n!=="object"){Ti(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=jl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",c.name,c,null),We(t,n,"formEncType",c.formEncType,c,null),We(t,n,"formMethod",c.formMethod,c,null),We(t,n,"formTarget",c.formTarget,c,null)):(We(t,n,"encType",c.encType,c,null),We(t,n,"method",c.method,c,null),We(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=jl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ta);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=jl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),hi(t,"popover",r);break;case"xlinkActuate":ve(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ve(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ve(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ve(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ve(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ve(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ve(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ve(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ve(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":hi(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=ny.get(a)||a,hi(t,a,r);else return}de=!0}function dh(t,n,a,r,c,f){switch(a){case"style":Om(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")mr(t,r);else if(typeof r=="number"||typeof r=="bigint")mr(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ta);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[In]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}de=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):hi(t,a,r)}return}de=!0}function Vn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var g=a[f];if(g!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,f,g,a,null)}}c&&We(t,n,"srcSet",a.srcSet,a,null),r&&We(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var R=f=g=c=null,I=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ut=a[r];if(ut!=null)switch(r){case"name":c=ut;break;case"type":g=ut;break;case"checked":I=ut;break;case"defaultChecked":$=ut;break;case"value":f=ut;break;case"defaultValue":R=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:We(t,n,r,ut,a,null)}}Dm(t,f,R,I,$,g,c,!1);return;case"select":Ae("invalid",t),r=g=f=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":f=R;break;case"defaultValue":g=R;break;case"multiple":r=R;default:We(t,n,c,R,a,null)}n=f,a=g,t.multiple=!!r,n!=null?pr(t,!!r,n,!1):a!=null&&pr(t,!!r,a,!0);return;case"textarea":Ae("invalid",t),f=c=r=null;for(g in a)if(a.hasOwnProperty(g)&&(R=a[g],R!=null))switch(g){case"value":r=R;break;case"defaultValue":c=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:We(t,n,g,R,a,null)}Lm(t,r,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:We(t,n,I,r,a,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<fl.length;r++)Ae(fl[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,$,r,a,null)}return;default:if(pf(n)){for(ut in a)a.hasOwnProperty(ut)&&(r=a[ut],r!==void 0&&dh(t,n,ut,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&We(t,n,R,r,a,null))}var BM={};function FM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,g=null,R=null,I=null,$=null,ut=null;for(lt in a){var xt=a[lt];if(a.hasOwnProperty(lt)&&xt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":I=xt;default:r.hasOwnProperty(lt)||We(t,n,lt,null,r,xt)}}for(var Q in r){var lt=r[Q];if(xt=a[Q],r.hasOwnProperty(Q)&&(lt!=null||xt!=null))switch(Q){case"type":lt!==xt&&(de=!0),f=lt;break;case"name":lt!==xt&&(de=!0),c=lt;break;case"checked":lt!==xt&&(de=!0),$=lt;break;case"defaultChecked":lt!==xt&&(de=!0),ut=lt;break;case"value":lt!==xt&&(de=!0),g=lt;break;case"defaultValue":lt!==xt&&(de=!0),R=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==xt&&We(t,n,Q,lt,r,xt)}}df(t,g,R,I,$,ut,f,c);return;case"select":lt=g=R=Q=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":lt=I;default:r.hasOwnProperty(f)||We(t,n,f,null,r,I)}for(c in r)if(f=r[c],I=a[c],r.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":f!==I&&(de=!0),Q=f;break;case"defaultValue":f!==I&&(de=!0),R=f;break;case"multiple":f!==I&&(de=!0),g=f;default:f!==I&&We(t,n,c,f,r,I)}n=R,a=g,r=lt,Q!=null?pr(t,!!a,Q,!1):!!r!=!!a&&(n!=null?pr(t,!!a,n,!0):pr(t,!!a,a?[]:"",!1));return;case"textarea":lt=Q=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:We(t,n,R,null,r,c)}for(g in r)if(c=r[g],f=a[g],r.hasOwnProperty(g)&&(c!=null||f!=null))switch(g){case"value":c!==f&&(de=!0),Q=c;break;case"defaultValue":c!==f&&(de=!0),lt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&We(t,n,g,c,r,f)}Nm(t,Q,lt);return;case"option":for(var Gt in a)if(Q=a[Gt],a.hasOwnProperty(Gt)&&Q!=null&&!r.hasOwnProperty(Gt))switch(Gt){case"selected":t.selected=!1;break;default:We(t,n,Gt,null,r,Q)}for(I in r)if(Q=r[I],lt=a[I],r.hasOwnProperty(I)&&Q!==lt&&(Q!=null||lt!=null))switch(I){case"selected":Q!==lt&&(de=!0),t.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:We(t,n,I,Q,r,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)Q=a[Kt],a.hasOwnProperty(Kt)&&Q!=null&&!r.hasOwnProperty(Kt)&&We(t,n,Kt,null,r,Q);for($ in r)if(Q=r[$],lt=a[$],r.hasOwnProperty($)&&Q!==lt&&(Q!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:We(t,n,$,Q,r,lt)}return;default:if(pf(n)){for(var Se in a)Q=a[Se],a.hasOwnProperty(Se)&&Q!==void 0&&!r.hasOwnProperty(Se)&&dh(t,n,Se,void 0,r,Q);for(ut in r)Q=r[ut],lt=a[ut],!r.hasOwnProperty(ut)||Q===lt||Q===void 0&&lt===void 0||dh(t,n,ut,Q,r,lt);return}}for(var J in a)Q=a[J],a.hasOwnProperty(J)&&Q!=null&&!r.hasOwnProperty(J)&&We(t,n,J,null,r,Q);for(xt in r)Q=r[xt],lt=a[xt],!r.hasOwnProperty(xt)||Q===lt||Q==null&&lt==null||We(t,n,xt,Q,r,lt)}function H_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function HM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,g=c.initiatorType,R=c.duration;if(f&&R&&H_(g)){for(g=0,R=c.responseEnd,r+=1;r<a.length;r++){var I=a[r],$=I.startTime;if($>R)break;var ut=I.transferSize,xt=I.initiatorType;ut&&H_(xt)&&(I=I.responseEnd,g+=ut*(I<R?1:(R-$)/(I-$)))}if(--r,n+=8*(f+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var hh=null,ph=null;function hl(t){return t.nodeType===9?t:t.ownerDocument}function G_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function V_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function k_(t,n,a,r){return a=hl(a).createElement(t),a[Mn]=r,a[In]=n,Vn(a,t,n),Bt(a),a}function mh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var gh=null;function GM(){var t=window.event;return t&&t.type==="popstate"?t===gh?!1:(gh=t,!0):(gh=null,!1)}var _h=typeof setTimeout=="function"?setTimeout:void 0,VM=typeof clearTimeout=="function"?clearTimeout:void 0,X_=typeof Promise=="function"?Promise:void 0,j_=typeof requestAnimationFrame=="function"?requestAnimationFrame:_h,kM=typeof queueMicrotask=="function"?queueMicrotask:typeof X_<"u"?function(t){return X_.resolve(null).then(t).catch(XM)}:_h;function XM(t){setTimeout(function(){throw t})}function hs(t){return t==="head"}function W_(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Th(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Th(a);for(var f=a.firstChild;f;){var g=f.nextSibling,R=f.nodeName;f[Dt]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=g}}else a==="body"&&Th(t.ownerDocument.body);a=c}while(a);Jr(n)}function q_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Y_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Z_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function jM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function vh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return jM(n,a,t)}function WM(t){return t.documentElement.clientHeight}function qM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function YM(t,n,a,r,c,f,g,R,I){var $=n.nodeType===9?n:n.ownerDocument;try{var ut=$.startViewTransition({update:function(){var Q=$.defaultView,lt=Q.navigation&&Q.navigation.transition,Gt=$.fonts.status;r();var Kt=[];if(Gt==="loaded"&&(WM($),$.fonts.status==="loading"&&Kt.push($.fonts.ready)),Gt=Kt.length,t!==null)for(var Se=t.suspenseyImages,J=0,j=0;j<Se.length;j++){var at=Se[j];if(!at.complete){var vt=at.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<Q.innerHeight&&vt.left<Q.innerWidth){if(J+=gv(at),J>tu){Kt.length=Gt;break}at=new Promise(qM.bind(at)),Kt.push(at)}}}if(0<Kt.length)return Q=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(c,c),(lt?Promise.allSettled([lt.finished,Q]):Q).then(f,f);if(c(),lt)return lt.finished.then(f,f);f()},types:a});$.__reactViewTransition=ut;var xt=[];return ut.ready.then(function(){for(var Q=$.documentElement.getAnimations({subtree:!0}),lt=0;lt<Q.length;lt++){var Gt=Q[lt],Kt=Gt.effect,Se=Kt.pseudoElement;if(Se!=null&&Se.startsWith("::view-transition")){xt.push(Gt),Gt=Kt.getKeyframes();for(var J=Se=void 0,j=!0,at=0;at<Gt.length;at++){var vt=Gt[at],qt=vt.width;if(Se===void 0)Se=qt;else if(Se!==qt){j=!1;break}if(qt=vt.height,J===void 0)J=qt;else if(J!==qt){j=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}j&&Se!==void 0&&J!==void 0&&(Kt.setKeyframes(Gt),j=getComputedStyle(Kt.target,Kt.pseudoElement),j.width!==Se||j.height!==J)&&(j=Gt[0],j.width=Se,j.height=J,j=Gt[Gt.length-1],j.width=Se,j.height=J,Kt.setKeyframes(Gt))}}g()},function(Q){$.__reactViewTransition===ut&&($.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&I(Q)}finally{r(),c(),g()}}),ut.finished.finally(function(){for(var Q=0;Q<xt.length;Q++)xt[Q].cancel();$.__reactViewTransition===ut&&($.__reactViewTransition=null),R()}),ut}catch{return r(),c(),g(),null}}function $s(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}$s.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},$s.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},$s.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function K_(t){return{name:t,group:new $s("group",t),imagePair:new $s("image-pair",t),old:new $s("old",t),new:new $s("new",t)}}function Si(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Si.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(J_(f,t,n,a)===-1){var g=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(c=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Wr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:c}),_(this._fragmentFiber.child,!1,ZM,t,R,r)}this._eventListeners=f}};function ZM(t,n,a,r){return y(t).addEventListener(n,a,r),!1}Si.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=J_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Wr(c.optionsOrUseCapture),_(this._fragmentFiber.child,!1,KM,t,a,c),r.splice(n,1),f!==null&&f()}};function KM(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Wr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Q_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function J_(t,n,a,r){if(t.length===0)return-1;r=Q_(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Q_(f.optionsOrUseCapture)===r)return c}return-1}Si.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Wr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Wr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},Si.prototype.focus=function(t){_(this._fragmentFiber.child,!0,$_,t,void 0,void 0)};function $_(t,n){return t.tag===6?!1:(t=y(t),lE(t,n))}Si.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,xh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!$_(n[a],t);a--);};function xh(t,n){return n.push(t),!1}Si.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=y(t),t=hl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,QM,t,void 0,void 0))};function QM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Si.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,JM,t,void 0,void 0)};function JM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}Si.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,$M,t,void 0,void 0);for(var a=n=0;a<ji.length;a++){var r=ji[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ji[n++]=r}ji.length=n}};function $M(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var ji=[],Sh=!1;function tE(t,n,a){ji.push({fragmentInstance:t,observer:n,instance:a}),Sh||(Sh=!0,cE(function(){Sh=!1;var r=ji;ji=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}Si.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,eE,t,void 0,void 0),t};function eE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}Si.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},Si.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,xh,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),c=y(a[a.length-1]);var f=b(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),R=c.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&f&&g&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||I||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nE(t,n,a,r,c){var f=Ht(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,z),n===null?n=!1:(_(n,!0,B,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,z),n===null?n=!1:(_(n,!0,U,f,r),f=S,N=S=null,n=f!==null)),n):!1}function tv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Si.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,xh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),tv(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=y(c),tv(c,a)):y(c).scrollIntoView(t),r+=a?-1:1}};function iE(t,n){return t=y(t),ev(t,n),!1}function ev(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function nv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Wr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var g=0,R=0;R<ji.length;R++){var I=ji[R];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(ji[g++]=I)}ji.length=g,f.observe(t)}),ev(t,n))}function aE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Wr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?tE(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function yh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":yh(a),Nt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function sE(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Dt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Oi(t.nextSibling),t===null)break}return null}function rE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Oi(t.nextSibling),t===null))return null;return t}function iv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oi(t.nextSibling),t===null))return null;return t}function Mh(t){return t.data==="$?"||t.data==="$~"}function Eh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function oE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Oi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var bh=null;function av(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Oi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function sv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function lE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function cE(t){j_(function(){j_(function(n){return t(n)})})}function rv(t,n,a){switch(n=hl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function ov(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&We(t,n,r,null,BM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ta&&(t.onclick=null),Nt(t)}function Th(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Nt(t)}var Pi=new Map,lv=new Set;function pl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ua=wt.d;wt.d={f:uE,r:fE,D:dE,C:hE,L:pE,m:mE,X:_E,S:gE,M:vE};function uE(){var t=Ua.f(),n=jc();return t||n}function fE(t){var n=Yt(t);n!==null&&n.tag===5&&n.type==="form"?ug(n):Ua.r(t)}var qr=typeof document>"u"?null:document;function cv(t,n,a){var r=qr;if(r&&typeof n=="string"&&n){var c=Ri(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),lv.has(c)||(lv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Vn(n,"link",t),Bt(n),r.head.appendChild(n)))}}function dE(t){Ua.D(t),cv("dns-prefetch",t,null)}function hE(t,n){Ua.C(t,n),cv("preconnect",t,n)}function pE(t,n,a){Ua.L(t,n,a);var r=qr;if(r&&t&&n){var c='link[rel="preload"][as="'+Ri(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ri(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ri(a.imageSizes)+'"]')):c+='[href="'+Ri(t)+'"]';var f=c;switch(n){case"style":f=Yr(t);break;case"script":f=Zr(t)}if(!(Pi.has(f)||(t=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Pi.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(ml(f))||n==="script"&&r.querySelector(gl(f))))){var g=r.createElement("link");Vn(g,"link",t),n==="style"&&(g[jt]=!0,g.onload=g.onerror=function(){Ee(g)}),Bt(g),r.head.appendChild(g)}}}function mE(t,n){Ua.m(t,n);var a=qr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ri(r)+'"][href="'+Ri(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Zr(t)}if(!Pi.has(f)&&(t=M({rel:"modulepreload",href:t},n),Pi.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(f)))return}r=a.createElement("link"),Vn(r,"link",t),Bt(r),a.head.appendChild(r)}}}function gE(t,n,a){Ua.S(t,n,a);var r=qr;if(r&&t){var c=_e(r).hoistableStyles,f=Yr(t);n=n||"default";var g=c.get(f);if(!g){var R={loading:0,preload:null};if(g=r.querySelector(ml(f)))R.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Pi.get(f))&&Ah(t,a);var I=g=r.createElement("link");Bt(I),Vn(I,"link",t),I._p=new Promise(function($,ut){I.onload=$,I.onerror=ut}),I.addEventListener("load",function(){R.loading|=1}),I.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Jc(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:R},c.set(f,g)}}}function _E(t,n){Ua.X(t,n);var a=qr;if(a&&t){var r=_e(a).hoistableScripts,c=Zr(t),f=r.get(c);f||(f=a.querySelector(gl(c)),f||(t=M({src:t,async:!0},n),(n=Pi.get(c))&&Rh(t,n),f=a.createElement("script"),Bt(f),Vn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function vE(t,n){Ua.M(t,n);var a=qr;if(a&&t){var r=_e(a).hoistableScripts,c=Zr(t),f=r.get(c);f||(f=a.querySelector(gl(c)),f||(t=M({src:t,async:!0,type:"module"},n),(n=Pi.get(c))&&Rh(t,n),f=a.createElement("script"),Bt(f),Vn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function uv(t,n,a,r){var c=(c=sn.current)?pl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Yr(a.href),n=_e(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Yr(a.href);var f=_e(c).hoistableStyles,g=f.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,g),(f=c.querySelector(ml(t)))?f._p||(g.instance=f,g.state.loading=5):(f=Pi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pi.set(t,f)),xE(c,t,f,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zr(a),n=_e(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Yr(t){return'href="'+Ri(t)+'"'}function ml(t){return'link[rel="stylesheet"]['+t+"]"}function fv(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function xE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[jt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[jt]=!0,n.onload=n.onerror=Ee.bind(null,n),Vn(n,"link",a),Bt(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Zr(t){return'[src="'+Ri(t)+'"]'}function gl(t){return"script[async]"+t}function dv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ri(a.href)+'"]');if(r)return n.instance=r,Bt(r),r;var c=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Bt(r),Vn(r,"style",c),Jc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Yr(a.href);var f=t.querySelector(ml(c));if(f)return n.state.loading|=4,n.instance=f,Bt(f),f;r=fv(a),(c=Pi.get(c))&&Ah(r,c),f=(t.ownerDocument||t).createElement("link"),Bt(f);var g=f;return g._p=new Promise(function(R,I){g.onload=R,g.onerror=I}),Vn(f,"link",r),n.state.loading|=4,Jc(f,a.precedence,t),n.instance=f;case"script":return f=Zr(a.src),(c=t.querySelector(gl(f)))?(n.instance=c,Bt(c),c):(r=a,(c=Pi.get(f))&&(r=M({},a),Rh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Bt(c),Vn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Jc(r,a.precedence,t));return n.instance}function Jc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,g=0;g<r.length;g++){var R=r[g];if(R.dataset.precedence===n)f=R;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ah(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Rh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var $c=null;function hv(t,n,a){if($c===null){var r=new Map,c=$c=new Map;c.set(a,r)}else c=$c,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Dt]||f[Mn]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var g=f.getAttribute(n)||"";g=t+g;var R=r.get(g);R?R.push(f):r.set(g,[f])}}return r}function Ch(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function SE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function pv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function mv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function gv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function _v(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=gv(n),t.suspenseyImages.push(n)),t=EE.bind(t),n.decode().then(t,t))}function yE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Yr(r.href),f=n.querySelector(ml(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=_l.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Bt(f);return}f=n.ownerDocument||n,r=fv(r),(c=Pi.get(c))&&Ah(r,c),f=f.createElement("link"),Bt(f);var g=f;g._p=new Promise(function(R,I){g.onload=R,g.onerror=I}),Vn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=_l.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var tu=0;function ME(t,n){return t.stylesheets&&t.count===0&&nu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&nu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&tu===0&&(tu=62500*HM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&nu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>tu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function vv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)nu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function _l(){this.count--,vv(this)}function EE(){this.imgCount--,vv(this)}var eu=null;function nu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,eu=new Map,n.forEach(bE,t),eu=null,_l.call(t))}function bE(t,n){if(!(n.state.loading&4)){var a=eu.get(t);if(a)var r=a.get(null);else{a=new Map,eu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var g=c[f];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}c=n.instance,g=c.getAttribute("data-precedence"),f=a.get(g)||r,f===r&&a.set(null,c),a.set(g,c),this.count++,r=_l.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Kr={$$typeof:it,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function TE(t,n,a,r,c,f,g,R,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fr(0),this.hiddenUpdates=fr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function xv(t,n,a,r,c,f,g,R,I,$,ut,xt){return t=new TE(t,n,a,g,I,$,ut,xt,R),n=1,f===!0&&(n|=24),f=ai(3,null,null,n),t.current=f,f.stateNode=t,n=kf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},qf(f),t}function Sv(t){return t?(t=Mr,t):Mr}function yv(t,n,a,r,c,f){c=Sv(c),r.context===null?r.context=c:r.pendingContext=c,r=es(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ns(t,r,n),a!==null&&(li(a,t,n),Yo(a,t,n))}function Mv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function wh(t,n){Mv(t,n),(t=t.alternate)&&Mv(t,n)}function Ev(t){if(t.tag===13||t.tag===31){var n=zs(t,67108864);n!==null&&li(n,t,67108864),wh(t,67108864)}}function bv(t){if(t.tag===13||t.tag===31){var n=xi();n=No(n);var a=zs(t,n);a!==null&&li(a,t,n),wh(t,n)}}var Qr=!0;function AE(t,n,a,r){var c=yt.T;yt.T=null;var f=wt.p;try{wt.p=2,Dh(t,n,a,r)}finally{wt.p=f,yt.T=c}}function RE(t,n,a,r){var c=yt.T;yt.T=null;var f=wt.p;try{wt.p=8,Dh(t,n,a,r)}finally{wt.p=f,yt.T=c}}function Dh(t,n,a,r){if(Qr){var c=Nh(r);if(c===null)fh(t,n,r,iu,a),Av(t,r);else if(wE(c,t,n,a,r))r.stopPropagation();else if(Av(t,r),n&4&&-1<CE.indexOf(t)){for(;c!==null;){var f=Yt(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var g=Bi(f.pendingLanes);if(g!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;g;){var I=1<<31-Wt(g);R.entanglements[1]|=I,g&=~I}ua(f),(Fe&6)===0&&(Vc=ht()+500,ul(0))}}break;case 31:case 13:R=zs(f,2),R!==null&&li(R,f,2),jc(),wh(f,2)}if(f=Nh(r),f===null&&fh(t,n,r,iu,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else fh(t,n,r,null,a)}}function Nh(t){return t=gf(t),Lh(t)}var iu=null;function Lh(t){if(iu=null,t=Ht(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return iu=t,null}function Tv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_t()){case Ut:return 2;case G:return 8;case gt:case pt:return 32;case Ot:return 268435456;default:return 32}default:return 32}}var Uh=!1,ps=null,ms=null,gs=null,vl=new Map,xl=new Map,_s=[],CE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Av(t,n){switch(t){case"focusin":case"focusout":ps=null;break;case"dragenter":case"dragleave":ms=null;break;case"mouseover":case"mouseout":gs=null;break;case"pointerover":case"pointerout":vl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function Sl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Yt(n),n!==null&&Ev(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function wE(t,n,a,r,c){switch(n){case"focusin":return ps=Sl(ps,t,n,a,r,c),!0;case"dragenter":return ms=Sl(ms,t,n,a,r,c),!0;case"mouseover":return gs=Sl(gs,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return vl.set(f,Sl(vl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,xl.set(f,Sl(xl.get(f)||null,t,n,a,r,c)),!0}return!1}function Rv(t){var n=Ht(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,kl(t.priority,function(){bv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,kl(t.priority,function(){bv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function au(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Nh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);mf=r,a.target.dispatchEvent(r),mf=null}else return n=Yt(a),n!==null&&Ev(n),t.blockedOn=a,!1;n.shift()}return!0}function Cv(t,n,a){au(t)&&a.delete(n)}function DE(){Uh=!1,ps!==null&&au(ps)&&(ps=null),ms!==null&&au(ms)&&(ms=null),gs!==null&&au(gs)&&(gs=null),vl.forEach(Cv),xl.forEach(Cv)}function su(t,n){t.blockedOn===n&&(t.blockedOn=null,Uh||(Uh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,DE)))}var ru=null;function wv(t){ru!==t&&(ru=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ru===t&&(ru=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Lh(r||a)===null)continue;break}var f=Yt(a);f!==null&&(t.splice(n,3),n-=3,pd(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Jr(t){function n(I){return su(I,t)}ps!==null&&su(ps,t),ms!==null&&su(ms,t),gs!==null&&su(gs,t),vl.forEach(n),xl.forEach(n);for(var a=0;a<_s.length;a++){var r=_s[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<_s.length&&(a=_s[0],a.blockedOn===null);)Rv(a),a.blockedOn===null&&_s.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],g=c[In]||null;if(typeof f=="function")g||wv(a);else if(g){var R=null;if(f&&f.hasAttribute("formAction")){if(c=f,g=f[In]||null)R=g.formAction;else if(Lh(c)!==null)continue}else R=g.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),wv(a)}}}function Dv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Oh(t){this._internalRoot=t}ou.prototype.render=Oh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=xi();yv(a,r,t,n,null,null)},ou.prototype.unmount=Oh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;yv(t.current,2,null,t,null,null),jc(),n[C]=null}};function ou(t){this._internalRoot=t}ou.prototype.unstable_scheduleHydration=function(t){if(t){var n=Lo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<_s.length&&n!==0&&n<_s[a].priority;a++);_s.splice(a,0,t),a===0&&Rv(t)}};var Nv=e.version;if(Nv!=="19.3.1")throw Error(s(527,Nv,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var NE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lu.isDisabled&&lu.supportsFiber)try{Qt=lu.inject(NE),ie=lu}catch{}}return Ml.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Sg,f=yg,g=Mg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=xv(t,1,!1,null,null,a,r,null,c,f,g,Dv),t[C]=n.current,uh(t),new Oh(n)},Ml.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Sg,g=yg,R=Mg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=xv(t,1,!0,n,a??null,r,c,I,f,g,R,Dv),n.context=Sv(null),a=n.current,r=xi(),r=No(r),c=es(r),c.callback=null,ns(a,c,r),a=r,n.current.lanes=a,ja(n,a),ua(n),t[C]=n.current,uh(t),new ou(n)},Ml.version="19.3.1",Ml}var Gv;function VE(){if(Gv)return Ih.exports;Gv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ih.exports=GE(),Ih.exports}var kE=VE();const XE=eS(kE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),nS=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=Ye.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},m)=>Ye.createElement("svg",{ref:m,...WE,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:nS("lucide",l),...h},[...d.map(([p,x])=>Ye.createElement(p,x)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=(o,e)=>{const i=Ye.forwardRef(({className:s,...l},u)=>Ye.createElement(qE,{ref:u,iconNode:e,className:nS(`lucide-${jE(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],ZE=On("Box",YE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],Gh=On("ChartColumn",KE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],JE=On("CircleCheck",QE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $E=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],tb=On("Clock",$E);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]],nb=On("Cpu",eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],ab=On("Database",ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]],rb=On("DoorOpen",sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],Vv=On("Flame",ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],kv=On("LayoutGrid",lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],yp=On("Play",cb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],fb=On("RotateCcw",ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Vh=On("ShieldCheck",db);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],pb=On("SlidersVertical",hb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],gb=On("Sun",mb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],Xv=On("TrendingUp",_b);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],xb=On("TriangleAlert",vb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],yb=On("Volume2",Sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Eb=On("VolumeX",Mb),bb="";async function rf(o,e={}){const i=await fetch(`${bb}${o}`,{headers:{"Content-Type":"application/json"},...e}),s=await i.json();if(!i.ok)throw new Error(s.error||`Error HTTP ${i.status}`);return s}function Tb(){return rf("/api/scenarios")}function jv(o){return rf("/api/optimize",{method:"POST",body:JSON.stringify(o)})}function Ab(o){return rf("/api/compare",{method:"POST",body:JSON.stringify(o)})}function Rb(o){return rf("/api/validate-brute-force",{method:"POST",body:JSON.stringify(o)})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hm="187",So={ROTATE:0,DOLLY:1,PAN:2},xo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cb=0,Wv=1,wb=2,Hu=1,iS=2,Ll=3,ar=0,fi=1,Ha=2,yo=0,Ol=1,qv=2,Yv=3,Zv=4,Db=5,_o=100,Nb=101,Lb=102,Ub=103,Ob=104,Pb=200,zb=201,Ib=202,Bb=203,aS=204,sS=205,Fb=206,Hb=207,Gb=208,Vb=209,kb=210,Xb=211,jb=212,Wb=213,qb=214,Mp=0,Ep=1,bp=2,zl=3,Tp=4,Ap=5,Rp=6,Cp=7,rS=0,Yb=1,Zb=2,Va=0,oS=1,lS=2,cS=3,uS=4,fS=5,dS=6,hS=7,pS=300,Eo=301,Il=302,kh=303,Xh=304,wp=1e3,Ga=1001,Dp=1002,Xn=1003,Kb=1004,cu=1005,ui=1006,jh=1007,Ts=1008,Ei=1009,mS=1010,gS=1011,Bl=1012,pm=1013,_a=1014,pa=1015,va=1016,mm=1017,gm=1018,bo=1020,_S=35902,vS=35899,xS=1021,SS=1022,ma=1023,Cs=1026,As=1027,yS=1028,_m=1029,sr=1030,vm=1031,xm=1033,Gu=33776,Vu=33777,ku=33778,Xu=33779,Np=35840,Lp=35841,Up=35842,Op=35843,Pp=36196,zp=37492,Ip=37496,Bp=37488,Fp=37489,Yu=37490,Hp=37491,Gp=37808,Vp=37809,kp=37810,Xp=37811,jp=37812,Wp=37813,qp=37814,Yp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,$p=37820,tm=37821,em=36492,nm=36494,im=36495,am=36283,sm=36284,Zu=36285,rm=36286,Qb=3200,om=0,Jb=1,bs="",Ii="srgb",Ku="srgb-linear",Qu="linear",qe="srgb",Wh=7680,$b=519,t1=512,e1=513,n1=514,MS=515,i1=516,a1=517,ES=518,bS=519,TS=35044,Kv="300 es",Ki=2e3,Fl=2001;function s1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ju(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function r1(){const o=Ju("canvas");return o.style.display="block",o}const Qv={};function $u(...o){const e="THREE."+o.shift();console.log(e,...o)}function AS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function he(...o){o=AS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Pe(...o){o=AS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function ju(...o){const e=o.join(" ");e in Qv||(Qv[e]=!0,he(...o))}function o1(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const l1={[Mp]:Mp,[bp]:Rp,[Tp]:Tp,[zl]:Ap,[Ep]:Ep,[Rp]:bp,[Cp]:Cp,[Ap]:zl};class Ns{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pl=Math.PI/180,lm=180/Math.PI;function or(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(qn[o&255]+qn[o>>8&255]+qn[o>>16&255]+qn[o>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[i&63|128]+qn[i>>8&255]+"-"+qn[i>>16&255]+qn[i>>24&255]+qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function c1(o,e){return(o%e+e)%e}function qh(o,e,i){return(1-i)*o+i*e}function u1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function of(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function RS(o,e){if(e.constructor===Float32Array)return o;const i=of(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function CS(o,e){if(e.constructor===Float32Array)return o;const i=of(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const f1={DEG2RAD:Pl},Am=class Am{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Am.prototype.isVector2=!0;let ae=Am;class ws{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let m=s[l+0],p=s[l+1],x=s[l+2],_=s[l+3],v=u[d+0],b=u[d+1],T=u[d+2],w=u[d+3];if(_!==w||m!==v||p!==b||x!==T){let y=m*v+p*b+x*T+_*w;y<0&&(v=-v,b=-b,T=-T,w=-w,y=-y);let S=1-h;if(y<.9995){const N=Math.acos(y),B=Math.sin(N);S=Math.sin(S*N)/B,h=Math.sin(h*N)/B,m=m*S+v*h,p=p*S+b*h,x=x*S+T*h,_=_*S+w*h}else{m=m*S+v*h,p=p*S+b*h,x=x*S+T*h,_=_*S+w*h;const N=1/Math.sqrt(m*m+p*p+x*x+_*_);m*=N,p*=N,x*=N,_*=N}}e[i]=m,e[i+1]=p,e[i+2]=x,e[i+3]=_}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],m=s[l+1],p=s[l+2],x=s[l+3],_=u[d],v=u[d+1],b=u[d+2],T=u[d+3];return e[i]=h*T+x*_+m*b-p*v,e[i+1]=m*T+x*v+p*_-h*b,e[i+2]=p*T+x*b+h*v-m*_,e[i+3]=x*T-h*_-m*v-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(s/2),x=h(l/2),_=h(u/2),v=m(s/2),b=m(l/2),T=m(u/2);switch(d){case"XYZ":this._x=v*x*_+p*b*T,this._y=p*b*_-v*x*T,this._z=p*x*T+v*b*_,this._w=p*x*_-v*b*T;break;case"YXZ":this._x=v*x*_+p*b*T,this._y=p*b*_-v*x*T,this._z=p*x*T-v*b*_,this._w=p*x*_+v*b*T;break;case"ZXY":this._x=v*x*_-p*b*T,this._y=p*b*_+v*x*T,this._z=p*x*T+v*b*_,this._w=p*x*_-v*b*T;break;case"ZYX":this._x=v*x*_-p*b*T,this._y=p*b*_+v*x*T,this._z=p*x*T-v*b*_,this._w=p*x*_+v*b*T;break;case"YZX":this._x=v*x*_+p*b*T,this._y=p*b*_+v*x*T,this._z=p*x*T-v*b*_,this._w=p*x*_-v*b*T;break;case"XZY":this._x=v*x*_-p*b*T,this._y=p*b*_-v*x*T,this._z=p*x*T+v*b*_,this._w=p*x*_+v*b*T;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],p=i[2],x=i[6],_=i[10],v=s+h+_;if(v>0){const b=.5/Math.sqrt(v+1);this._w=.25/b,this._x=(x-m)*b,this._y=(u-p)*b,this._z=(d-l)*b}else if(s>h&&s>_){const b=2*Math.sqrt(1+s-h-_);this._w=(x-m)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(u+p)/b}else if(h>_){const b=2*Math.sqrt(1+h-s-_);this._w=(u-p)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(m+x)/b}else{const b=2*Math.sqrt(1+_-s-h);this._w=(d-l)/b,this._x=(u+p)/b,this._y=(m+x)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,p=i._z,x=i._w;return this._x=s*x+d*h+l*p-u*m,this._y=l*x+d*m+u*h-s*p,this._z=u*x+d*p+s*m-l*h,this._w=d*x-s*h-l*m-u*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),x=Math.sin(p);m=Math.sin(m*p)/x,i=Math.sin(i*p)/x,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rm=class Rm{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Jv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Jv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*s),x=2*(h*i-u*l),_=2*(u*s-d*i);return this.x=i+m*p+d*_-h*x,this.y=s+m*x+h*p-u*_,this.z=l+m*_+u*x-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rm.prototype.isVector3=!0;let et=Rm;const Yh=new et,Jv=new ws,Cm=class Cm{constructor(e,i,s,l,u,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,p)}set(e,i,s,l,u,d,h,m,p){const x=this.elements;return x[0]=e,x[1]=l,x[2]=h,x[3]=i,x[4]=u,x[5]=m,x[6]=s,x[7]=d,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],x=s[4],_=s[7],v=s[2],b=s[5],T=s[8],w=l[0],y=l[3],S=l[6],N=l[1],B=l[4],U=l[7],z=l[2],O=l[5],M=l[8];return u[0]=d*w+h*N+m*z,u[3]=d*y+h*B+m*O,u[6]=d*S+h*U+m*M,u[1]=p*w+x*N+_*z,u[4]=p*y+x*B+_*O,u[7]=p*S+x*U+_*M,u[2]=v*w+b*N+T*z,u[5]=v*y+b*B+T*O,u[8]=v*S+b*U+T*M,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],x=e[8];return i*d*x-i*h*p-s*u*x+s*h*m+l*u*p-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],x=e[8],_=x*d-h*p,v=h*m-x*u,b=p*u-d*m,T=i*_+s*v+l*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=_*w,e[1]=(l*p-x*s)*w,e[2]=(h*s-l*d)*w,e[3]=v*w,e[4]=(x*i-l*m)*w,e[5]=(l*u-h*i)*w,e[6]=b*w,e[7]=(s*m-p*i)*w,e[8]=(d*i-s*u)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const m=Math.cos(u),p=Math.sin(u);return this.set(s*m,s*p,-s*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return ju("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(e,i)),this}rotate(e){return ju("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-e)),this}translate(e,i){return ju("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cm.prototype.isMatrix3=!0;let me=Cm;const Zh=new me,$v=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tx=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d1(){const o={enabled:!0,workingColorSpace:Ku,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===qe&&(l.r=ka(l.r),l.g=ka(l.g),l.b=ka(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===qe&&(l.r=Mo(l.r),l.g=Mo(l.g),l.b=Mo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===bs?Qu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Ku]:{primaries:e,whitePoint:s,transfer:Qu,toXYZ:$v,fromXYZ:tx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:e,whitePoint:s,transfer:qe,toXYZ:$v,fromXYZ:tx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}}),o}const Le=d1();function ka(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $r;class h1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{$r===void 0&&($r=Ju("canvas")),$r.width=e.width,$r.height=e.height;const l=$r.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=$r}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ju("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=ka(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ka(i[s]/255)*255):i[s]=ka(i[s]);return{data:i,width:e.width,height:e.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let p1=0;class Sm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(Kh(l[d].image)):u.push(Kh(l[d]))}else u=Kh(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Kh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?h1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let m1=0;const Qh=new et;class Zn extends Ns{constructor(e=Zn.DEFAULT_IMAGE,i=Zn.DEFAULT_MAPPING,s=Ga,l=Ga,u=ui,d=Ts,h=ma,m=Ei,p=Zn.DEFAULT_ANISOTROPY,x=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=or(),this.name="",this.source=new Sm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){he(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){he(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wp:e.x=e.x-Math.floor(e.x);break;case Ga:e.x=e.x<0?0:1;break;case Dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wp:e.y=e.y-Math.floor(e.y);break;case Ga:e.y=e.y<0?0:1;break;case Dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=pS;Zn.DEFAULT_ANISOTROPY=1;const wm=class wm{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,p=m[0],x=m[4],_=m[8],v=m[1],b=m[5],T=m[9],w=m[2],y=m[6],S=m[10];if(Math.abs(x-v)<.01&&Math.abs(_-w)<.01&&Math.abs(T-y)<.01){if(Math.abs(x+v)<.1&&Math.abs(_+w)<.1&&Math.abs(T+y)<.1&&Math.abs(p+b+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(p+1)/2,U=(b+1)/2,z=(S+1)/2,O=(x+v)/4,M=(_+w)/4,D=(T+y)/4;return B>U&&B>z?B<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(B),l=O/s,u=M/s):U>z?U<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(U),s=O/l,u=D/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=M/u,l=D/u),this.set(s,l,u,i),this}let N=Math.sqrt((y-T)*(y-T)+(_-w)*(_-w)+(v-x)*(v-x));return Math.abs(N)<.001&&(N=1),this.x=(y-T)/N,this.y=(_-w)/N,this.z=(v-x)/N,this.w=Math.acos((p+b+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wm.prototype.isVector4=!0;let fn=wm;class g1 extends Ns{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Zn({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Sm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ga extends g1{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class wS extends Zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _1 extends Zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const sf=class sf{constructor(e,i,s,l,u,d,h,m,p,x,_,v,b,T,w,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,p,x,_,v,b,T,w,y)}set(e,i,s,l,u,d,h,m,p,x,_,v,b,T,w,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=u,S[5]=d,S[9]=h,S[13]=m,S[2]=p,S[6]=x,S[10]=_,S[14]=v,S[3]=b,S[7]=T,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/to.setFromMatrixColumn(e,0).length(),u=1/to.setFromMatrixColumn(e,1).length(),d=1/to.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),x=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=d*x,b=d*_,T=h*x,w=h*_;i[0]=m*x,i[4]=-m*_,i[8]=p,i[1]=b+T*p,i[5]=v-w*p,i[9]=-h*m,i[2]=w-v*p,i[6]=T+b*p,i[10]=d*m}else if(e.order==="YXZ"){const v=m*x,b=m*_,T=p*x,w=p*_;i[0]=v+w*h,i[4]=T*h-b,i[8]=d*p,i[1]=d*_,i[5]=d*x,i[9]=-h,i[2]=b*h-T,i[6]=w+v*h,i[10]=d*m}else if(e.order==="ZXY"){const v=m*x,b=m*_,T=p*x,w=p*_;i[0]=v-w*h,i[4]=-d*_,i[8]=T+b*h,i[1]=b+T*h,i[5]=d*x,i[9]=w-v*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const v=d*x,b=d*_,T=h*x,w=h*_;i[0]=m*x,i[4]=T*p-b,i[8]=v*p+w,i[1]=m*_,i[5]=w*p+v,i[9]=b*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const v=d*m,b=d*p,T=h*m,w=h*p;i[0]=m*x,i[4]=w-v*_,i[8]=T*_+b,i[1]=_,i[5]=d*x,i[9]=-h*x,i[2]=-p*x,i[6]=b*_+T,i[10]=v-w*_}else if(e.order==="XZY"){const v=d*m,b=d*p,T=h*m,w=h*p;i[0]=m*x,i[4]=-_,i[8]=p*x,i[1]=v*_+w,i[5]=d*x,i[9]=b*_-T,i[2]=T*_-b,i[6]=h*x,i[10]=w*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v1,e,x1)}lookAt(e,i,s){const l=this.elements;return yi.subVectors(e,i),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),xs.crossVectors(s,yi),xs.lengthSq()===0&&(Math.abs(s.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),xs.crossVectors(s,yi)),xs.normalize(),uu.crossVectors(yi,xs),l[0]=xs.x,l[4]=uu.x,l[8]=yi.x,l[1]=xs.y,l[5]=uu.y,l[9]=yi.y,l[2]=xs.z,l[6]=uu.z,l[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],x=s[1],_=s[5],v=s[9],b=s[13],T=s[2],w=s[6],y=s[10],S=s[14],N=s[3],B=s[7],U=s[11],z=s[15],O=l[0],M=l[4],D=l[8],W=l[12],H=l[1],V=l[5],K=l[9],ct=l[13],k=l[2],it=l[6],Y=l[10],q=l[14],dt=l[3],nt=l[7],F=l[11],mt=l[15];return u[0]=d*O+h*H+m*k+p*dt,u[4]=d*M+h*V+m*it+p*nt,u[8]=d*D+h*K+m*Y+p*F,u[12]=d*W+h*ct+m*q+p*mt,u[1]=x*O+_*H+v*k+b*dt,u[5]=x*M+_*V+v*it+b*nt,u[9]=x*D+_*K+v*Y+b*F,u[13]=x*W+_*ct+v*q+b*mt,u[2]=T*O+w*H+y*k+S*dt,u[6]=T*M+w*V+y*it+S*nt,u[10]=T*D+w*K+y*Y+S*F,u[14]=T*W+w*ct+y*q+S*mt,u[3]=N*O+B*H+U*k+z*dt,u[7]=N*M+B*V+U*it+z*nt,u[11]=N*D+B*K+U*Y+z*F,u[15]=N*W+B*ct+U*q+z*mt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],p=e[13],x=e[2],_=e[6],v=e[10],b=e[14],T=e[3],w=e[7],y=e[11],S=e[15],N=m*b-p*v,B=h*b-p*_,U=h*v-m*_,z=d*b-p*x,O=d*v-m*x,M=d*_-h*x;return i*(w*N-y*B+S*U)-s*(T*N-y*z+S*O)+l*(T*B-w*z+S*M)-u*(T*U-w*O+y*M)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],d=e[5],h=e[9],m=e[2],p=e[6],x=e[10];return i*(d*x-h*p)-s*(u*x-h*m)+l*(u*p-d*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],x=e[8],_=e[9],v=e[10],b=e[11],T=e[12],w=e[13],y=e[14],S=e[15],N=i*h-s*d,B=i*m-l*d,U=i*p-u*d,z=s*m-l*h,O=s*p-u*h,M=l*p-u*m,D=x*w-_*T,W=x*y-v*T,H=x*S-b*T,V=_*y-v*w,K=_*S-b*w,ct=v*S-b*y,k=N*ct-B*K+U*V+z*H-O*W+M*D;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/k;return e[0]=(h*ct-m*K+p*V)*it,e[1]=(l*K-s*ct-u*V)*it,e[2]=(w*M-y*O+S*z)*it,e[3]=(v*O-_*M-b*z)*it,e[4]=(m*H-d*ct-p*W)*it,e[5]=(i*ct-l*H+u*W)*it,e[6]=(y*U-T*M-S*B)*it,e[7]=(x*M-v*U+b*B)*it,e[8]=(d*K-h*H+p*D)*it,e[9]=(s*H-i*K-u*D)*it,e[10]=(T*O-w*U+S*N)*it,e[11]=(_*U-x*O-b*N)*it,e[12]=(h*W-d*V-m*D)*it,e[13]=(i*V-s*W+l*D)*it,e[14]=(w*B-T*z-y*N)*it,e[15]=(x*z-_*B+v*N)*it,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,m=e.z,p=u*d,x=u*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,x*h+s,x*m-l*d,0,p*m-l*h,x*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,p=u+u,x=d+d,_=h+h,v=u*p,b=u*x,T=u*_,w=d*x,y=d*_,S=h*_,N=m*p,B=m*x,U=m*_,z=s.x,O=s.y,M=s.z;return l[0]=(1-(w+S))*z,l[1]=(b+U)*z,l[2]=(T-B)*z,l[3]=0,l[4]=(b-U)*O,l[5]=(1-(v+S))*O,l[6]=(y+N)*O,l[7]=0,l[8]=(T+B)*M,l[9]=(y-N)*M,l[10]=(1-(v+w))*M,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=to.set(l[0],l[1],l[2]).length();const h=to.set(l[4],l[5],l[6]).length(),m=to.set(l[8],l[9],l[10]).length();u<0&&(d=-d),Wi.copy(this);const p=1/d,x=1/h,_=1/m;return Wi.elements[0]*=p,Wi.elements[1]*=p,Wi.elements[2]*=p,Wi.elements[4]*=x,Wi.elements[5]*=x,Wi.elements[6]*=x,Wi.elements[8]*=_,Wi.elements[9]*=_,Wi.elements[10]*=_,i.setFromRotationMatrix(Wi),s.x=d,s.y=h,s.z=m,this}makePerspective(e,i,s,l,u,d,h=Ki,m=!1){const p=this.elements,x=2*u/(i-e),_=2*u/(s-l),v=(i+e)/(i-e),b=(s+l)/(s-l);let T,w;if(m)T=u/(d-u),w=d*u/(d-u);else if(h===Ki)T=-(d+u)/(d-u),w=-2*d*u/(d-u);else if(h===Fl)T=-d/(d-u),w=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=Ki,m=!1){const p=this.elements,x=2/(i-e),_=2/(s-l),v=-(i+e)/(i-e),b=-(s+l)/(s-l);let T,w;if(m)T=1/(d-u),w=d/(d-u);else if(h===Ki)T=-2/(d-u),w=-(d+u)/(d-u);else if(h===Fl)T=-1/(d-u),w=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=_,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=T,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};sf.prototype.isMatrix4=!0;let an=sf;const to=new et,Wi=new an,v1=new et(0,0,0),x1=new et(1,1,1),xs=new et,uu=new et,yi=new et,ex=new an,nx=new ws;class Ds{constructor(e=0,i=0,s=0,l=Ds.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],p=l[5],x=l[9],_=l[2],v=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,b),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,b),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Re(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,b),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-x,b),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return ex.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ex,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return nx.setFromEuler(this),this.setFromQuaternion(nx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ds.DEFAULT_ORDER="XYZ";class DS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let S1=0;const ix=new et,eo=new ws,Oa=new an,fu=new et,El=new et,y1=new et,M1=new ws,ax=new et(1,0,0),sx=new et(0,1,0),rx=new et(0,0,1),ox={type:"added"},E1={type:"removed"},no={type:"childadded",child:null},Jh={type:"childremoved",child:null};class Un extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const e=new et,i=new Ds,s=new ws,l=new et(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new an},normalMatrix:{value:new me}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new DS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(ax,e)}rotateY(e){return this.rotateOnAxis(sx,e)}rotateZ(e){return this.rotateOnAxis(rx,e)}translateOnAxis(e,i){return ix.copy(e).applyQuaternion(this.quaternion),this.position.add(ix.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(ax,e)}translateY(e){return this.translateOnAxis(sx,e)}translateZ(e){return this.translateOnAxis(rx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?fu.copy(e):fu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oa.lookAt(El,fu,this.up):Oa.lookAt(fu,El,this.up),this.quaternion.setFromRotationMatrix(Oa),l&&(Oa.extractRotation(l.matrixWorld),eo.setFromRotationMatrix(Oa),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ox),no.child=e,this.dispatchEvent(no),no.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(E1),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ox),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,M1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,x=m.length;p<x;p++){const _=m[p];u(e.shapes,_)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),x=d(e.images),_=d(e.shapes),v=d(e.skeletons),b=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),x.length>0&&(s.images=x),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),b.length>0&&(s.animations=b),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const m=[];for(const p in h){const x=h[p];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Un.DEFAULT_UP=new et(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qi extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b1={type:"move"};class $h{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const w of e.hand.values()){const y=i.getJointPose(w,s),S=this._getHandJoint(p,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const x=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=x.position.distanceTo(_.position),b=.02,T=.005;p.inputState.pinching&&v>b+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=b-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Qi;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const NS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},du={h:0,s:0,l:0};function tp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class De{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=c1(e,1),i=Re(i,0,1),s=Re(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=tp(d,u,e+1/3),this.g=tp(d,u,e),this.b=tp(d,u,e-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(e,i=Ii){function s(u){u!==void 0&&parseFloat(u)<1&&he("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:he("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);he("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ii){const s=NS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):he("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ka(e.r),this.g=ka(e.g),this.b=ka(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ii){return Le.workingToColorSpace(Yn.copy(this),e),Math.round(Re(Yn.r*255,0,255))*65536+Math.round(Re(Yn.g*255,0,255))*256+Math.round(Re(Yn.b*255,0,255))}getHexString(e=Ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.workingToColorSpace(Yn.copy(this),i);const s=Yn.r,l=Yn.g,u=Yn.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let m,p;const x=(h+d)/2;if(h===d)m=0,p=0;else{const _=d-h;switch(p=x<=.5?_/(d+h):_/(2-d-h),d){case s:m=(l-u)/_+(l<u?6:0);break;case l:m=(u-s)/_+2;break;case u:m=(s-l)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=x,e}getRGB(e,i=Le.workingColorSpace){return Le.workingToColorSpace(Yn.copy(this),i),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=Ii){Le.workingToColorSpace(Yn.copy(this),e);const i=Yn.r,s=Yn.g,l=Yn.b;return e!==Ii?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+i,Ss.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ss),e.getHSL(du);const s=qh(Ss.h,du.h,i),l=qh(Ss.s,du.s,i),u=qh(Ss.l,du.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new De;De.NAMES=NS;class T1 extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const qi=new et,Pa=new et,ep=new et,za=new et,io=new et,ao=new et,lx=new et,np=new et,ip=new et,ap=new et,sp=new fn,rp=new fn,op=new fn;class bi{constructor(e=new et,i=new et,s=new et){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),qi.subVectors(e,i),l.cross(qi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){qi.subVectors(l,i),Pa.subVectors(s,i),ep.subVectors(e,i);const d=qi.dot(qi),h=qi.dot(Pa),m=qi.dot(ep),p=Pa.dot(Pa),x=Pa.dot(ep),_=d*p-h*h;if(_===0)return u.set(0,0,0),null;const v=1/_,b=(p*m-h*x)*v,T=(d*x-h*m)*v;return u.set(1-b-T,T,b)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,i,s,l,u,d,h,m){return this.getBarycoord(e,i,s,l,za)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,za.x),m.addScaledVector(d,za.y),m.addScaledVector(h,za.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return sp.setScalar(0),rp.setScalar(0),op.setScalar(0),sp.fromBufferAttribute(e,i),rp.fromBufferAttribute(e,s),op.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(sp,u.x),d.addScaledVector(rp,u.y),d.addScaledVector(op,u.z),d}static isFrontFacing(e,i,s,l){return qi.subVectors(s,i),Pa.subVectors(e,i),qi.cross(Pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),qi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return bi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return bi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;io.subVectors(l,s),ao.subVectors(u,s),np.subVectors(e,s);const m=io.dot(np),p=ao.dot(np);if(m<=0&&p<=0)return i.copy(s);ip.subVectors(e,l);const x=io.dot(ip),_=ao.dot(ip);if(x>=0&&_<=x)return i.copy(l);const v=m*_-x*p;if(v<=0&&m>=0&&x<=0&&m-x>0)return d=m/(m-x),i.copy(s).addScaledVector(io,d);ap.subVectors(e,u);const b=io.dot(ap),T=ao.dot(ap);if(T>=0&&b<=T)return i.copy(u);const w=b*p-m*T;if(w<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(s).addScaledVector(ao,h);const y=x*T-b*_;if(y<=0&&_-x>=0&&b-T>=0)return lx.subVectors(u,l),h=(_-x)/(_-x+(b-T)),i.copy(l).addScaledVector(lx,h);const S=1/(y+w+v);return d=w*S,h=v*S,i.copy(s).addScaledVector(io,d).addScaledVector(ao,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gl{constructor(e=new et(1/0,1/0,1/0),i=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Yi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Yi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Yi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Yi):Yi.fromBufferAttribute(u,d),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),hu.copy(s.boundingBox)),hu.applyMatrix4(e.matrixWorld),this.union(hu)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bl),pu.subVectors(this.max,bl),so.subVectors(e.a,bl),ro.subVectors(e.b,bl),oo.subVectors(e.c,bl),ys.subVectors(ro,so),Ms.subVectors(oo,ro),tr.subVectors(so,oo);let i=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-tr.z,tr.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,tr.z,0,-tr.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-tr.y,tr.x,0];return!lp(i,so,ro,oo,pu)||(i=[1,0,0,0,1,0,0,0,1],!lp(i,so,ro,oo,pu))?!1:(mu.crossVectors(ys,Ms),i=[mu.x,mu.y,mu.z],lp(i,so,ro,oo,pu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ia),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ia=[new et,new et,new et,new et,new et,new et,new et,new et],Yi=new et,hu=new Gl,so=new et,ro=new et,oo=new et,ys=new et,Ms=new et,tr=new et,bl=new et,pu=new et,mu=new et,er=new et;function lp(o,e,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){er.fromArray(o,u);const h=l.x*Math.abs(er.x)+l.y*Math.abs(er.y)+l.z*Math.abs(er.z),m=e.dot(er),p=i.dot(er),x=s.dot(er);if(Math.max(-Math.max(m,p,x),Math.min(m,p,x))>h)return!1}return!0}const yn=new et,gu=new ae;let A1=0;class Rs extends Ns{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=TS,this.updateRanges=[],this.gpuType=pa,this.version=0,this._normalizationScale=e!==void 0?of(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)gu.fromBufferAttribute(this,i),gu.applyMatrix3(e),this.setXY(i,gu.x,gu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):RS(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):CS(e,this.array)}}class LS extends Rs{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class US extends Rs{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ni extends Rs{constructor(e,i,s){super(new Float32Array(e),i,s)}}const R1=new Gl,Tl=new et,cp=new et;class lf{constructor(e=new et,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):R1.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Tl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(cp)),this.expandByPoint(Tl.copy(e.center).sub(cp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let C1=0;const zi=new an,up=new Un,lo=new et,Mi=new Gl,Al=new Gl,Nn=new et;class $i extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s1(e)?US:LS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new me().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,i,s){return zi.makeTranslation(e,i,s),this.applyMatrix4(zi),this}scale(e,i,s){return zi.makeScale(e,i,s),this.applyMatrix4(zi),this}lookAt(e){return up.lookAt(e),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ni(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Mi.setFromBufferAttribute(u),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(e){const s=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Al.setFromBufferAttribute(h),this.morphTargetsRelative?(Nn.addVectors(Mi.min,Al.min),Mi.expandByPoint(Nn),Nn.addVectors(Mi.max,Al.max),Mi.expandByPoint(Nn)):(Mi.expandByPoint(Al.min),Mi.expandByPoint(Al.max))}Mi.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)Nn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Nn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let p=0,x=h.count;p<x;p++)Nn.fromBufferAttribute(h,p),m&&(lo.fromBufferAttribute(e,p),Nn.add(lo)),l=Math.max(l,s.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new Rs(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(s.count);for(let W=0;W<s.count;W++)h[W]=new et,m[W]=new et;const x=new et,_=new et,v=new et,b=new ae,T=new ae,w=new ae,y=new et,S=new et;function N(W,H,V){p[W]=p[H]=p[V]=1,x.fromBufferAttribute(s,W),_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,V),b.fromBufferAttribute(u,W),T.fromBufferAttribute(u,H),w.fromBufferAttribute(u,V),_.sub(x),v.sub(x),T.sub(b),w.sub(b);const K=1/(T.x*w.y-w.x*T.y);isFinite(K)&&(y.copy(_).multiplyScalar(w.y).addScaledVector(v,-T.y).multiplyScalar(K),S.copy(v).multiplyScalar(T.x).addScaledVector(_,-w.x).multiplyScalar(K),h[W].add(y),h[H].add(y),h[V].add(y),m[W].add(S),m[H].add(S),m[V].add(S))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let W=0,H=B.length;W<H;++W){const V=B[W],K=V.start,ct=V.count;for(let k=K,it=K+ct;k<it;k+=3)N(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const U=new et,z=new et,O=new et,M=new et;function D(W){O.fromBufferAttribute(l,W),M.copy(O);const H=h[W];U.copy(H),U.sub(O.multiplyScalar(O.dot(H))).normalize(),z.crossVectors(M,H);const K=z.dot(m[W])<0?-1:1;d.setXYZW(W,U.x,U.y,U.z,K)}for(let W=0,H=s.count;W<H;++W)p[W]&&D(W);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Rs(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,b=s.count;v<b;v++)s.setXYZ(v,0,0,0);const l=new et,u=new et,d=new et,h=new et,m=new et,p=new et,x=new et,_=new et;if(e)for(let v=0,b=e.count;v<b;v+=3){const T=e.getX(v+0),w=e.getX(v+1),y=e.getX(v+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,y),x.subVectors(d,u),_.subVectors(l,u),x.cross(_),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,w),p.fromBufferAttribute(s,y),h.add(x),m.add(x),p.add(x),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(w,m.x,m.y,m.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let v=0,b=i.count;v<b;v+=3)l.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),x.subVectors(d,u),_.subVectors(l,u),x.cross(_),s.setXYZ(v+0,x.x,x.y,x.z),s.setXYZ(v+1,x.x,x.y,x.z),s.setXYZ(v+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Nn.fromBufferAttribute(e,i),Nn.normalize(),e.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(h,m){const p=h.array,x=h.itemSize,_=h.normalized,v=new p.constructor(m.length*x);let b=0,T=0;for(let w=0,y=m.length;w<y;w++){h.isInterleavedBufferAttribute?b=m[w]*h.data.stride+h.offset:b=m[w]*x;for(let S=0;S<x;S++)v[T++]=p[b++]}return new Rs(v,x,_)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new $i,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let x=0,_=p.length;x<_;x++){const v=p[x],b=e(v,s);m.push(b)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],x=[];for(let _=0,v=p.length;_<v;_++){const b=p[_];x.push(b.toJSON(e.data))}x.length>0&&(l[m]=x,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const x=l[p];this.setAttribute(p,x.clone(i))}const u=e.morphAttributes;for(const p in u){const x=[],_=u[p];for(let v=0,b=_.length;v<b;v++)x.push(_[v].clone(i));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,x=d.length;p<x;p++){const _=d[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class w1{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=TS,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,u=this.stride;l<u;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=cx(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=this.array.slice(0).buffer);const s=new this.array.constructor(e.arrayBuffers[i]),l=new this.constructor(s,this.stride);return l.setUsage(this.usage),l}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const i=cx(this.array);e.arrayBuffers[i]===void 0&&(e.arrayBuffers[i]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:i,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function cx(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=or()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const ti=new et;class tf{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l,this._normalizationScale=e!==void 0?of(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)ti.fromBufferAttribute(this,i),ti.applyMatrix4(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)ti.fromBufferAttribute(this,i),ti.applyNormalMatrix(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)ti.fromBufferAttribute(this,i),ti.transformDirection(e),this.setXYZ(i,ti.x,ti.y,ti.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=u,this}clone(e){if(e===void 0){$u("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return new Rs(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new tf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$u("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let u=0;u<this.itemSize;u++)i.push(this.data.array[l+u])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):RS(e,this.data.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):CS(e,this.data.array)}}const fp=new et,D1=new et,N1=new me;class Fa{constructor(e=new et(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=fp.subVectors(s,i).cross(D1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(fp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||N1.getNormalMatrix(e),l=this.coplanarPoint(fp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let L1=0;class lr extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Ol,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aS,this.blendDst=sS,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=zl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$b,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wh,this.stencilZFail=Wh,this.stencilZPass=Wh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){he(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){he(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Fa().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ae().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class OS extends lr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let co;const Rl=new et,uo=new et,fo=new et,ho=new ae,Cl=new ae,PS=new an,_u=new et,wl=new et,vu=new et,ux=new ae,dp=new ae,fx=new ae;class U1 extends Un{constructor(e=new OS){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new $i;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new w1(i,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new tf(s,3,0,!1)),co.setAttribute("uv",new tf(s,2,3,!1))}this.geometry=co,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,i){e.camera===null&&Pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),PS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-fo.z);const s=this.material.rotation;let l,u;s!==0&&(u=Math.cos(s),l=Math.sin(s));const d=this.center;xu(_u.set(-.5,-.5,0),fo,d,uo,l,u),xu(wl.set(.5,-.5,0),fo,d,uo,l,u),xu(vu.set(.5,.5,0),fo,d,uo,l,u),ux.set(0,0),dp.set(1,0),fx.set(1,1);let h=e.ray.intersectTriangle(_u,wl,vu,!1,Rl);if(h===null&&(xu(wl.set(-.5,.5,0),fo,d,uo,l,u),dp.set(0,1),h=e.ray.intersectTriangle(_u,vu,wl,!1,Rl),h===null))return;const m=e.ray.origin.distanceTo(Rl);m<e.near||m>e.far||i.push({distance:m,point:Rl.clone(),uv:bi.getInterpolation(Rl,_u,wl,vu,ux,dp,fx,new ae),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const i=super.toJSON(e);return i.object.center=this.center.toArray(),i}}function xu(o,e,i,s,l,u){ho.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Cl.x=u*ho.x-l*ho.y,Cl.y=l*ho.x+u*ho.y):Cl.copy(ho),o.copy(e),o.x+=Cl.x,o.y+=Cl.y,o.applyMatrix4(PS)}const Ba=new et,hp=new et,Su=new et,yu=new et;class ym{constructor(e=new et,i=new et(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ba)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ba.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ba.copy(this.origin).addScaledVector(this.direction,i),Ba.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){hp.copy(e).add(i).multiplyScalar(.5),Su.copy(i).sub(e).normalize(),yu.copy(this.origin).sub(hp);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Su),h=yu.dot(this.direction),m=-yu.dot(Su),p=yu.lengthSq(),x=Math.abs(1-d*d);let _,v,b,T;if(x>0)if(_=d*m-h,v=d*h-m,T=u*x,_>=0)if(v>=-T)if(v<=T){const w=1/x;_*=w,v*=w,b=_*(_+d*v+2*h)+v*(d*_+v+2*m)+p}else v=u,_=Math.max(0,-(d*v+h)),b=-_*_+v*(v+2*m)+p;else v=-u,_=Math.max(0,-(d*v+h)),b=-_*_+v*(v+2*m)+p;else v<=-T?(_=Math.max(0,-(-d*u+h)),v=_>0?-u:Math.min(Math.max(-u,-m),u),b=-_*_+v*(v+2*m)+p):v<=T?(_=0,v=Math.min(Math.max(-u,-m),u),b=v*(v+2*m)+p):(_=Math.max(0,-(d*u+h)),v=_>0?u:Math.min(Math.max(-u,-m),u),b=-_*_+v*(v+2*m)+p);else v=d>0?-u:u,_=Math.max(0,-(d*v+h)),b=-_*_+v*(v+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(hp).addScaledVector(Su,v),b}intersectSphere(e,i){if(e.radius<0)return null;Ba.subVectors(e.center,this.origin);const s=Ba.dot(this.direction),l=Ba.dot(Ba)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,m;const p=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(s=(e.min.x-v.x)*p,l=(e.max.x-v.x)*p):(s=(e.max.x-v.x)*p,l=(e.min.x-v.x)*p),x>=0?(u=(e.min.y-v.y)*x,d=(e.max.y-v.y)*x):(u=(e.max.y-v.y)*x,d=(e.min.y-v.y)*x),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-v.z)*_,m=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,m=(e.min.z-v.z)*_),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ba)!==null}intersectTriangle(e,i,s,l,u){const d=this.origin,h=this.direction,m=h.x,p=h.y,x=h.z,_=e.x-d.x,v=e.y-d.y,b=e.z-d.z,T=i.x-d.x,w=i.y-d.y,y=i.z-d.z,S=s.x-d.x,N=s.y-d.y,B=s.z-d.z,U=Math.abs(m),z=Math.abs(p),O=Math.abs(x);let M,D,W,H,V,K,ct,k,it,Y,q,dt;if(U>=z&&U>=O?(W=m,K=_,it=T,dt=S,m>=0?(M=p,D=x,H=v,V=b,ct=w,k=y,Y=N,q=B):(M=x,D=p,H=b,V=v,ct=y,k=w,Y=B,q=N)):z>=O?(W=p,K=v,it=w,dt=N,p>=0?(M=x,D=m,H=b,V=_,ct=y,k=T,Y=B,q=S):(M=m,D=x,H=_,V=b,ct=T,k=y,Y=S,q=B)):(W=x,K=b,it=y,dt=B,x>=0?(M=m,D=p,H=_,V=v,ct=T,k=w,Y=S,q=N):(M=p,D=m,H=v,V=_,ct=w,k=T,Y=N,q=S)),W===0)return null;const nt=M/W,F=D/W,mt=1/W,It=H-nt*K,$t=V-F*K,L=ct-nt*it,tt=k-F*it,St=Y-nt*dt,bt=q-F*dt,Tt=St*tt-bt*L,Et=It*bt-$t*St,kt=L*$t-tt*It;if(l){if(Tt<0||Et<0||kt<0)return null}else if((Tt<0||Et<0||kt<0)&&(Tt>0||Et>0||kt>0))return null;const yt=Tt+Et+kt;if(yt===0)return null;const wt=mt*(Tt*K+Et*it+kt*dt);return(yt>0?wt<0:wt>0)?null:this.at(wt/yt,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class O1 extends lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=rS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dx=new an,nr=new ym,Mu=new lf,hx=new et,Eu=new et,bu=new et,Tu=new et,pp=new et,Au=new et,px=new et,Ru=new et;class gn extends Un{constructor(e=new $i,i=new O1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Au.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const x=h[m],_=u[m];x!==0&&(pp.fromBufferAttribute(_,e),d?Au.addScaledVector(pp,x):Au.addScaledVector(pp.sub(i),x))}i.add(Au)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Mu.copy(s.boundingSphere),Mu.applyMatrix4(u),nr.copy(e.ray).recast(e.near),!(Mu.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Mu,hx)===null||nr.origin.distanceToSquared(hx)>(e.far-e.near)**2))&&(dx.copy(u).invert(),nr.copy(e.ray).applyMatrix4(dx),!(s.boundingBox!==null&&nr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,nr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,x=u.attributes.uv1,_=u.attributes.normal,v=u.groups,b=u.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,w=v.length;T<w;T++){const y=v[T],S=d[y.materialIndex],N=Math.max(y.start,b.start),B=Math.min(h.count,Math.min(y.start+y.count,b.start+b.count));for(let U=N,z=B;U<z;U+=3){const O=h.getX(U),M=h.getX(U+1),D=h.getX(U+2);l=Cu(this,S,e,s,p,x,_,O,M,D),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),w=Math.min(h.count,b.start+b.count);for(let y=T,S=w;y<S;y+=3){const N=h.getX(y),B=h.getX(y+1),U=h.getX(y+2);l=Cu(this,d,e,s,p,x,_,N,B,U),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,w=v.length;T<w;T++){const y=v[T],S=d[y.materialIndex],N=Math.max(y.start,b.start),B=Math.min(m.count,Math.min(y.start+y.count,b.start+b.count));for(let U=N,z=B;U<z;U+=3){const O=U,M=U+1,D=U+2;l=Cu(this,S,e,s,p,x,_,O,M,D),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),w=Math.min(m.count,b.start+b.count);for(let y=T,S=w;y<S;y+=3){const N=y,B=y+1,U=y+2;l=Cu(this,d,e,s,p,x,_,N,B,U),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function P1(o,e,i,s,l,u,d,h){let m;if(e.side===fi?m=s.intersectTriangle(d,u,l,!0,h):m=s.intersectTriangle(l,u,d,e.side===ar,h),m===null)return null;Ru.copy(h),Ru.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Ru);return p<i.near||p>i.far?null:{distance:p,point:Ru.clone(),object:o}}function Cu(o,e,i,s,l,u,d,h,m,p){o.getVertexPosition(h,Eu),o.getVertexPosition(m,bu),o.getVertexPosition(p,Tu);const x=P1(o,e,i,s,Eu,bu,Tu,px);if(x){const _=new et;bi.getBarycoord(px,Eu,bu,Tu,_),l&&(x.uv=bi.getInterpolatedAttribute(l,h,m,p,_,new ae)),u&&(x.uv1=bi.getInterpolatedAttribute(u,h,m,p,_,new ae)),d&&(x.normal=bi.getInterpolatedAttribute(d,h,m,p,_,new et),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new et,materialIndex:0};bi.getNormal(Eu,bu,Tu,v.normal),x.face=v,x.barycoord=_}return x}class z1 extends Zn{constructor(e=null,i=1,s=1,l,u,d,h,m,p=Xn,x=Xn,_,v){super(null,d,h,m,p,x,l,u,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ir=new lf,I1=new ae(.5,.5),wu=new et;class Hl{constructor(e=new Fa,i=new Fa,s=new Fa,l=new Fa,u=new Fa,d=new Fa){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ki,s=!1){const l=this.planes,u=e.elements,d=u[0],h=u[1],m=u[2],p=u[3],x=u[4],_=u[5],v=u[6],b=u[7],T=u[8],w=u[9],y=u[10],S=u[11],N=u[12],B=u[13],U=u[14],z=u[15];if(l[0].setComponents(p-d,b-x,S-T,z-N).normalize(),l[1].setComponents(p+d,b+x,S+T,z+N).normalize(),l[2].setComponents(p+h,b+_,S+w,z+B).normalize(),l[3].setComponents(p-h,b-_,S-w,z-B).normalize(),s)l[4].setComponents(m,v,y,U).normalize(),l[5].setComponents(p-m,b-v,S-y,z-U).normalize();else if(l[4].setComponents(p-m,b-v,S-y,z-U).normalize(),i===Ki)l[5].setComponents(p+m,b+v,S+y,z+U).normalize();else if(i===Fl)l[5].setComponents(m,v,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);const i=I1.distanceTo(e.center);return ir.radius=.7071067811865476+i,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(wu.x=l.normal.x>0?e.max.x:e.min.x,wu.y=l.normal.y>0?e.max.y:e.min.y,wu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(wu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mx=new an;class Mm{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];mx.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new Hl),s[l].setFromProjectionMatrix(mx,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new Hl),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new Mm().copy(this)}}class cm extends lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ef=new et,nf=new et,gx=new an,Dl=new ym,Du=new lf,mp=new et,_x=new et;class B1 extends Un{constructor(e=new $i,i=new cm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)ef.fromBufferAttribute(i,l-1),nf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=ef.distanceTo(nf);e.setAttribute("lineDistance",new ni(s,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Du.copy(s.boundingSphere),Du.applyMatrix4(l),Du.radius+=u,e.ray.intersectsSphere(Du)===!1)return;gx.copy(l).invert(),Dl.copy(e.ray).applyMatrix4(gx);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,x=s.index,v=s.attributes.position;if(x!==null){const b=Math.max(0,d.start),T=Math.min(x.count,d.start+d.count);for(let w=b,y=T-1;w<y;w+=p){const S=x.getX(w),N=x.getX(w+1),B=Nu(this,e,Dl,m,S,N,w);B&&i.push(B)}if(this.isLineLoop){const w=x.getX(T-1),y=x.getX(b),S=Nu(this,e,Dl,m,w,y,T-1);S&&i.push(S)}}else{const b=Math.max(0,d.start),T=Math.min(v.count,d.start+d.count);for(let w=b,y=T-1;w<y;w+=p){const S=Nu(this,e,Dl,m,w,w+1,w);S&&i.push(S)}if(this.isLineLoop){const w=Nu(this,e,Dl,m,T-1,b,T-1);w&&i.push(w)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function Nu(o,e,i,s,l,u,d){const h=o.geometry.attributes.position;if(ef.fromBufferAttribute(h,l),nf.fromBufferAttribute(h,u),i.distanceSqToSegment(ef,nf,mp,_x)>s)return;mp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(mp);if(!(p<e.near||p>e.far))return{distance:p,point:_x.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const vx=new et,xx=new et;class Sx extends B1{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)vx.fromBufferAttribute(i,l),xx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+vx.distanceTo(xx);e.setAttribute("lineDistance",new ni(s,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zS extends Zn{constructor(e=[],i=Eo,s,l,u,d,h,m,p,x){super(e,i,s,l,u,d,h,m,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class F1 extends Zn{constructor(e,i,s,l,u,d,h,m,p){super(e,i,s,l,u,d,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class To extends Zn{constructor(e,i,s=_a,l,u,d,h=Xn,m=Xn,p,x=Cs,_=1){if(x!==Cs&&x!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,l,u,d,h,m,x,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class IS extends To{constructor(e,i=_a,s=Eo,l,u,d=Xn,h=Xn,m,p=Cs){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,i,s,l,u,d,h,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class BS extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ln extends $i{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],p=[],x=[],_=[];let v=0,b=0;T("z","y","x",-1,-1,s,i,e,d,u,0),T("z","y","x",1,-1,s,i,-e,d,u,1),T("x","z","y",1,1,e,s,i,l,d,2),T("x","z","y",1,-1,e,s,-i,l,d,3),T("x","y","z",1,-1,e,i,s,l,u,4),T("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new ni(p,3)),this.setAttribute("normal",new ni(x,3)),this.setAttribute("uv",new ni(_,2));function T(w,y,S,N,B,U,z,O,M,D,W){const H=U/M,V=z/D,K=U/2,ct=z/2,k=O/2,it=M+1,Y=D+1;let q=0,dt=0;const nt=new et;for(let F=0;F<Y;F++){const mt=F*V-ct;for(let It=0;It<it;It++){const $t=It*H-K;nt[w]=$t*N,nt[y]=mt*B,nt[S]=k,p.push(nt.x,nt.y,nt.z),nt[w]=0,nt[y]=0,nt[S]=O>0?1:-1,x.push(nt.x,nt.y,nt.z),_.push(It/M),_.push(1-F/D),q+=1}}for(let F=0;F<D;F++)for(let mt=0;mt<M;mt++){const It=v+mt+it*F,$t=v+mt+it*(F+1),L=v+(mt+1)+it*(F+1),tt=v+(mt+1)+it*F;m.push(It,$t,tt),m.push($t,L,tt),dt+=6}h.addGroup(b,dt,W),b+=dt,v+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Em extends $i{constructor(e=1,i=1,s=1,l=32,u=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),u=Math.floor(u);const x=[],_=[],v=[],b=[];let T=0;const w=[],y=s/2;let S=0;N(),d===!1&&(e>0&&B(!0),i>0&&B(!1)),this.setIndex(x),this.setAttribute("position",new ni(_,3)),this.setAttribute("normal",new ni(v,3)),this.setAttribute("uv",new ni(b,2));function N(){const U=new et,z=new et;let O=0;const M=(i-e)/s;for(let D=0;D<=u;D++){const W=[],H=D/u,V=H*(i-e)+e;for(let K=0;K<=l;K++){const ct=K/l,k=ct*m+h,it=Math.sin(k),Y=Math.cos(k);z.x=V*it,z.y=-H*s+y,z.z=V*Y,_.push(z.x,z.y,z.z),U.set(it,M,Y).normalize(),v.push(U.x,U.y,U.z),b.push(ct,1-H),W.push(T++)}w.push(W)}for(let D=0;D<l;D++)for(let W=0;W<u;W++){const H=w[W][D],V=w[W+1][D],K=w[W+1][D+1],ct=w[W][D+1];(e>0||W!==0)&&(x.push(H,V,ct),O+=3),(i>0||W!==u-1)&&(x.push(V,K,ct),O+=3)}p.addGroup(S,O,0),S+=O}function B(U){const z=T,O=new ae,M=new et;let D=0;const W=U===!0?e:i,H=U===!0?1:-1;for(let K=1;K<=l;K++)_.push(0,y*H,0),v.push(0,H,0),b.push(.5,.5),T++;const V=T;for(let K=0;K<=l;K++){const k=K/l*m+h,it=Math.cos(k),Y=Math.sin(k);M.x=W*Y,M.y=y*H,M.z=W*it,_.push(M.x,M.y,M.z),v.push(0,H,0),O.x=it*.5+.5,O.y=Y*.5*H+.5,b.push(O.x,O.y),T++}for(let K=0;K<l;K++){const ct=z+K,k=V+K;U===!0?x.push(k,k+1,ct):x.push(k+1,k,ct),D+=3}p.addGroup(S,D,U===!0?1:2),S+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Em(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Lu=new et,Uu=new et,gp=new et,Ou=new bi;class yx extends $i{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),u=Math.cos(Pl*i),d=e.getIndex(),h=e.getAttribute("position"),m=d?d.count:h.count,p=[0,0,0],x=["a","b","c"],_=new Array(3),v=new Map,b=[];for(let T=0;T<m;T+=3){d?(p[0]=d.getX(T),p[1]=d.getX(T+1),p[2]=d.getX(T+2)):(p[0]=T,p[1]=T+1,p[2]=T+2);const{a:w,b:y,c:S}=Ou;if(w.fromBufferAttribute(h,p[0]),y.fromBufferAttribute(h,p[1]),S.fromBufferAttribute(h,p[2]),Ou.getNormal(gp),_[0]=`${Math.round(w.x*l)},${Math.round(w.y*l)},${Math.round(w.z*l)}`,_[1]=`${Math.round(y.x*l)},${Math.round(y.y*l)},${Math.round(y.z*l)}`,_[2]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let N=0;N<3;N++){const B=(N+1)%3,U=_[N],z=_[B],O=Ou[x[N]],M=Ou[x[B]],D=`${U}_${z}`,W=`${z}_${U}`,H=v.get(W);H?(gp.dot(H.normal)<=u&&(b.push(O.x,O.y,O.z),b.push(M.x,M.y,M.z)),v.set(W,null)):v.has(D)||v.set(D,{index0:p[N],index1:p[B],normal:gp.clone()})}}for(const T of v.values())if(T){const{index0:w,index1:y}=T;Lu.fromBufferAttribute(h,w),Uu.fromBufferAttribute(h,y),b.push(Lu.x,Lu.y,Lu.z),b.push(Uu.x,Uu.y,Uu.z)}this.setAttribute("position",new ni(b,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class cf extends $i{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,x=m+1,_=e/h,v=i/m,b=[],T=[],w=[],y=[];for(let S=0;S<x;S++){const N=S*v-d;for(let B=0;B<p;B++){const U=B*_-u;T.push(U,-N,0),w.push(0,0,1),y.push(B/h),y.push(1-S/m)}}for(let S=0;S<m;S++)for(let N=0;N<h;N++){const B=N+p*S,U=N+p*(S+1),z=N+1+p*(S+1),O=N+1+p*S;b.push(B,U,O),b.push(U,z,O)}this.setIndex(b),this.setAttribute("position",new ni(T,3)),this.setAttribute("normal",new ni(w,3)),this.setAttribute("uv",new ni(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cf(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ao(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(Mx(l))l.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(Mx(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ei(o){const e={};for(let i=0;i<o.length;i++){const s=Ao(o[i]);for(const l in s)e[l]=s[l]}return e}function Mx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function H1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function FS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const G1={clone:Ao,merge:ei};var V1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=H1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new De().setHex(l.value);break;case"v2":this.uniforms[s].value=new ae().fromArray(l.value);break;case"v3":this.uniforms[s].value=new et().fromArray(l.value);break;case"v4":this.uniforms[s].value=new fn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new me().fromArray(l.value);break;case"m4":this.uniforms[s].value=new an().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class X1 extends rr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ji extends lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=om,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class j1 extends lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W1 extends lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class HS extends Un{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const _p=new an,Ex=new et,bx=new et;class q1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;Ex.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ex),bx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(bx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,s,l){_p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(_p,e.coordinateSystem,e.reversedDepth);const u=this._frameExtents,d=l?l.z/u.x:1,h=l?l.w/u.y:1,m=l?l.x/u.x:0,p=l?l.y/u.y:0;e.coordinateSystem===Fl||e.reversedDepth?i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+m,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),i.multiply(_p)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pu=new et,zu=new ws,fa=new et;class GS extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pu,zu,fa),fa.x===1&&fa.y===1&&fa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pu,zu,fa.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Pu,zu,fa),fa.x===1&&fa.y===1&&fa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pu,zu,fa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Es=new et,Tx=new ae,Ax=new ae;class Zi extends GS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=lm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lm*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,i){return this.getViewBounds(e,Tx,Ax),i.subVectors(Ax,Tx)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Pl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class VS extends GS{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,d=u+p*this.view.width,h-=x*this.view.offsetY,m=h-x*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Y1 extends q1{constructor(){super(new VS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rx extends HS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Y1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class Z1 extends HS{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const po=-90,mo=1;class um extends Un{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Zi(po,mo,e,i);l.layers=this.layers,this.add(l);const u=new Zi(po,mo,e,i);u.layers=this.layers,this.add(u);const d=new Zi(po,mo,e,i);d.layers=this.layers,this.add(d);const h=new Zi(po,mo,e,i);h.layers=this.layers,this.add(h);const m=new Zi(po,mo,e,i);m.layers=this.layers,this.add(m);const p=new Zi(po,mo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,m]=i;for(const p of i)this.remove(p);if(e===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Fl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,p,x]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=w,e.setRenderTarget(s,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,x),e.setRenderTarget(_,v,b),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class K1 extends Zi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Cx{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Re(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Q1 extends Ns{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function wx(o,e,i,s){const l=J1(s);switch(i){case xS:return o*e;case yS:return o*e/l.components*l.byteLength;case _m:return o*e/l.components*l.byteLength;case sr:return o*e*2/l.components*l.byteLength;case vm:return o*e*2/l.components*l.byteLength;case SS:return o*e*3/l.components*l.byteLength;case ma:return o*e*4/l.components*l.byteLength;case xm:return o*e*4/l.components*l.byteLength;case Gu:case Vu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ku:case Xu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Lp:case Op:return Math.max(o,16)*Math.max(e,8)/4;case Np:case Up:return Math.max(o,8)*Math.max(e,8)/2;case Pp:case zp:case Bp:case Fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ip:case Yu:case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case em:case nm:case im:return Math.ceil(o/4)*Math.ceil(e/4)*16;case am:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Zu:case rm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function J1(o){switch(o){case Ei:case mS:return{byteLength:1,components:1};case Bl:case gS:case va:return{byteLength:2,components:1};case mm:case gm:return{byteLength:2,components:4};case _a:case pm:case pa:return{byteLength:4,components:1};case _S:case vS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hm}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kS(){let o=null,e=!1,i=null,s=null;function l(u,d){s=o.requestAnimationFrame(l),i(u,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function $1(o){const e=new WeakMap;function i(h,m){const p=h.array,x=h.usage,_=p.byteLength,v=o.createBuffer();o.bindBuffer(m,v),o.bufferData(m,p,x),h.onUploadCallback();let b;if(p instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=o.SHORT;else if(p instanceof Uint32Array)b=o.UNSIGNED_INT;else if(p instanceof Int32Array)b=o.INT;else if(p instanceof Int8Array)b=o.BYTE;else if(p instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,m,p){const x=m.array,_=m.updateRanges;if(o.bindBuffer(p,h),_.length===0)o.bufferSubData(p,0,x);else{_.sort((b,T)=>b.start-T.start);let v=0;for(let b=1;b<_.length;b++){const T=_[v],w=_[b];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++v,_[v]=w)}_.length=v+1;for(let b=0,T=_.length;b<T;b++){const w=_[b];o.bufferSubData(p,w.start*x.BYTES_PER_ELEMENT,x,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(o.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:u,update:d}}var tT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eT=`#ifdef USE_ALPHAHASH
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
#endif`,nT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,oT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lT=`#ifdef USE_BATCHING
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
#endif`,cT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hT=`#ifdef USE_IRIDESCENCE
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
#endif`,pT=`#ifdef USE_BUMPMAP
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
#endif`,mT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_T=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ST=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ET=`#define PI 3.141592653589793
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
} // validated`,bT=`vec3 transformedNormal = objectNormal;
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
#endif`,TT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,AT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wT="gl_FragColor = linearToOutputTexel( gl_FragColor );",DT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,NT=`#ifdef USE_ENVMAP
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
#endif`,LT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UT=`#ifdef USE_ENVMAP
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
#endif`,OT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,GT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,jT=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,WT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KT=`PhysicalMaterial material;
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
#endif`,QT=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,JT=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$T=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,tA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,nA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cA=`#if defined( USE_POINTS_UV )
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
#endif`,uA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hA=`#if defined( USE_MORPHCOLORS )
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
#endif`,pA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mA=`#ifdef USE_MORPHTARGETS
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
#endif`,gA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_A=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MA=`#ifdef USE_NORMALMAP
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
#endif`,EA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BA=`float getShadowMask() {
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
}`,FA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HA=`#ifdef USE_SKINNING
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
#endif`,GA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VA=`#ifdef USE_SKINNING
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
#endif`,kA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qA=`#ifdef USE_TRANSMISSION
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
#endif`,YA=`#ifdef USE_TRANSMISSION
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
#endif`,ZA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tR=`uniform sampler2D t2D;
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
}`,eR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nR=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sR=`#include <common>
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
}`,rR=`#if DEPTH_PACKING == 3200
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
}`,oR=`#define DISTANCE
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
}`,lR=`#define DISTANCE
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
}`,cR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fR=`uniform float scale;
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
}`,dR=`uniform vec3 diffuse;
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
}`,hR=`#include <common>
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
}`,pR=`uniform vec3 diffuse;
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
}`,mR=`#define LAMBERT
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
}`,gR=`#define LAMBERT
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
}`,_R=`#define MATCAP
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
}`,vR=`#define MATCAP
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
}`,xR=`#define NORMAL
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
}`,SR=`#define NORMAL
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
}`,yR=`#define PHONG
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
}`,MR=`#define PHONG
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
}`,ER=`#define STANDARD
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
}`,bR=`#define STANDARD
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
}`,TR=`#define TOON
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
}`,AR=`#define TOON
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
}`,RR=`uniform float size;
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
}`,CR=`uniform vec3 diffuse;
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
}`,wR=`#include <common>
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
}`,DR=`uniform vec3 color;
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
}`,NR=`uniform float rotation;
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
}`,LR=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:tT,alphahash_pars_fragment:eT,alphamap_fragment:nT,alphamap_pars_fragment:iT,alphatest_fragment:aT,alphatest_pars_fragment:sT,aomap_fragment:rT,aomap_pars_fragment:oT,batching_pars_vertex:lT,batching_vertex:cT,begin_vertex:uT,beginnormal_vertex:fT,bsdfs:dT,iridescence_fragment:hT,bumpmap_pars_fragment:pT,clipping_planes_fragment:mT,clipping_planes_pars_fragment:gT,clipping_planes_pars_vertex:_T,clipping_planes_vertex:vT,color_fragment:xT,color_pars_fragment:ST,color_pars_vertex:yT,color_vertex:MT,common:ET,defaultnormal_vertex:bT,displacementmap_pars_vertex:TT,displacementmap_vertex:AT,emissivemap_fragment:RT,emissivemap_pars_fragment:CT,colorspace_fragment:wT,colorspace_pars_fragment:DT,envmap_fragment:NT,envmap_common_pars_fragment:LT,envmap_pars_fragment:UT,envmap_pars_vertex:OT,envmap_physical_pars_fragment:jT,envmap_vertex:PT,fog_vertex:zT,fog_pars_vertex:IT,fog_fragment:BT,fog_pars_fragment:FT,gradientmap_pars_fragment:HT,lightmap_pars_fragment:GT,lights_lambert_fragment:VT,lights_lambert_pars_fragment:kT,lights_pars_begin:XT,lights_toon_fragment:WT,lights_toon_pars_fragment:qT,lights_phong_fragment:YT,lights_phong_pars_fragment:ZT,lights_physical_fragment:KT,lights_physical_pars_fragment:QT,lights_fragment_begin:JT,lights_fragment_maps:$T,lights_fragment_end:tA,lightprobes_pars_fragment:eA,logdepthbuf_fragment:nA,logdepthbuf_pars_fragment:iA,logdepthbuf_pars_vertex:aA,logdepthbuf_vertex:sA,map_fragment:rA,map_pars_fragment:oA,map_particle_fragment:lA,map_particle_pars_fragment:cA,metalnessmap_fragment:uA,metalnessmap_pars_fragment:fA,morphinstance_vertex:dA,morphcolor_vertex:hA,morphnormal_vertex:pA,morphtarget_pars_vertex:mA,morphtarget_vertex:gA,normal_fragment_begin:_A,normal_fragment_maps:vA,normal_pars_fragment:xA,normal_pars_vertex:SA,normal_vertex:yA,normalmap_pars_fragment:MA,clearcoat_normal_fragment_begin:EA,clearcoat_normal_fragment_maps:bA,clearcoat_pars_fragment:TA,iridescence_pars_fragment:AA,opaque_fragment:RA,packing:CA,premultiplied_alpha_fragment:wA,project_vertex:DA,dithering_fragment:NA,dithering_pars_fragment:LA,roughnessmap_fragment:UA,roughnessmap_pars_fragment:OA,shadowmap_pars_fragment:PA,shadowmap_pars_vertex:zA,shadowmap_vertex:IA,shadowmask_pars_fragment:BA,skinbase_vertex:FA,skinning_pars_vertex:HA,skinning_vertex:GA,skinnormal_vertex:VA,specularmap_fragment:kA,specularmap_pars_fragment:XA,tonemapping_fragment:jA,tonemapping_pars_fragment:WA,transmission_fragment:qA,transmission_pars_fragment:YA,uv_pars_fragment:ZA,uv_pars_vertex:KA,uv_vertex:QA,worldpos_vertex:JA,background_vert:$A,background_frag:tR,backgroundCube_vert:eR,backgroundCube_frag:nR,cube_vert:iR,cube_frag:aR,depth_vert:sR,depth_frag:rR,distance_vert:oR,distance_frag:lR,equirect_vert:cR,equirect_frag:uR,linedashed_vert:fR,linedashed_frag:dR,meshbasic_vert:hR,meshbasic_frag:pR,meshlambert_vert:mR,meshlambert_frag:gR,meshmatcap_vert:_R,meshmatcap_frag:vR,meshnormal_vert:xR,meshnormal_frag:SR,meshphong_vert:yR,meshphong_frag:MR,meshphysical_vert:ER,meshphysical_frag:bR,meshtoon_vert:TR,meshtoon_frag:AR,points_vert:RR,points_frag:CR,shadow_vert:wR,shadow_frag:DR,sprite_vert:NR,sprite_frag:LR},Xt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ha={basic:{uniforms:ei([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:ei([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:ei([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:ei([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:ei([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new De(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:ei([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:ei([Xt.points,Xt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:ei([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:ei([Xt.common,Xt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:ei([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:ei([Xt.sprite,Xt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:ei([Xt.common,Xt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:ei([Xt.lights,Xt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ha.physical={uniforms:ei([ha.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Iu={r:0,b:0,g:0},UR=new an,XS=new me;XS.set(-1,0,0,0,1,0,0,0,1);function OR(o,e,i,s,l,u){const d=new De(0);let h=l===!0?0:1,m,p,x=null,_=0,v=null;function b(N){let B=N.isScene===!0?N.background:null;if(B&&B.isTexture){const U=N.backgroundBlurriness>0;B=e.get(B,U)}return B}function T(N){let B=!1;const U=b(N);U===null?y(d,h):U&&U.isColor&&(y(U,1),B=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function w(N,B){const U=b(B);U&&U.isCubeTexture?(p===void 0&&(p=new gn(new Ln(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:Ao(ha.backgroundCube.uniforms),vertexShader:ha.backgroundCube.vertexShader,fragmentShader:ha.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(z,O,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=U,p.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(UR.makeRotationFromEuler(B.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(XS),p.material.toneMapped=Le.getTransfer(U.colorSpace)!==qe,(x!==U||_!==U.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,x=U,_=U.version,v=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new gn(new cf(2,2),new rr({name:"BackgroundMaterial",uniforms:Ao(ha.background.uniforms),vertexShader:ha.background.vertexShader,fragmentShader:ha.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,m.material.toneMapped=Le.getTransfer(U.colorSpace)!==qe,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(x!==U||_!==U.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,x=U,_=U.version,v=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function y(N,B){N.getRGB(Iu,FS(o)),i.buffers.color.setClear(Iu.r,Iu.g,Iu.b,B,u)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,B=1){d.set(N),h=B,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,y(d,h)},render:T,addToRenderList:w,dispose:S}}function PR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let u=l,d=!1;function h(V,K,ct,k,it){let Y=!1;const q=_(V,k,ct,K);u!==q&&(u=q,p(u.object)),Y=b(V,k,ct,it),Y&&T(V,k,ct,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,U(V,K,ct,k),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function m(){return o.createVertexArray()}function p(V){return o.bindVertexArray(V)}function x(V){return o.deleteVertexArray(V)}function _(V,K,ct,k){const it=k.wireframe===!0;let Y=s[K.id];Y===void 0&&(Y={},s[K.id]=Y);const q=V.isInstancedMesh===!0?V.id:0;let dt=Y[q];dt===void 0&&(dt={},Y[q]=dt);let nt=dt[ct.id];nt===void 0&&(nt={},dt[ct.id]=nt);let F=nt[it];return F===void 0&&(F=v(m()),nt[it]=F),F}function v(V){const K=[],ct=[],k=[];for(let it=0;it<i;it++)K[it]=0,ct[it]=0,k[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:ct,attributeDivisors:k,object:V,attributes:{},index:null}}function b(V,K,ct,k){const it=u.attributes,Y=K.attributes;let q=0;const dt=ct.getAttributes();for(const nt in dt)if(dt[nt].location>=0){const mt=it[nt];let It=Y[nt];if(It===void 0&&(nt==="instanceMatrix"&&V.instanceMatrix&&(It=V.instanceMatrix),nt==="instanceColor"&&V.instanceColor&&(It=V.instanceColor)),mt===void 0||mt.attribute!==It||It&&mt.data!==It.data)return!0;q++}return u.attributesNum!==q||u.index!==k}function T(V,K,ct,k){const it={},Y=K.attributes;let q=0;const dt=ct.getAttributes();for(const nt in dt)if(dt[nt].location>=0){let mt=Y[nt];mt===void 0&&(nt==="instanceMatrix"&&V.instanceMatrix&&(mt=V.instanceMatrix),nt==="instanceColor"&&V.instanceColor&&(mt=V.instanceColor));const It={};It.attribute=mt,mt&&mt.data&&(It.data=mt.data),it[nt]=It,q++}u.attributes=it,u.attributesNum=q,u.index=k}function w(){const V=u.newAttributes;for(let K=0,ct=V.length;K<ct;K++)V[K]=0}function y(V){S(V,0)}function S(V,K){const ct=u.newAttributes,k=u.enabledAttributes,it=u.attributeDivisors;ct[V]=1,k[V]===0&&(o.enableVertexAttribArray(V),k[V]=1),it[V]!==K&&(o.vertexAttribDivisor(V,K),it[V]=K)}function N(){const V=u.newAttributes,K=u.enabledAttributes;for(let ct=0,k=K.length;ct<k;ct++)K[ct]!==V[ct]&&(o.disableVertexAttribArray(ct),K[ct]=0)}function B(V,K,ct,k,it,Y,q){q===!0?o.vertexAttribIPointer(V,K,ct,it,Y):o.vertexAttribPointer(V,K,ct,k,it,Y)}function U(V,K,ct,k){w();const it=k.attributes,Y=ct.getAttributes(),q=K.defaultAttributeValues;for(const dt in Y){const nt=Y[dt];if(nt.location>=0){let F=it[dt];if(F===void 0&&(dt==="instanceMatrix"&&V.instanceMatrix&&(F=V.instanceMatrix),dt==="instanceColor"&&V.instanceColor&&(F=V.instanceColor)),F!==void 0){const mt=F.normalized,It=F.itemSize,$t=e.get(F);if($t===void 0)continue;const L=$t.buffer,tt=$t.type,St=$t.bytesPerElement,bt=tt===o.INT||tt===o.UNSIGNED_INT||F.gpuType===pm;if(F.isInterleavedBufferAttribute){const Tt=F.data,Et=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,kt=F.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let yt=0;yt<nt.locationSize;yt++)S(nt.location+yt,Tt.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let yt=0;yt<nt.locationSize;yt++)y(nt.location+yt);o.bindBuffer(o.ARRAY_BUFFER,L);for(let yt=0;yt<nt.locationSize;yt++)B(nt.location+yt,It/nt.locationSize,tt,mt,Et*St,(kt+It/nt.locationSize*yt)*St,bt)}else{if(F.isInstancedBufferAttribute){for(let Tt=0;Tt<nt.locationSize;Tt++)S(nt.location+Tt,F.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Tt=0;Tt<nt.locationSize;Tt++)y(nt.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,L);for(let Tt=0;Tt<nt.locationSize;Tt++)B(nt.location+Tt,It/nt.locationSize,tt,mt,It*St,It/nt.locationSize*Tt*St,bt)}}else if(q!==void 0){const mt=q[dt];if(mt!==void 0)switch(mt.length){case 2:o.vertexAttrib2fv(nt.location,mt);break;case 3:o.vertexAttrib3fv(nt.location,mt);break;case 4:o.vertexAttrib4fv(nt.location,mt);break;default:o.vertexAttrib1fv(nt.location,mt)}}}}N()}function z(){W();for(const V in s){const K=s[V];for(const ct in K){const k=K[ct];for(const it in k){const Y=k[it];for(const q in Y)x(Y[q].object),delete Y[q];delete k[it]}}delete s[V]}}function O(V){if(s[V.id]===void 0)return;const K=s[V.id];for(const ct in K){const k=K[ct];for(const it in k){const Y=k[it];for(const q in Y)x(Y[q].object),delete Y[q];delete k[it]}}delete s[V.id]}function M(V){for(const K in s){const ct=s[K];for(const k in ct){const it=ct[k];if(it[V.id]===void 0)continue;const Y=it[V.id];for(const q in Y)x(Y[q].object),delete Y[q];delete it[V.id]}}}function D(V){for(const K in s){const ct=s[K],k=V.isInstancedMesh===!0?V.id:0,it=ct[k];if(it!==void 0){for(const Y in it){const q=it[Y];for(const dt in q)x(q[dt].object),delete q[dt];delete it[Y]}delete ct[k],Object.keys(ct).length===0&&delete s[K]}}}function W(){H(),d=!0,u!==l&&(u=l,p(u.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:H,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfObject:D,releaseStatesOfProgram:M,initAttributes:w,enableAttribute:y,disableUnusedAttributes:N}}function zR(o,e,i){let s;function l(m){s=m}function u(m,p){o.drawArrays(s,m,p),i.update(p,s,1)}function d(m,p,x){x!==0&&(o.drawArraysInstanced(s,m,p,x),i.update(p,s,x))}function h(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,x);let v=0;for(let b=0;b<x;b++)v+=p[b];i.update(v,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function IR(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(M){return!(M!==ma&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const D=M===va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ei&&M!==pa&&!D&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function m(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const x=m(p);x!==p&&(he("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),B=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:b,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:N,maxVaryings:B,maxFragmentUniforms:U,maxSamples:z,samples:O}}function BR(o){const e=this;let i=null,s=0,l=!1,u=!1;const d=new Fa,h=new me,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const b=_.length!==0||v||s!==0||l;return l=v,s=_.length,b},this.beginShadows=function(){u=!0,x(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){i=x(_,v,0)},this.setState=function(_,v,b){const T=_.clippingPlanes,w=_.clipIntersection,y=_.clipShadows,S=o.get(_);if(!l||T===null||T.length===0||u&&!y)u?x(null):p();else{const N=u?0:s,B=N*4;let U=S.clippingState||null;m.value=U,U=x(T,v,B,b);for(let z=0;z!==B;++z)U[z]=i[z];S.clippingState=U,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=N}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(_,v,b,T){const w=_!==null?_.length:0;let y=null;if(w!==0){if(y=m.value,T!==!0||y===null){const S=b+w*4,N=v.matrixWorldInverse;h.getNormalMatrix(N),(y===null||y.length<S)&&(y=new Float32Array(S));for(let B=0,U=b;B!==w;++B,U+=4)d.copy(_[B]).applyMatrix4(N,h),d.normal.toArray(y,U),y[U+3]=d.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}class bm extends ga{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new zS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ln(5,5,5),u=new rr({name:"CubemapFromEquirect",uniforms:Ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:fi,blending:yo});u.uniforms.tEquirect.value=i;const d=new gn(l,u),h=i.minFilter;return i.minFilter===Ts&&(i.minFilter=ui),new um(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}const Dx=256,FR=3,HR=20,jS=256,WS=16,GR=3,VR=new et,kR=new De;class af{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new um(1,10,null),this._boxMesh=new gn(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=VR}=u,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),x=this._getSourceTarget(!0);i>0&&(x.texture.mipmapsAutoUpdate=!1);const _=m.autoClear,v=m.autoClearColor,b=m.autoClearDepth,T=m.autoClearStencil,w=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,w===null&&(e.background=m.getClearColor(kR));const y=new um(s,l,x);return y.position.copy(h),y.update(m,e),m.autoClear=_,m.autoClearColor=v,m.autoClearDepth=b,m.autoClearStencil=T,e.background=w,i>0&&(x.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ux(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Dx,u1(e))}_fromTexture(e,i){e.mapping===Eo||e.mapping===Il?this._setSize(e.image.length===0?Dx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=Nx(e,!1,!1),s=Math.log2(e)-FR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Nx(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===Eo||e.mapping===Il?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ux()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lx()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XR(),this._integrationMaterial=jR());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/WS);for(let d=0;d<=s;d++){const h=af.lodToRoughness(d,s);if(d>s-GR)u.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(jS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=WR());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(u,0,s)}}function Nx(o,e,i){return new bm(o,{minFilter:Ts,generateMipmaps:e,type:va,colorSpace:Ku,depthBuffer:i})}function Vl(o,e,i){return new rr({name:o,uniforms:e,vertexShader:Me.cube_vert,fragmentShader:i,side:fi,blending:yo,depthTest:!1,depthWrite:!1})}function XR(){return Vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jS}u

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
	`)}function jR(){return Vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:WS}},`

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
	`)}function WR(){return Vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HR}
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
	`)}function Lx(){return Vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ux(){return Vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qR(o){let e=new WeakMap,i=new WeakMap,s=null;function l(v,b=!1){return v==null?null:b?d(v):u(v)}function u(v){if(v&&v.isTexture){const b=v.mapping;if(b===kh||b===Xh)if(e.has(v)){const T=e.get(v).texture;return h(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const w=new bm(T.height);return w.fromEquirectangularTexture(o,v),e.set(v,w),v.addEventListener("dispose",p),h(w.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const b=v.mapping,T=b===kh||b===Xh,w=b===Eo||b===Il;if(T||w){let y=i.get(v);const S=y!==void 0?y.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return s===null&&(s=new af(o)),y=T?s.fromEquirectangular(v,y):s.fromCubemap(v,y),y.texture.pmremVersion=v.pmremVersion,i.set(v,y),y.texture;if(y!==void 0)return y.texture;{const N=v.image;return T&&N&&N.height>0||w&&N&&m(N)?(s===null&&(s=new af(o)),y=T?s.fromEquirectangular(v):s.fromCubemap(v),y.texture.pmremVersion=v.pmremVersion,i.set(v,y),v.addEventListener("dispose",x),y.texture):null}}}return v}function h(v,b){return b===kh?v.mapping=Eo:b===Xh&&(v.mapping=Il),v}function m(v){let b=0;const T=6;for(let w=0;w<T;w++)v[w]!==void 0&&b++;return b===T}function p(v){const b=v.target;b.removeEventListener("dispose",p);const T=e.get(b);T!==void 0&&(e.delete(b),T.dispose())}function x(v){const b=v.target;b.removeEventListener("dispose",x);const T=i.get(b);T!==void 0&&(i.delete(b),T.dispose())}function _(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:_}}function YR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ju("WebGLRenderer: "+s+" extension not supported."),l}}}function ZR(o,e,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){m(T.target)}function m(T){T.index!==null&&e.remove(T.index);for(const y in T.attributes)e.remove(T.attributes[y]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const w=u.get(T);w&&(e.remove(w),u.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function p(T,w){return l[w.id]!==void 0||(w.addEventListener("dispose",h),l[w.id]=new WeakRef(w),d.register(w,w.id,w),i.memory.geometries++),w}function x(T){const w=T.attributes;for(const y in w)e.update(w[y],o.ARRAY_BUFFER)}function _(T){const w=T.index,y=T.attributes.position;let S=0;if(y===void 0)return;const N=w!==null?w.array.length:y.array.length/3-1,B=y.count>=65535?US:LS,U=new B(Math.ceil(N/3)*6,1),z=U.array;if(w!==null){const M=w.array;S=w.version;for(let D=0,W=0;D<N;D+=3){const H=M[D+0],V=M[D+1],K=M[D+2];z[W++]=H,z[W++]=V,z[W++]=V,z[W++]=K,z[W++]=K,z[W++]=H}}else{S=y.version;for(let M=0,D=0;M<N;M+=3){const W=M+0,H=M+1,V=M+2;z[D++]=W,z[D++]=H,z[D++]=H,z[D++]=V,z[D++]=V,z[D++]=W}}U.version=S;const O=u.get(T);O&&e.remove(O),u.set(T,U)}function v(T){const w=u.get(T);if(w){const y=T.index;y!==null&&w.version<y.version&&_(T)}else _(T);return u.get(T)}function b(){for(const T in l){const w=l[T].deref();w!==void 0&&m(w)}}return{get:p,update:x,getWireframeAttribute:v,dispose:b}}function KR(o,e,i){let s;function l(_){s=_}let u,d;function h(_){u=_.type,d=_.bytesPerElement}function m(_,v){o.drawElements(s,v,u,_*d),i.update(v,s,1)}function p(_,v,b){b!==0&&(o.drawElementsInstanced(s,v,u,_*d,b),i.update(v,s,b))}function x(_,v,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,u,_,0,b);let w=0;for(let y=0;y<b;y++)w+=v[y];i.update(w,s,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=x}function QR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:Pe("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function JR(o,e,i){const s=new WeakMap,l=new fn;function u(d,h,m){const p=d.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=x!==void 0?x.length:0;let v=s.get(h);if(v===void 0||v.count!==_){let H=function(){D.dispose(),s.delete(h),h.removeEventListener("dispose",H)};var b=H;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],B=h.morphAttributes.color||[];let U=0;T===!0&&(U=1),w===!0&&(U=2),y===!0&&(U=3);let z=h.attributes.position.count*U,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const M=new Float32Array(z*O*4*_),D=new wS(M,z,O,_);D.type=pa,D.needsUpdate=!0;const W=U*4;for(let V=0;V<_;V++){const K=S[V],ct=N[V],k=B[V],it=z*O*4*V;for(let Y=0;Y<K.count;Y++){const q=Y*W;T===!0&&(l.fromBufferAttribute(K,Y),M[it+q+0]=l.x,M[it+q+1]=l.y,M[it+q+2]=l.z,M[it+q+3]=0),w===!0&&(l.fromBufferAttribute(ct,Y),M[it+q+4]=l.x,M[it+q+5]=l.y,M[it+q+6]=l.z,M[it+q+7]=0),y===!0&&(l.fromBufferAttribute(k,Y),M[it+q+8]=l.x,M[it+q+9]=l.y,M[it+q+10]=l.z,M[it+q+11]=k.itemSize===4?l.w:1)}}v={count:_,texture:D,size:new ae(z,O)},s.set(h,v),h.addEventListener("dispose",H)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const w=h.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",w),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function $R(o,e,i,s,l){let u=new WeakMap;function d(p){const x=l.render.frame,_=p.geometry,v=e.get(p,_);if(u.get(v)!==x&&(e.update(v),u.set(v,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),u.get(p)!==x&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,x))),p.isSkinnedMesh){const b=p.skeleton;u.get(b)!==x&&(b.update(),u.set(b,x))}return v}function h(){u=new WeakMap}function m(p){const x=p.target;x.removeEventListener("dispose",m),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:d,dispose:h}}const t2={[oS]:"LINEAR_TONE_MAPPING",[lS]:"REINHARD_TONE_MAPPING",[cS]:"CINEON_TONE_MAPPING",[uS]:"ACES_FILMIC_TONE_MAPPING",[dS]:"AGX_TONE_MAPPING",[hS]:"NEUTRAL_TONE_MAPPING",[fS]:"CUSTOM_TONE_MAPPING"};function e2(o,e,i,s,l,u){const d=new ga(e,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const x=new $i;x.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),x.setAttribute("uv",new ni([0,2,0,0,2,0],2));const _=new X1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new gn(x,_),b=new VS(-1,1,1,-1,0,1);let T=null,w=null,y=!1,S,N=null,B=[],U=!1;this.setSize=function(z,O){d.setSize(z,O),h!==null&&h.setSize(z,O),m!==null&&m.setSize(z,O);for(let M=0;M<B.length;M++){const D=B[M];D.setSize&&D.setSize(z,O)}},this.setEffects=function(z){B=z,U=B.length>0&&B[0].isRenderPass===!0;const O=d.width,M=d.height;B.length>0&&h===null&&(h=new ga(O,M,{type:va,depthBuffer:!1,stencilBuffer:!1}),m=new ga(O,M,{type:va,depthBuffer:!1,stencilBuffer:!1}));const D=l===!0&&B.some(W=>W.needsDepthTexture===!0);D!==(d.depthTexture!==null)&&(D===!0&&p===null&&(p=new To(O,M),u===!0&&(p.format=As,p.type=bo)),d.dispose(),d.depthTexture=D?p:null,d.resolveDepthBuffer=D,d.storeMultisampledDepthBuffer=D);for(let W=0;W<B.length;W++){const H=B[W];H.setSize&&H.setSize(O,M),D&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(z,O){if(y||z.toneMapping===Va&&B.length===0)return!1;if(N=O,O!==null){const M=O.width,D=O.height;(d.width!==M||d.height!==D)&&this.setSize(M,D)}return U===!1&&z.setRenderTarget(d),S=z.toneMapping,z.toneMapping=Va,!0},this.hasRenderPass=function(){return U},this.end=function(z,O){z.toneMapping=S,y=!0;let M=d,D=h;for(let W=0;W<B.length;W++){const H=B[W];H.enabled!==!1&&(H.render(z,D,M,O),H.needsSwap!==!1&&(M=D,D=D===h?m:h))}if(T!==z.outputColorSpace||w!==z.toneMapping){T=z.outputColorSpace,w=z.toneMapping,_.defines={},Le.getTransfer(T)===qe&&(_.defines.SRGB_TRANSFER="");const W=t2[w];W&&(_.defines[W]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,z.setRenderTarget(N),z.render(v,b),N=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),x.dispose(),_.dispose()}}const qS=new Zn,YS=new To(1,1),ZS=new IS(1),KS=new wS,QS=new _1,JS=new zS,Ox=[],Px=[],zx=new Float32Array(16),Ix=new Float32Array(9),Bx=new Float32Array(4);function Ro(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Ox[l];if(u===void 0&&(u=new Float32Array(l),Ox[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function Tn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function An(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function uf(o,e){let i=Px[e];i===void 0&&(i=new Int32Array(e),Px[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function n2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function i2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2fv(this.addr,e),An(i,e)}}function a2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Tn(i,e))return;o.uniform3fv(this.addr,e),An(i,e)}}function s2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4fv(this.addr,e),An(i,e)}}function r2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Tn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),An(i,e)}else{if(Tn(i,s))return;Bx.set(s),o.uniformMatrix2fv(this.addr,!1,Bx),An(i,s)}}function o2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Tn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),An(i,e)}else{if(Tn(i,s))return;Ix.set(s),o.uniformMatrix3fv(this.addr,!1,Ix),An(i,s)}}function l2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Tn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),An(i,e)}else{if(Tn(i,s))return;zx.set(s),o.uniformMatrix4fv(this.addr,!1,zx),An(i,s)}}function c2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function u2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2iv(this.addr,e),An(i,e)}}function f2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3iv(this.addr,e),An(i,e)}}function d2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4iv(this.addr,e),An(i,e)}}function h2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function p2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2uiv(this.addr,e),An(i,e)}}function m2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3uiv(this.addr,e),An(i,e)}}function g2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4uiv(this.addr,e),An(i,e)}}function ff(o){return o.version===0&&(o.compareFunction=bS,o.needsUpdate=!0),o}function _2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=ff(YS):u=qS,i.setTexture2D(e||u,l)}function v2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||QS,l)}function x2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=ff(ZS):u=JS,i.setTextureCube(e||u,l)}function S2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||KS,l)}function y2(o){switch(o){case 5126:return n2;case 35664:return i2;case 35665:return a2;case 35666:return s2;case 35674:return r2;case 35675:return o2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return u2;case 35668:case 35672:return f2;case 35669:case 35673:return d2;case 5125:return h2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return S2}}function M2(o,e){o.uniform1fv(this.addr,e)}function E2(o,e){const i=Ro(e,this.size,2);o.uniform2fv(this.addr,i)}function b2(o,e){const i=Ro(e,this.size,3);o.uniform3fv(this.addr,i)}function T2(o,e){const i=Ro(e,this.size,4);o.uniform4fv(this.addr,i)}function A2(o,e){const i=Ro(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function R2(o,e){const i=Ro(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function C2(o,e){const i=Ro(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function w2(o,e){o.uniform1iv(this.addr,e)}function D2(o,e){o.uniform2iv(this.addr,e)}function N2(o,e){o.uniform3iv(this.addr,e)}function L2(o,e){o.uniform4iv(this.addr,e)}function U2(o,e){o.uniform1uiv(this.addr,e)}function O2(o,e){o.uniform2uiv(this.addr,e)}function P2(o,e){o.uniform3uiv(this.addr,e)}function z2(o,e){o.uniform4uiv(this.addr,e)}function I2(o,e,i){const s=this.cache,l=e.length,u=uf(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=ff(YS):d=qS;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,u[h])}function B2(o,e,i){const s=this.cache,l=e.length,u=uf(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||QS,u[d])}function F2(o,e,i){const s=this.cache,l=e.length,u=uf(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=ff(ZS):d=JS;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,u[h])}function H2(o,e,i){const s=this.cache,l=e.length,u=uf(i,l);Tn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||KS,u[d])}function G2(o){switch(o){case 5126:return M2;case 35664:return E2;case 35665:return b2;case 35666:return T2;case 35674:return A2;case 35675:return R2;case 35676:return C2;case 5124:case 35670:return w2;case 35667:case 35671:return D2;case 35668:case 35672:return N2;case 35669:case 35673:return L2;case 5125:return U2;case 36294:return O2;case 36295:return P2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return H2}}class V2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=y2(i.type)}}class k2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=G2(i.type)}}class X2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const vp=/(\w+)(\])?(\[|\.)?/g;function Fx(o,e){o.seq.push(e),o.map[e.id]=e}function j2(o,e,i){const s=o.name,l=s.length;for(vp.lastIndex=0;;){const u=vp.exec(s),d=vp.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){Fx(i,p===void 0?new V2(h,o,e):new k2(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new X2(h),Fx(i,_)),i=_}}}class Wu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),m=e.getUniformLocation(i,h.name);j2(h,m,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function Hx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const W2=37297;let q2=0;function Y2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const Gx=new me;function Z2(o){Le._getMatrix(Gx,Le.workingColorSpace,o);const e=`mat3( ${Gx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Qu:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Vx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+Y2(o.getShaderSource(e),h)}else return u}function K2(o,e){const i=Z2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Q2={[oS]:"Linear",[lS]:"Reinhard",[cS]:"Cineon",[uS]:"ACESFilmic",[dS]:"AgX",[hS]:"Neutral",[fS]:"Custom"};function J2(o,e){const i=Q2[e];return i===void 0?(he("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Bu=new et;function $2(){Le.getLuminanceCoefficients(Bu);const o=Bu.x.toFixed(4),e=Bu.y.toFixed(4),i=Bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function e3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function n3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function Ul(o){return o!==""}function kx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function fm(o){return o.replace(i3,a3)}function a3(o,e){const i=Me[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fm(i)}const s3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jx(o){return o.replace(s3,r3)}function r3(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Wx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const o3={[Hu]:"SHADOWMAP_TYPE_PCF",[Ll]:"SHADOWMAP_TYPE_VSM"};function l3(o){return o3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const c3={[Il]:"ENVMAP_MODE_REFRACTION"};function u3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":c3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const f3={[rS]:"ENVMAP_BLENDING_MULTIPLY",[Yb]:"ENVMAP_BLENDING_MIX",[Zb]:"ENVMAP_BLENDING_ADD"};function d3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":f3[o.combine]||"ENVMAP_BLENDING_NONE"}function h3(o,e,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=l3(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",x=u3(i),_=d3(i),v=t3(i),b=e3(u),T=l.createProgram();let w,y,S=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(w=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Ul).join(`
`),w.length>0&&(w+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Ul).join(`
`),y.length>0&&(y+=`
`)):(w=[Wx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),y=[Wx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+x:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Va?"#define TONE_MAPPING":"",i.toneMapping!==Va?Me.tonemapping_pars_fragment:"",i.toneMapping!==Va?J2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,K2("linearToOutputTexel",i.outputColorSpace),$2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ul).join(`
`)),d=fm(d),d=kx(d,i),d=Xx(d,i),h=fm(h),h=kx(h,i),h=Xx(h,i),d=jx(d),h=jx(h),i.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,y=["#define varying in",i.glslVersion===Kv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Kv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=S+w+d,B=S+y+h,U=Hx(l,l.VERTEX_SHADER,N),z=Hx(l,l.FRAGMENT_SHADER,B);l.attachShader(T,U),l.attachShader(T,z),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(H){if(o.debug.checkShaderErrors){const V=l.getProgramInfoLog(T)||"",K=l.getShaderInfoLog(U)||"",ct=l.getShaderInfoLog(z)||"",k=V.trim(),it=K.trim(),Y=ct.trim();let q=!0,dt=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,U,z);else{const nt=Vx(l,U,"vertex"),F=Vx(l,z,"fragment");Pe("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+k+`
`+nt+`
`+F)}else k!==""?he("WebGLProgram: Program Info Log:",k):(it===""||Y==="")&&(dt=!1);dt&&(H.diagnostics={runnable:q,programLog:k,vertexShader:{log:it,prefix:w},fragmentShader:{log:Y,prefix:y}})}l.deleteShader(U),l.deleteShader(z),M=new Wu(l,T),D=n3(l,T)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(T,W2)),W},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=q2++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=U,this.fragmentShader=z,this}let p3=0;class m3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new g3(e),i.set(e,s)),s}}class g3{constructor(e){this.id=p3++,this.code=e,this.usedTimes=0}}function _3(o){return o===sr||o===Yu||o===Zu}function v3(o,e,i,s,l,u){const d=new DS,h=new m3,m=new Set,p=[],x=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return m.add(M),M===0?"uv":`uv${M}`}function T(M,D,W,H,V,K){const ct=H.fog,k=V.geometry,it=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||it,Y),dt=v[M.type];let nt=s.precision;M.precision!==null&&(nt=s.getMaxPrecision(M.precision),nt!==M.precision&&he("WebGLProgram.getParameters:",M.precision,"not supported, using",nt,"instead."));const F=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,mt=F!==void 0?F.length:0;let It=0;k.morphAttributes.position!==void 0&&(It=1),k.morphAttributes.normal!==void 0&&(It=2),k.morphAttributes.color!==void 0&&(It=3);let $t,L,tt,St;if(dt){const Vt=ha[dt];$t=Vt.vertexShader,L=Vt.fragmentShader}else{$t=M.vertexShader,L=M.fragmentShader;const Vt=h.getVertexShaderStage(M),Ie=h.getFragmentShaderStage(M);h.update(M,Vt,Ie),tt=Vt.id,St=Ie.id}const bt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Et=V.isInstancedMesh===!0,kt=V.isBatchedMesh===!0,yt=!!M.map,wt=!!M.matcap,le=!!q,Jt=le&&q.isPMREMTexture===!0,se=!!M.aoMap,ce=!!M.lightMap,ue=!!M.bumpMap&&M.wireframe===!1,ne=!!M.normalMap,ze=!!M.displacementMap,Je=!!M.emissiveMap,sn=!!M.metalnessMap,Pn=!!M.roughnessMap,zn=M.anisotropy>0,Z=M.clearcoat>0,jn=M.diffuseRoughness>0,Ve=M.dispersion>0,Ze=M.retroreflectivity>0,Ft=M.iridescence>0,Ke=M.sheen>0,ee=M.transmission>0,fe=zn&&!!M.anisotropyMap,P=Z&&!!M.clearcoatMap,A=Z&&!!M.clearcoatNormalMap,st=Z&&!!M.clearcoatRoughnessMap,Rt=jn&&!!M.diffuseRoughnessMap,Mt=Ft&&!!M.iridescenceMap,Lt=Ft&&!!M.iridescenceThicknessMap,zt=Ke&&!!M.sheenColorMap,ht=Ke&&!!M.sheenRoughnessMap,_t=!!M.specularMap,Ut=!!M.specularColorMap,G=!!M.specularIntensityMap,gt=ee&&!!M.transmissionMap,pt=ee&&!!M.thicknessMap,Ot=!!M.gradientMap,Ct=!!M.alphaMap,Pt=M.alphaTest>0,Qt=!!M.alphaHash,ie=!!M.extensions;let At=Va;M.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(At=o.toneMapping);const Wt=Jt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ge={shaderID:dt,shaderType:M.type,shaderName:M.name,vertexShader:$t,fragmentShader:L,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:nt,batching:kt,batchingColor:kt&&V._colorsTexture!==null,instancing:Et,instancingColor:Et&&V.instanceColor!==null,instancingMorph:Et&&V.morphTexture!==null,outputColorSpace:bt===null?o.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:wt,envMap:le,envMapMode:le&&q.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Wt.length-1:null,envMapSize:Jt?Wt[0].width:null,aoMap:se,lightMap:ce,bumpMap:ue,normalMap:ne,displacementMap:ze,emissiveMap:Je,normalMapObjectSpace:ne&&M.normalMapType===Jb,normalMapTangentSpace:ne&&M.normalMapType===om,packedNormalMap:ne&&M.normalMapType===om&&_3(M.normalMap.format),metalnessMap:sn,roughnessMap:Pn,anisotropy:zn,anisotropyMap:fe,clearcoat:Z,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:st,diffuseRoughness:jn,diffuseRoughnessMap:Rt,dispersion:Ve,retroreflection:Ze,iridescence:Ft,iridescenceMap:Mt,iridescenceThicknessMap:Lt,sheen:Ke,sheenColorMap:zt,sheenRoughnessMap:ht,specularMap:_t,specularColorMap:Ut,specularIntensityMap:G,transmission:ee,transmissionMap:gt,thicknessMap:pt,gradientMap:Ot,opaque:M.transparent===!1&&M.blending===Ol&&M.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Pt,alphaHash:Qt,combine:M.combine,mapUv:yt&&b(M.map.channel),aoMapUv:se&&b(M.aoMap.channel),lightMapUv:ce&&b(M.lightMap.channel),bumpMapUv:ue&&b(M.bumpMap.channel),normalMapUv:ne&&b(M.normalMap.channel),displacementMapUv:ze&&b(M.displacementMap.channel),emissiveMapUv:Je&&b(M.emissiveMap.channel),metalnessMapUv:sn&&b(M.metalnessMap.channel),roughnessMapUv:Pn&&b(M.roughnessMap.channel),anisotropyMapUv:fe&&b(M.anisotropyMap.channel),clearcoatMapUv:P&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&b(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&b(M.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:ht&&b(M.sheenRoughnessMap.channel),specularMapUv:_t&&b(M.specularMap.channel),specularColorMapUv:Ut&&b(M.specularColorMap.channel),specularIntensityMapUv:G&&b(M.specularIntensityMap.channel),transmissionMapUv:gt&&b(M.transmissionMap.channel),thicknessMapUv:pt&&b(M.thicknessMap.channel),alphaMapUv:Ct&&b(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ne||zn),vertexNormals:!!k.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(yt||Ct),fog:!!ct,useFog:M.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||k.attributes.normal===void 0&&ne===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Tt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:It,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:K.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&W.length>0,shadowMapType:o.shadowMap.type,toneMapping:At,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&Le.getTransfer(M.map.colorSpace)===qe,decodeVideoTextureEmissive:Je&&M.emissiveMap.isVideoTexture===!0&&Le.getTransfer(M.emissiveMap.colorSpace)===qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ha,flipSided:M.side===fi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ge.vertexUv1s=m.has(1),ge.vertexUv2s=m.has(2),ge.vertexUv3s=m.has(3),m.clear(),ge}function w(M){const D=[];if(M.shaderID?D.push(M.shaderID):(D.push(M.customVertexShaderID),D.push(M.customFragmentShaderID)),M.defines!==void 0)for(const W in M.defines)D.push(W),D.push(M.defines[W]);return M.isRawShaderMaterial===!1&&(y(D,M),S(D,M),D.push(o.outputColorSpace)),D.push(M.customProgramCacheKey),D.join()}function y(M,D){M.push(D.precision),M.push(D.outputColorSpace),M.push(D.envMapMode),M.push(D.envMapPMREM),M.push(D.envMapMaxLod),M.push(D.envMapSize),M.push(D.mapUv),M.push(D.alphaMapUv),M.push(D.lightMapUv),M.push(D.aoMapUv),M.push(D.bumpMapUv),M.push(D.normalMapUv),M.push(D.displacementMapUv),M.push(D.emissiveMapUv),M.push(D.metalnessMapUv),M.push(D.roughnessMapUv),M.push(D.anisotropyMapUv),M.push(D.clearcoatMapUv),M.push(D.clearcoatNormalMapUv),M.push(D.clearcoatRoughnessMapUv),M.push(D.diffuseRoughnessMapUv),M.push(D.iridescenceMapUv),M.push(D.iridescenceThicknessMapUv),M.push(D.sheenColorMapUv),M.push(D.sheenRoughnessMapUv),M.push(D.specularMapUv),M.push(D.specularColorMapUv),M.push(D.specularIntensityMapUv),M.push(D.transmissionMapUv),M.push(D.thicknessMapUv),M.push(D.combine),M.push(D.fogExp2),M.push(D.sizeAttenuation),M.push(D.morphTargetsCount),M.push(D.numSunLights),M.push(D.numDirLights),M.push(D.numPointLights),M.push(D.numSpotLights),M.push(D.numSpotLightMaps),M.push(D.numHemiLights),M.push(D.numRectAreaLights),M.push(D.numSunLightShadows),M.push(D.numDirLightShadows),M.push(D.numPointLightShadows),M.push(D.numSpotLightShadows),M.push(D.numSpotLightShadowsWithMaps),M.push(D.numLightProbes),M.push(D.numLightProbeGrids),M.push(D.shadowMapType),M.push(D.toneMapping),M.push(D.numClippingPlanes),M.push(D.numClipIntersection),M.push(D.depthPacking)}function S(M,D){d.disableAll(),D.instancing&&d.enable(0),D.instancingColor&&d.enable(1),D.instancingMorph&&d.enable(2),D.matcap&&d.enable(3),D.envMap&&d.enable(4),D.normalMapObjectSpace&&d.enable(5),D.normalMapTangentSpace&&d.enable(6),D.clearcoat&&d.enable(7),D.iridescence&&d.enable(8),D.alphaTest&&d.enable(9),D.vertexColors&&d.enable(10),D.vertexAlphas&&d.enable(11),D.vertexUv1s&&d.enable(12),D.vertexUv2s&&d.enable(13),D.vertexUv3s&&d.enable(14),D.vertexTangents&&d.enable(15),D.anisotropy&&d.enable(16),D.alphaHash&&d.enable(17),D.batching&&d.enable(18),D.dispersion&&d.enable(19),D.retroreflection&&d.enable(24),D.diffuseRoughness&&d.enable(25),D.batchingColor&&d.enable(20),D.gradientMap&&d.enable(21),D.packedNormalMap&&d.enable(22),D.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.reversedDepthBuffer&&d.enable(4),D.skinning&&d.enable(5),D.morphTargets&&d.enable(6),D.morphNormals&&d.enable(7),D.morphColors&&d.enable(8),D.premultipliedAlpha&&d.enable(9),D.shadowMapEnabled&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),D.decodeVideoTextureEmissive&&d.enable(20),D.alphaToCoverage&&d.enable(21),D.numLightProbeGrids>0&&d.enable(22),D.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function N(M){const D=v[M.type];let W;if(D){const H=ha[D];W=G1.clone(H.uniforms)}else W=M.uniforms;return W}function B(M,D){let W=x.get(D);return W!==void 0?++W.usedTimes:(W=new h3(o,D,M,l),p.push(W),x.set(D,W)),W}function U(M){if(--M.usedTimes===0){const D=p.indexOf(M);p[D]=p[p.length-1],p.pop(),x.delete(M.cacheKey),M.destroy()}}function z(M){h.remove(M)}function O(){h.dispose()}return{getParameters:T,getProgramCacheKey:w,getUniforms:N,acquireProgram:B,releaseProgram:U,releaseShaderCache:z,programs:p,dispose:O}}function x3(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function S3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function qx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Yx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(v){let b=0;return v.isInstancedMesh&&(b+=2),v.isSkinnedMesh&&(b+=1),b}function h(v,b,T,w,y,S){let N=o[e];return N===void 0?(N={id:v.id,object:v,geometry:b,material:T,materialVariant:d(v),groupOrder:w,renderOrder:v.renderOrder,z:y,group:S},o[e]=N):(N.id=v.id,N.object=v,N.geometry=b,N.material=T,N.materialVariant=d(v),N.groupOrder=w,N.renderOrder=v.renderOrder,N.z=y,N.group=S),e++,N}function m(v,b,T,w,y,S,N){N.reversedDepth===!0&&(y=-y);const B=h(v,b,T,w,y,S);T.transmission>0?s.push(B):T.transparent===!0?l.push(B):i.push(B)}function p(v,b,T,w,y,S){const N=h(v,b,T,w,y,S);T.transmission>0?s.unshift(N):T.transparent===!0?l.unshift(N):i.unshift(N)}function x(v,b){i.length>1&&i.sort(v||S3),s.length>1&&s.sort(b||qx),l.length>1&&l.sort(b||qx)}function _(){for(let v=e,b=o.length;v<b;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:m,unshift:p,finish:_,sort:x}}function y3(){let o=new WeakMap;function e(s,l){const u=o.get(s);let d;return u===void 0?(d=new Yx,o.set(s,[d])):l>=u.length?(d=new Yx,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function M3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new et,color:new De};break;case"SpotLight":i={position:new et,direction:new et,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new et,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new et,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new et,halfWidth:new et,halfHeight:new et};break}return o[e.id]=i,i}}}function E3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let b3=0;function T3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function A3(o){const e=new M3,i=E3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new et);const l=new et,u=new an,d=new an;function h(p){let x=0,_=0,v=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let b=0,T=0,w=0,y=0,S=0,N=0,B=0,U=0,z=0,O=0,M=0,D=0,W=0,H=0;p.sort(T3);for(let K=0,ct=p.length;K<ct;K++){const k=p[K],it=k.color,Y=k.intensity,q=k.distance;let dt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===sr?dt=k.shadow.map.texture:dt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)x+=it.r*Y,_+=it.g*Y,v+=it.b*Y;else if(k.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(k.sh.coefficients[nt],Y);H++}else if(k.isSunLight){const nt=e.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const F=k.shadow,mt=i.get(k);mt.shadowIntensity=F.intensity,mt.shadowBias=F.bias,mt.shadowNormalBias=F.normalBias,mt.shadowRadius=F.radius,mt.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),s.sunShadow[T]=mt,s.sunShadowMap[T]=dt;const It=F.getViewportCount();for(let $t=0;$t<It;$t++)s.sunShadowMatrix[w+$t]=F.getMatrix($t),s.sunShadowCascade[w+$t]=F._cascadeData[$t];w+=It,T++}s.sun[b]=nt,b++}else if(k.isDirectionalLight){const nt=e.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const F=k.shadow,mt=i.get(k);mt.shadowIntensity=F.intensity,mt.shadowBias=F.bias,mt.shadowNormalBias=F.normalBias,mt.shadowRadius=F.radius,mt.shadowMapSize=F.mapSize,s.directionalShadow[y]=mt,s.directionalShadowMap[y]=dt,s.directionalShadowMatrix[y]=k.shadow.matrix,z++}s.directional[y]=nt,y++}else if(k.isSpotLight){const nt=e.get(k);nt.position.setFromMatrixPosition(k.matrixWorld),nt.color.copy(it).multiplyScalar(Y),nt.distance=q,nt.coneCos=Math.cos(k.angle),nt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),nt.decay=k.decay,s.spot[N]=nt;const F=k.shadow;if(k.map&&(s.spotLightMap[D]=k.map,D++,F.updateMatrices(k),k.castShadow&&W++),s.spotLightMatrix[N]=F.matrix,k.castShadow){const mt=i.get(k);mt.shadowIntensity=F.intensity,mt.shadowBias=F.bias,mt.shadowNormalBias=F.normalBias,mt.shadowRadius=F.radius,mt.shadowMapSize=F.mapSize,s.spotShadow[N]=mt,s.spotShadowMap[N]=dt,M++}N++}else if(k.isRectAreaLight){const nt=e.get(k);nt.color.copy(it).multiplyScalar(Y),nt.halfWidth.set(k.width*.5,0,0),nt.halfHeight.set(0,k.height*.5,0),s.rectArea[B]=nt,B++}else if(k.isPointLight){const nt=e.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),nt.distance=k.distance,nt.decay=k.decay,k.castShadow){const F=k.shadow,mt=i.get(k);mt.shadowIntensity=F.intensity,mt.shadowBias=F.bias,mt.shadowNormalBias=F.normalBias,mt.shadowRadius=F.radius,mt.shadowMapSize=F.mapSize,mt.shadowCameraNear=F.camera.near,mt.shadowCameraFar=F.camera.far,s.pointShadow[S]=mt,s.pointShadowMap[S]=dt,s.pointShadowMatrix[S]=k.shadow.matrix,O++}s.point[S]=nt,S++}else if(k.isHemisphereLight){const nt=e.get(k);nt.skyColor.copy(k.color).multiplyScalar(Y),nt.groundColor.copy(k.groundColor).multiplyScalar(Y),s.hemi[U]=nt,U++}}B>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xt.LTC_FLOAT_1,s.rectAreaLTC2=Xt.LTC_FLOAT_2):(s.rectAreaLTC1=Xt.LTC_HALF_1,s.rectAreaLTC2=Xt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=_,s.ambient[2]=v;const V=s.hash;(V.sunLength!==b||V.directionalLength!==y||V.pointLength!==S||V.spotLength!==N||V.rectAreaLength!==B||V.hemiLength!==U||V.numSunShadows!==T||V.numDirectionalShadows!==z||V.numPointShadows!==O||V.numSpotShadows!==M||V.numSpotMaps!==D||V.numLightProbes!==H)&&(s.sun.length=b,s.directional.length=y,s.spot.length=N,s.rectArea.length=B,s.point.length=S,s.hemi.length=U,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=w,s.sunShadowCascade.length=w,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+D-W,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=H,V.sunLength=b,V.directionalLength=y,V.pointLength=S,V.spotLength=N,V.rectAreaLength=B,V.hemiLength=U,V.numSunShadows=T,V.numDirectionalShadows=z,V.numPointShadows=O,V.numSpotShadows=M,V.numSpotMaps=D,V.numLightProbes=H,s.version=b3++)}function m(p,x){let _=0,v=0,b=0,T=0,w=0,y=0;const S=x.matrixWorldInverse;for(let N=0,B=p.length;N<B;N++){const U=p[N];if(U.isSunLight){const z=s.sun[_];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(S),_++}else if(U.isDirectionalLight){const z=s.directional[v];z.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(S),v++}else if(U.isSpotLight){const z=s.spot[T];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(S),z.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(S),T++}else if(U.isRectAreaLight){const z=s.rectArea[w];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(S),d.identity(),u.copy(U.matrixWorld),u.premultiply(S),d.extractRotation(u),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),w++}else if(U.isPointLight){const z=s.point[b];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(S),b++}else if(U.isHemisphereLight){const z=s.hemi[y];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(S),y++}}}return{setup:h,setupView:m,state:s}}function Zx(o){const e=new A3(o),i=[],s=[],l=[];function u(_){x.camera=_,i.length=0,s.length=0,l.length=0}function d(_){_.isLightProbeGrid?l.push(_):i.push(_)}function h(_){s.push(_)}function m(){e.setup(i),l.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function p(_){e.setupView(i,_)}const x={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:x,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function R3(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new Zx(o),e.set(l,[h])):u>=d.length?(h=new Zx(o),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const C3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D3=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],N3=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Kx=new an,Nl=new et,xp=new et;function L3(o,e,i){let s=new Hl;const l=new ae,u=new ae,d=new fn,h=new j1,m=new W1,p={},x=i.maxTextureSize,_={[ar]:fi,[fi]:ar,[Ha]:Ha},v=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:C3,fragmentShader:w3}),b=v.clone();b.defines.HORIZONTAL_PASS=1;const T=new $i;T.setAttribute("position",new Rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new gn(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let S=this.type;this.render=function(O,M,D){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;this.type===iS&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hu);const W=o.getRenderTarget(),H=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),K=o.state;K.setBlending(yo),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ct=S!==this.type;ct&&M.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(it=>it.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,it=O.length;k<it;k++){const Y=O[k],q=Y.shadow;if(q===void 0){he("WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const dt=q.getFrameExtents();l.multiply(dt),u.copy(q.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(u.x=Math.floor(x/dt.x),l.x=u.x*dt.x,q.mapSize.x=u.x),l.y>x&&(u.y=Math.floor(x/dt.y),l.y=u.y*dt.y,q.mapSize.y=u.y));const nt=o.state.buffers.depth.getReversed();if(q.camera._reversedDepth=nt,q.map===null||ct===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ll){if(Y.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ga(l.x,l.y,{format:sr,type:va,minFilter:ui,magFilter:ui,generateMipmaps:!1}),q.map.texture.name=Y.name+".shadowMap",q.map.depthTexture=new To(l.x,l.y,pa),q.map.depthTexture.name=Y.name+".shadowMapDepth",q.map.depthTexture.format=Cs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xn,q.map.depthTexture.magFilter=Xn}else Y.isPointLight?(q.map=new bm(l.x),q.map.depthTexture=new IS(l.x,_a)):(q.map=new ga(l.x,l.y),q.map.depthTexture=new To(l.x,l.y,_a)),q.map.depthTexture.name=Y.name+".shadowMap",q.map.depthTexture.format=Cs,this.type===Hu?(q.map.depthTexture.compareFunction=nt?ES:MS,q.map.depthTexture.minFilter=ui,q.map.depthTexture.magFilter=ui):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Xn,q.map.depthTexture.magFilter=Xn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==l.x||q.map.height!==l.y)&&q.map.setSize(l.x,l.y);const F=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Y.isPointLight!==!0&&q.updateMatrices(Y,D);const mt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:D.layers;for(let It=0;It<F;It++){const $t=q.getCamera(It);if(Y.isPointLight){const L=q.camera,tt=q.matrix,St=Y.distance||L.far;St!==L.far&&(L.far=St,L.updateProjectionMatrix()),Nl.setFromMatrixPosition(Y.matrixWorld),L.position.copy(Nl),xp.copy(L.position),xp.add(D3[It]),L.up.copy(N3[It]),L.lookAt(xp),L.updateMatrixWorld(),tt.makeTranslation(-Nl.x,-Nl.y,-Nl.z),Kx.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Kx,L.coordinateSystem,L.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)o.setRenderTarget(q.map,It),o.clear();else{It===0&&(o.setRenderTarget(q.map),o.clear());const L=q.getViewport(It);d.set(u.x*L.x,u.y*L.y,u.x*L.z,u.y*L.w),K.viewport(d)}s=q.getFrustum(It),U(M,D,$t,Y,mt,this.type)}q.isPointLightShadow!==!0&&this.type===Ll&&N(q,D),q.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(W,H,V)};function N(O,M){const D=e.update(w);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,b.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),O.mapPass===null?O.mapPass=new ga(l.x,l.y,{format:sr,type:va}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(M,null,D,v,w,null),b.uniforms.shadow_pass.value=O.mapPass.texture,b.uniforms.resolution.value.set(O.map.width,O.map.height),b.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(M,null,D,b,w,null)}function B(O,M,D,W){let H=null;const V=D.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(V!==void 0)H=V;else if(H=D.isPointLight===!0?m:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const K=H.uuid,ct=M.uuid;let k=p[K];k===void 0&&(k={},p[K]=k);let it=k[ct];it===void 0&&(it=H.clone(),k[ct]=it,M.addEventListener("dispose",z)),H=it}if(H.visible=M.visible,H.wireframe=M.wireframe,W===Ll?H.side=M.shadowSide!==null?M.shadowSide:M.side:H.side=M.shadowSide!==null?M.shadowSide:_[M.side],H.alphaMap=M.alphaMap,H.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,H.map=M.map,H.clipShadows=M.clipShadows,H.clippingPlanes=M.clippingPlanes,H.clipIntersection=M.clipIntersection,H.displacementMap=M.displacementMap,H.displacementScale=M.displacementScale,H.displacementBias=M.displacementBias,H.wireframeLinewidth=M.wireframeLinewidth,H.linewidth=M.linewidth,D.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const K=o.properties.get(H);K.light=D}return H}function U(O,M,D,W,H,V){if(O.visible===!1)return;if(O.layers.test(H)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&V===Ll)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,O.matrixWorld);const k=e.update(O),it=O.material;if(Array.isArray(it)){const Y=k.groups;for(let q=0,dt=Y.length;q<dt;q++){const nt=Y[q],F=it[nt.materialIndex];if(F&&F.visible){const mt=B(O,F,W,V);O.onBeforeShadow(o,O,M,D,k,mt,nt),o.renderBufferDirect(D,null,k,mt,O,nt),O.onAfterShadow(o,O,M,D,k,mt,nt)}}}else if(it.visible){const Y=B(O,it,W,V);O.onBeforeShadow(o,O,M,D,k,Y,null),o.renderBufferDirect(D,null,k,Y,O,null),O.onAfterShadow(o,O,M,D,k,Y,null)}}const ct=O.children;for(let k=0,it=ct.length;k<it;k++)U(ct[k],M,D,W,H,V)}function z(O){O.target.removeEventListener("dispose",z);for(const D in p){const W=p[D],H=O.target.uuid;H in W&&(W[H].dispose(),delete W[H])}}}function U3(o,e){function i(){let G=!1;const gt=new fn;let pt=null;const Ot=new fn(0,0,0,0);return{setMask:function(Ct){pt!==Ct&&!G&&(o.colorMask(Ct,Ct,Ct,Ct),pt=Ct)},setLocked:function(Ct){G=Ct},setClear:function(Ct,Pt,Qt,ie,At){At===!0&&(Ct*=ie,Pt*=ie,Qt*=ie),gt.set(Ct,Pt,Qt,ie),Ot.equals(gt)===!1&&(o.clearColor(Ct,Pt,Qt,ie),Ot.copy(gt))},reset:function(){G=!1,pt=null,Ot.set(-1,0,0,0)}}}function s(){let G=!1,gt=!1,pt=null,Ot=null,Ct=null;return{setReversed:function(Pt){if(gt!==Pt){const Qt=e.get("EXT_clip_control");Pt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),gt=Pt;const ie=Ct;Ct=null,this.setClear(ie)}},getReversed:function(){return gt},setTest:function(Pt){Pt?Tt(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(Pt){pt!==Pt&&!G&&(o.depthMask(Pt),pt=Pt)},setFunc:function(Pt){if(gt&&(Pt=l1[Pt]),Ot!==Pt){switch(Pt){case Mp:o.depthFunc(o.NEVER);break;case Ep:o.depthFunc(o.ALWAYS);break;case bp:o.depthFunc(o.LESS);break;case zl:o.depthFunc(o.LEQUAL);break;case Tp:o.depthFunc(o.EQUAL);break;case Ap:o.depthFunc(o.GEQUAL);break;case Rp:o.depthFunc(o.GREATER);break;case Cp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ot=Pt}},setLocked:function(Pt){G=Pt},setClear:function(Pt){Ct!==Pt&&(Ct=Pt,gt&&(Pt=1-Pt),o.clearDepth(Pt))},reset:function(){G=!1,pt=null,Ot=null,Ct=null,gt=!1}}}function l(){let G=!1,gt=null,pt=null,Ot=null,Ct=null,Pt=null,Qt=null,ie=null,At=null;return{setTest:function(Wt){G||(Wt?Tt(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Wt){gt!==Wt&&!G&&(o.stencilMask(Wt),gt=Wt)},setFunc:function(Wt,ge,Vt){(pt!==Wt||Ot!==ge||Ct!==Vt)&&(o.stencilFunc(Wt,ge,Vt),pt=Wt,Ot=ge,Ct=Vt)},setOp:function(Wt,ge,Vt){(Pt!==Wt||Qt!==ge||ie!==Vt)&&(o.stencilOp(Wt,ge,Vt),Pt=Wt,Qt=ge,ie=Vt)},setLocked:function(Wt){G=Wt},setClear:function(Wt){At!==Wt&&(o.clearStencil(Wt),At=Wt)},reset:function(){G=!1,gt=null,pt=null,Ot=null,Ct=null,Pt=null,Qt=null,ie=null,At=null}}}const u=new i,d=new s,h=new l;let m={};const p=new WeakMap;let x={},_={},v={},b=new WeakMap,T=[],w=null,y=!1,S=null,N=null,B=null,U=null,z=null,O=null,M=null,D=new De(0,0,0),W=0,H=!1,V=null,K=null,ct=null,k=null,it=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,dt=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),q=dt>=1):nt.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),q=dt>=2);let F=null,mt={};const It=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),L=new fn().fromArray(It),tt=new fn().fromArray($t);function St(G,gt,pt,Ot){const Ct=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(G,Pt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<pt;Qt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(gt,0,o.RGBA,1,1,Ot,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(gt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Pt}const bt={};bt[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),bt[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),bt[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Tt(o.DEPTH_TEST),d.setFunc(zl),ue(!1),ne(Wv),Tt(o.CULL_FACE),se(yo);function Tt(G){x[G]!==!0&&(o.enable(G),x[G]=!0)}function Et(G){x[G]!==!1&&(o.disable(G),x[G]=!1)}function kt(G,gt){return v[G]!==gt?(o.bindFramebuffer(G,gt),v[G]=gt,G===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=gt),G===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=gt),!0):!1}function yt(G,gt){let pt=T,Ot=!1;if(G){pt=b.get(gt),pt===void 0&&(pt=[],b.set(gt,pt));const Ct=G.textures;if(pt.length!==Ct.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,Qt=Ct.length;Pt<Qt;Pt++)pt[Pt]=o.COLOR_ATTACHMENT0+Pt;pt.length=Ct.length,Ot=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,Ot=!0);Ot&&o.drawBuffers(pt)}function wt(G){return w!==G?(o.useProgram(G),w=G,!0):!1}const le={[_o]:o.FUNC_ADD,[Nb]:o.FUNC_SUBTRACT,[Lb]:o.FUNC_REVERSE_SUBTRACT};le[Ub]=o.MIN,le[Ob]=o.MAX;const Jt={[Pb]:o.ZERO,[zb]:o.ONE,[Ib]:o.SRC_COLOR,[aS]:o.SRC_ALPHA,[kb]:o.SRC_ALPHA_SATURATE,[Gb]:o.DST_COLOR,[Fb]:o.DST_ALPHA,[Bb]:o.ONE_MINUS_SRC_COLOR,[sS]:o.ONE_MINUS_SRC_ALPHA,[Vb]:o.ONE_MINUS_DST_COLOR,[Hb]:o.ONE_MINUS_DST_ALPHA,[Xb]:o.CONSTANT_COLOR,[jb]:o.ONE_MINUS_CONSTANT_COLOR,[Wb]:o.CONSTANT_ALPHA,[qb]:o.ONE_MINUS_CONSTANT_ALPHA};function se(G,gt,pt,Ot,Ct,Pt,Qt,ie,At,Wt){if(G===yo){y===!0&&(Et(o.BLEND),y=!1);return}if(y===!1&&(Tt(o.BLEND),y=!0),G!==Db){if(G!==S||Wt!==H){if((N!==_o||z!==_o)&&(o.blendEquation(o.FUNC_ADD),N=_o,z=_o),Wt)switch(G){case Ol:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case qv:o.blendFunc(o.ONE,o.ONE);break;case Yv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Zv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Pe("WebGLState: Invalid blending: ",G);break}else switch(G){case Ol:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case qv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Yv:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zv:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",G);break}B=null,U=null,O=null,M=null,D.set(0,0,0),W=0,S=G,H=Wt}return}Ct=Ct||gt,Pt=Pt||pt,Qt=Qt||Ot,(gt!==N||Ct!==z)&&(o.blendEquationSeparate(le[gt],le[Ct]),N=gt,z=Ct),(pt!==B||Ot!==U||Pt!==O||Qt!==M)&&(o.blendFuncSeparate(Jt[pt],Jt[Ot],Jt[Pt],Jt[Qt]),B=pt,U=Ot,O=Pt,M=Qt),(ie.equals(D)===!1||At!==W)&&(o.blendColor(ie.r,ie.g,ie.b,At),D.copy(ie),W=At),S=G,H=!1}function ce(G,gt){G.side===Ha?Et(o.CULL_FACE):Tt(o.CULL_FACE);let pt=G.side===fi;gt&&(pt=!pt),ue(pt),G.blending===Ol&&G.transparent===!1?se(yo):se(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),u.setMask(G.colorWrite);const Ot=G.stencilWrite;h.setTest(Ot),Ot&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Je(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Tt(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(G){V!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),V=G)}function ne(G){G!==Cb?(Tt(o.CULL_FACE),G!==K&&(G===Wv?o.cullFace(o.BACK):G===wb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),K=G}function ze(G){G!==ct&&(q&&o.lineWidth(G),ct=G)}function Je(G,gt,pt){G?(Tt(o.POLYGON_OFFSET_FILL),(k!==gt||it!==pt)&&(k=gt,it=pt,d.getReversed()&&(gt=-gt,pt=-pt),o.polygonOffset(gt,pt))):Et(o.POLYGON_OFFSET_FILL)}function sn(G){G?Tt(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function Pn(G){G===void 0&&(G=o.TEXTURE0+Y-1),F!==G&&(o.activeTexture(G),F=G)}function zn(G,gt,pt){pt===void 0&&(F===null?pt=o.TEXTURE0+Y-1:pt=F);let Ot=mt[pt];Ot===void 0&&(Ot={type:void 0,texture:void 0},mt[pt]=Ot),(Ot.type!==G||Ot.texture!==gt)&&(F!==pt&&(o.activeTexture(pt),F=pt),o.bindTexture(G,gt||bt[G]),Ot.type=G,Ot.texture=gt)}function Z(){const G=mt[F];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function jn(){try{o.compressedTexImage2D(...arguments)}catch(G){Pe("WebGLState:",G)}}function Ve(){try{o.compressedTexImage3D(...arguments)}catch(G){Pe("WebGLState:",G)}}function Ze(){try{o.texSubImage2D(...arguments)}catch(G){Pe("WebGLState:",G)}}function Ft(){try{o.texSubImage3D(...arguments)}catch(G){Pe("WebGLState:",G)}}function Ke(){try{o.compressedTexSubImage2D(...arguments)}catch(G){Pe("WebGLState:",G)}}function ee(){try{o.compressedTexSubImage3D(...arguments)}catch(G){Pe("WebGLState:",G)}}function fe(){try{o.texStorage2D(...arguments)}catch(G){Pe("WebGLState:",G)}}function P(){try{o.texStorage3D(...arguments)}catch(G){Pe("WebGLState:",G)}}function A(){try{o.texImage2D(...arguments)}catch(G){Pe("WebGLState:",G)}}function st(){try{o.texImage3D(...arguments)}catch(G){Pe("WebGLState:",G)}}function Rt(G){return _[G]!==void 0?_[G]:o.getParameter(G)}function Mt(G,gt){_[G]!==gt&&(o.pixelStorei(G,gt),_[G]=gt)}function Lt(G){L.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),L.copy(G))}function zt(G){tt.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function ht(G,gt){let pt=p.get(gt);pt===void 0&&(pt=new WeakMap,p.set(gt,pt));let Ot=pt.get(G);Ot===void 0&&(Ot=o.getUniformBlockIndex(gt,G.name),o.uniformBlockBinding(gt,Ot,Ot),pt.set(G,Ot))}function _t(G,gt,pt){const Ct=p.get(gt).get(G);m[Ct]!==pt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ct,pt),m[Ct]=pt)}function Ut(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},_={},F=null,mt={},v={},m={},b=new WeakMap,T=[],w=null,y=!1,S=null,N=null,B=null,U=null,z=null,O=null,M=null,D=new De(0,0,0),W=0,H=!1,V=null,K=null,ct=null,k=null,it=null,L.set(0,0,o.canvas.width,o.canvas.height),tt.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:Tt,disable:Et,bindFramebuffer:kt,drawBuffers:yt,useProgram:wt,setBlending:se,setMaterial:ce,setFlipSided:ue,setCullFace:ne,setLineWidth:ze,setPolygonOffset:Je,setScissorTest:sn,activeTexture:Pn,bindTexture:zn,unbindTexture:Z,compressedTexImage2D:jn,compressedTexImage3D:Ve,texImage2D:A,texImage3D:st,pixelStorei:Mt,getParameter:Rt,updateUBOMapping:ht,uniformBlockBinding:_t,texStorage2D:fe,texStorage3D:P,texSubImage2D:Ze,texSubImage3D:Ft,compressedTexSubImage2D:Ke,compressedTexSubImage3D:ee,scissor:Lt,viewport:zt,reset:Ut}}function O3(o,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ae,x=new WeakMap,_=new Set;let v;const b=new WeakMap,T=new Set,w=new FinalizationRegistry(P=>T.delete(P));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(P,A){return y?new OffscreenCanvas(P,A):Ju("canvas")}function N(P,A,st){let Rt=1;const Mt=fe(P);if((Mt.width>st||Mt.height>st)&&(Rt=st/Math.max(Mt.width,Mt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Lt=Math.floor(Rt*Mt.width),zt=Math.floor(Rt*Mt.height);v===void 0&&(v=S(Lt,zt));const ht=A?S(Lt,zt):v;return ht.width=Lt,ht.height=zt,ht.getContext("2d").drawImage(P,0,0,Lt,zt),he("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Lt+"x"+zt+")."),ht}else return"data"in P&&he("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function B(P){return P.generateMipmaps}function U(P){o.generateMipmap(P)}function z(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,A,st,Rt,Mt,Lt=!1){if(P!==null){if(o[P]!==void 0)return o[P];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let zt;Rt&&(zt=e.get("EXT_texture_norm16"),zt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=A;if(A===o.RED&&(st===o.FLOAT&&(ht=o.R32F),st===o.HALF_FLOAT&&(ht=o.R16F),st===o.UNSIGNED_BYTE&&(ht=o.R8),st===o.UNSIGNED_SHORT&&zt&&(ht=zt.R16_EXT),st===o.SHORT&&zt&&(ht=zt.R16_SNORM_EXT)),A===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(ht=o.R8UI),st===o.UNSIGNED_SHORT&&(ht=o.R16UI),st===o.UNSIGNED_INT&&(ht=o.R32UI),st===o.BYTE&&(ht=o.R8I),st===o.SHORT&&(ht=o.R16I),st===o.INT&&(ht=o.R32I)),A===o.RG&&(st===o.FLOAT&&(ht=o.RG32F),st===o.HALF_FLOAT&&(ht=o.RG16F),st===o.UNSIGNED_BYTE&&(ht=o.RG8),st===o.UNSIGNED_SHORT&&zt&&(ht=zt.RG16_EXT),st===o.SHORT&&zt&&(ht=zt.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(ht=o.RG8UI),st===o.UNSIGNED_SHORT&&(ht=o.RG16UI),st===o.UNSIGNED_INT&&(ht=o.RG32UI),st===o.BYTE&&(ht=o.RG8I),st===o.SHORT&&(ht=o.RG16I),st===o.INT&&(ht=o.RG32I)),A===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),st===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),st===o.UNSIGNED_INT&&(ht=o.RGB32UI),st===o.BYTE&&(ht=o.RGB8I),st===o.SHORT&&(ht=o.RGB16I),st===o.INT&&(ht=o.RGB32I)),A===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),st===o.UNSIGNED_INT&&(ht=o.RGBA32UI),st===o.BYTE&&(ht=o.RGBA8I),st===o.SHORT&&(ht=o.RGBA16I),st===o.INT&&(ht=o.RGBA32I)),A===o.RGB&&(st===o.UNSIGNED_SHORT&&zt&&(ht=zt.RGB16_EXT),st===o.SHORT&&zt&&(ht=zt.RGB16_SNORM_EXT),st===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),st===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),A===o.RGBA){const _t=Lt?Qu:Le.getTransfer(Mt);st===o.FLOAT&&(ht=o.RGBA32F),st===o.HALF_FLOAT&&(ht=o.RGBA16F),st===o.UNSIGNED_BYTE&&(ht=_t===qe?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT&&zt&&(ht=zt.RGBA16_EXT),st===o.SHORT&&zt&&(ht=zt.RGBA16_SNORM_EXT),st===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function M(P,A){let st;return P?A===null||A===_a||A===bo?st=o.DEPTH24_STENCIL8:A===pa?st=o.DEPTH32F_STENCIL8:A===Bl&&(st=o.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_a||A===bo?st=o.DEPTH_COMPONENT24:A===pa?st=o.DEPTH_COMPONENT32F:A===Bl&&(st=o.DEPTH_COMPONENT16),st}function D(P,A){return B(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xn&&P.minFilter!==ui?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function W(P){const A=new WeakRef(P);s.get(P).__ref=A,T.add(A),w.register(P,A,A)}function H(P){const A=s.get(P).__ref;A!==void 0&&(T.delete(A),w.unregister(A))}function V(P){ct(P.target)}function K(P){k(P.target)}function ct(P){P.removeEventListener("dispose",V),H(P),Y(P),P.isVideoTexture&&x.delete(P),P.isHTMLTexture&&_.delete(P)}function k(P){P.removeEventListener("dispose",K),H(P),dt(P)}function it(){for(const P of T){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):ct(A))}T.clear(),_.clear()}function Y(P){const A=s.get(P);if(A.__webglInit===void 0)return;const st=P.source,Rt=b.get(st);if(Rt){const Mt=Rt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&q(P),Object.keys(Rt).length===0&&b.delete(st)}s.remove(P)}function q(P){const A=s.get(P);o.deleteTexture(A.__webglTexture);const st=P.source,Rt=b.get(st);delete Rt[A.__cacheKey],d.memory.textures--}function dt(P){const A=s.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const st=P.depthTexture;if(st&&st.renderTarget===P&&ct(st),P.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(A.__webglFramebuffer[Mt]))for(let Lt=0;Lt<A.__webglFramebuffer[Mt].length;Lt++)o.deleteFramebuffer(A.__webglFramebuffer[Mt][Lt]);else o.deleteFramebuffer(A.__webglFramebuffer[Mt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[Mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let Mt=0;Mt<A.__webglFramebuffer.length;Mt++)o.deleteFramebuffer(A.__webglFramebuffer[Mt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Mt=0;Mt<A.__webglColorRenderbuffer.length;Mt++)A.__webglColorRenderbuffer[Mt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[Mt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Rt=P.textures;for(let Mt=0,Lt=Rt.length;Mt<Lt;Mt++){const zt=s.get(Rt[Mt]);zt.__webglTexture&&(o.deleteTexture(zt.__webglTexture),d.memory.textures--),s.remove(Rt[Mt])}s.remove(P)}let nt=0;function F(){nt=0}function mt(){return nt}function It(P){nt=P}function $t(){const P=nt;return P>=l.maxTextures&&he("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),nt+=1,P}function L(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function tt(P,A){const st=s.get(P);if(P.isVideoTexture&&Ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&st.__version!==P.version){const Rt=P.image;if(Rt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(st,P,A);return}}else P.isExternalTexture&&(st.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+A)}function St(P,A){const st=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&st.__version!==P.version){ce(st,P,A);return}else P.isExternalTexture&&(st.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+A)}function bt(P,A){const st=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&st.__version!==P.version){ce(st,P,A);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+A)}function Tt(P,A){const st=s.get(P);if(P.version>0&&st.__version!==P.version){ue(st,P,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+A)}const Et={[wp]:o.REPEAT,[Ga]:o.CLAMP_TO_EDGE,[Dp]:o.MIRRORED_REPEAT},kt={[Xn]:o.NEAREST,[Kb]:o.NEAREST_MIPMAP_NEAREST,[cu]:o.NEAREST_MIPMAP_LINEAR,[ui]:o.LINEAR,[jh]:o.LINEAR_MIPMAP_NEAREST,[Ts]:o.LINEAR_MIPMAP_LINEAR},yt={[t1]:o.NEVER,[bS]:o.ALWAYS,[e1]:o.LESS,[MS]:o.LEQUAL,[n1]:o.EQUAL,[ES]:o.GEQUAL,[i1]:o.GREATER,[a1]:o.NOTEQUAL};function wt(P,A){if(A.type===pa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ui||A.magFilter===jh||A.magFilter===cu||A.magFilter===Ts||A.minFilter===ui||A.minFilter===jh||A.minFilter===cu||A.minFilter===Ts)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,Et[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Et[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Et[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,kt[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,kt[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,yt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xn||A.minFilter!==cu&&A.minFilter!==Ts||A.type===pa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const st=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function le(P,A){let st=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",V),W(A));const Rt=A.source;let Mt=b.get(Rt);Mt===void 0&&(Mt={},b.set(Rt,Mt));const Lt=L(A);if(Lt!==P.__cacheKey){Mt[Lt]===void 0&&(Mt[Lt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,st=!0),Mt[Lt].usedTimes++;const zt=Mt[P.__cacheKey];zt!==void 0&&(Mt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&q(A)),P.__cacheKey=Lt,P.__webglTexture=Mt[Lt].texture}return st}function Jt(P,A,st){return Math.floor(Math.floor(P/st)/A)}function se(P,A,st,Rt){const Lt=P.updateRanges;if(Lt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,st,Rt,A.data);else{Lt.sort((G,gt)=>G.start-gt.start);let zt=0;for(let G=1;G<Lt.length;G++){const gt=Lt[zt],pt=Lt[G],Ot=gt.start+gt.count,Ct=Jt(pt.start,A.width,4),Pt=Jt(gt.start,A.width,4);pt.start<=Ot+1&&Ct===Pt&&Jt(pt.start+pt.count-1,A.width,4)===Ct?gt.count=Math.max(gt.count,pt.start+pt.count-gt.start):(++zt,Lt[zt]=pt)}Lt.length=zt+1;const ht=i.getParameter(o.UNPACK_ROW_LENGTH),_t=i.getParameter(o.UNPACK_SKIP_PIXELS),Ut=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let G=0,gt=Lt.length;G<gt;G++){const pt=Lt[G],Ot=Math.floor(pt.start/4),Ct=Math.ceil(pt.count/4),Pt=Ot%A.width,Qt=Math.floor(Ot/A.width),ie=Ct,At=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Qt),i.texSubImage2D(o.TEXTURE_2D,0,Pt,Qt,ie,At,st,Rt,A.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ht),i.pixelStorei(o.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ut)}}function ce(P,A,st){let Rt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Rt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Rt=o.TEXTURE_3D);const Mt=le(P,A),Lt=A.source;i.bindTexture(Rt,P.__webglTexture,o.TEXTURE0+st);const zt=s.get(Lt);if(Lt.version!==zt.__version||Mt===!0){if(i.activeTexture(o.TEXTURE0+st),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const At=Le.getPrimaries(Le.workingColorSpace),Wt=A.colorSpace===bs?null:Le.getPrimaries(A.colorSpace),ge=A.colorSpace===bs||At===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let _t=N(A.image,!1,l.maxTextureSize);_t=ee(A,_t);const Ut=u.convert(A.format,A.colorSpace),G=u.convert(A.type);let gt=O(A.internalFormat,Ut,G,A.normalized,A.colorSpace,A.isVideoTexture);wt(Rt,A);let pt;const Ot=A.mipmaps,Ct=A.isVideoTexture!==!0,Pt=zt.__version===void 0||Mt===!0,Qt=Lt.dataReady,ie=D(A,_t);if(A.isDepthTexture)gt=M(A.format===As,A.type),Pt&&(Ct?i.texStorage2D(o.TEXTURE_2D,1,gt,_t.width,_t.height):i.texImage2D(o.TEXTURE_2D,0,gt,_t.width,_t.height,0,Ut,G,null));else if(A.isDataTexture)if(Ot.length>0){Ct&&Pt&&i.texStorage2D(o.TEXTURE_2D,ie,gt,Ot[0].width,Ot[0].height);for(let At=0,Wt=Ot.length;At<Wt;At++)pt=Ot[At],Ct?Qt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,pt.width,pt.height,Ut,G,pt.data):i.texImage2D(o.TEXTURE_2D,At,gt,pt.width,pt.height,0,Ut,G,pt.data);A.generateMipmaps=!1}else Ct?(Pt&&i.texStorage2D(o.TEXTURE_2D,ie,gt,_t.width,_t.height),Qt&&se(A,_t,Ut,G)):i.texImage2D(o.TEXTURE_2D,0,gt,_t.width,_t.height,0,Ut,G,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ct&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ie,gt,Ot[0].width,Ot[0].height,_t.depth);for(let At=0,Wt=Ot.length;At<Wt;At++)if(pt=Ot[At],A.format!==ma)if(Ut!==null)if(Ct){if(Qt)if(A.layerUpdates.size>0){const ge=wx(pt.width,pt.height,A.format,A.type);for(const Vt of A.layerUpdates){const Ie=pt.data.subarray(Vt*ge/pt.data.BYTES_PER_ELEMENT,(Vt+1)*ge/pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,Vt,pt.width,pt.height,1,Ut,Ie)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,pt.width,pt.height,_t.depth,Ut,pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,gt,pt.width,pt.height,_t.depth,0,pt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Qt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,pt.width,pt.height,_t.depth,Ut,G,pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,At,gt,pt.width,pt.height,_t.depth,0,Ut,G,pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ct&&Pt&&i.texStorage2D(o.TEXTURE_2D,ie,gt,Ot[0].width,Ot[0].height);for(let At=0,Wt=Ot.length;At<Wt;At++)pt=Ot[At],A.format!==ma?Ut!==null?Ct?Qt&&i.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,pt.width,pt.height,Ut,pt.data):i.compressedTexImage2D(o.TEXTURE_2D,At,gt,pt.width,pt.height,0,pt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Qt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,pt.width,pt.height,Ut,G,pt.data):i.texImage2D(o.TEXTURE_2D,At,gt,pt.width,pt.height,0,Ut,G,pt.data)}else if(A.isDataArrayTexture)if(Ct){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ie,gt,_t.width,_t.height,_t.depth),Qt)if(A.layerUpdates.size>0){const At=wx(_t.width,_t.height,A.format,A.type);for(const Wt of A.layerUpdates){const ge=_t.data.subarray(Wt*At/_t.data.BYTES_PER_ELEMENT,(Wt+1)*At/_t.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Wt,_t.width,_t.height,1,Ut,G,ge)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ut,G,_t.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,gt,_t.width,_t.height,_t.depth,0,Ut,G,_t.data);else if(A.isData3DTexture)Ct?(Pt&&i.texStorage3D(o.TEXTURE_3D,ie,gt,_t.width,_t.height,_t.depth),Qt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ut,G,_t.data)):i.texImage3D(o.TEXTURE_3D,0,gt,_t.width,_t.height,_t.depth,0,Ut,G,_t.data);else if(A.isFramebufferTexture){if(Pt)if(Ct)i.texStorage2D(o.TEXTURE_2D,ie,gt,_t.width,_t.height);else{let At=_t.width,Wt=_t.height;for(let ge=0;ge<ie;ge++)i.texImage2D(o.TEXTURE_2D,ge,gt,At,Wt,0,Ut,G,null),At>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const At=o.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),_t.parentNode!==At){At.appendChild(_t),_.add(A),At.onpaint=Wt=>{const ge=Wt.changedElements;for(const Vt of _)ge.includes(Vt.image)&&(Vt.needsUpdate=!0)},At.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,_t);else{const ge=o.RGBA,Vt=o.RGBA,Ie=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ge,Vt,Ie,_t)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Ct&&Pt){const At=fe(Ot[0]);i.texStorage2D(o.TEXTURE_2D,ie,gt,At.width,At.height)}for(let At=0,Wt=Ot.length;At<Wt;At++)pt=Ot[At],Ct?Qt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Ut,G,pt):i.texImage2D(o.TEXTURE_2D,At,gt,Ut,G,pt);A.generateMipmaps=!1}else if(Ct){if(Pt){const At=fe(_t);i.texStorage2D(o.TEXTURE_2D,ie,gt,At.width,At.height)}Qt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ut,G,_t)}else i.texImage2D(o.TEXTURE_2D,0,gt,Ut,G,_t);B(A)&&A.mipmapsAutoUpdate===!0&&U(Rt),zt.__version=Lt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ue(P,A,st){if(A.image.length!==6)return;const Rt=le(P,A),Mt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+st);const Lt=s.get(Mt);if(Mt.version!==Lt.__version||Rt===!0){i.activeTexture(o.TEXTURE0+st);const zt=Le.getPrimaries(Le.workingColorSpace),ht=A.colorSpace===bs?null:Le.getPrimaries(A.colorSpace),_t=A.colorSpace===bs||zt===ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Ut=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let Vt=0;Vt<6;Vt++)!Ut&&!G?gt[Vt]=N(A.image[Vt],!0,l.maxCubemapSize):gt[Vt]=G?A.image[Vt].image:A.image[Vt],gt[Vt]=ee(A,gt[Vt]);const pt=gt[0],Ot=u.convert(A.format,A.colorSpace),Ct=u.convert(A.type);let Pt=O(A.internalFormat,Ot,Ct,A.normalized,A.colorSpace);const Qt=A.isVideoTexture!==!0,ie=Lt.__version===void 0||Rt===!0,At=Mt.dataReady;let Wt=D(A,pt);wt(o.TEXTURE_CUBE_MAP,A);let ge;if(A.isDepthTexture){if(Pt=M(A.format===As,A.type),ie)if(Qt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pt,pt.width,pt.height);else for(let Vt=0;Vt<6;Vt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Pt,pt.width,pt.height,0,Ot,Ct,null)}else if(Ut){Qt&&ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Pt,pt.width,pt.height);for(let Vt=0;Vt<6;Vt++){ge=gt[Vt].mipmaps;for(let Ie=0;Ie<ge.length;Ie++){const on=ge[Ie];A.format!==ma?Ot!==null?Qt?At&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie,0,0,on.width,on.height,Ot,on.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie,Pt,on.width,on.height,0,on.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie,0,0,on.width,on.height,Ot,Ct,on.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie,Pt,on.width,on.height,0,Ot,Ct,on.data)}}}else{if(ge=A.mipmaps,Qt&&ie){ge.length>0&&Wt++;const Vt=fe(gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Pt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(G){Qt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,gt[Vt].width,gt[Vt].height,Ot,Ct,gt[Vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Pt,gt[Vt].width,gt[Vt].height,0,Ot,Ct,gt[Vt].data);for(let Ie=0;Ie<ge.length;Ie++){const di=ge[Ie].image[Vt].image;Qt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie+1,0,0,di.width,di.height,Ot,Ct,di.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie+1,Pt,di.width,di.height,0,Ot,Ct,di.data)}}else{Qt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ot,Ct,gt[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Pt,Ot,Ct,gt[Vt]);for(let Ie=0;Ie<ge.length;Ie++){const on=ge[Ie];Qt?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie+1,0,0,Ot,Ct,on.image[Vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ie+1,Pt,Ot,Ct,on.image[Vt])}}}B(A)&&A.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),Lt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ne(P,A,st,Rt,Mt,Lt){const zt=u.convert(st.format,st.colorSpace),ht=u.convert(st.type),_t=O(st.internalFormat,zt,ht,st.normalized,st.colorSpace),Ut=s.get(A),G=s.get(st);if(G.__renderTarget=A,!Ut.__hasExternalTextures){const gt=Math.max(1,A.width>>Lt),pt=Math.max(1,A.height>>Lt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,Lt,_t,gt,pt,A.depth,0,zt,ht,null):i.texImage2D(Mt,Lt,_t,gt,pt,0,zt,ht,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Ft(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Rt,Mt,G.__webglTexture,0,Ze(A)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Rt,Mt,G.__webglTexture,Lt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ze(P,A,st){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const Rt=A.depthTexture,Mt=Rt&&Rt.isDepthTexture?Rt.type:null,Lt=M(A.stencilBuffer,Mt),zt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ft(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ze(A),Lt,A.width,A.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ze(A),Lt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Lt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,zt,o.RENDERBUFFER,P)}else{const Rt=A.textures;for(let Mt=0;Mt<Rt.length;Mt++){const Lt=Rt[Mt],zt=u.convert(Lt.format,Lt.colorSpace),ht=u.convert(Lt.type),_t=O(Lt.internalFormat,zt,ht,Lt.normalized,Lt.colorSpace);Ft(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ze(A),_t,A.width,A.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ze(A),_t,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,_t,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Je(P,A,st){const Rt=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Mt=s.get(A.depthTexture);Mt.__renderTarget=A;const Lt=Rt?A.depthTexture.image[0]:A.depthTexture.image;(!Mt.__webglTexture||Lt.width!==A.width||Lt.height!==A.height)&&(Lt.width=A.width,Lt.height=A.height,A.depthTexture.needsUpdate=!0),Rt?Tt(A.depthTexture,0):tt(A.depthTexture,0);const zt=Mt.__webglTexture,ht=Ze(A),_t=Rt?o.TEXTURE_CUBE_MAP_POSITIVE_X+st:o.TEXTURE_2D,Ut=A.depthTexture.format===As?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===Cs)Ft(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ut,_t,zt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Ut,_t,zt,0);else if(A.depthTexture.format===As)Ft(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ut,_t,zt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,Ut,_t,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(P){const A=s.get(P),st=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const Rt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Rt){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Rt.removeEventListener("dispose",Mt)};Rt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=Rt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(st)for(let Rt=0;Rt<6;Rt++)Je(A.__webglFramebuffer[Rt],P,Rt);else P.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],P,0):Je(A.__webglFramebuffer,P,0);else if(st){A.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Rt]),A.__webglDepthbuffer[Rt]===void 0)A.__webglDepthbuffer[Rt]=o.createRenderbuffer(),ze(A.__webglDepthbuffer[Rt],P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=A.__webglDepthbuffer[Rt];o.bindRenderbuffer(o.RENDERBUFFER,Lt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Lt)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ze(A.__webglDepthbuffer,P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Lt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Lt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Pn(P,A,st){const Rt=s.get(P);A!==void 0&&ne(Rt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&sn(P)}function zn(P){const A=P.texture,st=s.get(P),Rt=s.get(A);P.addEventListener("dispose",K),W(P);const Mt=P.textures,Lt=P.isWebGLCubeRenderTarget===!0,zt=Mt.length>1;if(zt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=o.createTexture()),Rt.__version=A.version,d.memory.textures++),Lt){st.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps.length>0){st.__webglFramebuffer[ht]=[];for(let _t=0;_t<A.mipmaps.length;_t++)st.__webglFramebuffer[ht][_t]=o.createFramebuffer()}else st.__webglFramebuffer[ht]=o.createFramebuffer()}else{if(A.mipmaps.length>0){st.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)st.__webglFramebuffer[ht]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(zt)for(let ht=0,_t=Mt.length;ht<_t;ht++){const Ut=s.get(Mt[ht]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&Ft(P)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ht=0;ht<Mt.length;ht++){const _t=Mt[ht];st.__webglColorRenderbuffer[ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[ht]);const Ut=u.convert(_t.format,_t.colorSpace),G=u.convert(_t.type),gt=O(_t.internalFormat,Ut,G,_t.normalized,_t.colorSpace,P.isXRRenderTarget===!0),pt=Ze(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,gt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ht,o.RENDERBUFFER,st.__webglColorRenderbuffer[ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),ze(st.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Lt){i.bindTexture(o.TEXTURE_CUBE_MAP,Rt.__webglTexture),wt(o.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)ne(st.__webglFramebuffer[ht][_t],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else ne(st.__webglFramebuffer[ht],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);B(A)?U(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(zt){for(let ht=0,_t=Mt.length;ht<_t;ht++){const Ut=Mt[ht],G=s.get(Ut);let gt=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(gt,G.__webglTexture),wt(gt,Ut),ne(st.__webglFramebuffer,P,Ut,o.COLOR_ATTACHMENT0+ht,gt,0),B(Ut)&&U(gt)}i.unbindTexture()}else{let ht=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ht,Rt.__webglTexture),wt(ht,A),A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)ne(st.__webglFramebuffer[_t],P,A,o.COLOR_ATTACHMENT0,ht,_t);else ne(st.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,ht,0);B(A)?U(ht):A.mipmaps.length>0&&o.texParameteri(ht,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&sn(P)}function Z(P){const A=P.textures;for(let st=0,Rt=A.length;st<Rt;st++){const Mt=A[st];if(B(Mt)&&Mt.mipmapsAutoUpdate===!0){const Lt=z(P),zt=s.get(Mt).__webglTexture;i.bindTexture(Lt,zt),U(Lt),i.unbindTexture()}}}const jn=[];function Ve(P){if(P.samples>0){if(Ft(P)===!1){const A=P.textures,st=P.width,Rt=P.height;let Mt=o.COLOR_BUFFER_BIT;const Lt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,zt=s.get(P),ht=A.length>1;if(ht)for(let Ut=0;Ut<A.length;Ut++)i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ut=0;Ut<A.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const G=s.get(A[Ut]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,G,0)}o.blitFramebuffer(0,0,st,Rt,0,0,st,Rt,Mt,o.NEAREST),m===!0&&(jn.length=0,jn.push(o.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&jn.push(Lt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,jn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ht)for(let Ut=0;Ut<A.length;Ut++){i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const G=s.get(A[Ut]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,G,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&m){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Ze(P){return Math.min(l.maxSamples,P.samples)}function Ft(P){const A=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(P){const A=d.render.frame;x.get(P)!==A&&(x.set(P,A),P.update())}function ee(P,A){const st=P.colorSpace,Rt=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||st!==Ku&&st!==bs&&(Le.getTransfer(st)===qe?(Rt!==ma||Mt!==Ei)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",st)),A}function fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=$t,this.resetTextureUnits=F,this.getTextureUnits=mt,this.setTextureUnits=It,this.setTexture2D=tt,this.setTexture2DArray=St,this.setTexture3D=bt,this.setTextureCube=Tt,this.rebindTextures=Pn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ft,this.dispose=it}function P3(o,e){function i(s,l=bs){let u;const d=Le.getTransfer(l);if(s===Ei)return o.UNSIGNED_BYTE;if(s===mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===gm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===_S)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===mS)return o.BYTE;if(s===gS)return o.SHORT;if(s===Bl)return o.UNSIGNED_SHORT;if(s===pm)return o.INT;if(s===_a)return o.UNSIGNED_INT;if(s===pa)return o.FLOAT;if(s===va)return o.HALF_FLOAT;if(s===xS)return o.ALPHA;if(s===SS)return o.RGB;if(s===ma)return o.RGBA;if(s===Cs)return o.DEPTH_COMPONENT;if(s===As)return o.DEPTH_STENCIL;if(s===yS)return o.RED;if(s===_m)return o.RED_INTEGER;if(s===sr)return o.RG;if(s===vm)return o.RG_INTEGER;if(s===xm)return o.RGBA_INTEGER;if(s===Gu||s===Vu||s===ku||s===Xu)if(d===qe)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Gu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ku)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Gu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ku)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Np||s===Lp||s===Up||s===Op)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Np)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Lp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Up)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Op)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pp||s===zp||s===Ip||s===Bp||s===Fp||s===Yu||s===Hp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Pp||s===zp)return d===qe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Ip)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Bp)return u.COMPRESSED_R11_EAC;if(s===Fp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Yu)return u.COMPRESSED_RG11_EAC;if(s===Hp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Gp||s===Vp||s===kp||s===Xp||s===jp||s===Wp||s===qp||s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Gp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Vp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===kp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Xp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===jp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===qp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$p)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tm)return d===qe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===em||s===nm||s===im)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===em)return d===qe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===nm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===im)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===am||s===sm||s===Zu||s===rm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===am)return u.COMPRESSED_RED_RGTC1_EXT;if(s===sm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Zu)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===rm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===bo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const z3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I3=`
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

}`;class B3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new BS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new rr({vertexShader:z3,fragmentShader:I3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new gn(new cf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F3 extends Ns{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",m=1,p=null,x=null,_=null,v=null,b=null,T=null;const w=typeof XRWebGLBinding<"u",y=new B3,S={},N=i.getContextAttributes();let B=null,U=null;const z=[],O=[],M=new ae;let D=null,W=null;const H=new Zi;H.viewport=new fn;const V=new Zi;V.viewport=new fn;const K=[H,V],ct=new K1;let k=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let tt=z[L];return tt===void 0&&(tt=new $h,z[L]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(L){let tt=z[L];return tt===void 0&&(tt=new $h,z[L]=tt),tt.getGripSpace()},this.getHand=function(L){let tt=z[L];return tt===void 0&&(tt=new $h,z[L]=tt),tt.getHandSpace()};function Y(L){const tt=O.indexOf(L.inputSource);if(tt===-1)return;const St=z[tt];St!==void 0&&(St.update(L.inputSource,L.frame,p||d),St.dispatchEvent({type:L.type,data:L.inputSource}))}function q(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",dt);for(let L=0;L<z.length;L++){const tt=O[L];tt!==null&&(O[L]=null,z[L].disconnect(tt))}k=null,it=null,y.reset();for(const L in S)delete S[L];if(e.setRenderTarget(B),b=null,v=null,_=null,l=null,U=null,$t.stop(),s.isPresenting=!1,e.setPixelRatio(D),e.setSize(M.width,M.height,!1),W!==null){const L=W.camera;L.fov=W.fov,L.zoom=W.zoom,L.updateProjectionMatrix(),W=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,s.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){h=L,s.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(L){p=L},this.getBaseLayer=function(){return v!==null?v:b},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(B=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",q),l.addEventListener("inputsourceschange",dt),N.xrCompatible!==!0&&await i.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(M),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,bt=null,Tt=null;N.depth&&(Tt=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,St=N.stencil?As:Cs,bt=N.stencil?bo:_a);const Et={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:u};_=this.getBinding(),v=_.createProjectionLayer(Et),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new ga(v.textureWidth,v.textureHeight,{format:ma,type:Ei,depthTexture:new To(v.textureWidth,v.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const St={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:u};b=new XRWebGLLayer(l,i,St),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),U=new ga(b.framebufferWidth,b.framebufferHeight,{format:ma,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),$t.setContext(l),$t.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function dt(L){for(let tt=0;tt<L.removed.length;tt++){const St=L.removed[tt],bt=O.indexOf(St);bt>=0&&(O[bt]=null,z[bt].disconnect(St))}for(let tt=0;tt<L.added.length;tt++){const St=L.added[tt];let bt=O.indexOf(St);if(bt===-1){for(let Et=0;Et<z.length;Et++)if(Et>=O.length){O.push(St),bt=Et;break}else if(O[Et]===null){O[Et]=St,bt=Et;break}if(bt===-1)break}const Tt=z[bt];Tt&&Tt.connect(St)}}function nt(L,tt){tt===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(tt.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let tt=L.near,St=L.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(St=y.depthFar)),ct.near=V.near=H.near=tt,ct.far=V.far=H.far=St,(k!==ct.near||it!==ct.far)&&(l.updateRenderState({depthNear:ct.near,depthFar:ct.far}),k=ct.near,it=ct.far),ct.layers.mask=L.layers.mask|6,H.layers.mask=ct.layers.mask&-5,V.layers.mask=ct.layers.mask&-3;const bt=L.parent,Tt=ct.cameras;nt(ct,bt);for(let Et=0;Et<Tt.length;Et++)nt(Tt[Et],bt);ct.projectionMatrix.copy(H.projectionMatrix),ct.projectionMatrixInverse.copy(H.projectionMatrixInverse),W===null&&L.isPerspectiveCamera&&(W={camera:L,fov:L.fov,zoom:L.zoom}),F(L,ct,bt)};function F(L,tt,St){St===null?L.matrix.copy(tt.matrixWorld):(L.matrix.copy(St.matrixWorld),L.matrix.invert(),L.matrix.multiply(tt.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(tt.projectionMatrix),L.projectionMatrixInverse.copy(tt.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=lm*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return ct},this.getFoveation=function(){if(!(v===null&&b===null))return m},this.setFoveation=function(L){m=L,v!==null&&(v.fixedFoveation=L),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=L)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ct)},this.getCameraTexture=function(L){return S[L]};let mt=null;function It(L,tt){if(x=tt.getViewerPose(p||d),T=tt,x!==null){const St=x.views;b!==null&&(e.setRenderTargetFramebuffer(U,b.framebuffer),e.setRenderTarget(U));let bt=!1;St.length!==ct.cameras.length&&(ct.cameras.length=0,bt=!0);for(let yt=0;yt<St.length;yt++){const wt=St[yt];let le=null;if(b!==null)le=b.getViewport(wt);else{const se=_.getViewSubImage(v,wt);le=se.viewport,yt===0&&(e.setRenderTargetTextures(U,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(U))}let Jt=K[yt];Jt===void 0&&(Jt=new Zi,Jt.layers.enable(yt),Jt.viewport=new fn,K[yt]=Jt),Jt.matrix.fromArray(wt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(wt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(le.x,le.y,le.width,le.height),yt===0&&(ct.matrix.copy(Jt.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale)),bt===!0&&ct.cameras.push(Jt)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){_=s.getBinding();const yt=_.getDepthInformation(St[0]);yt&&yt.isValid&&yt.texture&&y.init(yt,l.renderState)}if(Tt&&Tt.includes("camera-access")&&w){e.state.unbindTexture(),_=s.getBinding();for(let yt=0;yt<St.length;yt++){const wt=St[yt].camera;if(wt){let le=S[wt];le||(le=new BS,S[wt]=le);const Jt=_.getCameraImage(wt);le.sourceTexture=Jt}}}}for(let St=0;St<z.length;St++){const bt=O[St],Tt=z[St];bt!==null&&Tt!==void 0&&Tt.update(bt,tt,p||d)}mt&&mt(L,tt),tt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:tt}),T=null}const $t=new kS;$t.setAnimationLoop(It),this.setAnimationLoop=function(L){mt=L},this.dispose=function(){}}}const H3=new an,$S=new me;$S.set(-1,0,0,0,1,0,0,0,1);function G3(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,FS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,N,B,U){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?u(y,S):S.isMeshLambertMaterial?(u(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(u(y,S),_(y,S)):S.isMeshPhongMaterial?(u(y,S),x(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(u(y,S),v(y,S),S.isMeshPhysicalMaterial&&b(y,S,U)):S.isMeshMatcapMaterial?(u(y,S),T(y,S)):S.isMeshDepthMaterial?u(y,S):S.isMeshDistanceMaterial?(u(y,S),w(y,S)):S.isMeshNormalMaterial?u(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?m(y,S,N,B):S.isSpriteMaterial?p(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===fi&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===fi&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const N=e.get(S),B=N.envMap,U=N.envMapRotation;B&&(y.envMap.value=B,y.envMapRotation.value.setFromMatrix4(H3.makeRotationFromEuler(U)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply($S),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function m(y,S,N,B){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*N,y.scale.value=B*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function p(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function x(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function b(y,S,N){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,i(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===fi&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const N=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function V3(o,e,i,s){let l={},u={};function d(N,B){const U=B.program;s.uniformBlockBinding(N,U,l[N.id])}function h(N,B){let U=l[N.id];U===void 0&&(T(N),U=m(N),l[N.id]=U,N.addEventListener("dispose",y));const z=B.program;s.updateUBOMapping(N,z);const O=e.render.frame;u[N.id]!==O&&(p(N),u[N.id]=O)}function m(N){const B=o.createBuffer(),U=N.__size,z=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,B),o.bufferData(o.UNIFORM_BUFFER,U,z),o.bindBuffer(o.UNIFORM_BUFFER,null),B}function p(N){const B=l[N.id],U=N.uniforms,z=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,B);for(let O=0,M=U.length;O<M;O++){const D=U[O];if(Array.isArray(D))for(let W=0,H=D.length;W<H;W++)x(D[W],O,W,z);else x(D,O,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(N,B,U,z){if(v(N,B,U,z)===!0){const O=N.__offset,M=N.value;if(Array.isArray(M)){let D=0;for(let W=0;W<M.length;W++){const H=M[W],V=w(H,!0);_(H,N.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,N.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,N.__data)}}function _(N,B,U){typeof N=="number"||typeof N=="boolean"?B[U]=N:N.isMatrix3?(B[U]=N.elements[0],B[U+1]=N.elements[1],B[U+2]=N.elements[2],B[U+3]=0,B[U+4]=N.elements[3],B[U+5]=N.elements[4],B[U+6]=N.elements[5],B[U+7]=0,B[U+8]=N.elements[6],B[U+9]=N.elements[7],B[U+10]=N.elements[8],B[U+11]=0):ArrayBuffer.isView(N)?B.set(N.subarray(0,B.length-U),U):N.toArray(B,U)}function v(N,B,U,z){const O=N.value,M=B+"_"+U;if(Array.isArray(O)){z[M]===void 0&&(z[M]=[]);const D=z[M];let W=!1;for(let H=0;H<O.length;H++)b(O[H],D,H)===!0&&(W=!0);return W}return b(O,z,M)}function b(N,B,U){if(B[U]===void 0)return typeof N=="number"||typeof N=="boolean"?B[U]=N:ArrayBuffer.isView(N)?B[U]=N.slice():B[U]=N.clone(),!0;{const z=B[U];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return B[U]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(z.equals(N)===!1)return z.copy(N),!0}}return!1}function T(N){const B=N.uniforms;let U=0;const z=16;for(let M=0,D=B.length;M<D;M++){const W=Array.isArray(B[M])?B[M]:[B[M]];for(let H=0,V=W.length;H<V;H++){const K=W[H],ct=Array.isArray(K.value)?K.value:[K.value],k=Array.isArray(B[M])||Array.isArray(K.value);let it=U;for(let q=0,dt=ct.length;q<dt;q++){const nt=ct[q],F=w(nt,k),mt=U%z,It=mt%F.boundary,$t=mt+It;U+=It,$t!==0&&z-$t<F.storage&&(U+=z-$t),q===0&&(it=U),U+=F.storage}const Y=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new Y((U-it)/Float32Array.BYTES_PER_ELEMENT),K.__offset=it}}const O=U%z;return O>0&&(U+=z-O),N.__size=U,N.__cache={},this}function w(N,B){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=16,U.storage=48):N.isMatrix4?(U.boundary=16,U.storage=64):N.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(U.boundary=16,U.storage=N.byteLength):he("WebGLRenderer: Unsupported uniform value type.",N),B===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function y(N){const B=N.target;B.removeEventListener("dispose",y),o.deleteBuffer(l[B.id]),delete l[B.id],delete u[B.id]}function S(){for(const N in l)o.deleteBuffer(l[N]);l={},u={}}return{bind:d,update:h,dispose:S}}const k3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let da=null;function X3(){return da===null&&(da=new z1(k3,16,16,sr,va),da.name="DFG_LUT",da.minFilter=ui,da.magFilter=ui,da.wrapS=Ga,da.wrapT=Ga,da.generateMipmaps=!1,da.needsUpdate=!0),da}class j3{constructor(e={}){const{canvas:i=r1(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:b=Ei}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const w=b,y=new Set([xm,vm,_m]),S=new Set([Ei,_a,Bl,bo,mm,gm]),N=new Uint32Array(4),B=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[]};let z=null,O=null;const M=[],D=[];let W=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Va,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let V=!1,K=null,ct=null,k=null,it=null;this._outputColorSpace=Ii;let Y=0,q=0,dt=null,nt=-1,F=null;const mt=new fn,It=new fn;let $t=null;const L=new De(0);let tt=0,St=i.width,bt=i.height,Tt=1,Et=null,kt=null;const yt=new fn(0,0,St,bt),wt=new fn(0,0,St,bt);let le=!1;const Jt=new Hl,se=new Mm;let ce=!1,ue=!1;const ne=new an,ze=new et,Je=new fn,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pn=!1;function zn(){return dt===null?Tt:1}let Z=s;function jn(C,X){return i.getContext(C,X)}let Ve,Ze,Ft,Ke,ee,fe,P,A,st,Rt,Mt,Lt,zt,ht,_t,Ut,G,gt,pt,Ot,Ct,Pt,Qt;try{const C={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${hm}`),i.addEventListener("webglcontextlost",Wt,!1),i.addEventListener("webglcontextrestored",ge,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),Z===null){const X="webgl2";if(Z=jn(X,C),Z===null)throw jn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(C){throw i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",ge,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),Pe("WebGLRenderer: "+C.message),C}function ie(){Ve=new YR(Z),Ve.init(),Ct=new P3(Z,Ve),Ze=new IR(Z,Ve,e,Ct),Ft=new U3(Z,Ve),Ze.reversedDepthBuffer&&v&&Ft.buffers.depth.setReversed(!0),ct=Z.createFramebuffer(),k=Z.createFramebuffer(),it=Z.createFramebuffer(),Ke=new QR(Z),ee=new x3,fe=new O3(Z,Ve,Ft,ee,Ze,Ct,Ke),P=new qR(H),A=new $1(Z),Pt=new PR(Z,A),st=new ZR(Z,A,Ke,Pt),Rt=new $R(Z,st,A,Pt,Ke),gt=new JR(Z,Ze,fe),_t=new BR(ee),Mt=new v3(H,P,Ve,Ze,Pt,_t),Lt=new G3(H,ee),zt=new y3,ht=new R3(Ve),G=new OR(H,P,Ft,Rt,T,m),Ut=new L3(H,Rt,Ze),Qt=new V3(Z,Ke,Ze,Ft),pt=new zR(Z,Ve,Ke),Ot=new KR(Z,Ve,Ke),Ke.programs=Mt.programs,H.capabilities=Ze,H.extensions=Ve,H.properties=ee,H.renderLists=zt,H.shadowMap=Ut,H.state=Ft,H.info=Ke}w!==Ei&&(W=new e2(w,i.width,i.height,h,l,u));const At=new F3(H,Z);this.xr=At,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=Ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(C){C!==void 0&&(Tt=C,this.setSize(St,bt,!1))},this.getSize=function(C){return C.set(St,bt)},this.setSize=function(C,X,ft=!0){if(At.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,bt=X,i.width=Math.floor(C*Tt),i.height=Math.floor(X*Tt),ft===!0&&(i.style.width=C+"px",i.style.height=X+"px"),W!==null&&W.setSize(i.width,i.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(St*Tt,bt*Tt).floor()},this.setDrawingBufferSize=function(C,X,ft){St=C,bt=X,Tt=ft,i.width=Math.floor(C*ft),i.height=Math.floor(X*ft),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(w===Ei){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(mt)},this.getViewport=function(C){return C.copy(yt)},this.setViewport=function(C,X,ft,rt){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,X,ft,rt),Ft.viewport(mt.copy(yt).multiplyScalar(zn()).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,X,ft,rt){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,X,ft,rt),Ft.scissor(It.copy(wt).multiplyScalar(zn()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){Ft.setScissorTest(le=C)},this.setOpaqueSort=function(C){Et=C},this.setTransparentSort=function(C){kt=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ft=!0){let rt=0;if(C){let ot=!1;if(dt!==null){const Dt=dt.texture.format;ot=y.has(Dt)}if(ot){const Dt=dt.texture.type,jt=S.has(Dt),Nt=G.getClearColor(),Ht=G.getClearAlpha(),Yt=Nt.r,re=Nt.g,_e=Nt.b;jt?(N[0]=Yt,N[1]=re,N[2]=_e,N[3]=Ht,Z.clearBufferuiv(Z.COLOR,0,N)):(B[0]=Yt,B[1]=re,B[2]=_e,B[3]=Ht,Z.clearBufferiv(Z.COLOR,0,B))}else rt|=Z.COLOR_BUFFER_BIT}X&&(rt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(rt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&Z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),K=C},this.dispose=function(){i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",ge,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),G.dispose(),zt.dispose(),ht.dispose(),fe.dispose(),ee.dispose(),P.dispose(),Rt.dispose(),st.dispose(),Pt.dispose(),Qt.dispose(),Mt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Xa),At.removeEventListener("sessionend",Co),xa.stop()};function Wt(C){C.preventDefault(),$u("WebGLRenderer: Context Lost."),V=!0}function ge(){$u("WebGLRenderer: Context Restored."),V=!1;const C=Ke.autoReset,X=Ut.enabled,ft=Ut.autoUpdate,rt=Ut.needsUpdate,ot=Ut.type;ie(),Ke.autoReset=C,Ut.enabled=X,Ut.autoUpdate=ft,Ut.needsUpdate=rt,Ut.type=ot}function Vt(C){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ie(C){const X=C.target;X.removeEventListener("dispose",Ie),on(X)}function on(C){di(C),ee.remove(C)}function di(C){const X=ee.get(C).programs;X!==void 0&&(X.forEach(function(ft){Mt.releaseProgram(ft)}),C.isShaderMaterial&&Mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ft,rt,ot,Dt){X===null&&(X=sn);const jt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Nt=kl(C,X,ft,rt,ot);Ft.setMaterial(rt,jt);let Ht=ft.index,Yt=1;if(rt.wireframe===!0){if(Ht=st.getWireframeAttribute(ft),Ht===void 0)return;Yt=2}const re=ft.drawRange,_e=ft.attributes.position;let Bt=re.start*Yt,Ee=(re.start+re.count)*Yt;Dt!==null&&(Bt=Math.max(Bt,Dt.start*Yt),Ee=Math.min(Ee,(Dt.start+Dt.count)*Yt)),Ht!==null?(Bt=Math.max(Bt,0),Ee=Math.min(Ee,Ht.count)):_e!=null&&(Bt=Math.max(Bt,0),Ee=Math.min(Ee,_e.count));const ln=Ee-Bt;if(ln<0||ln===1/0)return;Pt.setup(ot,rt,Nt,ft,Ht);let ke,Ne=pt;if(Ht!==null&&(ke=A.get(Ht),Ne=Ot,Ne.setIndex(ke)),ot.isMesh)rt.wireframe===!0?(Ft.setLineWidth(rt.wireframeLinewidth*zn()),Ne.setMode(Z.LINES)):Ne.setMode(Z.TRIANGLES);else if(ot.isLine){let cn=rt.linewidth;cn===void 0&&(cn=1),Ft.setLineWidth(cn*zn()),ot.isLineSegments?Ne.setMode(Z.LINES):ot.isLineLoop?Ne.setMode(Z.LINE_LOOP):Ne.setMode(Z.LINE_STRIP)}else ot.isPoints?Ne.setMode(Z.POINTS):ot.isSprite&&Ne.setMode(Z.TRIANGLES);if(ot.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Ne.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const cn=ot._multiDrawStarts,Zt=ot._multiDrawCounts,Rn=ot._multiDrawCount,Ue=Ht?A.get(Ht).bytesPerElement:1,Sa=ee.get(rt).currentProgram.getUniforms();for(let de=0;de<Rn;de++)Sa.setValue(Z,"_gl_DrawID",de),Ne.render(cn[de]/Ue,Zt[de])}else if(ot.isInstancedMesh)Ne.renderInstances(Bt,ln,ot.count);else if(ft.isInstancedBufferGeometry){const cn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Zt=Math.min(ft.instanceCount,cn);Ne.renderInstances(Bt,ln,Zt)}else Ne.render(Bt,ln)};function Ls(C,X,ft,rt){K!==null&&C.isNodeMaterial&&K.setObject(rt,C),ce===!0&&_t.setState(C,ft,!1),C.transparent===!0&&C.side===Ha&&C.forceSinglePass===!1?(C.side=fi,C.needsUpdate=!0,Wa(C,X,rt),C.side=ar,C.needsUpdate=!0,Wa(C,X,rt),C.side=Ha):Wa(C,X,rt)}this.compile=function(C,X,ft=null){ft===null&&(ft=C),K!==null&&K.renderStart(C,X,ft),O=ht.get(ft),O.init(X),D.push(O),ft.traverseVisible(function(ot){ot.isLight&&ot.layers.test(X.layers)&&(O.pushLight(ot),ot.castShadow&&O.pushShadow(ot))}),C!==ft&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(X.layers)&&(O.pushLight(ot),ot.castShadow&&O.pushShadow(ot))}),O.setupLights(),K!==null&&K.updateLights(O.state.lightsArray),ue=this.localClippingEnabled,ce=_t.init(this.clippingPlanes,ue),ce===!0&&_t.setGlobalState(this.clippingPlanes,X),K!==null&&Ut.render(O.state.shadowsArray,ft,X);const rt=new Set;return C.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Dt=ot.material;if(Dt)if(Array.isArray(Dt))for(let jt=0;jt<Dt.length;jt++){const Nt=Dt[jt];Ls(Nt,ft,X,ot),rt.add(Nt)}else Ls(Dt,ft,X,ot),rt.add(Dt)}),O=D.pop(),K!==null&&K.renderEnd(),rt},this.compileAsync=function(C,X,ft=null){const rt=this.compile(C,X,ft);return new Promise(ot=>{function Dt(){if(rt.forEach(function(jt){const Ht=ee.get(jt).currentProgram;(Ht===void 0||Ht.isReady())&&rt.delete(jt)}),rt.size===0){ot(C);return}setTimeout(Dt,10)}Ve.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Bi=null;function cr(C){Bi&&Bi(C)}function Xa(){xa.stop()}function Co(){xa.start()}const xa=new kS;xa.setAnimationLoop(cr),typeof self<"u"&&xa.setContext(self),this.setAnimationLoop=function(C){Bi=C,At.setAnimationLoop(C),C===null?xa.stop():xa.start()},At.addEventListener("sessionstart",Xa),At.addEventListener("sessionend",Co),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;K!==null&&K.renderStart(C,X);const ft=At.enabled===!0&&At.isPresenting===!0,rt=W!==null&&(dt===null||ft)&&W.begin(H,dt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(X),X=At.getCamera()),C.isScene===!0&&C.onBeforeRender(H,C,X,dt),O=ht.get(C,D.length),O.init(X),O.state.textureUnits=fe.getTextureUnits(),D.push(O),ne.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?se.setFromArrayCamera(X):Jt.setFromProjectionMatrix(ne,Ki,X.reversedDepth),ue=this.localClippingEnabled,ce=_t.init(this.clippingPlanes,ue),z=zt.get(C,M.length),z.init(),M.push(z),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){const jt=H.xr.getDepthSensingMesh();jt!==null&&ur(jt,X,-1/0,H.sortObjects)}ur(C,X,0,H.sortObjects),z.finish(),K!==null&&K.updateLights(O.state.lightsArray),H.sortObjects===!0&&z.sort(Et,kt),Pn=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Pn&&G.addToRenderList(z,C),this.info.autoReset===!0&&this.info.reset(),ce===!0&&_t.beginShadows();const ot=O.state.shadowsArray;if(Ut.render(ot,C,X),ce===!0&&_t.endShadows(),(rt&&W.hasRenderPass())===!1){const jt=z.opaque,Nt=z.transmissive;if(O.setupLights(),X.isArrayCamera){const Ht=X.cameras;if(Nt.length>0)for(let Yt=0,re=Ht.length;Yt<re;Yt++){const _e=Ht[Yt];ja(jt,Nt,C,_e)}Pn&&G.render(C);for(let Yt=0,re=Ht.length;Yt<re;Yt++){const _e=Ht[Yt];fr(z,C,_e,_e.viewport)}}else Nt.length>0&&ja(jt,Nt,C,X),Pn&&G.render(C),fr(z,C,X)}dt!==null&&q===0&&(fe.updateMultisampleRenderTarget(dt),fe.updateRenderTargetMipmap(dt)),rt&&W.end(H),C.isScene===!0&&C.onAfterRender(H,C,X),Pt.resetDefaultState(),nt=-1,F=null,D.pop(),D.length>0?(O=D[D.length-1],fe.setTextureUnits(O.state.textureUnits),ce===!0&&_t.setGlobalState(H.clippingPlanes,O.state.camera)):O=null,M.pop(),M.length>0?z=M[M.length-1]:z=null,K!==null&&K.renderEnd()};function ur(C,X,ft,rt){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ft=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)O.pushLight(C),C.castShadow&&O.pushShadow(C);else if(C.isSprite){const jt=X.isArrayCamera?se:Jt;if(!C.frustumCulled||C.intersectsFrustum(jt)){rt&&Je.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ne);const Nt=Rt.update(C),Ht=C.material;Ht.visible&&z.push(C,Nt,Ht,ft,Je.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){const jt=X.isArrayCamera?se:Jt;if(!C.frustumCulled||C.intersectsFrustum(jt)){const Nt=Rt.update(C),Ht=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Je.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Je.copy(Nt.boundingSphere.center)),Je.applyMatrix4(C.matrixWorld).applyMatrix4(ne)),Array.isArray(Ht)){const Yt=Nt.groups;for(let re=0,_e=Yt.length;re<_e;re++){const Bt=Yt[re],Ee=Ht[Bt.materialIndex];Ee&&Ee.visible&&z.push(C,Nt,Ee,ft,Je.z,Bt,X)}}else Ht.visible&&z.push(C,Nt,Ht,ft,Je.z,null,X)}}}const Dt=C.children;for(let jt=0,Nt=Dt.length;jt<Nt;jt++)ur(Dt[jt],X,ft,rt)}function fr(C,X,ft,rt){const{opaque:ot,transmissive:Dt,transparent:jt}=C;O.setupLightsView(ft),ce===!0&&_t.setGlobalState(H.clippingPlanes,ft),rt&&Ft.viewport(mt.copy(rt)),ot.length>0&&dr(ot,X,ft),Dt.length>0&&dr(Dt,X,ft),jt.length>0&&dr(jt,X,ft),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function ja(C,X,ft,rt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[rt.id]===void 0){const Bt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[rt.id]=new ga(1,1,{generateMipmaps:!0,type:Bt?va:Ei,minFilter:Ts,samples:Math.max(4,Ze.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}const Dt=O.state.transmissionRenderTarget[rt.id],jt=rt.viewport||mt;Dt.setSize(jt.z*H.transmissionResolutionScale,jt.w*H.transmissionResolutionScale);const Nt=H.getRenderTarget(),Ht=H.getActiveCubeFace(),Yt=H.getActiveMipmapLevel();H.setRenderTarget(Dt),H.getClearColor(L),tt=H.getClearAlpha(),tt<1&&H.setClearColor(16777215,.5),H.clear(),Pn&&G.render(ft);const re=H.toneMapping;H.toneMapping=Va;const _e=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),O.setupLightsView(rt),ce===!0&&_t.setGlobalState(H.clippingPlanes,rt),dr(C,ft,rt),fe.updateMultisampleRenderTarget(Dt),fe.updateRenderTargetMipmap(Dt),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ee=0,ln=X.length;Ee<ln;Ee++){const ke=X[Ee],{object:Ne,geometry:cn,material:Zt,group:Rn}=ke;if(Zt.side===Ha&&Ne.layers.test(rt.layers)){const Ue=Zt.side;Zt.side=fi,Zt.needsUpdate=!0,wo(Ne,ft,rt,cn,Zt,Rn),Zt.side=Ue,Zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(fe.updateMultisampleRenderTarget(Dt),fe.updateRenderTargetMipmap(Dt))}H.setRenderTarget(Nt,Ht,Yt),H.setClearColor(L,tt),_e!==void 0&&(rt.viewport=_e),H.toneMapping=re}function dr(C,X,ft){const rt=X.isScene===!0?X.overrideMaterial:null;for(let ot=0,Dt=C.length;ot<Dt;ot++){const jt=C[ot],{object:Nt,geometry:Ht,group:Yt}=jt;let re=jt.material;re.allowOverride===!0&&rt!==null&&(re=rt),Nt.layers.test(ft.layers)&&wo(Nt,X,ft,Ht,re,Yt)}}function wo(C,X,ft,rt,ot,Dt){K!==null&&ot.isNodeMaterial&&K.setObject(C,ot),C.onBeforeRender(H,X,ft,rt,ot,Dt),C.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(H,X,ft,rt,C,Dt),ot.transparent===!0&&ot.side===Ha&&ot.forceSinglePass===!1?(ot.side=fi,ot.needsUpdate=!0,H.renderBufferDirect(ft,X,rt,ot,C,Dt),ot.side=ar,ot.needsUpdate=!0,H.renderBufferDirect(ft,X,rt,ot,C,Dt),ot.side=Ha):H.renderBufferDirect(ft,X,rt,ot,C,Dt),C.onAfterRender(H,X,ft,rt,ot,Dt)}function Do(C){let X=0;for(const ft of C)ft.texture!==null&&X++;return X}function Wa(C,X,ft){X.isScene!==!0&&(X=sn);const rt=ee.get(C),ot=O.state.lights,Dt=O.state.shadowsArray,jt=ot.state.version,Nt=Mt.getParameters(C,ot.state,Dt,X,ft,O.state.lightProbeGridArray),Ht=Mt.getProgramCacheKey(Nt);let Yt=rt.programs;rt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,rt.fog=X.fog;const re=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;rt.envMap=P.get(C.envMap||rt.environment,re),rt.envMapRotation=rt.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Yt===void 0&&(C.addEventListener("dispose",Ie),Yt=new Map,rt.programs=Yt,rt.programVariants=new Map);let _e=Yt.get(Ht);if(_e!==void 0){if(rt.currentProgram===_e&&rt.lightsStateVersion===jt)return Lo(C,Nt),_e}else Nt.uniforms=Mt.getUniforms(C),K!==null&&C.isNodeMaterial&&K.build(C,ft,Nt),C.onBeforeCompile(Nt,H),_e=Mt.acquireProgram(Nt,Ht),Yt.set(Ht,_e),rt.uniforms=Nt.uniforms;const Bt=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=_t.uniform),Lo(C,Nt),rt.needsLights=Mn(C),rt.lightsStateVersion=jt,rt.needsLights&&(Bt.ambientLightColor.value=ot.state.ambient,Bt.lightProbe.value=ot.state.probe,Bt.sunLights.value=ot.state.sun,Bt.sunLightShadows.value=ot.state.sunShadow,Bt.directionalLights.value=ot.state.directional,Bt.directionalLightShadows.value=ot.state.directionalShadow,Bt.spotLights.value=ot.state.spot,Bt.spotLightShadows.value=ot.state.spotShadow,Bt.rectAreaLights.value=ot.state.rectArea,Bt.ltc_1.value=ot.state.rectAreaLTC1,Bt.ltc_2.value=ot.state.rectAreaLTC2,Bt.pointLights.value=ot.state.point,Bt.pointLightShadows.value=ot.state.pointShadow,Bt.hemisphereLights.value=ot.state.hemi,Bt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Bt.sunShadowCascade.value=ot.state.sunShadowCascade,Bt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Bt.spotLightMatrix.value=ot.state.spotLightMatrix,Bt.spotLightMap.value=ot.state.spotLightMap,Bt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Do(O.state.lightProbeGridArray),rt.currentProgram=_e,rt.uniformsList=null,_e}function No(C,X,ft,rt,ot){const Dt=ee.get(C),jt=Dt.currentProgram.id+","+rt+","+ot;let Nt=Dt.programVariants.get(jt);return Nt===void 0?(Nt=Wa(C,X,ft),Dt.programVariants.set(jt,Nt)):(Dt.currentProgram=Nt,Dt.uniformsList=null,Dt.outputColorSpace=rt,Dt.toneMapping=ot),Nt}function hr(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Wu.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Lo(C,X){const ft=ee.get(C);ft.outputColorSpace=X.outputColorSpace,ft.batching=X.batching,ft.batchingColor=X.batchingColor,ft.instancing=X.instancing,ft.instancingColor=X.instancingColor,ft.instancingMorph=X.instancingMorph,ft.skinning=X.skinning,ft.morphTargets=X.morphTargets,ft.morphNormals=X.morphNormals,ft.morphColors=X.morphColors,ft.morphTargetsCount=X.morphTargetsCount,ft.numClippingPlanes=X.numClippingPlanes,ft.numIntersection=X.numClipIntersection,ft.vertexAlphas=X.vertexAlphas,ft.vertexTangents=X.vertexTangents,ft.toneMapping=X.toneMapping}function kl(C,X,ft,rt,ot){X.isScene!==!0&&(X=sn),fe.resetTextureUnits();const Dt=X.fog,jt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?X.environment:null,Nt=dt===null?H.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Le.workingColorSpace,Ht=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Yt=P.get(rt.envMap||jt,Ht),re=rt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,_e=!!ft.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Bt=!!ft.morphAttributes.position,Ee=!!ft.morphAttributes.normal,ln=!!ft.morphAttributes.color;let ke=Va;rt.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ke=H.toneMapping);const Ne=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,cn=Ne!==void 0?Ne.length:0,Zt=ee.get(rt),Rn=O.state.lights;if(ce===!0&&(ue===!0||C!==F)){const nn=C===F&&rt.id===nt;_t.setState(rt,C,nn)}let Ue=!1,Sa=!1;rt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Rn.state.version||ot.isBatchedMesh&&Zt.batching===!1||!ot.isBatchedMesh&&Zt.batching===!0||ot.isBatchedMesh&&Zt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Zt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Zt.instancing===!1||!ot.isInstancedMesh&&Zt.instancing===!0||ot.isSkinnedMesh&&Zt.skinning===!1||!ot.isSkinnedMesh&&Zt.skinning===!0||ot.isInstancedMesh&&Zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Zt.instancingMorph===!1&&ot.morphTexture!==null||Zt.envMap!==Yt||rt.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==_t.numPlanes||Zt.numIntersection!==_t.numIntersection)||Zt.vertexAlphas!==re||Zt.vertexTangents!==_e||Zt.morphTargets!==Bt||Zt.morphNormals!==Ee||Zt.morphColors!==ln||Zt.morphTargetsCount!==cn||Zt.numLightProbeGrids!==Do(O.state.lightProbeGridArray)?Ue=!0:(Zt.outputColorSpace!==Nt||Zt.toneMapping!==ke)&&(Sa=!0):(Ue=!0,Zt.__version=rt.version);let de=Zt.currentProgram;(Ue===!0||Sa===!0)&&(de=Sa===!0?No(rt,X,ot,Nt,ke):Wa(rt,X,ot),K&&rt.isNodeMaterial&&K.onUpdateProgram(rt,de,Zt));let Us=!1,hi=!1,Ti=!1;const ve=de.getUniforms(),Be=Zt.uniforms;if(Ft.useProgram(de.program)&&(Us=!0,hi=!0,Ti=!0),rt.id!==nt&&(nt=rt.id,hi=!0),Us||F!==C){Ft.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ve.setValue(Z,"projectionMatrix",C.projectionMatrix),ve.setValue(Z,"viewMatrix",C.matrixWorldInverse);const dn=ve.map.cameraPosition;dn!==void 0&&dn.setValue(Z,ze.setFromMatrixPosition(C.matrixWorld)),Ze.logarithmicDepthBuffer&&ve.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ve.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,hi=!0,Ti=!0)}if(Zt.needsLights&&(Rn.state.sunShadowMap.length>0&&ve.setValue(Z,"sunShadowMap",Rn.state.sunShadowMap,fe),Rn.state.directionalShadowMap.length>0&&ve.setValue(Z,"directionalShadowMap",Rn.state.directionalShadowMap,fe),Rn.state.spotShadowMap.length>0&&ve.setValue(Z,"spotShadowMap",Rn.state.spotShadowMap,fe),Rn.state.pointShadowMap.length>0&&ve.setValue(Z,"pointShadowMap",Rn.state.pointShadowMap,fe)),ot.isSkinnedMesh){ve.setOptional(Z,ot,"bindMatrix"),ve.setOptional(Z,ot,"bindMatrixInverse");const nn=ot.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ve.setValue(Z,"boneTexture",nn.boneTexture,fe))}ot.isBatchedMesh&&(ve.setOptional(Z,ot,"batchingTexture"),ve.setValue(Z,"batchingTexture",ot._matricesTexture,fe),ve.setOptional(Z,ot,"batchingIdTexture"),ve.setValue(Z,"batchingIdTexture",ot._indirectTexture,fe),ve.setOptional(Z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ve.setValue(Z,"batchingColorTexture",ot._colorsTexture,fe));const ii=ft.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&gt.update(ot,ft,de),(hi||Zt.receiveShadow!==ot.receiveShadow)&&(Zt.receiveShadow=ot.receiveShadow,ve.setValue(Z,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&X.environment!==null&&(Be.envMapIntensity.value=X.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=X3()),hi){if(ve.setValue(Z,"toneMappingExposure",H.toneMappingExposure),Zt.needsLights&&Fi(Be,Ti),Dt&&rt.fog===!0&&Lt.refreshFogUniforms(Be,Dt),Lt.refreshMaterialUniforms(Be,rt,Tt,bt,O.state.transmissionRenderTarget[C.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const nn=U;let dn=0;for(const Ai of O.state.lightProbeGridArray)Ai.texture!==null&&(nn.textures[dn]=Ai.texture,nn.min[dn]=Ai.boundingBox.min,nn.max[dn]=Ai.boundingBox.max,nn.resolution[dn]=Ai.resolution,dn++);for(const Ai in nn)nn[Ai].length=dn;Be.probesSH.value=nn.textures,Be.probesMin.value=nn.min,Be.probesMax.value=nn.max,Be.probesResolution.value=nn.resolution}Wu.upload(Z,hr(Zt),Be,fe)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Wu.upload(Z,hr(Zt),Be,fe),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ve.setValue(Z,"center",ot.center),ve.setValue(Z,"modelViewMatrix",ot.modelViewMatrix),ve.setValue(Z,"normalMatrix",ot.normalMatrix),ve.setValue(Z,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){const nn=rt.uniformsGroups;for(let dn=0,Ai=nn.length;dn<Ai;dn++){const Xl=nn[dn];Qt.update(Xl,de),Qt.bind(Xl,de)}}return de}function Fi(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Mn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(C,X,ft){const rt=ee.get(C);rt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ee.get(C.texture).__webglTexture=X,ee.get(C.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ft,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const ft=ee.get(C);ft.__webglFramebuffer=X,ft.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ft=0){dt=C,Y=X,q=ft;let rt=null,ot=!1,Dt=!1;if(C){const Nt=ee.get(C);if(Nt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(Z.FRAMEBUFFER,Nt.__webglFramebuffer),mt.copy(C.viewport),It.copy(C.scissor),$t=C.scissorTest,Ft.viewport(mt),Ft.scissor(It),Ft.setScissorTest($t),nt=-1;return}else if(Nt.__webglFramebuffer===void 0)fe.setupRenderTarget(C);else if(Nt.__hasExternalTextures)fe.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const re=C.depthTexture;if(Nt.__boundDepthTexture!==re){if(re!==null&&ee.has(re)&&(C.width!==re.image.width||C.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(C)}}const Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Dt=!0);const Yt=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?rt=Yt[X][ft]:rt=Yt[X],ot=!0):C.samples>0&&fe.useMultisampledRTT(C)===!1?rt=ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?rt=Yt[ft]:rt=Yt,mt.copy(C.viewport),It.copy(C.scissor),$t=C.scissorTest}else mt.copy(yt).multiplyScalar(Tt).floor(),It.copy(wt).multiplyScalar(Tt).floor(),$t=le;if(ft!==0&&(rt=ct),Ft.bindFramebuffer(Z.FRAMEBUFFER,rt)&&Ft.drawBuffers(C,rt),Ft.viewport(mt),Ft.scissor(It),Ft.setScissorTest($t),ot){const Nt=ee.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Nt.__webglTexture,ft)}else if(Dt){const Nt=X;for(let Ht=0;Ht<C.textures.length;Ht++){const Yt=ee.get(C.textures[Ht]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ht,Yt.__webglTexture,ft,Nt)}}else if(C!==null&&ft!==0){const Nt=ee.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Nt.__webglTexture,ft)}nt=-1};function In(C){const X=ee.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=Ze.textureFormatReadable(C.format),X.__typeReadable=Ze.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,ft,rt,ot,Dt,jt,Nt=0){if(!(C&&C.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&jt!==void 0&&(Ht=Ht[jt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Ft.bindFramebuffer(Z.FRAMEBUFFER,Ht);try{const Yt=C.textures[Nt],re=Yt.format,_e=Yt.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Nt);const Bt=In(Yt);if(Bt.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-rt&&ft>=0&&ft<=C.height-ot&&Z.readPixels(X,ft,rt,ot,Ct.convert(re),Ct.convert(_e),Dt)}finally{const Yt=dt!==null?ee.get(dt).__webglFramebuffer:null;Ft.bindFramebuffer(Z.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(C,X,ft,rt,ot,Dt,jt,Nt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&jt!==void 0&&(Ht=Ht[jt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(X>=0&&X<=C.width-rt&&ft>=0&&ft<=C.height-ot){Ft.bindFramebuffer(Z.FRAMEBUFFER,Ht);const Yt=C.textures[Nt],re=Yt.format,_e=Yt.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Nt);const Bt=In(Yt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ee),Z.bufferData(Z.PIXEL_PACK_BUFFER,Dt.byteLength,Z.STREAM_READ),Z.readPixels(X,ft,rt,ot,Ct.convert(re),Ct.convert(_e),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const ln=dt!==null?ee.get(dt).__webglFramebuffer:null;Ft.bindFramebuffer(Z.FRAMEBUFFER,ln);const ke=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await o1(Z,ke,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ee),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Dt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ee),Z.deleteSync(ke),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ft=0){const rt=Math.pow(2,-ft),ot=Math.floor(C.image.width*rt),Dt=Math.floor(C.image.height*rt),jt=X!==null?X.x:0,Nt=X!==null?X.y:0;fe.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ft,0,0,jt,Nt,ot,Dt),Ft.unbindTexture()},this.copyTextureToTexture=function(C,X,ft=null,rt=null,ot=0,Dt=0){let jt,Nt,Ht,Yt,re,_e,Bt,Ee,ln;const ke=C.isCompressedTexture?C.mipmaps[Dt]:C.image;if(ft!==null)jt=ft.max.x-ft.min.x,Nt=ft.max.y-ft.min.y,Ht=ft.isBox3?ft.max.z-ft.min.z:1,Yt=ft.min.x,re=ft.min.y,_e=ft.isBox3?ft.min.z:0;else{const ve=Math.pow(2,-ot);jt=Math.floor(ke.width*ve),Nt=Math.floor(ke.height*ve),C.isDataArrayTexture?Ht=ke.depth:C.isData3DTexture?Ht=Math.floor(ke.depth*ve):Ht=1,Yt=0,re=0,_e=0}rt!==null?(Bt=rt.x,Ee=rt.y,ln=rt.z):(Bt=0,Ee=0,ln=0);const Ne=Ct.convert(X.format),cn=Ct.convert(X.type);let Zt;X.isData3DTexture?(fe.setTexture3D(X,0),Zt=Z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(fe.setTexture2DArray(X,0),Zt=Z.TEXTURE_2D_ARRAY):(fe.setTexture2D(X,0),Zt=Z.TEXTURE_2D),Ft.activeTexture(Z.TEXTURE0),Ft.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,X.flipY),Ft.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ft.pixelStorei(Z.UNPACK_ALIGNMENT,X.unpackAlignment);const Rn=Ft.getParameter(Z.UNPACK_ROW_LENGTH),Ue=Ft.getParameter(Z.UNPACK_IMAGE_HEIGHT),Sa=Ft.getParameter(Z.UNPACK_SKIP_PIXELS),de=Ft.getParameter(Z.UNPACK_SKIP_ROWS),Us=Ft.getParameter(Z.UNPACK_SKIP_IMAGES);Ft.pixelStorei(Z.UNPACK_ROW_LENGTH,ke.width),Ft.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ke.height),Ft.pixelStorei(Z.UNPACK_SKIP_PIXELS,Yt),Ft.pixelStorei(Z.UNPACK_SKIP_ROWS,re),Ft.pixelStorei(Z.UNPACK_SKIP_IMAGES,_e);const hi=C.isDataArrayTexture||C.isData3DTexture,Ti=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const ve=ee.get(C),Be=ee.get(X),ii=ee.get(ve.__renderTarget),nn=ee.get(Be.__renderTarget);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,ii.__webglFramebuffer),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let dn=0;dn<Ht;dn++)hi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.get(C).__webglTexture,ot,_e+dn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.get(X).__webglTexture,Dt,ln+dn)),Z.blitFramebuffer(Yt,re,Yt+jt,re+Nt,Bt,Ee,Bt+jt,Ee+Nt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||C.isRenderTargetTexture||ee.has(C)){const ve=ee.get(C),Be=ee.get(X);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,k),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,it);for(let ii=0;ii<Ht;ii++)hi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ve.__webglTexture,ot,_e+ii):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ve.__webglTexture,ot),Ti?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Be.__webglTexture,Dt,ln+ii):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Be.__webglTexture,Dt),ot!==0?Z.blitFramebuffer(Yt,re,Yt+jt,re+Nt,Bt,Ee,Bt+jt,Ee+Nt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ti?Z.copyTexSubImage3D(Zt,Dt,Bt,Ee,ln+ii,Yt,re,jt,Nt):Z.copyTexSubImage2D(Zt,Dt,Bt,Ee,Yt,re,jt,Nt);Ft.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ti?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Zt,Dt,Bt,Ee,ln,jt,Nt,Ht,Ne,cn,ke.data):X.isCompressedArrayTexture?Z.compressedTexSubImage3D(Zt,Dt,Bt,Ee,ln,jt,Nt,Ht,Ne,ke.data):Z.texSubImage3D(Zt,Dt,Bt,Ee,ln,jt,Nt,Ht,Ne,cn,ke):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Dt,Bt,Ee,jt,Nt,Ne,cn,ke.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Dt,Bt,Ee,ke.width,ke.height,Ne,ke.data):Z.texSubImage2D(Z.TEXTURE_2D,Dt,Bt,Ee,jt,Nt,Ne,cn,ke);Ft.pixelStorei(Z.UNPACK_ROW_LENGTH,Rn),Ft.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ue),Ft.pixelStorei(Z.UNPACK_SKIP_PIXELS,Sa),Ft.pixelStorei(Z.UNPACK_SKIP_ROWS,de),Ft.pixelStorei(Z.UNPACK_SKIP_IMAGES,Us),Dt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Z.generateMipmap(Zt),Ft.unbindTexture()},this.initRenderTarget=function(C){ee.get(C).__webglFramebuffer===void 0&&fe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?fe.setTextureCube(C,0):C.isData3DTexture?fe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?fe.setTexture2DArray(C,0):fe.setTexture2D(C,0),Ft.unbindTexture()},this.resetState=function(){Y=0,q=0,dt=null,Ft.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const Qx={type:"change"},Tm={type:"start"},ty={type:"end"},Fu=new ym,Jx=new Fa,W3=Math.cos(70*f1.DEG2RAD),bn=new et,ci=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sp=1e-6;class q3 extends Q1{constructor(e,i=null){super(e,i),this.state=He.NONE,this.target=new et,this.cursor=new et,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:So.ROTATE,MIDDLE:So.DOLLY,RIGHT:So.PAN},this.touches={ONE:xo.ROTATE,TWO:xo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new et,this._lastQuaternion=new ws,this._lastTargetPosition=new et,this._quat=new ws().setFromUnitVectors(e.up,new et(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cx,this._sphericalDelta=new Cx,this._scale=1,this._panOffset=new et,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new et,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z3.bind(this),this._onPointerDown=Y3.bind(this),this._onPointerUp=K3.bind(this),this._onContextMenu=iC.bind(this),this._onMouseWheel=$3.bind(this),this._onKeyDown=tC.bind(this),this._onTouchStart=eC.bind(this),this._onTouchMove=nC.bind(this),this._onMouseDown=Q3.bind(this),this._onMouseMove=J3.bind(this),this._interceptControlDown=aC.bind(this),this._interceptControlUp=sC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=He.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qx),this.update(),this.state=He.NONE}pan(e,i){this._pan(e,i),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const i=this.object.position;bn.copy(i).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),l<-Math.PI?l+=ci:l>Math.PI&&(l-=ci),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=d!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),i.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const h=bn.length();d=this._clampDistance(h*this._scale);const m=h-d;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),u=!!m}else if(this.object.isOrthographicCamera){const h=new et(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=m!==this.object.zoom;const p=new et(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(h),this.object.updateMatrixWorld(),d=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Fu.origin.copy(this.object.position),Fu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fu.direction))<W3?this.object.lookAt(this.target):(Jx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fu.intersectPlane(Jx,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>Sp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sp||this._lastTargetPosition.distanceToSquared(this.target)>Sp?(this.dispatchEvent(Qx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ci/60*this.autoRotateSpeed*e:ci/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){bn.setFromMatrixColumn(i,0),bn.multiplyScalar(-e),this._panOffset.add(bn)}_panUp(e,i){this.screenSpacePanning===!0?bn.setFromMatrixColumn(i,1):(bn.setFromMatrixColumn(i,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(e),this._panOffset.add(bn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;bn.copy(l).sub(this.target);let u=bn.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,u=i-s.top,d=s.width,h=s.height;this._mouse.x=l/d*2-1,this._mouse.y=-(u/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/i.clientHeight),this._rotateUp(ci*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),u=.5*(e.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/i.clientHeight),this._rotateUp(ci*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+i.x)*.5,h=(e.pageY+i.y)*.5;this._updateZoomParameters(d,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ae,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Y3(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Z3(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function K3(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ty),this.state=He.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function Q3(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case So.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=He.DOLLY;break;case So.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=He.ROTATE}break;case So.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(Tm)}function J3(o){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function $3(o){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(o.preventDefault(),this.dispatchEvent(Tm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ty))}function tC(o){this.enabled!==!1&&this._handleKeyDown(o)}function eC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case xo.ROTATE:if(this.enableRotate===!1){this.state=He.NONE;break}this._handleTouchStartRotate(o),this.state=He.TOUCH_ROTATE;break;case xo.PAN:if(this.enablePan===!1){this.state=He.NONE;break}this._handleTouchStartPan(o),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case xo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=He.TOUCH_DOLLY_PAN;break;case xo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(Tm)}function nC(o){switch(this._trackPointer(o),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=He.NONE}}function iC(o){this.enabled!==!1&&o.preventDefault()}function aC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ye(o,e,i,s,l=.55,u=.08,d={}){return new gn(new Ln(o,e,i),new Ji({color:s,roughness:l,metalness:u,...d}))}function go(o,e,i,s,l,u=.45,d=.15,h={}){return new gn(new Em(o,e,i,s),new Ji({color:l,roughness:u,metalness:d,...h}))}function rC(o){const e=new Qi,i=ye(.84,.06,.84,o.color,.45,.05);i.position.set(0,.03,0),i.receiveShadow=!0,i.castShadow=!0,e.add(i);const s=o.code,l=new Qi;if(l.position.set(0,.06,0),s==="REC"){const u=ye(.56,.24,.16,"#f8fafc",.35);u.position.set(-.04,.12,.14);const d=ye(.16,.24,.38,"#e2e8f0",.35);d.position.set(.18,.12,-.02);const h=ye(.16,.11,.03,"#1e293b",.3);h.position.set(-.06,.3,.12);const m=ye(.14,.16,.14,"#1d4ed8",.5);m.position.set(-.1,.08,-.14),l.add(u,d,h,m)}else if(s==="DIR"){const u=ye(.52,.2,.24,"#78350f",.4);u.position.set(0,.1,.02);const d=ye(.16,.28,.14,"#1e293b",.45);d.position.set(0,.14,-.2);const h=ye(.12,.16,.12,"#475569",.5);h.position.set(-.15,.08,.24);const m=ye(.12,.16,.12,"#475569",.5);m.position.set(.15,.08,.24);const p=ye(.12,.34,.42,"#92400e",.5);p.position.set(-.31,.17,-.08),l.add(u,d,h,m,p)}else if(s==="JNT"){const u=ye(.54,.18,.28,"#cbd5e1",.35);u.position.set(-.04,.09,0),[-.18,.1].forEach(h=>{const m=ye(.11,.16,.1,"#6d28d9",.5);m.position.set(h,.08,.22);const p=ye(.11,.16,.1,"#6d28d9",.5);p.position.set(h,.08,-.22),l.add(m,p)});const d=ye(.04,.28,.38,"#0f172a",.25);d.position.set(.32,.2,0),l.add(u,d)}else if(s==="CUB"){const u=ye(.68,.26,.04,"#94a3b8",.5);u.position.set(0,.13,0);const d=ye(.46,.16,.16,"#f8fafc",.4);d.position.set(0,.08,-.14);const h=ye(.14,.1,.03,"#0284c7",.2,.1,{emissive:"#0369a1",emissiveIntensity:.3});h.position.set(-.08,.22,-.12);const m=ye(.46,.16,.16,"#f8fafc",.4);m.position.set(0,.08,.14);const p=ye(.14,.1,.03,"#0284c7",.2,.1,{emissive:"#0369a1",emissiveIntensity:.3});p.position.set(.08,.22,.12),l.add(u,d,h,m,p)}else if(s==="CMP")[-.18,.18].forEach(u=>{const d=ye(.66,.16,.18,"#e2e8f0",.4);d.position.set(0,.08,u),l.add(d),[-.18,.18].forEach(h=>{const m=ye(.16,.12,.03,"#0f172a",.25);m.position.set(h,.23,u);const p=ye(.13,.09,.01,"#2dd4bf",.2,.1,{emissive:"#14b8a6",emissiveIntensity:.4});p.position.set(h,.23,u+.018),l.add(m,p)})});else if(s==="SRV")[-.18,.18].forEach(u=>{const d=ye(.24,.46,.28,"#1e293b",.3,.4);d.position.set(u,.23,0),l.add(d),[.12,.23,.34].forEach((h,m)=>{const p=ye(.16,.025,.02,m%2===0?"#22c55e":"#38bdf8",.2,0,{emissive:m%2===0?"#22c55e":"#38bdf8",emissiveIntensity:.75});p.position.set(u,h,.145),l.add(p)})});else if(s==="QMC"){const u=ye(.58,.2,.3,"#334155",.35);u.position.set(-.04,.1,.06);const d=ye(.2,.36,.24,"#f8fafc",.4);d.position.set(.24,.18,-.18),["#38bdf8","#fbbf24","#34d399"].forEach((m,p)=>{const x=go(.025,.055,.13,12,m,.15,.1,{transparent:!0,opacity:.82});x.position.set(-.2+p*.14,.265,.06),l.add(x)}),l.add(u,d)}else if(s==="REA"){const u=ye(.26,.38,.56,"#64748b",.45,.35);u.position.set(-.2,.19,0);const d=go(.1,.1,.28,16,"#ef4444",.35,.2);d.position.set(.16,.14,-.14);const h=go(.1,.1,.28,16,"#facc15",.35,.2);h.position.set(.16,.14,.14),l.add(u,d,h)}else if(s==="PRO"){const u=ye(.64,.2,.32,"#475569",.5,.25);u.position.set(0,.1,.04);const d=ye(.28,.22,.24,"#f97316",.35,.2);d.position.set(-.1,.31,.04);const h=go(.05,.06,.16,12,"#cbd5e1",.25,.6);h.position.set(.16,.28,.04),l.add(u,d,h)}else if(s==="ALM"){const u=ye(.64,.05,.64,"#d97706",.75);u.position.set(0,.025,0);const d=ye(.26,.22,.26,"#c084fc",.6);d.position.set(-.14,.16,-.12);const h=ye(.24,.18,.24,"#eab308",.65);h.position.set(.15,.14,-.1);const m=ye(.26,.16,.24,"#a855f7",.6);m.position.set(-.08,.13,.16);const p=ye(.18,.16,.18,"#f59e0b",.65);p.position.set(-.14,.35,-.12),l.add(u,d,h,m,p)}else if(s==="CAF"){const u=ye(.18,.24,.6,"#047857",.45);u.position.set(-.24,.12,0);const d=ye(.12,.14,.14,"#1e293b",.3,.4);d.position.set(-.24,.31,-.14),[-.14,.16].forEach(h=>{const m=go(.12,.12,.03,16,"#f8fafc",.3);m.position.set(.14,.18,h);const p=go(.025,.04,.18,10,"#475569",.4);p.position.set(.14,.09,h),l.add(m,p)}),l.add(u,d)}else if(s==="SAN"){const u=ye(.26,.32,.28,"#e2e8f0",.45);u.position.set(-.18,.16,-.14);const d=ye(.26,.32,.28,"#cbd5e1",.45);d.position.set(.16,.16,-.14);const h=ye(.52,.18,.14,"#f8fafc",.25);h.position.set(0,.09,.22);const m=ye(.42,.18,.02,"#93c5fd",.1,.5);m.position.set(0,.27,.28),l.add(u,d,h,m)}else{const u=ye(.56,.32,.56,o.color,.45);u.position.set(0,.16,0),l.add(u)}return l.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),e.add(l),e}function qu(o,e,i="#ffffff"){const s=document.createElement("canvas");s.width=256,s.height=96;const l=s.getContext("2d");l.clearRect(0,0,s.width,s.height);const u=20;l.fillStyle=e,l.beginPath(),l.moveTo(u,12),l.lineTo(s.width-u,12),l.quadraticCurveTo(s.width-12,12,s.width-12,12+u),l.lineTo(s.width-12,s.height-12-u),l.quadraticCurveTo(s.width-12,s.height-12,s.width-u,s.height-12),l.lineTo(u,s.height-12),l.quadraticCurveTo(12,s.height-12,12,s.height-12-u),l.lineTo(12,12+u),l.quadraticCurveTo(12,12,u,12),l.closePath(),l.fill(),l.strokeStyle="rgba(255,255,255,0.85)",l.lineWidth=4,l.stroke(),l.fillStyle=i,l.font="bold 38px Inter, system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(o,s.width/2,s.height/2+2);const d=new F1(s);d.needsUpdate=!0;const h=new OS({map:d,transparent:!0}),m=new U1(h);return m.scale.set(.72,.27,1),m}function $x(o,e,i,s,l,u,d){const h=[];return o===0&&h.push({side:"N",x:l,z:u-d,rotY:0}),o===i-1&&h.push({side:"S",x:l,z:u+d,rotY:Math.PI}),e===0&&h.push({side:"W",x:l-d,z:u,rotY:Math.PI/2}),e===s-1&&h.push({side:"E",x:l+d,z:u,rotY:-Math.PI/2}),h}function oC(o,e,i=!1){const s=new Qi,l=new Ji({color:o,roughness:.35,metalness:.15}),u=new Ln(.08,.44,.08),d=new gn(u,l);d.position.set(-.22,.22,0);const h=new gn(u,l);h.position.set(.22,.22,0);const m=new Ln(.52,.08,.1),p=new gn(m,l);p.position.set(0,.46,0);const x=new Ln(.42,.02,.22),_=new Ji({color:o,transparent:!0,opacity:.45}),v=new gn(x,_);v.position.set(0,.015,.06);const b=qu(e,o,"#ffffff");if(b.scale.set(.68,.25,1),b.position.set(0,i?.8:.68,0),s.add(d,h,p,v,b),i){const T=new gn(new Ln(.46,.11,.04),new Ji({color:"#7dd3fc",transparent:!0,opacity:.65,roughness:.1}));T.position.set(0,.56,0),s.add(T)}return s}function lC(){const o=new Qi,e=new Ji({color:"#0369a1",roughness:.4}),i=new Ji({color:"#7dd3fc",transparent:!0,opacity:.58,roughness:.1,metalness:.1}),s=new gn(new Ln(.76,.05,.06),e);s.position.set(0,.05,0);const l=new gn(new Ln(.76,.04,.06),e);l.position.set(0,.34,0);const u=new gn(new Ln(.7,.25,.03),i);return u.position.set(0,.195,0),o.add(s,l,u),o}function cC({scenario:o,individual:e,detail3d:i="cubes",replayTrigger:s=0}){const l=Ye.useRef(null),u=Ye.useRef(null),d=Ye.useRef(null),[h,m]=Ye.useState("Etapa 1: Plano base y accesos");return Ye.useEffect(()=>{const p=l.current;if(!p||!o||!e)return;const x=p.clientWidth||360,_=p.clientHeight||320,v=new T1;v.background=new De("#f1f5f9");const b=new Zi(42,x/_,.1,100),T=Math.max(o.rows,o.cols),w=new et(T*1.12,T*1.18,T*1.28);b.position.copy(w);const y=new j3({antialias:!0,powerPreference:"high-performance"});y.setSize(x,_),y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),y.shadowMap.enabled=!0,y.shadowMap.type=iS,p.innerHTML="",p.appendChild(y.domElement);const S=new q3(b,y.domElement);S.enableDamping=!0,S.dampingFactor=.08,S.minDistance=2.5,S.maxDistance=T*3.4,S.maxPolarAngle=Math.PI/2.15,S.target.set(0,.15,0),S.update(),u.current=()=>{b.position.copy(w),S.target.set(0,.15,0),S.update()};const N=new Z1("#ffffff",.85);v.add(N);const B=new Rx("#ffffff",.95);B.position.set(5,9,6),B.castShadow=!0,B.shadow.mapSize.width=1024,B.shadow.mapSize.height=1024,v.add(B);const U=new Rx("#bae6fd",.35);U.position.set(-5,4,-5),v.add(U);const z=1,M=z+.08,D=o.rows,W=o.cols,H={};o.areas.forEach(Et=>{H[Et.id]=Et});const V=new Qi,K=W*M+.32,ct=D*M+.32,k=new gn(new Ln(K,.16,ct),new Ji({color:"#cbd5e1",roughness:.75}));k.position.set(0,-.09,0),k.receiveShadow=!0,V.add(k);const it=[];for(let Et=0;Et<D*W;Et+=1){const kt=Math.floor(Et/W),yt=Et%W,wt=(yt-(W-1)/2)*M,le=(kt-(D-1)/2)*M;it.push({r:kt,c:yt,cx:wt,cz:le});const Jt=new gn(new Ln(z,.025,z),new Ji({color:"#ffffff",roughness:.85}));Jt.position.set(wt,.002,le),Jt.receiveShadow=!0,V.add(Jt);const se=new Sx(new yx(new Ln(z,.026,z)),new cm({color:"#94a3b8"}));se.position.copy(Jt.position),V.add(se)}const Y=new Set(o.window_cells||[]),q=new Set,[dt,nt]=e.access_pair,F=(Et,kt,yt)=>{if(!it[Et])return;const{r:wt,c:le,cx:Jt,cz:se}=it[Et],ce=$x(wt,le,D,W,Jt,se,z*.52);if(ce.length===0)return;const ue=ce[0];q.add(`${Et}:${ue.side}`);const ne=Y.has(Et)&&ce.length===1,ze=oC(kt,yt,ne);ze.position.set(ue.x,0,ue.z),ze.rotation.y=ue.rotY,V.add(ze)};F(dt,"#16a34a","ENTRADA"),F(nt,"#dc2626","SALIDA"),(o.window_cells||[]).forEach(Et=>{const{r:kt,c:yt,cx:wt,cz:le}=it[Et],se=$x(kt,yt,D,W,wt,le,z*.5).find(ue=>!q.has(`${Et}:${ue.side}`));if(!se)return;const ce=lC();ce.position.set(se.x,0,se.z),ce.rotation.y=se.rotY,V.add(ce)}),v.add(V);const mt=new Qi,It=[];e.grid_flat.forEach((Et,kt)=>{const{cx:yt,cz:wt}=it[kt],le=Et<0,Jt=new Qi;if(le){const se=new gn(new Ln(.84,.06,.84),new Ji({color:"#94a3b8",roughness:.7}));se.position.set(0,.04,0),se.receiveShadow=!0,Jt.add(se);const ce=qu("VACÍO","#475569","#ffffff");ce.scale.set(.62,.22,1),ce.position.set(0,.24,0),Jt.add(ce)}else{const se=H[Et];if(i==="props"){const ce=rC(se),ue=qu(se.code,se.color,"#ffffff");ue.position.set(0,.72,0),Jt.add(ce,ue)}else{const ue=new Ln(.76,.54,.76),ne=new Ji({color:se.color,roughness:.35,metalness:.08}),ze=new gn(ue,ne);ze.position.set(0,.54/2+.015,0),ze.castShadow=!0,ze.receiveShadow=!0;const Je=new Sx(new yx(ue),new cm({color:"#ffffff",transparent:!0,opacity:.55}));Je.position.copy(ze.position);const sn=qu(se.code,se.color,"#ffffff");sn.position.set(0,.54+.24,0),Jt.add(ze,Je,sn)}}Jt.position.set(yt,0,wt),Jt.scale.set(.001,.001,.001),Jt.visible=!1,mt.add(Jt),It.push({group:Jt,delay:.78+kt*.065})}),v.add(mt);let $t=performance.now(),L=0,tt="";d.current=()=>{$t=performance.now(),V.scale.set(.01,.01,.01),It.forEach(Et=>{Et.group.visible=!1,Et.group.scale.set(.001,.001,.001)})};const St=Et=>1+2.70158*Math.pow(Et-1,3)+1.70158*Math.pow(Et-1,2),bt=Et=>{L=requestAnimationFrame(bt);const kt=(Et-$t)/1e3,yt=Math.min(1,kt/.65),wt=Math.max(.01,1-Math.pow(1-yt,3));V.scale.set(wt,wt,wt);let le=0;It.forEach(se=>{if(kt>=se.delay){se.group.visible=!0;const ce=Math.min(1,(kt-se.delay)/.36),ue=Math.max(.01,St(ce));se.group.scale.set(ue,ue,ue),se.group.position.y=(1-ce)*.45,ce>=1&&(le+=1)}});const Jt=kt<.78?"Etapa 1: Plano base, ventanas y accesos":le<It.length?i==="props"?"Etapa 2: Colocando figuritas 3D...":"Etapa 2: Colocando cubitos de áreas...":`Completo (${o.num_areas} áreas + ${o.num_corridors} pasillos)`;Jt!==tt&&(tt=Jt,m(Jt)),S.update(),y.render(v,b)};L=requestAnimationFrame(bt);const Tt=new ResizeObserver(()=>{if(!p)return;const Et=p.clientWidth||360,kt=p.clientHeight||320;b.aspect=Et/kt,b.updateProjectionMatrix(),y.setSize(Et,kt)});return Tt.observe(p),()=>{cancelAnimationFrame(L),Tt.disconnect(),S.dispose(),v.traverse(Et=>{Et.geometry&&Et.geometry.dispose(),Et.material&&(Array.isArray(Et.material)?Et.material.forEach(kt=>{kt.map&&kt.map.dispose(),kt.dispose()}):(Et.material.map&&Et.material.map.dispose(),Et.material.dispose()))}),y.dispose()}},[o,e,i]),Ye.useEffect(()=>{s>0&&d.current&&d.current()},[s]),E.jsxs("div",{className:"viewer-3d-shell",children:[E.jsxs("div",{className:"viewer-3d-toolbar",children:[E.jsx("span",{className:"stage-pill",children:h}),E.jsxs("div",{className:"viewer-3d-btns",children:[E.jsxs("button",{type:"button",className:"mini-3d-btn",title:"Reproducir secuencia (Plano → Cubitos)",onClick:()=>d.current&&d.current(),children:[E.jsx(yp,{size:12})," Etapas"]}),E.jsxs("button",{type:"button",className:"mini-3d-btn",title:"Restaurar cámara isométrica",onClick:()=>u.current&&u.current(),children:[E.jsx(fb,{size:12})," Vista"]})]})]}),E.jsx("div",{ref:l,className:"viewer-3d-canvas"}),E.jsxs("div",{className:"viewer-3d-legend",children:[E.jsxs("span",{children:[E.jsx("i",{style:{background:"#38bdf8"}})," Ventana"]}),E.jsxs("span",{children:[E.jsx("i",{style:{background:"#16a34a"}})," Entrada"]}),E.jsxs("span",{children:[E.jsx("i",{style:{background:"#dc2626"}})," Salida Emerg."]}),E.jsxs("span",{children:[E.jsx("i",{style:{background:"#94a3b8"}})," Vacío (pasillo)"]})]})]})}function vo({title:o,subtitle:e,badgeText:i,scenario:s,individual:l,evaluation:u,highlightColor:d="#2563eb",viewMode:h="2d",detail3d:m="cubes",replayTrigger:p=0}){if(!s||!l||!u)return null;const x={};s.areas.forEach(T=>{x[T.id]=T});const _=new Set(s.window_cells||[]),[v,b]=l.access_pair;return E.jsxs("div",{className:"plan-card",style:{borderTop:`4px solid ${d}`},children:[E.jsxs("div",{className:"plan-card-header",children:[E.jsxs("div",{children:[E.jsxs("div",{className:"plan-title-row",children:[E.jsx("h4",{children:o}),i&&E.jsx("span",{className:"plan-badge",style:{backgroundColor:d},children:i})]}),e&&E.jsx("p",{className:"plan-subtitle",children:e})]}),E.jsxs("div",{className:"plan-fitness-pill",children:[E.jsx("span",{className:"plan-fitness-label",children:"Aptitud"}),E.jsxs("strong",{children:[(u.fitness*100).toFixed(2),"%"]})]})]}),h==="3d"?E.jsx(cC,{scenario:s,individual:l,detail3d:m,replayTrigger:p}):E.jsx("div",{className:"floor-grid",style:{gridTemplateColumns:`repeat(${s.cols}, minmax(0, 1fr))`},children:l.grid_flat.map((T,w)=>{const y=T<0,S=y?null:x[T],N=_.has(w),B=w===v,U=w===b,z=Math.floor(w/s.cols),O=w%s.cols;return E.jsxs("div",{className:`floor-cell ${y?"corridor-cell":""} ${N?"window-cell":""}`,style:!y&&S?{backgroundColor:`${S.color}16`,borderColor:N?"#0284c7":`${S.color}66`}:void 0,children:[E.jsxs("div",{className:"cell-top-meta",children:[E.jsxs("span",{className:"cell-coord",children:["#",w," (",z,",",O,")"]}),N&&E.jsxs("span",{className:"tag-window",title:"Celda con ventana perimetral",children:[E.jsx(gb,{size:11})," Ventana"]})]}),y?E.jsxs("div",{className:"cell-body corridor-body",children:[E.jsx("span",{className:"corridor-code",children:"VACÍO"}),E.jsx("span",{className:"corridor-desc",children:"Pasillo / libre paso"})]}):E.jsxs("div",{className:"cell-body",children:[E.jsx("span",{className:"area-code-chip",style:{backgroundColor:S.color},children:S.code}),E.jsx("span",{className:"area-name-text",children:S.name}),E.jsxs("div",{className:"area-prop-icons",children:[S.generates_noise&&E.jsx("span",{title:"Genera ruido",className:"prop-dot warn",children:E.jsx(yb,{size:11})}),S.requires_silence&&E.jsx("span",{title:"Requiere silencio",className:"prop-dot info",children:E.jsx(Eb,{size:11})}),S.hazardous&&E.jsx("span",{title:"Área de riesgo (evacuación)",className:"prop-dot danger",children:E.jsx(Vv,{size:11})})]})]}),(B||U)&&E.jsxs("div",{className:"cell-access-row",children:[B&&E.jsxs("span",{className:"access-pill entrance-pill",title:"Entrada Principal (VD 2)",children:[E.jsx(rb,{size:11})," Entrada"]}),U&&E.jsxs("span",{className:"access-pill exit-pill",title:"Salida de Emergencia (VD 2)",children:[E.jsx(Vv,{size:11})," Salida Emerg."]})]})]},w)})}),E.jsxs("div",{className:"plan-metrics-grid",children:[E.jsxs("div",{className:"mini-metric",children:[E.jsx("span",{children:"Costo flujo"}),E.jsx("strong",{children:u.flow_cost}),E.jsx("div",{className:"mini-bar",children:E.jsx("div",{style:{width:`${u.normalized.flow*100}%`,background:"#3b82f6"}})})]}),E.jsxs("div",{className:"mini-metric",children:[E.jsx("span",{children:"Cercanía SLP"}),E.jsxs("strong",{children:[u.closeness_score," pts"]}),E.jsx("div",{className:"mini-bar",children:E.jsx("div",{style:{width:`${u.normalized.closeness*100}%`,background:"#10b981"}})})]}),E.jsxs("div",{className:"mini-metric",children:[E.jsxs("span",{children:["Conflictos (",u.conflict_count,")"]}),E.jsxs("strong",{children:[u.conflict_score," pen."]}),E.jsx("div",{className:"mini-bar",children:E.jsx("div",{style:{width:`${u.normalized.conflicts*100}%`,background:"#8b5cf6"}})})]}),E.jsxs("div",{className:"mini-metric",children:[E.jsx("span",{children:"Dist. evacuación"}),E.jsxs("strong",{children:[u.evacuation_dist," celdas"]}),E.jsx("div",{className:"mini-bar",children:E.jsx("div",{style:{width:`${u.normalized.evacuation*100}%`,background:"#f59e0b"}})})]})]}),E.jsxs("div",{className:"vd-summary-box",children:[E.jsxs("div",{children:[E.jsx("strong",{children:"VD1 (Permutación):"})," [",l.area_perm_codes.join(", "),"]"]}),E.jsxs("div",{children:[E.jsx("strong",{children:"VD2 (Entrada, Salida):"})," Celda #",v," (",l.entrance_coord.join(","),") → Celda #",b," (",l.emergency_exit_coord.join(","),")"]}),E.jsxs("div",{children:[E.jsx("strong",{children:"VD3 (Pasillos):"})," Celdas [",l.corridor_cells.join(", "),"]"]})]}),u.details&&u.details.length>0?E.jsx("div",{className:"conflict-list",children:u.details.map((T,w)=>E.jsxs("div",{className:"conflict-item",children:[E.jsx(xb,{size:13}),E.jsx("span",{children:T})]},w))}):E.jsx("div",{className:"no-conflict-banner",children:"Sin conflictos de adyacencia ni incumplimientos de ventana/acceso."})]})}function tS({history:o,convergenceGeneration:e,referenceLineValue:i=null,referenceLineLabel:s="",referenceColor:l="#dc2626"}){const[u,d]=Ye.useState(null);if(!o||o.length===0)return null;const h=820,m=310,p=56,x=26,_=24,v=42,b=h-p-x,T=m-_-v,w=o.flatMap(H=>[H.best_fitness,H.avg_fitness]);i!==null&&w.push(i);const y=Math.max(0,Math.min(...w)-.04),S=Math.min(1,Math.max(...w)+.03),N=Math.max(.05,S-y),B=Math.max(1,o[o.length-1].generation),U=H=>p+H/B*b,z=H=>_+(1-(H-y)/N)*T,O=o.map((H,V)=>`${V===0?"M":"L"} ${U(H.generation).toFixed(1)} ${z(H.best_fitness).toFixed(1)}`).join(" "),M=o.map((H,V)=>`${V===0?"M":"L"} ${U(H.generation).toFixed(1)} ${z(H.avg_fitness).toFixed(1)}`).join(" "),D=5,W=u!==null?o[u]:o[o.length-1];return E.jsxs("div",{className:"chart-card",children:[E.jsxs("div",{className:"chart-header-bar",children:[E.jsxs("div",{children:[E.jsx("h4",{children:"Curva de Evolución de la Aptitud por Generación"}),E.jsx("p",{className:"muted-text",children:"Seguimiento de la mejor aptitud de la población frente a la aptitud promedio generacional."})]}),E.jsxs("div",{className:"chart-readout",children:[E.jsxs("span",{children:["Gen ",W.generation,":"]}),E.jsxs("strong",{style:{color:"#2563eb"},children:["Mejor ",(W.best_fitness*100).toFixed(2),"%"]}),E.jsxs("strong",{style:{color:"#0ea5e9"},children:["Prom. ",(W.avg_fitness*100).toFixed(2),"%"]})]})]}),E.jsxs("svg",{viewBox:`0 0 ${h} ${m}`,className:"svg-chart",onMouseLeave:()=>d(null),children:[Array.from({length:D+1}).map((H,V)=>{const K=y+N*V/D,ct=z(K);return E.jsxs("g",{children:[E.jsx("line",{x1:p,y1:ct,x2:h-x,y2:ct,stroke:"#e2e8f0",strokeDasharray:"3 3"}),E.jsxs("text",{x:p-8,y:ct+4,textAnchor:"end",fontSize:"11",fill:"#64748b",children:[(K*100).toFixed(0),"%"]})]},V)}),[0,.25,.5,.75,1].map((H,V)=>{const K=Math.round(B*H),ct=U(K);return E.jsxs("g",{children:[E.jsx("line",{x1:ct,y1:m-v,x2:ct,y2:m-v+5,stroke:"#94a3b8"}),E.jsxs("text",{x:ct,y:m-14,textAnchor:"middle",fontSize:"11",fill:"#64748b",children:["Gen ",K]})]},V)}),i!==null&&E.jsxs("g",{children:[E.jsx("line",{x1:p,y1:z(i),x2:h-x,y2:z(i),stroke:l,strokeWidth:"1.8",strokeDasharray:"6 4"}),E.jsxs("text",{x:h-x-4,y:z(i)-6,textAnchor:"end",fontSize:"11",fontWeight:"600",fill:l,children:[s,": ",(i*100).toFixed(2),"%"]})]}),e!=null&&E.jsxs("g",{children:[E.jsx("line",{x1:U(e),y1:_,x2:U(e),y2:m-v,stroke:"#16a34a",strokeWidth:"1.5",strokeDasharray:"4 4"}),E.jsxs("text",{x:Math.min(h-x-10,U(e)+6),y:_+14,fontSize:"11",fontWeight:"600",fill:"#16a34a",children:["Convergencia (Gen ",e,")"]})]}),E.jsx("path",{d:M,fill:"none",stroke:"#38bdf8",strokeWidth:"2"}),E.jsx("path",{d:O,fill:"none",stroke:"#2563eb",strokeWidth:"2.8"}),u!==null&&E.jsxs("g",{children:[E.jsx("line",{x1:U(W.generation),y1:_,x2:U(W.generation),y2:m-v,stroke:"#94a3b8",strokeDasharray:"2 2"}),E.jsx("circle",{cx:U(W.generation),cy:z(W.best_fitness),r:"4.5",fill:"#2563eb"}),E.jsx("circle",{cx:U(W.generation),cy:z(W.avg_fitness),r:"4",fill:"#38bdf8"})]}),E.jsx("rect",{x:p,y:_,width:b,height:T,fill:"transparent",onMouseMove:H=>{const V=H.currentTarget.getBoundingClientRect(),K=(H.clientX-V.left)/V.width,ct=Math.min(o.length-1,Math.max(0,Math.round(K*(o.length-1))));d(ct)}})]}),E.jsxs("div",{className:"chart-legend",children:[E.jsxs("span",{children:[E.jsx("i",{className:"legend-dot",style:{background:"#2563eb"}})," Mejor aptitud"]}),E.jsxs("span",{children:[E.jsx("i",{className:"legend-dot",style:{background:"#38bdf8"}})," Aptitud promedio"]}),E.jsxs("span",{children:[E.jsx("i",{className:"legend-dot",style:{background:"#16a34a"}})," Generación de convergencia"]}),i!==null&&E.jsxs("span",{children:[E.jsx("i",{className:"legend-dot",style:{background:l}})," ",s]})]})]})}function uC({benchmark:o,scenario:e}){if(!o)return null;const{summary:i,per_seed:s,num_seeds:l,evaluations_per_run:u,manual_reference:d}=o,h=[{key:"genetic_algorithm",label:"Algoritmo Genético (DistribuLab)",color:"#2563eb",stats:i.genetic_algorithm},{key:"random_search",label:"Búsqueda Aleatoria Uniforme",color:"#f59e0b",stats:i.random_search},{key:"manual_layout",label:"Distribución Manual Base",color:"#64748b",stats:i.manual_layout}],m=720,p=260,x=58,_=42,v=26,b=p-v-_,T=w=>v+(1-w)*b;return E.jsxs("div",{className:"stack-lg",children:[E.jsxs("div",{className:"chart-card",children:[E.jsx("div",{className:"chart-header-bar",children:E.jsxs("div",{children:[E.jsxs("h4",{children:["Comparativa Estadística (",l," semillas × ",u.toLocaleString()," evaluaciones)"]}),E.jsx("p",{className:"muted-text",children:"Cada barra representa la aptitud media y las líneas verticales indican el rango [mín, máx] bajo el mismo presupuesto exacto de evaluaciones."})]})}),E.jsxs("svg",{viewBox:`0 0 ${m} ${p}`,className:"svg-chart",children:[[0,.25,.5,.75,1].map(w=>E.jsxs("g",{children:[E.jsx("line",{x1:x,y1:T(w),x2:m-24,y2:T(w),stroke:"#e2e8f0",strokeDasharray:"3 3"}),E.jsxs("text",{x:x-8,y:T(w)+4,textAnchor:"end",fontSize:"11",fill:"#64748b",children:[(w*100).toFixed(0),"%"]})]},w)),h.map((w,y)=>{const S=x+115+y*210,N=92,B=T(w.stats.mean),U=p-_-B,z=T(w.stats.min),O=T(w.stats.max);return E.jsxs("g",{children:[E.jsx("rect",{x:S-N/2,y:B,width:N,height:Math.max(2,U),rx:"6",fill:w.color,opacity:"0.88"}),w.stats.max>w.stats.min&&E.jsxs("g",{stroke:"#0f172a",strokeWidth:"2",children:[E.jsx("line",{x1:S,y1:O,x2:S,y2:z}),E.jsx("line",{x1:S-10,y1:O,x2:S+10,y2:O}),E.jsx("line",{x1:S-10,y1:z,x2:S+10,y2:z})]}),E.jsxs("text",{x:S,y:Math.min(B,O)-8,textAnchor:"middle",fontSize:"12",fontWeight:"700",fill:"#0f172a",children:[(w.stats.mean*100).toFixed(2),"% (±",(w.stats.std*100).toFixed(2),"%)"]}),E.jsx("text",{x:S,y:p-16,textAnchor:"middle",fontSize:"12",fontWeight:"600",fill:"#334155",children:w.label})]},w.key)})]})]}),E.jsxs("div",{className:"card-panel",children:[E.jsxs("h4",{children:["Resultados por Semilla Aleatoria (Presupuesto Idéntico = ",u.toLocaleString()," evals)"]}),E.jsx("div",{className:"table-scroll",children:E.jsxs("table",{className:"data-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"Semilla"}),E.jsx("th",{children:"Evaluaciones"}),E.jsx("th",{children:"Aptitud AG"}),E.jsx("th",{children:"Aptitud Búsqueda Aleatoria"}),E.jsx("th",{children:"Aptitud Distribución Manual"}),E.jsx("th",{children:"Ventaja AG vs. Aleatoria"}),E.jsx("th",{children:"Ventaja AG vs. Manual"})]})}),E.jsx("tbody",{children:s.map(w=>{const y=(w.ga_fitness-w.random_fitness)*100,S=(w.ga_fitness-w.manual_fitness)*100;return E.jsxs("tr",{children:[E.jsx("td",{children:E.jsx("code",{children:w.seed})}),E.jsx("td",{children:w.evaluations.toLocaleString()}),E.jsx("td",{children:E.jsxs("strong",{children:[(w.ga_fitness*100).toFixed(2),"%"]})}),E.jsxs("td",{children:[(w.random_fitness*100).toFixed(2),"%"]}),E.jsxs("td",{children:[(w.manual_fitness*100).toFixed(2),"%"]}),E.jsxs("td",{className:"pos-delta",children:["+",y.toFixed(2)," pts"]}),E.jsxs("td",{className:"pos-delta",children:["+",S.toFixed(2)," pts"]})]},w.seed)})})]})})]}),d&&e&&E.jsx("div",{className:"single-plan-wrapper",children:E.jsx(vo,{title:"Distribución Manual de Referencia (Línea Base)",subtitle:"Asignación secuencial intuitiva por bloques sin optimización combinatoria",badgeText:"Manual",scenario:e,individual:d.individual,evaluation:d.evaluation,highlightColor:"#64748b"})})]})}function fC({scenario:o}){const[e,i]=Ye.useState("flow");if(!o)return null;const l={flow:{title:"Matriz de Flujo Diario (F_ij)",desc:"Desplazamientos diarios estimados de personas/materiales entre cada par de áreas (se minimiza F_ij × distancia Manhattan).",data:o.flow_matrix,color:"59, 130, 246",maxVal:85},closeness:{title:"Matriz de Cercanía Deseada SLP (C_ij)",desc:"Escala SLP: 16 = Indispensable (A), 8 = Muy importante (E), 4 = Importante (I), 2 = Deseable (O), 0 = Indiferente (U). Suma cuando d_Manhattan = 1.",data:o.closeness_matrix,color:"16, 185, 129",maxVal:16},incompatibility:{title:"Matriz de Incompatibilidades (I_ij)",desc:"Penalización por colocar dos áreas incompatibles en celdas ortogonalmente adyacentes (se anula al intercalar pasillo de amortiguamiento).",data:o.incompatibility_matrix,color:"239, 68, 68",maxVal:24}}[e];return E.jsxs("div",{className:"stack-lg",children:[E.jsxs("div",{className:"card-panel",children:[E.jsxs("h4",{children:["Catálogo de Áreas y Requisitos (",o.num_areas," áreas + ",o.num_corridors," pasillos en ",o.rows,"×",o.cols,")"]}),E.jsx("div",{className:"table-scroll",children:E.jsxs("table",{className:"data-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"ID"}),E.jsx("th",{children:"Código"}),E.jsx("th",{children:"Área"}),E.jsx("th",{children:"Categoría"}),E.jsx("th",{children:"Genera Ruido"}),E.jsx("th",{children:"Req. Silencio"}),E.jsx("th",{children:"Riesgo / Evacuación"}),E.jsx("th",{children:"Req. Ventana"}),E.jsx("th",{children:"Cerca de Entrada"})]})}),E.jsx("tbody",{children:o.areas.map(u=>E.jsxs("tr",{children:[E.jsx("td",{children:u.id}),E.jsx("td",{children:E.jsx("span",{className:"area-code-chip",style:{backgroundColor:u.color},children:u.code})}),E.jsx("td",{children:E.jsx("strong",{children:u.name})}),E.jsx("td",{children:u.category}),E.jsx("td",{children:u.generates_noise?"Sí":"—"}),E.jsx("td",{children:u.requires_silence?"Sí":"—"}),E.jsx("td",{children:u.hazardous?"Sí (Riesgo)":"—"}),E.jsx("td",{children:u.needs_window?"Sí":"—"}),E.jsx("td",{children:u.needs_entrance?"Sí":"—"})]},u.id))})]})})]}),E.jsxs("div",{className:"card-panel",children:[E.jsxs("div",{className:"subtabs-row",children:[E.jsx("button",{type:"button",className:e==="flow"?"subtab active":"subtab",onClick:()=>i("flow"),children:"Matriz de Flujo"}),E.jsx("button",{type:"button",className:e==="closeness"?"subtab active":"subtab",onClick:()=>i("closeness"),children:"Matriz de Cercanía SLP"}),E.jsx("button",{type:"button",className:e==="incompatibility"?"subtab active":"subtab",onClick:()=>i("incompatibility"),children:"Matriz de Incompatibilidades"})]}),E.jsx("h4",{children:l.title}),E.jsx("p",{className:"muted-text",style:{marginBottom:"0.75rem"},children:l.desc}),E.jsx("div",{className:"table-scroll",children:E.jsxs("table",{className:"matrix-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"Área"}),o.areas.map(u=>E.jsx("th",{title:u.name,children:u.code},u.id))]})}),E.jsx("tbody",{children:l.data.map((u,d)=>E.jsxs("tr",{children:[E.jsx("th",{children:o.areas[d].code}),u.map((h,m)=>{const p=h>0?Math.min(.65,.1+h/l.maxVal*.55):0;return E.jsx("td",{style:{backgroundColor:d===m?"#f1f5f9":h>0?`rgba(${l.color}, ${p})`:"transparent",fontWeight:h>0?600:400},children:d===m?"·":h},m)})]},d))})]})})]})]})}function dC(){const[o,e]=Ye.useState([]),[i,s]=Ye.useState("base_12_4x4"),[l,u]=Ye.useState("plans"),[d,h]=Ye.useState("3d"),[m,p]=Ye.useState("props"),[x,_]=Ye.useState(0),[v,b]=Ye.useState({flow:.3,closeness:.25,conflicts:.25,evacuation:.2}),[T,w]=Ye.useState({pop_size:120,generations:160,crossover_prob:.85,mutation_prob:.3,elitism_pct:.05,seed:21}),[y,S]=Ye.useState(5),[N,B]=Ye.useState(null),[U,z]=Ye.useState(null),[O,M]=Ye.useState(null),[D,W]=Ye.useState(""),[H,V]=Ye.useState(""),K=o.find(F=>F.id===i)||null,ct=o.find(F=>F.id==="validacion_8_3x3")||null;Ye.useEffect(()=>{let F=!0;async function mt(){try{const It=await Tb();if(!F)return;e(It.scenarios||[]);const $t=It.default_scenario_id||"base_12_4x4";s($t),W("optimize");const L=await jv({scenario_id:$t,weights:v,config:T});F&&B(L)}catch(It){F&&V(It.message||"No se pudo conectar con la API Flask.")}finally{F&&W("")}}return mt(),()=>{F=!1}},[]);const k=v.flow+v.closeness+v.conflicts+v.evacuation||1,it=F=>`${Math.round(F/k*100)}%`;async function Y(){V(""),W("optimize");try{const F=await jv({scenario_id:i,weights:v,config:T});B(F),l!=="plans"&&l!=="evolution"&&u("plans")}catch(F){V(F.message)}finally{W("")}}async function q(){V(""),W("compare");try{const F=await Ab({scenario_id:i,weights:v,config:T,num_seeds:y});z(F),u("benchmark")}catch(F){V(F.message)}finally{W("")}}async function dt(){V(""),W("validate");try{const F=await Rb({scenario_id:"validacion_8_3x3",weights:v,config:T});M(F),u("validation")}catch(F){V(F.message)}finally{W("")}}const nt=N&&o.find(F=>F.id===N.scenario_id)||K;return E.jsxs("div",{className:"app-shell",children:[E.jsxs("header",{className:"topbar",children:[E.jsxs("div",{className:"brand-block",children:[E.jsx("div",{className:"brand-logo",children:"DL"}),E.jsxs("div",{children:[E.jsx("h1",{children:"DistribuLab"}),E.jsx("p",{children:"Distribución inteligente de áreas, pasillos y accesos en planta de laboratorio mediante Algoritmos Genéticos"})]})]}),E.jsxs("div",{className:"topbar-pills",children:[E.jsx("span",{className:"meta-pill",children:"3 Variables de Decisión"}),E.jsx("span",{className:"meta-pill",children:"4 Objetivos Normalizados"}),E.jsx("span",{className:"meta-pill",children:"Python + Flask + React"})]})]}),E.jsxs("div",{className:"workspace-grid",children:[E.jsxs("aside",{className:"sidebar",children:[E.jsxs("div",{className:"sidebar-section",children:[E.jsxs("h3",{children:[E.jsx(pb,{size:16})," Escenario de Planta"]}),E.jsx("label",{className:"field-label",children:"Escenario activo"}),E.jsx("select",{className:"input-control",value:i,onChange:F=>s(F.target.value),children:o.map(F=>E.jsx("option",{value:F.id,children:F.name},F.id))}),K&&E.jsx("p",{className:"scenario-hint",children:K.description})]}),E.jsxs("div",{className:"sidebar-section",children:[E.jsx("h3",{children:"Pesos de la Función de Aptitud"}),[{key:"flow",label:"Costo de flujo (min)",color:"#3b82f6"},{key:"closeness",label:"Cercanía SLP (max)",color:"#10b981"},{key:"conflicts",label:"Ausencia conflictos (min)",color:"#8b5cf6"},{key:"evacuation",label:"Dist. evacuación (min)",color:"#f59e0b"}].map(F=>E.jsxs("div",{className:"slider-group",children:[E.jsxs("div",{className:"slider-label-row",children:[E.jsx("span",{children:F.label}),E.jsx("strong",{style:{color:F.color},children:it(v[F.key])})]}),E.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:v[F.key],onChange:mt=>b({...v,[F.key]:parseFloat(mt.target.value)})})]},F.key))]}),E.jsxs("div",{className:"sidebar-section",children:[E.jsx("h3",{children:"Parámetros del Algoritmo Genético"}),E.jsxs("div",{className:"two-col-inputs",children:[E.jsxs("div",{children:[E.jsx("label",{className:"field-label",children:"Población"}),E.jsx("input",{type:"number",min:"10",max:"400",className:"input-control",value:T.pop_size,onChange:F=>w({...T,pop_size:Number(F.target.value)||20})})]}),E.jsxs("div",{children:[E.jsx("label",{className:"field-label",children:"Generaciones"}),E.jsx("input",{type:"number",min:"5",max:"600",className:"input-control",value:T.generations,onChange:F=>w({...T,generations:Number(F.target.value)||10})})]}),E.jsxs("div",{children:[E.jsx("label",{className:"field-label",children:"Prob. Cruza (p_c)"}),E.jsx("input",{type:"number",min:"0",max:"1",step:"0.05",className:"input-control",value:T.crossover_prob,onChange:F=>w({...T,crossover_prob:parseFloat(F.target.value)||0})})]}),E.jsxs("div",{children:[E.jsx("label",{className:"field-label",children:"Prob. Mutación (p_m)"}),E.jsx("input",{type:"number",min:"0",max:"1",step:"0.05",className:"input-control",value:T.mutation_prob,onChange:F=>w({...T,mutation_prob:parseFloat(F.target.value)||0})})]}),E.jsxs("div",{children:[E.jsx("label",{className:"field-label",children:"Elitismo (0-0.5)"}),E.jsx("input",{type:"number",min:"0.01",max:"0.5",step:"0.01",className:"input-control",value:T.elitism_pct,onChange:F=>w({...T,elitism_pct:parseFloat(F.target.value)||.05})})]}),E.jsxs("div",{children:[E.jsx("label",{className:"field-label",children:"Semilla aleatoria"}),E.jsx("input",{type:"number",className:"input-control",value:T.seed,onChange:F=>w({...T,seed:Number(F.target.value)||1})})]})]}),E.jsxs("div",{style:{marginTop:"0.65rem"},children:[E.jsx("label",{className:"field-label",children:"Núm. semillas (benchmark comparativo)"}),E.jsx("input",{type:"number",min:"2",max:"15",className:"input-control",value:y,onChange:F=>S(Number(F.target.value)||5)})]})]}),E.jsxs("div",{className:"actions-stack",children:[E.jsxs("button",{type:"button",className:"btn-primary",disabled:!!D,onClick:Y,children:[E.jsx(yp,{size:16}),D==="optimize"?"Evolucionando población...":"Ejecutar Algoritmo Genético"]}),E.jsxs("button",{type:"button",className:"btn-secondary",disabled:!!D,onClick:q,children:[E.jsx(Gh,{size:16}),D==="compare"?`Comparando ${y} semillas...`:"Comparar vs. Aleatoria y Manual"]}),E.jsxs("button",{type:"button",className:"btn-accent",disabled:!!D,onClick:dt,children:[E.jsx(Vh,{size:16}),D==="validate"?"Evaluando 20.3M estados...":"Validar Óptimo Global (3×3)"]})]})]}),E.jsxs("main",{className:"main-area",children:[H&&E.jsx("div",{className:"error-banner",children:H}),E.jsxs("nav",{className:"tabs-bar",children:[E.jsxs("button",{type:"button",className:l==="plans"?"tab-btn active":"tab-btn",onClick:()=>u("plans"),children:[E.jsx(kv,{size:16})," Top-3 Distribuciones y Planos"]}),E.jsxs("button",{type:"button",className:l==="evolution"?"tab-btn active":"tab-btn",onClick:()=>u("evolution"),children:[E.jsx(Xv,{size:16})," Evolución de la Aptitud"]}),E.jsxs("button",{type:"button",className:l==="benchmark"?"tab-btn active":"tab-btn",onClick:()=>u("benchmark"),children:[E.jsx(Gh,{size:16})," Comparativa Multi-Semilla"]}),E.jsxs("button",{type:"button",className:l==="validation"?"tab-btn active":"tab-btn",onClick:()=>u("validation"),children:[E.jsx(Vh,{size:16})," Validación Fuerza Bruta (3×3)"]}),E.jsxs("button",{type:"button",className:l==="kb"?"tab-btn active":"tab-btn",onClick:()=>u("kb"),children:[E.jsx(ab,{size:16})," Base de Conocimiento"]})]}),N&&(l==="plans"||l==="evolution")&&E.jsxs("div",{className:"kpi-row",children:[E.jsxs("div",{className:"kpi-card",children:[E.jsx(JE,{size:18,className:"kpi-icon blue"}),E.jsxs("div",{children:[E.jsx("span",{children:"Mejor Aptitud Alcanzada"}),E.jsxs("strong",{children:[(N.metrics.best_fitness*100).toFixed(2),"%"]})]})]}),E.jsxs("div",{className:"kpi-card",children:[E.jsx(Xv,{size:18,className:"kpi-icon green"}),E.jsxs("div",{children:[E.jsx("span",{children:"Generación de Convergencia"}),E.jsxs("strong",{children:["Gen ",N.metrics.convergence_generation," / ",N.config.generations]})]})]}),E.jsxs("div",{className:"kpi-card",children:[E.jsx(nb,{size:18,className:"kpi-icon purple"}),E.jsxs("div",{children:[E.jsx("span",{children:"Evaluaciones Realizadas"}),E.jsx("strong",{children:N.metrics.total_evaluations.toLocaleString()})]})]}),E.jsxs("div",{className:"kpi-card",children:[E.jsx(tb,{size:18,className:"kpi-icon amber"}),E.jsxs("div",{children:[E.jsx("span",{children:"Tiempo de Cómputo"}),E.jsxs("strong",{children:[N.metrics.elapsed_ms," ms"]})]})]})]}),l==="plans"&&N&&nt&&E.jsxs("div",{className:"stack-lg",children:[E.jsxs("div",{className:"view-mode-bar",children:[E.jsxs("div",{className:"view-mode-info",children:[E.jsx("strong",{children:"Visualización de los 3 mejores candidatos"}),E.jsx("span",{children:d==="3d"?"Modo 3D por etapas: 1) Plano base con ventanas y accesos → 2) Áreas (Cubitos o Figuritas 3D)":"Modo 2D minimalista: cuadrícula ortogonal clásica"})]}),E.jsxs("div",{className:"view-mode-controls",children:[d==="3d"&&E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"segmented-toggle",children:[E.jsx("button",{type:"button",className:m==="cubes"?"seg-btn active":"seg-btn",onClick:()=>p("cubes"),children:"Cubitos"}),E.jsx("button",{type:"button",className:m==="props"?"seg-btn active":"seg-btn",onClick:()=>p("props"),children:"Figuritas 3D"})]}),E.jsxs("button",{type:"button",className:"btn-replay-all",onClick:()=>_(F=>F+1),children:[E.jsx(yp,{size:14})," Reproducir secuencia"]})]}),E.jsxs("div",{className:"segmented-toggle",children:[E.jsxs("button",{type:"button",className:d==="2d"?"seg-btn active":"seg-btn",onClick:()=>h("2d"),children:[E.jsx(kv,{size:14})," Vista 2D"]}),E.jsxs("button",{type:"button",className:d==="3d"?"seg-btn active":"seg-btn",onClick:()=>h("3d"),children:[E.jsx(ZE,{size:14})," Vista 3D"]})]})]})]}),E.jsx("div",{className:"plans-grid-3",children:N.top_3.map((F,mt)=>{const It=["#2563eb","#0d9488","#7c3aed"];return E.jsx(vo,{title:`Individuo #${F.rank}`,subtitle:`Planta ${nt.rows}×${nt.cols} (${nt.num_areas} áreas + ${nt.num_corridors} pasillos)`,badgeText:`Top ${F.rank}`,scenario:nt,individual:F.individual,evaluation:F.evaluation,highlightColor:It[mt]||"#2563eb",viewMode:d,detail3d:m,replayTrigger:x},F.rank)})}),E.jsxs("div",{className:"card-panel",children:[E.jsx("h4",{children:"Tabla Comparativa de los 3 Mejores Individuos Distintos vs. Distribución Manual"}),E.jsx("div",{className:"table-scroll",children:E.jsxs("table",{className:"data-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:" Solución"}),E.jsx("th",{children:"Aptitud Global"}),E.jsx("th",{children:"Costo de Flujo (min)"}),E.jsx("th",{children:"Cercanía SLP (max)"}),E.jsx("th",{children:"Conflictos (núm / pen.)"}),E.jsx("th",{children:"Dist. Evacuación (min)"}),E.jsx("th",{children:"VD2: (Entrada, Salida)"}),E.jsx("th",{children:"VD3: Celdas Pasillo"}),E.jsx("th",{children:"VD1: Permutación de Áreas"})]})}),E.jsxs("tbody",{children:[N.top_3.map(F=>E.jsxs("tr",{children:[E.jsx("td",{children:E.jsxs("strong",{children:["Top #",F.rank," (AG)"]})}),E.jsx("td",{children:E.jsxs("strong",{children:[F.evaluation.fitness_pct,"%"]})}),E.jsx("td",{children:F.evaluation.flow_cost}),E.jsx("td",{children:F.evaluation.closeness_score}),E.jsxs("td",{children:[F.evaluation.conflict_count," (",F.evaluation.conflict_score,")"]}),E.jsx("td",{children:F.evaluation.evacuation_dist}),E.jsx("td",{children:E.jsxs("code",{children:["(#",F.individual.access_pair[0],", #",F.individual.access_pair[1],")"]})}),E.jsx("td",{children:E.jsxs("code",{children:["[",F.individual.corridor_cells.join(", "),"]"]})}),E.jsx("td",{className:"perm-cell",children:F.individual.area_perm_codes.join(" → ")})]},F.rank)),N.manual_reference&&E.jsxs("tr",{className:"manual-row",children:[E.jsx("td",{children:E.jsx("em",{children:"Referencia Manual"})}),E.jsx("td",{children:E.jsxs("strong",{children:[N.manual_reference.evaluation.fitness_pct,"%"]})}),E.jsx("td",{children:N.manual_reference.evaluation.flow_cost}),E.jsx("td",{children:N.manual_reference.evaluation.closeness_score}),E.jsxs("td",{children:[N.manual_reference.evaluation.conflict_count," (",N.manual_reference.evaluation.conflict_score,")"]}),E.jsx("td",{children:N.manual_reference.evaluation.evacuation_dist}),E.jsx("td",{children:E.jsxs("code",{children:["(#",N.manual_reference.individual.access_pair[0],", #",N.manual_reference.individual.access_pair[1],")"]})}),E.jsx("td",{children:E.jsxs("code",{children:["[",N.manual_reference.individual.corridor_cells.join(", "),"]"]})}),E.jsx("td",{className:"perm-cell",children:N.manual_reference.individual.area_perm_codes.join(" → ")})]})]})]})})]}),N.viability_spectrum&&N.viability_spectrum.length===3&&E.jsxs("div",{className:"stack-lg",children:[E.jsx("div",{className:"view-mode-bar",children:E.jsxs("div",{className:"view-mode-info",children:[E.jsx("strong",{children:"Comparativa de Viabilidad: Mejor vs. Intermedio vs. Peor Evaluado"}),E.jsx("span",{children:"Contraste del espectro completo de soluciones evaluadas durante la ejecución para validar la mejora evolutiva."})]})}),E.jsx("div",{className:"plans-grid-3",children:N.viability_spectrum.map(F=>{const mt={best:{color:"#16a34a",badge:"Mejor",sub:"Máxima aptitud encontrada"},median:{color:"#d97706",badge:"Intermedio",sub:"Solución cercana al punto medio"},worst:{color:"#dc2626",badge:"Peor",sub:"Peor distribución evaluada en la corrida"}}[F.tier]||{color:"#2563eb",badge:F.label,sub:""};return E.jsx(vo,{title:F.label,subtitle:mt.sub,badgeText:mt.badge,scenario:nt,individual:F.individual,evaluation:F.evaluation,highlightColor:mt.color,viewMode:d,detail3d:m,replayTrigger:x},F.tier)})})]})]}),l==="evolution"&&N&&E.jsxs("div",{className:"stack-lg",children:[E.jsx(tS,{history:N.history,convergenceGeneration:N.metrics.convergence_generation,referenceLineValue:N.manual_reference?N.manual_reference.evaluation.fitness:null,referenceLineLabel:"Distribución Manual",referenceColor:"#64748b"}),E.jsxs("div",{className:"card-panel",children:[E.jsxs("h4",{children:["Progreso de los 4 Criterios entre Generación Inicial (Gen 0) y Final (Gen ",N.config.generations,")"]}),E.jsx("div",{className:"table-scroll",children:E.jsxs("table",{className:"data-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"Etapa"}),E.jsx("th",{children:"Mejor Aptitud"}),E.jsx("th",{children:"Aptitud Promedio"}),E.jsx("th",{children:"Costo de Flujo (mejor)"}),E.jsx("th",{children:"Cercanía SLP (mejor)"}),E.jsx("th",{children:"Penalización Conflictos"}),E.jsx("th",{children:"Distancia Evacuación"})]})}),E.jsx("tbody",{children:[N.history[0],N.history[N.history.length-1]].map((F,mt)=>E.jsxs("tr",{children:[E.jsx("td",{children:E.jsx("strong",{children:mt===0?"Generación 0 (Inicial)":`Generación ${F.generation} (Final)`})}),E.jsxs("td",{children:[(F.best_fitness*100).toFixed(2),"%"]}),E.jsxs("td",{children:[(F.avg_fitness*100).toFixed(2),"%"]}),E.jsx("td",{children:F.best_flow_cost}),E.jsx("td",{children:F.best_closeness_score}),E.jsx("td",{children:F.best_conflict_score}),E.jsx("td",{children:F.best_evacuation_dist})]},mt))})]})})]}),N.viability_spectrum&&N.viability_spectrum.length===3&&E.jsxs("div",{className:"stack-lg",children:[E.jsx("div",{className:"view-mode-bar",children:E.jsxs("div",{className:"view-mode-info",children:[E.jsx("strong",{children:"Comparativa de Viabilidad: Mejor vs. Intermedio vs. Peor Evaluado"}),E.jsx("span",{children:"Contraste del espectro completo de soluciones evaluadas durante la ejecución para validar la mejora evolutiva."})]})}),E.jsx("div",{className:"plans-grid-3",children:N.viability_spectrum.map(F=>{const mt={best:{color:"#16a34a",badge:"Mejor",sub:"Máxima aptitud encontrada"},median:{color:"#d97706",badge:"Intermedio",sub:"Solución cercana al punto medio"},worst:{color:"#dc2626",badge:"Peor",sub:"Peor distribución evaluada en la corrida"}}[F.tier]||{color:"#2563eb",badge:F.label,sub:""};return E.jsx(vo,{title:F.label,subtitle:mt.sub,badgeText:mt.badge,scenario:nt,individual:F.individual,evaluation:F.evaluation,highlightColor:mt.color,viewMode:d,detail3d:m,replayTrigger:x},F.tier)})})]})]}),l==="benchmark"&&E.jsx("div",{children:U?E.jsx(uC,{benchmark:U,scenario:o.find(F=>F.id===U.scenario_id)||K}):E.jsxs("div",{className:"empty-state-card",children:[E.jsx("h4",{children:"Comparación contra Búsqueda Aleatoria y Distribución Manual"}),E.jsxs("p",{children:["Haz clic en ",E.jsx("strong",{children:'"Comparar vs. Aleatoria y Manual"'})," en el panel izquierdo para ejecutar ",y," semillas independientes con el mismo número exacto de evaluaciones."]}),E.jsxs("button",{type:"button",className:"btn-secondary",onClick:q,children:[E.jsx(Gh,{size:16})," Ejecutar Comparación Multi-Semilla Ahora"]})]})}),l==="validation"&&E.jsx("div",{children:O?E.jsxs("div",{className:"stack-lg",children:[E.jsxs("div",{className:"validation-banner",children:[E.jsxs("div",{children:[E.jsx("h4",{children:O.reached_global_optimum?`¡Óptimo Global Exacto Alcanzado en la Generación ${O.optimum_reached_generation}!`:`Brecha frente al óptimo global: ${O.optimality_gap_pct}%`}),E.jsxs("p",{children:["Fuerza bruta evaluó"," ",E.jsx("strong",{children:O.brute_force.total_combinations_evaluated.toLocaleString()})," ","combinaciones totales en"," ",E.jsxs("strong",{children:[O.brute_force.elapsed_ms," ms"]})," ",O.brute_force.from_cache?"(en caché)":"(cálculo completo)",". El AG evaluó solo"," ",E.jsx("strong",{children:O.ga_run.metrics.total_evaluations.toLocaleString()})," ","individuos (",(O.ga_run.metrics.total_evaluations/O.brute_force.total_combinations_evaluated*100).toFixed(3),"% del espacio total) en"," ",E.jsxs("strong",{children:[O.ga_run.metrics.elapsed_ms," ms"]}),"."]})]}),E.jsxs("div",{className:"gap-pill",children:["Gap: ",E.jsxs("strong",{children:[O.optimality_gap_pct,"%"]})]})]}),E.jsx(tS,{history:O.ga_run.history,convergenceGeneration:O.optimum_reached_generation??O.ga_run.metrics.convergence_generation,referenceLineValue:O.brute_force.optimal_evaluation.fitness,referenceLineLabel:"Óptimo Global Exacto (Fuerza Bruta)",referenceColor:"#dc2626"}),ct&&E.jsxs("div",{className:"plans-grid-2",children:[E.jsx(vo,{title:"Óptimo Global Exacto (Fuerza Bruta)",subtitle:"Máximo matemático verificado sobre los 20,321,280 estados",badgeText:"Óptimo Global",scenario:ct,individual:O.brute_force.optimal_individual,evaluation:O.brute_force.optimal_evaluation,highlightColor:"#dc2626"}),E.jsx(vo,{title:"Mejor Solución Encontrada por el AG",subtitle:`Tiempo AG: ${O.ga_run.metrics.elapsed_ms} ms (${O.ga_run.metrics.total_evaluations.toLocaleString()} evaluaciones)`,badgeText:"Mejor AG",scenario:ct,individual:O.ga_run.top_3[0].individual,evaluation:O.ga_run.top_3[0].evaluation,highlightColor:"#2563eb"})]})]}):E.jsxs("div",{className:"empty-state-card",children:[E.jsx("h4",{children:"Validación con Óptimo Global Conocido por Fuerza Bruta (Planta 3×3: 8 áreas + 1 pasillo)"}),E.jsxs("p",{children:["Evalúa de forma exacta las ",E.jsx("strong",{children:"20,321,280 combinaciones"})," (9! permutaciones de áreas/pasillo × 56 pares perimetrales de entrada/salida) y verifica en qué generación nuestro Algoritmo Genético alcanza el óptimo global exacto."]}),E.jsxs("button",{type:"button",className:"btn-accent",onClick:dt,children:[E.jsx(Vh,{size:16})," Ejecutar Validación por Fuerza Bruta"]})]})}),l==="kb"&&E.jsx(fC,{scenario:K})]})]})]})}XE.createRoot(document.getElementById("root")).render(E.jsx(zE.StrictMode,{children:E.jsx(dC,{})}));
