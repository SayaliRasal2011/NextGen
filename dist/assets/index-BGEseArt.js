const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./QuotationPage-CvFjdQ7O.js","./api-C9yjoedV.js","./index-wVMPoMZe.js","./download-CPlgAkBg.js","./receipt-CPWHZzR0.js","./search-BRgZUFkb.js","./eye-DXU54i0D.js","./map-pin-EauzEEuS.js","./BillingPage-BXMsavnb.js","./indian-rupee-DkfHpbma.js","./LaborPage-zVHPOUV3.js","./wallet-BpGD9mFJ.js","./file-image-Qky-4R2q.js","./ProjectHandlingPage-D0OdKBMA.js","./ReportPage-BYkBdwsi.js","./save-DmwZK10f.js","./ReportPage-CjiUUs_y.css","./PaymentReceiptPage-DXBxFw_Q.js"])))=>i.map(i=>d[i]);
(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const P of document.querySelectorAll('link[rel="modulepreload"]'))y(P);new MutationObserver(P=>{for(const C of P)if(C.type==="childList")for(const F of C.addedNodes)F.tagName==="LINK"&&F.rel==="modulepreload"&&y(F)}).observe(document,{childList:!0,subtree:!0});function u(P){const C={};return P.integrity&&(C.integrity=P.integrity),P.referrerPolicy&&(C.referrerPolicy=P.referrerPolicy),P.crossOrigin==="use-credentials"?C.credentials="include":P.crossOrigin==="anonymous"?C.credentials="omit":C.credentials="same-origin",C}function y(P){if(P.ep)return;P.ep=!0;const C=u(P);fetch(P.href,C)}})();var wp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function oc(g){return g&&g.__esModule&&Object.prototype.hasOwnProperty.call(g,"default")?g.default:g}var Mi={exports:{}},Er={},Ai={exports:{}},q={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uu;function xf(){if(Uu)return q;Uu=1;var g=Symbol.for("react.element"),d=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),F=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),K=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),O=Symbol.iterator;function T(f){return f===null||typeof f!="object"?null:(f=O&&f[O]||f["@@iterator"],typeof f=="function"?f:null)}var oe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},I=Object.assign,U={};function B(f,x,Q){this.props=f,this.context=x,this.refs=U,this.updater=Q||oe}B.prototype.isReactComponent={},B.prototype.setState=function(f,x){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,x,"setState")},B.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function ke(){}ke.prototype=B.prototype;function ve(f,x,Q){this.props=f,this.context=x,this.refs=U,this.updater=Q||oe}var Re=ve.prototype=new ke;Re.constructor=ve,I(Re,B.prototype),Re.isPureReactComponent=!0;var ye=Array.isArray,Oe=Object.prototype.hasOwnProperty,Ce={current:null},Se={key:!0,ref:!0,__self:!0,__source:!0};function ee(f,x,Q){var G,X={},Z=null,le=null;if(x!=null)for(G in x.ref!==void 0&&(le=x.ref),x.key!==void 0&&(Z=""+x.key),x)Oe.call(x,G)&&!Se.hasOwnProperty(G)&&(X[G]=x[G]);var te=arguments.length-2;if(te===1)X.children=Q;else if(1<te){for(var ue=Array(te),Je=0;Je<te;Je++)ue[Je]=arguments[Je+2];X.children=ue}if(f&&f.defaultProps)for(G in te=f.defaultProps,te)X[G]===void 0&&(X[G]=te[G]);return{$$typeof:g,type:f,key:Z,ref:le,props:X,_owner:Ce.current}}function me(f,x){return{$$typeof:g,type:f.type,key:x,ref:f.ref,props:f.props,_owner:f._owner}}function Pe(f){return typeof f=="object"&&f!==null&&f.$$typeof===g}function Ie(f){var x={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(Q){return x[Q]})}var Ne=/\/+/g;function re(f,x){return typeof f=="object"&&f!==null&&f.key!=null?Ie(""+f.key):x.toString(36)}function Fe(f,x,Q,G,X){var Z=typeof f;(Z==="undefined"||Z==="boolean")&&(f=null);var le=!1;if(f===null)le=!0;else switch(Z){case"string":case"number":le=!0;break;case"object":switch(f.$$typeof){case g:case d:le=!0}}if(le)return le=f,X=X(le),f=G===""?"."+re(le,0):G,ye(X)?(Q="",f!=null&&(Q=f.replace(Ne,"$&/")+"/"),Fe(X,x,Q,"",function(Je){return Je})):X!=null&&(Pe(X)&&(X=me(X,Q+(!X.key||le&&le.key===X.key?"":(""+X.key).replace(Ne,"$&/")+"/")+f)),x.push(X)),1;if(le=0,G=G===""?".":G+":",ye(f))for(var te=0;te<f.length;te++){Z=f[te];var ue=G+re(Z,te);le+=Fe(Z,x,Q,ue,X)}else if(ue=T(f),typeof ue=="function")for(f=ue.call(f),te=0;!(Z=f.next()).done;)Z=Z.value,ue=G+re(Z,te++),le+=Fe(Z,x,Q,ue,X);else if(Z==="object")throw x=String(f),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.");return le}function He(f,x,Q){if(f==null)return f;var G=[],X=0;return Fe(f,G,"","",function(Z){return x.call(Q,Z,X++)}),G}function Qe(f){if(f._status===-1){var x=f._result;x=x(),x.then(function(Q){(f._status===0||f._status===-1)&&(f._status=1,f._result=Q)},function(Q){(f._status===0||f._status===-1)&&(f._status=2,f._result=Q)}),f._status===-1&&(f._status=0,f._result=x)}if(f._status===1)return f._result.default;throw f._result}var he={current:null},N={transition:null},H={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:N,ReactCurrentOwner:Ce};function _(){throw Error("act(...) is not supported in production builds of React.")}return q.Children={map:He,forEach:function(f,x,Q){He(f,function(){x.apply(this,arguments)},Q)},count:function(f){var x=0;return He(f,function(){x++}),x},toArray:function(f){return He(f,function(x){return x})||[]},only:function(f){if(!Pe(f))throw Error("React.Children.only expected to receive a single React element child.");return f}},q.Component=B,q.Fragment=u,q.Profiler=P,q.PureComponent=ve,q.StrictMode=y,q.Suspense=A,q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H,q.act=_,q.cloneElement=function(f,x,Q){if(f==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+f+".");var G=I({},f.props),X=f.key,Z=f.ref,le=f._owner;if(x!=null){if(x.ref!==void 0&&(Z=x.ref,le=Ce.current),x.key!==void 0&&(X=""+x.key),f.type&&f.type.defaultProps)var te=f.type.defaultProps;for(ue in x)Oe.call(x,ue)&&!Se.hasOwnProperty(ue)&&(G[ue]=x[ue]===void 0&&te!==void 0?te[ue]:x[ue])}var ue=arguments.length-2;if(ue===1)G.children=Q;else if(1<ue){te=Array(ue);for(var Je=0;Je<ue;Je++)te[Je]=arguments[Je+2];G.children=te}return{$$typeof:g,type:f.type,key:X,ref:Z,props:G,_owner:le}},q.createContext=function(f){return f={$$typeof:F,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},f.Provider={$$typeof:C,_context:f},f.Consumer=f},q.createElement=ee,q.createFactory=function(f){var x=ee.bind(null,f);return x.type=f,x},q.createRef=function(){return{current:null}},q.forwardRef=function(f){return{$$typeof:z,render:f}},q.isValidElement=Pe,q.lazy=function(f){return{$$typeof:V,_payload:{_status:-1,_result:f},_init:Qe}},q.memo=function(f,x){return{$$typeof:K,type:f,compare:x===void 0?null:x}},q.startTransition=function(f){var x=N.transition;N.transition={};try{f()}finally{N.transition=x}},q.unstable_act=_,q.useCallback=function(f,x){return he.current.useCallback(f,x)},q.useContext=function(f){return he.current.useContext(f)},q.useDebugValue=function(){},q.useDeferredValue=function(f){return he.current.useDeferredValue(f)},q.useEffect=function(f,x){return he.current.useEffect(f,x)},q.useId=function(){return he.current.useId()},q.useImperativeHandle=function(f,x,Q){return he.current.useImperativeHandle(f,x,Q)},q.useInsertionEffect=function(f,x){return he.current.useInsertionEffect(f,x)},q.useLayoutEffect=function(f,x){return he.current.useLayoutEffect(f,x)},q.useMemo=function(f,x){return he.current.useMemo(f,x)},q.useReducer=function(f,x,Q){return he.current.useReducer(f,x,Q)},q.useRef=function(f){return he.current.useRef(f)},q.useState=function(f){return he.current.useState(f)},q.useSyncExternalStore=function(f,x,Q){return he.current.useSyncExternalStore(f,x,Q)},q.useTransition=function(){return he.current.useTransition()},q.version="18.3.1",q}var Bu;function Hi(){return Bu||(Bu=1,Ai.exports=xf()),Ai.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wu;function kf(){if(Wu)return Er;Wu=1;var g=Hi(),d=Symbol.for("react.element"),u=Symbol.for("react.fragment"),y=Object.prototype.hasOwnProperty,P=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,C={key:!0,ref:!0,__self:!0,__source:!0};function F(z,A,K){var V,O={},T=null,oe=null;K!==void 0&&(T=""+K),A.key!==void 0&&(T=""+A.key),A.ref!==void 0&&(oe=A.ref);for(V in A)y.call(A,V)&&!C.hasOwnProperty(V)&&(O[V]=A[V]);if(z&&z.defaultProps)for(V in A=z.defaultProps,A)O[V]===void 0&&(O[V]=A[V]);return{$$typeof:d,type:z,key:T,ref:oe,props:O,_owner:P.current}}return Er.Fragment=u,Er.jsx=F,Er.jsxs=F,Er}var bu;function Sf(){return bu||(bu=1,Mi.exports=kf()),Mi.exports}var h=Sf(),de=Hi();const Pf=oc(de);var Oo={},Oi={exports:{}},Ze={},Ii={exports:{}},Fi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hu;function Ef(){return Hu||(Hu=1,(function(g){function d(N,H){var _=N.length;N.push(H);e:for(;0<_;){var f=_-1>>>1,x=N[f];if(0<P(x,H))N[f]=H,N[_]=x,_=f;else break e}}function u(N){return N.length===0?null:N[0]}function y(N){if(N.length===0)return null;var H=N[0],_=N.pop();if(_!==H){N[0]=_;e:for(var f=0,x=N.length,Q=x>>>1;f<Q;){var G=2*(f+1)-1,X=N[G],Z=G+1,le=N[Z];if(0>P(X,_))Z<x&&0>P(le,X)?(N[f]=le,N[Z]=_,f=Z):(N[f]=X,N[G]=_,f=G);else if(Z<x&&0>P(le,_))N[f]=le,N[Z]=_,f=Z;else break e}}return H}function P(N,H){var _=N.sortIndex-H.sortIndex;return _!==0?_:N.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var C=performance;g.unstable_now=function(){return C.now()}}else{var F=Date,z=F.now();g.unstable_now=function(){return F.now()-z}}var A=[],K=[],V=1,O=null,T=3,oe=!1,I=!1,U=!1,B=typeof setTimeout=="function"?setTimeout:null,ke=typeof clearTimeout=="function"?clearTimeout:null,ve=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Re(N){for(var H=u(K);H!==null;){if(H.callback===null)y(K);else if(H.startTime<=N)y(K),H.sortIndex=H.expirationTime,d(A,H);else break;H=u(K)}}function ye(N){if(U=!1,Re(N),!I)if(u(A)!==null)I=!0,Qe(Oe);else{var H=u(K);H!==null&&he(ye,H.startTime-N)}}function Oe(N,H){I=!1,U&&(U=!1,ke(ee),ee=-1),oe=!0;var _=T;try{for(Re(H),O=u(A);O!==null&&(!(O.expirationTime>H)||N&&!Ie());){var f=O.callback;if(typeof f=="function"){O.callback=null,T=O.priorityLevel;var x=f(O.expirationTime<=H);H=g.unstable_now(),typeof x=="function"?O.callback=x:O===u(A)&&y(A),Re(H)}else y(A);O=u(A)}if(O!==null)var Q=!0;else{var G=u(K);G!==null&&he(ye,G.startTime-H),Q=!1}return Q}finally{O=null,T=_,oe=!1}}var Ce=!1,Se=null,ee=-1,me=5,Pe=-1;function Ie(){return!(g.unstable_now()-Pe<me)}function Ne(){if(Se!==null){var N=g.unstable_now();Pe=N;var H=!0;try{H=Se(!0,N)}finally{H?re():(Ce=!1,Se=null)}}else Ce=!1}var re;if(typeof ve=="function")re=function(){ve(Ne)};else if(typeof MessageChannel<"u"){var Fe=new MessageChannel,He=Fe.port2;Fe.port1.onmessage=Ne,re=function(){He.postMessage(null)}}else re=function(){B(Ne,0)};function Qe(N){Se=N,Ce||(Ce=!0,re())}function he(N,H){ee=B(function(){N(g.unstable_now())},H)}g.unstable_IdlePriority=5,g.unstable_ImmediatePriority=1,g.unstable_LowPriority=4,g.unstable_NormalPriority=3,g.unstable_Profiling=null,g.unstable_UserBlockingPriority=2,g.unstable_cancelCallback=function(N){N.callback=null},g.unstable_continueExecution=function(){I||oe||(I=!0,Qe(Oe))},g.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):me=0<N?Math.floor(1e3/N):5},g.unstable_getCurrentPriorityLevel=function(){return T},g.unstable_getFirstCallbackNode=function(){return u(A)},g.unstable_next=function(N){switch(T){case 1:case 2:case 3:var H=3;break;default:H=T}var _=T;T=H;try{return N()}finally{T=_}},g.unstable_pauseExecution=function(){},g.unstable_requestPaint=function(){},g.unstable_runWithPriority=function(N,H){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var _=T;T=N;try{return H()}finally{T=_}},g.unstable_scheduleCallback=function(N,H,_){var f=g.unstable_now();switch(typeof _=="object"&&_!==null?(_=_.delay,_=typeof _=="number"&&0<_?f+_:f):_=f,N){case 1:var x=-1;break;case 2:x=250;break;case 5:x=1073741823;break;case 4:x=1e4;break;default:x=5e3}return x=_+x,N={id:V++,callback:H,priorityLevel:N,startTime:_,expirationTime:x,sortIndex:-1},_>f?(N.sortIndex=_,d(K,N),u(A)===null&&N===u(K)&&(U?(ke(ee),ee=-1):U=!0,he(ye,_-f))):(N.sortIndex=x,d(A,N),I||oe||(I=!0,Qe(Oe))),N},g.unstable_shouldYield=Ie,g.unstable_wrapCallback=function(N){var H=T;return function(){var _=T;T=H;try{return N.apply(this,arguments)}finally{T=_}}}})(Fi)),Fi}var $u;function Cf(){return $u||($u=1,Ii.exports=Ef()),Ii.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vu;function Nf(){if(Vu)return Ze;Vu=1;var g=Hi(),d=Cf();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var y=new Set,P={};function C(e,t){F(e,t),F(e+"Capture",t)}function F(e,t){for(P[e]=t,e=0;e<t.length;e++)y.add(t[e])}var z=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),A=Object.prototype.hasOwnProperty,K=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,V={},O={};function T(e){return A.call(O,e)?!0:A.call(V,e)?!1:K.test(e)?O[e]=!0:(V[e]=!0,!1)}function oe(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function I(e,t,n,r){if(t===null||typeof t>"u"||oe(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function U(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var B={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){B[e]=new U(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];B[t]=new U(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){B[e]=new U(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){B[e]=new U(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){B[e]=new U(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){B[e]=new U(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){B[e]=new U(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){B[e]=new U(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){B[e]=new U(e,5,!1,e.toLowerCase(),null,!1,!1)});var ke=/[\-:]([a-z])/g;function ve(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ke,ve);B[t]=new U(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ke,ve);B[t]=new U(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ke,ve);B[t]=new U(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){B[e]=new U(e,1,!1,e.toLowerCase(),null,!1,!1)}),B.xlinkHref=new U("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){B[e]=new U(e,1,!1,e.toLowerCase(),null,!0,!0)});function Re(e,t,n,r){var o=B.hasOwnProperty(t)?B[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(I(t,n,o,r)&&(n=null),r||o===null?T(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ye=g.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Oe=Symbol.for("react.element"),Ce=Symbol.for("react.portal"),Se=Symbol.for("react.fragment"),ee=Symbol.for("react.strict_mode"),me=Symbol.for("react.profiler"),Pe=Symbol.for("react.provider"),Ie=Symbol.for("react.context"),Ne=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),Fe=Symbol.for("react.suspense_list"),He=Symbol.for("react.memo"),Qe=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),N=Symbol.iterator;function H(e){return e===null||typeof e!="object"?null:(e=N&&e[N]||e["@@iterator"],typeof e=="function"?e:null)}var _=Object.assign,f;function x(e){if(f===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);f=t&&t[1]||""}return`
`+f+e}var Q=!1;function G(e,t){if(!e||Q)return"";Q=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(v){var r=v}Reflect.construct(e,[],t)}else{try{t.call()}catch(v){r=v}e.call(t.prototype)}else{try{throw Error()}catch(v){r=v}e()}}catch(v){if(v&&r&&typeof v.stack=="string"){for(var o=v.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,a=l.length-1;1<=i&&0<=a&&o[i]!==l[a];)a--;for(;1<=i&&0<=a;i--,a--)if(o[i]!==l[a]){if(i!==1||a!==1)do if(i--,a--,0>a||o[i]!==l[a]){var s=`
`+o[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=a);break}}}finally{Q=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?x(e):""}function X(e){switch(e.tag){case 5:return x(e.type);case 16:return x("Lazy");case 13:return x("Suspense");case 19:return x("SuspenseList");case 0:case 2:case 15:return e=G(e.type,!1),e;case 11:return e=G(e.type.render,!1),e;case 1:return e=G(e.type,!0),e;default:return""}}function Z(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Se:return"Fragment";case Ce:return"Portal";case me:return"Profiler";case ee:return"StrictMode";case re:return"Suspense";case Fe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ie:return(e.displayName||"Context")+".Consumer";case Pe:return(e._context.displayName||"Context")+".Provider";case Ne:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case He:return t=e.displayName||null,t!==null?t:Z(e.type)||"Memo";case Qe:t=e._payload,e=e._init;try{return Z(e(t))}catch{}}return null}function le(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Z(t);case 8:return t===ee?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function te(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ue(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Je(e){var t=ue(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){e._valueTracker||(e._valueTracker=Je(e))}function Vi(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ue(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Nr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Wo(e,t){var n=t.checked;return _({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Qi(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=te(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function qi(e,t){t=t.checked,t!=null&&Re(e,"checked",t,!1)}function bo(e,t){qi(e,t);var n=te(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ho(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ho(e,t.type,te(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Gi(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ho(e,t,n){(t!=="number"||Nr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Un=Array.isArray;function pn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+te(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function $o(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return _({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ki(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(u(92));if(Un(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:te(n)}}function Yi(e,t){var n=te(t.value),r=te(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Xi(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Zi(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Zi(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var jr,Ji=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(jr=jr||document.createElement("div"),jr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=jr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Wn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pc=["Webkit","ms","Moz","O"];Object.keys(Wn).forEach(function(e){Pc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Wn[t]=Wn[e]})});function ea(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Wn.hasOwnProperty(e)&&Wn[e]?(""+t).trim():t+"px"}function ta(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=ea(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Ec=_({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qo(e,t){if(t){if(Ec[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function qo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Go=null;function Ko(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Yo=null,mn=null,hn=null;function na(e){if(e=ur(e)){if(typeof Yo!="function")throw Error(u(280));var t=e.stateNode;t&&(t=Yr(t),Yo(e.stateNode,e.type,t))}}function ra(e){mn?hn?hn.push(e):hn=[e]:mn=e}function oa(){if(mn){var e=mn,t=hn;if(hn=mn=null,na(e),t)for(e=0;e<t.length;e++)na(t[e])}}function la(e,t){return e(t)}function ia(){}var Xo=!1;function aa(e,t,n){if(Xo)return e(t,n);Xo=!0;try{return la(e,t,n)}finally{Xo=!1,(mn!==null||hn!==null)&&(ia(),oa())}}function bn(e,t){var n=e.stateNode;if(n===null)return null;var r=Yr(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var Zo=!1;if(z)try{var Hn={};Object.defineProperty(Hn,"passive",{get:function(){Zo=!0}}),window.addEventListener("test",Hn,Hn),window.removeEventListener("test",Hn,Hn)}catch{Zo=!1}function Cc(e,t,n,r,o,l,i,a,s){var v=Array.prototype.slice.call(arguments,3);try{t.apply(n,v)}catch(k){this.onError(k)}}var $n=!1,Tr=null,Lr=!1,Jo=null,Nc={onError:function(e){$n=!0,Tr=e}};function jc(e,t,n,r,o,l,i,a,s){$n=!1,Tr=null,Cc.apply(Nc,arguments)}function Tc(e,t,n,r,o,l,i,a,s){if(jc.apply(this,arguments),$n){if($n){var v=Tr;$n=!1,Tr=null}else throw Error(u(198));Lr||(Lr=!0,Jo=v)}}function Xt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function sa(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ua(e){if(Xt(e)!==e)throw Error(u(188))}function Lc(e){var t=e.alternate;if(!t){if(t=Xt(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return ua(o),e;if(l===r)return ua(o),t;l=l.sibling}throw Error(u(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,a=o.child;a;){if(a===n){i=!0,n=o,r=l;break}if(a===r){i=!0,r=o,n=l;break}a=a.sibling}if(!i){for(a=l.child;a;){if(a===n){i=!0,n=l,r=o;break}if(a===r){i=!0,r=l,n=o;break}a=a.sibling}if(!i)throw Error(u(189))}}if(n.alternate!==r)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function ca(e){return e=Lc(e),e!==null?da(e):null}function da(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=da(e);if(t!==null)return t;e=e.sibling}return null}var fa=d.unstable_scheduleCallback,pa=d.unstable_cancelCallback,_c=d.unstable_shouldYield,Dc=d.unstable_requestPaint,we=d.unstable_now,Rc=d.unstable_getCurrentPriorityLevel,el=d.unstable_ImmediatePriority,ma=d.unstable_UserBlockingPriority,_r=d.unstable_NormalPriority,zc=d.unstable_LowPriority,ha=d.unstable_IdlePriority,Dr=null,vt=null;function Mc(e){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(Dr,e,void 0,(e.current.flags&128)===128)}catch{}}var ct=Math.clz32?Math.clz32:Ic,Ac=Math.log,Oc=Math.LN2;function Ic(e){return e>>>=0,e===0?32:31-(Ac(e)/Oc|0)|0}var Rr=64,zr=4194304;function Vn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Mr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var a=i&~o;a!==0?r=Vn(a):(l&=i,l!==0&&(r=Vn(l)))}else i=n&~o,i!==0?r=Vn(i):l!==0&&(r=Vn(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ct(t),o=1<<n,r|=e[n],t&=~o;return r}function Fc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-ct(l),a=1<<i,s=o[i];s===-1?((a&n)===0||(a&r)!==0)&&(o[i]=Fc(a,t)):s<=t&&(e.expiredLanes|=a),l&=~a}}function tl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ga(){var e=Rr;return Rr<<=1,(Rr&4194240)===0&&(Rr=64),e}function nl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Qn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ct(t),e[t]=n}function Bc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-ct(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function rl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ct(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var ne=0;function va(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ya,ol,wa,xa,ka,ll=!1,Ar=[],_t=null,Dt=null,Rt=null,qn=new Map,Gn=new Map,zt=[],Wc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sa(e,t){switch(e){case"focusin":case"focusout":_t=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":Rt=null;break;case"pointerover":case"pointerout":qn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gn.delete(t.pointerId)}}function Kn(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=ur(t),t!==null&&ol(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function bc(e,t,n,r,o){switch(t){case"focusin":return _t=Kn(_t,e,t,n,r,o),!0;case"dragenter":return Dt=Kn(Dt,e,t,n,r,o),!0;case"mouseover":return Rt=Kn(Rt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return qn.set(l,Kn(qn.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,Gn.set(l,Kn(Gn.get(l)||null,e,t,n,r,o)),!0}return!1}function Pa(e){var t=Zt(e.target);if(t!==null){var n=Xt(t);if(n!==null){if(t=n.tag,t===13){if(t=sa(n),t!==null){e.blockedOn=t,ka(e.priority,function(){wa(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Or(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=al(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Go=r,n.target.dispatchEvent(r),Go=null}else return t=ur(n),t!==null&&ol(t),e.blockedOn=n,!1;t.shift()}return!0}function Ea(e,t,n){Or(e)&&n.delete(t)}function Hc(){ll=!1,_t!==null&&Or(_t)&&(_t=null),Dt!==null&&Or(Dt)&&(Dt=null),Rt!==null&&Or(Rt)&&(Rt=null),qn.forEach(Ea),Gn.forEach(Ea)}function Yn(e,t){e.blockedOn===t&&(e.blockedOn=null,ll||(ll=!0,d.unstable_scheduleCallback(d.unstable_NormalPriority,Hc)))}function Xn(e){function t(o){return Yn(o,e)}if(0<Ar.length){Yn(Ar[0],e);for(var n=1;n<Ar.length;n++){var r=Ar[n];r.blockedOn===e&&(r.blockedOn=null)}}for(_t!==null&&Yn(_t,e),Dt!==null&&Yn(Dt,e),Rt!==null&&Yn(Rt,e),qn.forEach(t),Gn.forEach(t),n=0;n<zt.length;n++)r=zt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<zt.length&&(n=zt[0],n.blockedOn===null);)Pa(n),n.blockedOn===null&&zt.shift()}var gn=ye.ReactCurrentBatchConfig,Ir=!0;function $c(e,t,n,r){var o=ne,l=gn.transition;gn.transition=null;try{ne=1,il(e,t,n,r)}finally{ne=o,gn.transition=l}}function Vc(e,t,n,r){var o=ne,l=gn.transition;gn.transition=null;try{ne=4,il(e,t,n,r)}finally{ne=o,gn.transition=l}}function il(e,t,n,r){if(Ir){var o=al(e,t,n,r);if(o===null)El(e,t,r,Fr,n),Sa(e,r);else if(bc(o,e,t,n,r))r.stopPropagation();else if(Sa(e,r),t&4&&-1<Wc.indexOf(e)){for(;o!==null;){var l=ur(o);if(l!==null&&ya(l),l=al(e,t,n,r),l===null&&El(e,t,r,Fr,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else El(e,t,r,null,n)}}var Fr=null;function al(e,t,n,r){if(Fr=null,e=Ko(r),e=Zt(e),e!==null)if(t=Xt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=sa(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Fr=e,null}function Ca(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Rc()){case el:return 1;case ma:return 4;case _r:case zc:return 16;case ha:return 536870912;default:return 16}default:return 16}}var Mt=null,sl=null,Ur=null;function Na(){if(Ur)return Ur;var e,t=sl,n=t.length,r,o="value"in Mt?Mt.value:Mt.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return Ur=o.slice(e,1<r?1-r:void 0)}function Br(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wr(){return!0}function ja(){return!1}function et(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(l):l[a]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Wr:ja,this.isPropagationStopped=ja,this}return _(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Wr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Wr)},persist:function(){},isPersistent:Wr}),t}var vn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ul=et(vn),Zn=_({},vn,{view:0,detail:0}),Qc=et(Zn),cl,dl,Jn,br=_({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jn&&(Jn&&e.type==="mousemove"?(cl=e.screenX-Jn.screenX,dl=e.screenY-Jn.screenY):dl=cl=0,Jn=e),cl)},movementY:function(e){return"movementY"in e?e.movementY:dl}}),Ta=et(br),qc=_({},br,{dataTransfer:0}),Gc=et(qc),Kc=_({},Zn,{relatedTarget:0}),fl=et(Kc),Yc=_({},vn,{animationName:0,elapsedTime:0,pseudoElement:0}),Xc=et(Yc),Zc=_({},vn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Jc=et(Zc),ed=_({},vn,{data:0}),La=et(ed),td={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function od(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rd[e])?!!t[e]:!1}function pl(){return od}var ld=_({},Zn,{key:function(e){if(e.key){var t=td[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Br(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pl,charCode:function(e){return e.type==="keypress"?Br(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Br(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),id=et(ld),ad=_({},br,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_a=et(ad),sd=_({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pl}),ud=et(sd),cd=_({},vn,{propertyName:0,elapsedTime:0,pseudoElement:0}),dd=et(cd),fd=_({},br,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),pd=et(fd),md=[9,13,27,32],ml=z&&"CompositionEvent"in window,er=null;z&&"documentMode"in document&&(er=document.documentMode);var hd=z&&"TextEvent"in window&&!er,Da=z&&(!ml||er&&8<er&&11>=er),Ra=" ",za=!1;function Ma(e,t){switch(e){case"keyup":return md.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Aa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yn=!1;function gd(e,t){switch(e){case"compositionend":return Aa(t);case"keypress":return t.which!==32?null:(za=!0,Ra);case"textInput":return e=t.data,e===Ra&&za?null:e;default:return null}}function vd(e,t){if(yn)return e==="compositionend"||!ml&&Ma(e,t)?(e=Na(),Ur=sl=Mt=null,yn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Da&&t.locale!=="ko"?null:t.data;default:return null}}var yd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Oa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!yd[e.type]:t==="textarea"}function Ia(e,t,n,r){ra(r),t=qr(t,"onChange"),0<t.length&&(n=new ul("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var tr=null,nr=null;function wd(e){ts(e,0)}function Hr(e){var t=Pn(e);if(Vi(t))return e}function xd(e,t){if(e==="change")return t}var Fa=!1;if(z){var hl;if(z){var gl="oninput"in document;if(!gl){var Ua=document.createElement("div");Ua.setAttribute("oninput","return;"),gl=typeof Ua.oninput=="function"}hl=gl}else hl=!1;Fa=hl&&(!document.documentMode||9<document.documentMode)}function Ba(){tr&&(tr.detachEvent("onpropertychange",Wa),nr=tr=null)}function Wa(e){if(e.propertyName==="value"&&Hr(nr)){var t=[];Ia(t,nr,e,Ko(e)),aa(wd,t)}}function kd(e,t,n){e==="focusin"?(Ba(),tr=t,nr=n,tr.attachEvent("onpropertychange",Wa)):e==="focusout"&&Ba()}function Sd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Hr(nr)}function Pd(e,t){if(e==="click")return Hr(t)}function Ed(e,t){if(e==="input"||e==="change")return Hr(t)}function Cd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var dt=typeof Object.is=="function"?Object.is:Cd;function rr(e,t){if(dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!A.call(t,o)||!dt(e[o],t[o]))return!1}return!0}function ba(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ha(e,t){var n=ba(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ba(n)}}function $a(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$a(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Va(){for(var e=window,t=Nr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Nr(e.document)}return t}function vl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Nd(e){var t=Va(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&$a(n.ownerDocument.documentElement,n)){if(r!==null&&vl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=Ha(n,l);var i=Ha(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var jd=z&&"documentMode"in document&&11>=document.documentMode,wn=null,yl=null,or=null,wl=!1;function Qa(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wl||wn==null||wn!==Nr(r)||(r=wn,"selectionStart"in r&&vl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),or&&rr(or,r)||(or=r,r=qr(yl,"onSelect"),0<r.length&&(t=new ul("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=wn)))}function $r(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var xn={animationend:$r("Animation","AnimationEnd"),animationiteration:$r("Animation","AnimationIteration"),animationstart:$r("Animation","AnimationStart"),transitionend:$r("Transition","TransitionEnd")},xl={},qa={};z&&(qa=document.createElement("div").style,"AnimationEvent"in window||(delete xn.animationend.animation,delete xn.animationiteration.animation,delete xn.animationstart.animation),"TransitionEvent"in window||delete xn.transitionend.transition);function Vr(e){if(xl[e])return xl[e];if(!xn[e])return e;var t=xn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qa)return xl[e]=t[n];return e}var Ga=Vr("animationend"),Ka=Vr("animationiteration"),Ya=Vr("animationstart"),Xa=Vr("transitionend"),Za=new Map,Ja="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function At(e,t){Za.set(e,t),C(t,[e])}for(var kl=0;kl<Ja.length;kl++){var Sl=Ja[kl],Td=Sl.toLowerCase(),Ld=Sl[0].toUpperCase()+Sl.slice(1);At(Td,"on"+Ld)}At(Ga,"onAnimationEnd"),At(Ka,"onAnimationIteration"),At(Ya,"onAnimationStart"),At("dblclick","onDoubleClick"),At("focusin","onFocus"),At("focusout","onBlur"),At(Xa,"onTransitionEnd"),F("onMouseEnter",["mouseout","mouseover"]),F("onMouseLeave",["mouseout","mouseover"]),F("onPointerEnter",["pointerout","pointerover"]),F("onPointerLeave",["pointerout","pointerover"]),C("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),C("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),C("onBeforeInput",["compositionend","keypress","textInput","paste"]),C("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),C("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),C("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_d=new Set("cancel close invalid load scroll toggle".split(" ").concat(lr));function es(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Tc(r,t,void 0,e),e.currentTarget=null}function ts(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var a=r[i],s=a.instance,v=a.currentTarget;if(a=a.listener,s!==l&&o.isPropagationStopped())break e;es(o,a,v),l=s}else for(i=0;i<r.length;i++){if(a=r[i],s=a.instance,v=a.currentTarget,a=a.listener,s!==l&&o.isPropagationStopped())break e;es(o,a,v),l=s}}}if(Lr)throw e=Jo,Lr=!1,Jo=null,e}function ae(e,t){var n=t[_l];n===void 0&&(n=t[_l]=new Set);var r=e+"__bubble";n.has(r)||(ns(t,e,2,!1),n.add(r))}function Pl(e,t,n){var r=0;t&&(r|=4),ns(n,e,r,t)}var Qr="_reactListening"+Math.random().toString(36).slice(2);function ir(e){if(!e[Qr]){e[Qr]=!0,y.forEach(function(n){n!=="selectionchange"&&(_d.has(n)||Pl(n,!1,e),Pl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qr]||(t[Qr]=!0,Pl("selectionchange",!1,t))}}function ns(e,t,n,r){switch(Ca(t)){case 1:var o=$c;break;case 4:o=Vc;break;default:o=il}n=o.bind(null,t,n,e),o=void 0,!Zo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function El(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var a=r.stateNode.containerInfo;if(a===o||a.nodeType===8&&a.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;i=i.return}for(;a!==null;){if(i=Zt(a),i===null)return;if(s=i.tag,s===5||s===6){r=l=i;continue e}a=a.parentNode}}r=r.return}aa(function(){var v=l,k=Ko(n),S=[];e:{var w=Za.get(e);if(w!==void 0){var j=ul,D=e;switch(e){case"keypress":if(Br(n)===0)break e;case"keydown":case"keyup":j=id;break;case"focusin":D="focus",j=fl;break;case"focusout":D="blur",j=fl;break;case"beforeblur":case"afterblur":j=fl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=Ta;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=Gc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=ud;break;case Ga:case Ka:case Ya:j=Xc;break;case Xa:j=dd;break;case"scroll":j=Qc;break;case"wheel":j=pd;break;case"copy":case"cut":case"paste":j=Jc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=_a}var R=(t&4)!==0,xe=!R&&e==="scroll",p=R?w!==null?w+"Capture":null:w;R=[];for(var c=v,m;c!==null;){m=c;var E=m.stateNode;if(m.tag===5&&E!==null&&(m=E,p!==null&&(E=bn(c,p),E!=null&&R.push(ar(c,E,m)))),xe)break;c=c.return}0<R.length&&(w=new j(w,D,null,n,k),S.push({event:w,listeners:R}))}}if((t&7)===0){e:{if(w=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",w&&n!==Go&&(D=n.relatedTarget||n.fromElement)&&(Zt(D)||D[St]))break e;if((j||w)&&(w=k.window===k?k:(w=k.ownerDocument)?w.defaultView||w.parentWindow:window,j?(D=n.relatedTarget||n.toElement,j=v,D=D?Zt(D):null,D!==null&&(xe=Xt(D),D!==xe||D.tag!==5&&D.tag!==6)&&(D=null)):(j=null,D=v),j!==D)){if(R=Ta,E="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(R=_a,E="onPointerLeave",p="onPointerEnter",c="pointer"),xe=j==null?w:Pn(j),m=D==null?w:Pn(D),w=new R(E,c+"leave",j,n,k),w.target=xe,w.relatedTarget=m,E=null,Zt(k)===v&&(R=new R(p,c+"enter",D,n,k),R.target=m,R.relatedTarget=xe,E=R),xe=E,j&&D)t:{for(R=j,p=D,c=0,m=R;m;m=kn(m))c++;for(m=0,E=p;E;E=kn(E))m++;for(;0<c-m;)R=kn(R),c--;for(;0<m-c;)p=kn(p),m--;for(;c--;){if(R===p||p!==null&&R===p.alternate)break t;R=kn(R),p=kn(p)}R=null}else R=null;j!==null&&rs(S,w,j,R,!1),D!==null&&xe!==null&&rs(S,xe,D,R,!0)}}e:{if(w=v?Pn(v):window,j=w.nodeName&&w.nodeName.toLowerCase(),j==="select"||j==="input"&&w.type==="file")var M=xd;else if(Oa(w))if(Fa)M=Ed;else{M=Sd;var W=kd}else(j=w.nodeName)&&j.toLowerCase()==="input"&&(w.type==="checkbox"||w.type==="radio")&&(M=Pd);if(M&&(M=M(e,v))){Ia(S,M,n,k);break e}W&&W(e,w,v),e==="focusout"&&(W=w._wrapperState)&&W.controlled&&w.type==="number"&&Ho(w,"number",w.value)}switch(W=v?Pn(v):window,e){case"focusin":(Oa(W)||W.contentEditable==="true")&&(wn=W,yl=v,or=null);break;case"focusout":or=yl=wn=null;break;case"mousedown":wl=!0;break;case"contextmenu":case"mouseup":case"dragend":wl=!1,Qa(S,n,k);break;case"selectionchange":if(jd)break;case"keydown":case"keyup":Qa(S,n,k)}var b;if(ml)e:{switch(e){case"compositionstart":var $="onCompositionStart";break e;case"compositionend":$="onCompositionEnd";break e;case"compositionupdate":$="onCompositionUpdate";break e}$=void 0}else yn?Ma(e,n)&&($="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&($="onCompositionStart");$&&(Da&&n.locale!=="ko"&&(yn||$!=="onCompositionStart"?$==="onCompositionEnd"&&yn&&(b=Na()):(Mt=k,sl="value"in Mt?Mt.value:Mt.textContent,yn=!0)),W=qr(v,$),0<W.length&&($=new La($,e,null,n,k),S.push({event:$,listeners:W}),b?$.data=b:(b=Aa(n),b!==null&&($.data=b)))),(b=hd?gd(e,n):vd(e,n))&&(v=qr(v,"onBeforeInput"),0<v.length&&(k=new La("onBeforeInput","beforeinput",null,n,k),S.push({event:k,listeners:v}),k.data=b))}ts(S,t)})}function ar(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qr(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=bn(e,n),l!=null&&r.unshift(ar(e,l,o)),l=bn(e,t),l!=null&&r.push(ar(e,l,o))),e=e.return}return r}function kn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function rs(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var a=n,s=a.alternate,v=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&v!==null&&(a=v,o?(s=bn(n,l),s!=null&&i.unshift(ar(n,s,a))):o||(s=bn(n,l),s!=null&&i.push(ar(n,s,a)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Dd=/\r\n?/g,Rd=/\u0000|\uFFFD/g;function os(e){return(typeof e=="string"?e:""+e).replace(Dd,`
`).replace(Rd,"")}function Gr(e,t,n){if(t=os(t),os(e)!==t&&n)throw Error(u(425))}function Kr(){}var Cl=null,Nl=null;function jl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Tl=typeof setTimeout=="function"?setTimeout:void 0,zd=typeof clearTimeout=="function"?clearTimeout:void 0,ls=typeof Promise=="function"?Promise:void 0,Md=typeof queueMicrotask=="function"?queueMicrotask:typeof ls<"u"?function(e){return ls.resolve(null).then(e).catch(Ad)}:Tl;function Ad(e){setTimeout(function(){throw e})}function Ll(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Xn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Xn(t)}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function is(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Sn=Math.random().toString(36).slice(2),yt="__reactFiber$"+Sn,sr="__reactProps$"+Sn,St="__reactContainer$"+Sn,_l="__reactEvents$"+Sn,Od="__reactListeners$"+Sn,Id="__reactHandles$"+Sn;function Zt(e){var t=e[yt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[St]||n[yt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=is(e);e!==null;){if(n=e[yt])return n;e=is(e)}return t}e=n,n=e.parentNode}return null}function ur(e){return e=e[yt]||e[St],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Pn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function Yr(e){return e[sr]||null}var Dl=[],En=-1;function It(e){return{current:e}}function se(e){0>En||(e.current=Dl[En],Dl[En]=null,En--)}function ie(e,t){En++,Dl[En]=e.current,e.current=t}var Ft={},Ue=It(Ft),qe=It(!1),Jt=Ft;function Cn(e,t){var n=e.type.contextTypes;if(!n)return Ft;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ge(e){return e=e.childContextTypes,e!=null}function Xr(){se(qe),se(Ue)}function as(e,t,n){if(Ue.current!==Ft)throw Error(u(168));ie(Ue,t),ie(qe,n)}function ss(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(u(108,le(e)||"Unknown",o));return _({},n,r)}function Zr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ft,Jt=Ue.current,ie(Ue,e),ie(qe,qe.current),!0}function us(e,t,n){var r=e.stateNode;if(!r)throw Error(u(169));n?(e=ss(e,t,Jt),r.__reactInternalMemoizedMergedChildContext=e,se(qe),se(Ue),ie(Ue,e)):se(qe),ie(qe,n)}var Pt=null,Jr=!1,Rl=!1;function cs(e){Pt===null?Pt=[e]:Pt.push(e)}function Fd(e){Jr=!0,cs(e)}function Ut(){if(!Rl&&Pt!==null){Rl=!0;var e=0,t=ne;try{var n=Pt;for(ne=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Pt=null,Jr=!1}catch(o){throw Pt!==null&&(Pt=Pt.slice(e+1)),fa(el,Ut),o}finally{ne=t,Rl=!1}}return null}var Nn=[],jn=0,eo=null,to=0,ot=[],lt=0,en=null,Et=1,Ct="";function tn(e,t){Nn[jn++]=to,Nn[jn++]=eo,eo=e,to=t}function ds(e,t,n){ot[lt++]=Et,ot[lt++]=Ct,ot[lt++]=en,en=e;var r=Et;e=Ct;var o=32-ct(r)-1;r&=~(1<<o),n+=1;var l=32-ct(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Et=1<<32-ct(t)+o|n<<o|r,Ct=l+e}else Et=1<<l|n<<o|r,Ct=e}function zl(e){e.return!==null&&(tn(e,1),ds(e,1,0))}function Ml(e){for(;e===eo;)eo=Nn[--jn],Nn[jn]=null,to=Nn[--jn],Nn[jn]=null;for(;e===en;)en=ot[--lt],ot[lt]=null,Ct=ot[--lt],ot[lt]=null,Et=ot[--lt],ot[lt]=null}var tt=null,nt=null,ce=!1,ft=null;function fs(e,t){var n=ut(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ps(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,tt=e,nt=Ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,tt=e,nt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=en!==null?{id:Et,overflow:Ct}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ut(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,tt=e,nt=null,!0):!1;default:return!1}}function Al(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ol(e){if(ce){var t=nt;if(t){var n=t;if(!ps(e,t)){if(Al(e))throw Error(u(418));t=Ot(n.nextSibling);var r=tt;t&&ps(e,t)?fs(r,n):(e.flags=e.flags&-4097|2,ce=!1,tt=e)}}else{if(Al(e))throw Error(u(418));e.flags=e.flags&-4097|2,ce=!1,tt=e}}}function ms(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;tt=e}function no(e){if(e!==tt)return!1;if(!ce)return ms(e),ce=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!jl(e.type,e.memoizedProps)),t&&(t=nt)){if(Al(e))throw hs(),Error(u(418));for(;t;)fs(e,t),t=Ot(t.nextSibling)}if(ms(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){nt=Ot(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}nt=null}}else nt=tt?Ot(e.stateNode.nextSibling):null;return!0}function hs(){for(var e=nt;e;)e=Ot(e.nextSibling)}function Tn(){nt=tt=null,ce=!1}function Il(e){ft===null?ft=[e]:ft.push(e)}var Ud=ye.ReactCurrentBatchConfig;function cr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(u(309));var r=n.stateNode}if(!r)throw Error(u(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var a=o.refs;i===null?delete a[l]:a[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(u(284));if(!n._owner)throw Error(u(290,e))}return e}function ro(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function gs(e){var t=e._init;return t(e._payload)}function vs(e){function t(p,c){if(e){var m=p.deletions;m===null?(p.deletions=[c],p.flags|=16):m.push(c)}}function n(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function o(p,c){return p=qt(p,c),p.index=0,p.sibling=null,p}function l(p,c,m){return p.index=m,e?(m=p.alternate,m!==null?(m=m.index,m<c?(p.flags|=2,c):m):(p.flags|=2,c)):(p.flags|=1048576,c)}function i(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,c,m,E){return c===null||c.tag!==6?(c=Ti(m,p.mode,E),c.return=p,c):(c=o(c,m),c.return=p,c)}function s(p,c,m,E){var M=m.type;return M===Se?k(p,c,m.props.children,E,m.key):c!==null&&(c.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Qe&&gs(M)===c.type)?(E=o(c,m.props),E.ref=cr(p,c,m),E.return=p,E):(E=To(m.type,m.key,m.props,null,p.mode,E),E.ref=cr(p,c,m),E.return=p,E)}function v(p,c,m,E){return c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation?(c=Li(m,p.mode,E),c.return=p,c):(c=o(c,m.children||[]),c.return=p,c)}function k(p,c,m,E,M){return c===null||c.tag!==7?(c=cn(m,p.mode,E,M),c.return=p,c):(c=o(c,m),c.return=p,c)}function S(p,c,m){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Ti(""+c,p.mode,m),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Oe:return m=To(c.type,c.key,c.props,null,p.mode,m),m.ref=cr(p,null,c),m.return=p,m;case Ce:return c=Li(c,p.mode,m),c.return=p,c;case Qe:var E=c._init;return S(p,E(c._payload),m)}if(Un(c)||H(c))return c=cn(c,p.mode,m,null),c.return=p,c;ro(p,c)}return null}function w(p,c,m,E){var M=c!==null?c.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return M!==null?null:a(p,c,""+m,E);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Oe:return m.key===M?s(p,c,m,E):null;case Ce:return m.key===M?v(p,c,m,E):null;case Qe:return M=m._init,w(p,c,M(m._payload),E)}if(Un(m)||H(m))return M!==null?null:k(p,c,m,E,null);ro(p,m)}return null}function j(p,c,m,E,M){if(typeof E=="string"&&E!==""||typeof E=="number")return p=p.get(m)||null,a(c,p,""+E,M);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Oe:return p=p.get(E.key===null?m:E.key)||null,s(c,p,E,M);case Ce:return p=p.get(E.key===null?m:E.key)||null,v(c,p,E,M);case Qe:var W=E._init;return j(p,c,m,W(E._payload),M)}if(Un(E)||H(E))return p=p.get(m)||null,k(c,p,E,M,null);ro(c,E)}return null}function D(p,c,m,E){for(var M=null,W=null,b=c,$=c=0,De=null;b!==null&&$<m.length;$++){b.index>$?(De=b,b=null):De=b.sibling;var J=w(p,b,m[$],E);if(J===null){b===null&&(b=De);break}e&&b&&J.alternate===null&&t(p,b),c=l(J,c,$),W===null?M=J:W.sibling=J,W=J,b=De}if($===m.length)return n(p,b),ce&&tn(p,$),M;if(b===null){for(;$<m.length;$++)b=S(p,m[$],E),b!==null&&(c=l(b,c,$),W===null?M=b:W.sibling=b,W=b);return ce&&tn(p,$),M}for(b=r(p,b);$<m.length;$++)De=j(b,p,$,m[$],E),De!==null&&(e&&De.alternate!==null&&b.delete(De.key===null?$:De.key),c=l(De,c,$),W===null?M=De:W.sibling=De,W=De);return e&&b.forEach(function(Gt){return t(p,Gt)}),ce&&tn(p,$),M}function R(p,c,m,E){var M=H(m);if(typeof M!="function")throw Error(u(150));if(m=M.call(m),m==null)throw Error(u(151));for(var W=M=null,b=c,$=c=0,De=null,J=m.next();b!==null&&!J.done;$++,J=m.next()){b.index>$?(De=b,b=null):De=b.sibling;var Gt=w(p,b,J.value,E);if(Gt===null){b===null&&(b=De);break}e&&b&&Gt.alternate===null&&t(p,b),c=l(Gt,c,$),W===null?M=Gt:W.sibling=Gt,W=Gt,b=De}if(J.done)return n(p,b),ce&&tn(p,$),M;if(b===null){for(;!J.done;$++,J=m.next())J=S(p,J.value,E),J!==null&&(c=l(J,c,$),W===null?M=J:W.sibling=J,W=J);return ce&&tn(p,$),M}for(b=r(p,b);!J.done;$++,J=m.next())J=j(b,p,$,J.value,E),J!==null&&(e&&J.alternate!==null&&b.delete(J.key===null?$:J.key),c=l(J,c,$),W===null?M=J:W.sibling=J,W=J);return e&&b.forEach(function(wf){return t(p,wf)}),ce&&tn(p,$),M}function xe(p,c,m,E){if(typeof m=="object"&&m!==null&&m.type===Se&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Oe:e:{for(var M=m.key,W=c;W!==null;){if(W.key===M){if(M=m.type,M===Se){if(W.tag===7){n(p,W.sibling),c=o(W,m.props.children),c.return=p,p=c;break e}}else if(W.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Qe&&gs(M)===W.type){n(p,W.sibling),c=o(W,m.props),c.ref=cr(p,W,m),c.return=p,p=c;break e}n(p,W);break}else t(p,W);W=W.sibling}m.type===Se?(c=cn(m.props.children,p.mode,E,m.key),c.return=p,p=c):(E=To(m.type,m.key,m.props,null,p.mode,E),E.ref=cr(p,c,m),E.return=p,p=E)}return i(p);case Ce:e:{for(W=m.key;c!==null;){if(c.key===W)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){n(p,c.sibling),c=o(c,m.children||[]),c.return=p,p=c;break e}else{n(p,c);break}else t(p,c);c=c.sibling}c=Li(m,p.mode,E),c.return=p,p=c}return i(p);case Qe:return W=m._init,xe(p,c,W(m._payload),E)}if(Un(m))return D(p,c,m,E);if(H(m))return R(p,c,m,E);ro(p,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,c!==null&&c.tag===6?(n(p,c.sibling),c=o(c,m),c.return=p,p=c):(n(p,c),c=Ti(m,p.mode,E),c.return=p,p=c),i(p)):n(p,c)}return xe}var Ln=vs(!0),ys=vs(!1),oo=It(null),lo=null,_n=null,Fl=null;function Ul(){Fl=_n=lo=null}function Bl(e){var t=oo.current;se(oo),e._currentValue=t}function Wl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Dn(e,t){lo=e,Fl=_n=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ke=!0),e.firstContext=null)}function it(e){var t=e._currentValue;if(Fl!==e)if(e={context:e,memoizedValue:t,next:null},_n===null){if(lo===null)throw Error(u(308));_n=e,lo.dependencies={lanes:0,firstContext:e}}else _n=_n.next=e;return t}var nn=null;function bl(e){nn===null?nn=[e]:nn.push(e)}function ws(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,bl(t)):(n.next=o.next,o.next=n),t.interleaved=n,Nt(e,r)}function Nt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Bt=!1;function Hl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function jt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Wt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Y&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Nt(e,n)}return o=r.interleaved,o===null?(t.next=t,bl(r)):(t.next=o.next,o.next=t),r.interleaved=t,Nt(e,n)}function io(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,rl(e,n)}}function ks(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ao(e,t,n,r){var o=e.updateQueue;Bt=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,a=o.shared.pending;if(a!==null){o.shared.pending=null;var s=a,v=s.next;s.next=null,i===null?l=v:i.next=v,i=s;var k=e.alternate;k!==null&&(k=k.updateQueue,a=k.lastBaseUpdate,a!==i&&(a===null?k.firstBaseUpdate=v:a.next=v,k.lastBaseUpdate=s))}if(l!==null){var S=o.baseState;i=0,k=v=s=null,a=l;do{var w=a.lane,j=a.eventTime;if((r&w)===w){k!==null&&(k=k.next={eventTime:j,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var D=e,R=a;switch(w=t,j=n,R.tag){case 1:if(D=R.payload,typeof D=="function"){S=D.call(j,S,w);break e}S=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=R.payload,w=typeof D=="function"?D.call(j,S,w):D,w==null)break e;S=_({},S,w);break e;case 2:Bt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,w=o.effects,w===null?o.effects=[a]:w.push(a))}else j={eventTime:j,lane:w,tag:a.tag,payload:a.payload,callback:a.callback,next:null},k===null?(v=k=j,s=S):k=k.next=j,i|=w;if(a=a.next,a===null){if(a=o.shared.pending,a===null)break;w=a,a=w.next,w.next=null,o.lastBaseUpdate=w,o.shared.pending=null}}while(!0);if(k===null&&(s=S),o.baseState=s,o.firstBaseUpdate=v,o.lastBaseUpdate=k,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);ln|=i,e.lanes=i,e.memoizedState=S}}function Ss(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(u(191,o));o.call(r)}}}var dr={},wt=It(dr),fr=It(dr),pr=It(dr);function rn(e){if(e===dr)throw Error(u(174));return e}function $l(e,t){switch(ie(pr,t),ie(fr,e),ie(wt,dr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Vo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Vo(t,e)}se(wt),ie(wt,t)}function Rn(){se(wt),se(fr),se(pr)}function Ps(e){rn(pr.current);var t=rn(wt.current),n=Vo(t,e.type);t!==n&&(ie(fr,e),ie(wt,n))}function Vl(e){fr.current===e&&(se(wt),se(fr))}var fe=It(0);function so(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ql=[];function ql(){for(var e=0;e<Ql.length;e++)Ql[e]._workInProgressVersionPrimary=null;Ql.length=0}var uo=ye.ReactCurrentDispatcher,Gl=ye.ReactCurrentBatchConfig,on=0,pe=null,je=null,Le=null,co=!1,mr=!1,hr=0,Bd=0;function Be(){throw Error(u(321))}function Kl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!dt(e[n],t[n]))return!1;return!0}function Yl(e,t,n,r,o,l){if(on=l,pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,uo.current=e===null||e.memoizedState===null?$d:Vd,e=n(r,o),mr){l=0;do{if(mr=!1,hr=0,25<=l)throw Error(u(301));l+=1,Le=je=null,t.updateQueue=null,uo.current=Qd,e=n(r,o)}while(mr)}if(uo.current=mo,t=je!==null&&je.next!==null,on=0,Le=je=pe=null,co=!1,t)throw Error(u(300));return e}function Xl(){var e=hr!==0;return hr=0,e}function xt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Le===null?pe.memoizedState=Le=e:Le=Le.next=e,Le}function at(){if(je===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=je.next;var t=Le===null?pe.memoizedState:Le.next;if(t!==null)Le=t,je=e;else{if(e===null)throw Error(u(310));je=e,e={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},Le===null?pe.memoizedState=Le=e:Le=Le.next=e}return Le}function gr(e,t){return typeof t=="function"?t(e):t}function Zl(e){var t=at(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=je,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var a=i=null,s=null,v=l;do{var k=v.lane;if((on&k)===k)s!==null&&(s=s.next={lane:0,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),r=v.hasEagerState?v.eagerState:e(r,v.action);else{var S={lane:k,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null};s===null?(a=s=S,i=r):s=s.next=S,pe.lanes|=k,ln|=k}v=v.next}while(v!==null&&v!==l);s===null?i=r:s.next=a,dt(r,t.memoizedState)||(Ke=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,pe.lanes|=l,ln|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Jl(e){var t=at(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);dt(l,t.memoizedState)||(Ke=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function Es(){}function Cs(e,t){var n=pe,r=at(),o=t(),l=!dt(r.memoizedState,o);if(l&&(r.memoizedState=o,Ke=!0),r=r.queue,ei(Ts.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||Le!==null&&Le.memoizedState.tag&1){if(n.flags|=2048,vr(9,js.bind(null,n,r,o,t),void 0,null),_e===null)throw Error(u(349));(on&30)!==0||Ns(n,t,o)}return o}function Ns(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=pe.updateQueue,t===null?(t={lastEffect:null,stores:null},pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function js(e,t,n,r){t.value=n,t.getSnapshot=r,Ls(t)&&_s(e)}function Ts(e,t,n){return n(function(){Ls(t)&&_s(e)})}function Ls(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!dt(e,n)}catch{return!0}}function _s(e){var t=Nt(e,1);t!==null&&gt(t,e,1,-1)}function Ds(e){var t=xt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:gr,lastRenderedState:e},t.queue=e,e=e.dispatch=Hd.bind(null,pe,e),[t.memoizedState,e]}function vr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=pe.updateQueue,t===null?(t={lastEffect:null,stores:null},pe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Rs(){return at().memoizedState}function fo(e,t,n,r){var o=xt();pe.flags|=e,o.memoizedState=vr(1|t,n,void 0,r===void 0?null:r)}function po(e,t,n,r){var o=at();r=r===void 0?null:r;var l=void 0;if(je!==null){var i=je.memoizedState;if(l=i.destroy,r!==null&&Kl(r,i.deps)){o.memoizedState=vr(t,n,l,r);return}}pe.flags|=e,o.memoizedState=vr(1|t,n,l,r)}function zs(e,t){return fo(8390656,8,e,t)}function ei(e,t){return po(2048,8,e,t)}function Ms(e,t){return po(4,2,e,t)}function As(e,t){return po(4,4,e,t)}function Os(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Is(e,t,n){return n=n!=null?n.concat([e]):null,po(4,4,Os.bind(null,t,e),n)}function ti(){}function Fs(e,t){var n=at();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Kl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Us(e,t){var n=at();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Kl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Bs(e,t,n){return(on&21)===0?(e.baseState&&(e.baseState=!1,Ke=!0),e.memoizedState=n):(dt(n,t)||(n=ga(),pe.lanes|=n,ln|=n,e.baseState=!0),t)}function Wd(e,t){var n=ne;ne=n!==0&&4>n?n:4,e(!0);var r=Gl.transition;Gl.transition={};try{e(!1),t()}finally{ne=n,Gl.transition=r}}function Ws(){return at().memoizedState}function bd(e,t,n){var r=Vt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},bs(e))Hs(t,n);else if(n=ws(e,t,n,r),n!==null){var o=Ve();gt(n,e,r,o),$s(n,t,r)}}function Hd(e,t,n){var r=Vt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(bs(e))Hs(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,a=l(i,n);if(o.hasEagerState=!0,o.eagerState=a,dt(a,i)){var s=t.interleaved;s===null?(o.next=o,bl(t)):(o.next=s.next,s.next=o),t.interleaved=o;return}}catch{}finally{}n=ws(e,t,o,r),n!==null&&(o=Ve(),gt(n,e,r,o),$s(n,t,r))}}function bs(e){var t=e.alternate;return e===pe||t!==null&&t===pe}function Hs(e,t){mr=co=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function $s(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,rl(e,n)}}var mo={readContext:it,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useInsertionEffect:Be,useLayoutEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useMutableSource:Be,useSyncExternalStore:Be,useId:Be,unstable_isNewReconciler:!1},$d={readContext:it,useCallback:function(e,t){return xt().memoizedState=[e,t===void 0?null:t],e},useContext:it,useEffect:zs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,fo(4194308,4,Os.bind(null,t,e),n)},useLayoutEffect:function(e,t){return fo(4194308,4,e,t)},useInsertionEffect:function(e,t){return fo(4,2,e,t)},useMemo:function(e,t){var n=xt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=xt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=bd.bind(null,pe,e),[r.memoizedState,e]},useRef:function(e){var t=xt();return e={current:e},t.memoizedState=e},useState:Ds,useDebugValue:ti,useDeferredValue:function(e){return xt().memoizedState=e},useTransition:function(){var e=Ds(!1),t=e[0];return e=Wd.bind(null,e[1]),xt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=pe,o=xt();if(ce){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),_e===null)throw Error(u(349));(on&30)!==0||Ns(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,zs(Ts.bind(null,r,l,e),[e]),r.flags|=2048,vr(9,js.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=xt(),t=_e.identifierPrefix;if(ce){var n=Ct,r=Et;n=(r&~(1<<32-ct(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=hr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Bd++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Vd={readContext:it,useCallback:Fs,useContext:it,useEffect:ei,useImperativeHandle:Is,useInsertionEffect:Ms,useLayoutEffect:As,useMemo:Us,useReducer:Zl,useRef:Rs,useState:function(){return Zl(gr)},useDebugValue:ti,useDeferredValue:function(e){var t=at();return Bs(t,je.memoizedState,e)},useTransition:function(){var e=Zl(gr)[0],t=at().memoizedState;return[e,t]},useMutableSource:Es,useSyncExternalStore:Cs,useId:Ws,unstable_isNewReconciler:!1},Qd={readContext:it,useCallback:Fs,useContext:it,useEffect:ei,useImperativeHandle:Is,useInsertionEffect:Ms,useLayoutEffect:As,useMemo:Us,useReducer:Jl,useRef:Rs,useState:function(){return Jl(gr)},useDebugValue:ti,useDeferredValue:function(e){var t=at();return je===null?t.memoizedState=e:Bs(t,je.memoizedState,e)},useTransition:function(){var e=Jl(gr)[0],t=at().memoizedState;return[e,t]},useMutableSource:Es,useSyncExternalStore:Cs,useId:Ws,unstable_isNewReconciler:!1};function pt(e,t){if(e&&e.defaultProps){t=_({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ni(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:_({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ho={isMounted:function(e){return(e=e._reactInternals)?Xt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ve(),o=Vt(e),l=jt(r,o);l.payload=t,n!=null&&(l.callback=n),t=Wt(e,l,o),t!==null&&(gt(t,e,o,r),io(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ve(),o=Vt(e),l=jt(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Wt(e,l,o),t!==null&&(gt(t,e,o,r),io(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ve(),r=Vt(e),o=jt(n,r);o.tag=2,t!=null&&(o.callback=t),t=Wt(e,o,r),t!==null&&(gt(t,e,r,n),io(t,e,r))}};function Vs(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!rr(n,r)||!rr(o,l):!0}function Qs(e,t,n){var r=!1,o=Ft,l=t.contextType;return typeof l=="object"&&l!==null?l=it(l):(o=Ge(t)?Jt:Ue.current,r=t.contextTypes,l=(r=r!=null)?Cn(e,o):Ft),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ho,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function qs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ho.enqueueReplaceState(t,t.state,null)}function ri(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Hl(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=it(l):(l=Ge(t)?Jt:Ue.current,o.context=Cn(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(ni(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&ho.enqueueReplaceState(o,o.state,null),ao(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function zn(e,t){try{var n="",r=t;do n+=X(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function oi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function li(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var qd=typeof WeakMap=="function"?WeakMap:Map;function Gs(e,t,n){n=jt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){So||(So=!0,xi=r),li(e,t)},n}function Ks(e,t,n){n=jt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){li(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){li(e,t),typeof r!="function"&&(Ht===null?Ht=new Set([this]):Ht.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ys(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new qd;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=sf.bind(null,e,t,n),t.then(e,e))}function Xs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Zs(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=jt(-1,1),t.tag=2,Wt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Gd=ye.ReactCurrentOwner,Ke=!1;function $e(e,t,n,r){t.child=e===null?ys(t,null,n,r):Ln(t,e.child,n,r)}function Js(e,t,n,r,o){n=n.render;var l=t.ref;return Dn(t,o),r=Yl(e,t,n,r,l,o),n=Xl(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Tt(e,t,o)):(ce&&n&&zl(t),t.flags|=1,$e(e,t,r,o),t.child)}function eu(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!ji(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,tu(e,t,l,r,o)):(e=To(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:rr,n(i,r)&&e.ref===t.ref)return Tt(e,t,o)}return t.flags|=1,e=qt(l,r),e.ref=t.ref,e.return=t,t.child=e}function tu(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(rr(l,r)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,Tt(e,t,o)}return ii(e,t,n,r,o)}function nu(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ie(An,rt),rt|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ie(An,rt),rt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,ie(An,rt),rt|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,ie(An,rt),rt|=r;return $e(e,t,o,n),t.child}function ru(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ii(e,t,n,r,o){var l=Ge(n)?Jt:Ue.current;return l=Cn(t,l),Dn(t,o),n=Yl(e,t,n,r,l,o),r=Xl(),e!==null&&!Ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Tt(e,t,o)):(ce&&r&&zl(t),t.flags|=1,$e(e,t,n,o),t.child)}function ou(e,t,n,r,o){if(Ge(n)){var l=!0;Zr(t)}else l=!1;if(Dn(t,o),t.stateNode===null)vo(e,t),Qs(t,n,r),ri(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,a=t.memoizedProps;i.props=a;var s=i.context,v=n.contextType;typeof v=="object"&&v!==null?v=it(v):(v=Ge(n)?Jt:Ue.current,v=Cn(t,v));var k=n.getDerivedStateFromProps,S=typeof k=="function"||typeof i.getSnapshotBeforeUpdate=="function";S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==r||s!==v)&&qs(t,i,r,v),Bt=!1;var w=t.memoizedState;i.state=w,ao(t,r,i,o),s=t.memoizedState,a!==r||w!==s||qe.current||Bt?(typeof k=="function"&&(ni(t,n,k,r),s=t.memoizedState),(a=Bt||Vs(t,n,a,r,w,s,v))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=v,r=a):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,xs(e,t),a=t.memoizedProps,v=t.type===t.elementType?a:pt(t.type,a),i.props=v,S=t.pendingProps,w=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=it(s):(s=Ge(n)?Jt:Ue.current,s=Cn(t,s));var j=n.getDerivedStateFromProps;(k=typeof j=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(a!==S||w!==s)&&qs(t,i,r,s),Bt=!1,w=t.memoizedState,i.state=w,ao(t,r,i,o);var D=t.memoizedState;a!==S||w!==D||qe.current||Bt?(typeof j=="function"&&(ni(t,n,j,r),D=t.memoizedState),(v=Bt||Vs(t,n,v,r,w,D,s)||!1)?(k||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,D,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,D,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=D),i.props=r,i.state=D,i.context=s,r=v):(typeof i.componentDidUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&w===e.memoizedState||(t.flags|=1024),r=!1)}return ai(e,t,n,r,l,o)}function ai(e,t,n,r,o,l){ru(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&us(t,n,!1),Tt(e,t,l);r=t.stateNode,Gd.current=t;var a=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Ln(t,e.child,null,l),t.child=Ln(t,null,a,l)):$e(e,t,a,l),t.memoizedState=r.state,o&&us(t,n,!0),t.child}function lu(e){var t=e.stateNode;t.pendingContext?as(e,t.pendingContext,t.pendingContext!==t.context):t.context&&as(e,t.context,!1),$l(e,t.containerInfo)}function iu(e,t,n,r,o){return Tn(),Il(o),t.flags|=256,$e(e,t,n,r),t.child}var si={dehydrated:null,treeContext:null,retryLane:0};function ui(e){return{baseLanes:e,cachePool:null,transitions:null}}function au(e,t,n){var r=t.pendingProps,o=fe.current,l=!1,i=(t.flags&128)!==0,a;if((a=i)||(a=e!==null&&e.memoizedState===null?!1:(o&2)!==0),a?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ie(fe,o&1),e===null)return Ol(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Lo(i,r,0,null),e=cn(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=ui(n),t.memoizedState=si,e):ci(t,i));if(o=e.memoizedState,o!==null&&(a=o.dehydrated,a!==null))return Kd(e,t,i,r,a,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,a=o.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=qt(o,s),r.subtreeFlags=o.subtreeFlags&14680064),a!==null?l=qt(a,l):(l=cn(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?ui(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=si,r}return l=e.child,e=l.sibling,r=qt(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ci(e,t){return t=Lo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function go(e,t,n,r){return r!==null&&Il(r),Ln(t,e.child,null,n),e=ci(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Kd(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=oi(Error(u(422))),go(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Lo({mode:"visible",children:r.children},o,0,null),l=cn(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&Ln(t,e.child,null,i),t.child.memoizedState=ui(i),t.memoizedState=si,l);if((t.mode&1)===0)return go(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var a=r.dgst;return r=a,l=Error(u(419)),r=oi(l,r,void 0),go(e,t,i,r)}if(a=(i&e.childLanes)!==0,Ke||a){if(r=_e,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,Nt(e,o),gt(r,e,o,-1))}return Ni(),r=oi(Error(u(421))),go(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=uf.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,nt=Ot(o.nextSibling),tt=t,ce=!0,ft=null,e!==null&&(ot[lt++]=Et,ot[lt++]=Ct,ot[lt++]=en,Et=e.id,Ct=e.overflow,en=t),t=ci(t,r.children),t.flags|=4096,t)}function su(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Wl(e.return,t,n)}function di(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function uu(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if($e(e,t,r.children,n),r=fe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&su(e,n,t);else if(e.tag===19)su(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ie(fe,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&so(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),di(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&so(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}di(t,!0,n,null,l);break;case"together":di(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function vo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Tt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ln|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=qt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=qt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Yd(e,t,n){switch(t.tag){case 3:lu(t),Tn();break;case 5:Ps(t);break;case 1:Ge(t.type)&&Zr(t);break;case 4:$l(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ie(oo,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ie(fe,fe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?au(e,t,n):(ie(fe,fe.current&1),e=Tt(e,t,n),e!==null?e.sibling:null);ie(fe,fe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return uu(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ie(fe,fe.current),r)break;return null;case 22:case 23:return t.lanes=0,nu(e,t,n)}return Tt(e,t,n)}var cu,fi,du,fu;cu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},fi=function(){},du=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,rn(wt.current);var l=null;switch(n){case"input":o=Wo(e,o),r=Wo(e,r),l=[];break;case"select":o=_({},o,{value:void 0}),r=_({},r,{value:void 0}),l=[];break;case"textarea":o=$o(e,o),r=$o(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Kr)}Qo(n,r);var i;n=null;for(v in o)if(!r.hasOwnProperty(v)&&o.hasOwnProperty(v)&&o[v]!=null)if(v==="style"){var a=o[v];for(i in a)a.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else v!=="dangerouslySetInnerHTML"&&v!=="children"&&v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(P.hasOwnProperty(v)?l||(l=[]):(l=l||[]).push(v,null));for(v in r){var s=r[v];if(a=o!=null?o[v]:void 0,r.hasOwnProperty(v)&&s!==a&&(s!=null||a!=null))if(v==="style")if(a){for(i in a)!a.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&a[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(l||(l=[]),l.push(v,n)),n=s;else v==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(l=l||[]).push(v,s)):v==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(v,""+s):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&(P.hasOwnProperty(v)?(s!=null&&v==="onScroll"&&ae("scroll",e),l||a===s||(l=[])):(l=l||[]).push(v,s))}n&&(l=l||[]).push("style",n);var v=l;(t.updateQueue=v)&&(t.flags|=4)}},fu=function(e,t,n,r){n!==r&&(t.flags|=4)};function yr(e,t){if(!ce)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Xd(e,t,n){var r=t.pendingProps;switch(Ml(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return Ge(t.type)&&Xr(),We(t),null;case 3:return r=t.stateNode,Rn(),se(qe),se(Ue),ql(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(no(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ft!==null&&(Pi(ft),ft=null))),fi(e,t),We(t),null;case 5:Vl(t);var o=rn(pr.current);if(n=t.type,e!==null&&t.stateNode!=null)du(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(u(166));return We(t),null}if(e=rn(wt.current),no(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[yt]=t,r[sr]=l,e=(t.mode&1)!==0,n){case"dialog":ae("cancel",r),ae("close",r);break;case"iframe":case"object":case"embed":ae("load",r);break;case"video":case"audio":for(o=0;o<lr.length;o++)ae(lr[o],r);break;case"source":ae("error",r);break;case"img":case"image":case"link":ae("error",r),ae("load",r);break;case"details":ae("toggle",r);break;case"input":Qi(r,l),ae("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},ae("invalid",r);break;case"textarea":Ki(r,l),ae("invalid",r)}Qo(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var a=l[i];i==="children"?typeof a=="string"?r.textContent!==a&&(l.suppressHydrationWarning!==!0&&Gr(r.textContent,a,e),o=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(l.suppressHydrationWarning!==!0&&Gr(r.textContent,a,e),o=["children",""+a]):P.hasOwnProperty(i)&&a!=null&&i==="onScroll"&&ae("scroll",r)}switch(n){case"input":Cr(r),Gi(r,l,!0);break;case"textarea":Cr(r),Xi(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Kr)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Zi(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[yt]=t,e[sr]=r,cu(e,t,!1,!1),t.stateNode=e;e:{switch(i=qo(n,r),n){case"dialog":ae("cancel",e),ae("close",e),o=r;break;case"iframe":case"object":case"embed":ae("load",e),o=r;break;case"video":case"audio":for(o=0;o<lr.length;o++)ae(lr[o],e);o=r;break;case"source":ae("error",e),o=r;break;case"img":case"image":case"link":ae("error",e),ae("load",e),o=r;break;case"details":ae("toggle",e),o=r;break;case"input":Qi(e,r),o=Wo(e,r),ae("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=_({},r,{value:void 0}),ae("invalid",e);break;case"textarea":Ki(e,r),o=$o(e,r),ae("invalid",e);break;default:o=r}Qo(n,o),a=o;for(l in a)if(a.hasOwnProperty(l)){var s=a[l];l==="style"?ta(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Ji(e,s)):l==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Bn(e,s):typeof s=="number"&&Bn(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(P.hasOwnProperty(l)?s!=null&&l==="onScroll"&&ae("scroll",e):s!=null&&Re(e,l,s,i))}switch(n){case"input":Cr(e),Gi(e,r,!1);break;case"textarea":Cr(e),Xi(e);break;case"option":r.value!=null&&e.setAttribute("value",""+te(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?pn(e,!!r.multiple,l,!1):r.defaultValue!=null&&pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Kr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return We(t),null;case 6:if(e&&t.stateNode!=null)fu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(u(166));if(n=rn(pr.current),rn(wt.current),no(t)){if(r=t.stateNode,n=t.memoizedProps,r[yt]=t,(l=r.nodeValue!==n)&&(e=tt,e!==null))switch(e.tag){case 3:Gr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Gr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[yt]=t,t.stateNode=r}return We(t),null;case 13:if(se(fe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ce&&nt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)hs(),Tn(),t.flags|=98560,l=!1;else if(l=no(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[yt]=t}else Tn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;We(t),l=!1}else ft!==null&&(Pi(ft),ft=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(fe.current&1)!==0?Te===0&&(Te=3):Ni())),t.updateQueue!==null&&(t.flags|=4),We(t),null);case 4:return Rn(),fi(e,t),e===null&&ir(t.stateNode.containerInfo),We(t),null;case 10:return Bl(t.type._context),We(t),null;case 17:return Ge(t.type)&&Xr(),We(t),null;case 19:if(se(fe),l=t.memoizedState,l===null)return We(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)yr(l,!1);else{if(Te!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=so(e),i!==null){for(t.flags|=128,yr(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ie(fe,fe.current&1|2),t.child}e=e.sibling}l.tail!==null&&we()>On&&(t.flags|=128,r=!0,yr(l,!1),t.lanes=4194304)}else{if(!r)if(e=so(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),yr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!ce)return We(t),null}else 2*we()-l.renderingStartTime>On&&n!==1073741824&&(t.flags|=128,r=!0,yr(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=we(),t.sibling=null,n=fe.current,ie(fe,r?n&1|2:n&1),t):(We(t),null);case 22:case 23:return Ci(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(rt&1073741824)!==0&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function Zd(e,t){switch(Ml(t),t.tag){case 1:return Ge(t.type)&&Xr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rn(),se(qe),se(Ue),ql(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Vl(t),null;case 13:if(se(fe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Tn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return se(fe),null;case 4:return Rn(),null;case 10:return Bl(t.type._context),null;case 22:case 23:return Ci(),null;case 24:return null;default:return null}}var yo=!1,be=!1,Jd=typeof WeakSet=="function"?WeakSet:Set,L=null;function Mn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ge(e,t,r)}else n.current=null}function pi(e,t,n){try{n()}catch(r){ge(e,t,r)}}var pu=!1;function ef(e,t){if(Cl=Ir,e=Va(),vl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,a=-1,s=-1,v=0,k=0,S=e,w=null;t:for(;;){for(var j;S!==n||o!==0&&S.nodeType!==3||(a=i+o),S!==l||r!==0&&S.nodeType!==3||(s=i+r),S.nodeType===3&&(i+=S.nodeValue.length),(j=S.firstChild)!==null;)w=S,S=j;for(;;){if(S===e)break t;if(w===n&&++v===o&&(a=i),w===l&&++k===r&&(s=i),(j=S.nextSibling)!==null)break;S=w,w=S.parentNode}S=j}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Nl={focusedElem:e,selectionRange:n},Ir=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var D=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(D!==null){var R=D.memoizedProps,xe=D.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?R:pt(t.type,R),xe);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(E){ge(t,t.return,E)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return D=pu,pu=!1,D}function wr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&pi(t,n,l)}o=o.next}while(o!==r)}}function wo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function mi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function mu(e){var t=e.alternate;t!==null&&(e.alternate=null,mu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yt],delete t[sr],delete t[_l],delete t[Od],delete t[Id])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function hu(e){return e.tag===5||e.tag===3||e.tag===4}function gu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||hu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Kr));else if(r!==4&&(e=e.child,e!==null))for(hi(e,t,n),e=e.sibling;e!==null;)hi(e,t,n),e=e.sibling}function gi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(gi(e,t,n),e=e.sibling;e!==null;)gi(e,t,n),e=e.sibling}var ze=null,mt=!1;function bt(e,t,n){for(n=n.child;n!==null;)vu(e,t,n),n=n.sibling}function vu(e,t,n){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(Dr,n)}catch{}switch(n.tag){case 5:be||Mn(n,t);case 6:var r=ze,o=mt;ze=null,bt(e,t,n),ze=r,mt=o,ze!==null&&(mt?(e=ze,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ze.removeChild(n.stateNode));break;case 18:ze!==null&&(mt?(e=ze,n=n.stateNode,e.nodeType===8?Ll(e.parentNode,n):e.nodeType===1&&Ll(e,n),Xn(e)):Ll(ze,n.stateNode));break;case 4:r=ze,o=mt,ze=n.stateNode.containerInfo,mt=!0,bt(e,t,n),ze=r,mt=o;break;case 0:case 11:case 14:case 15:if(!be&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&((l&2)!==0||(l&4)!==0)&&pi(n,t,i),o=o.next}while(o!==r)}bt(e,t,n);break;case 1:if(!be&&(Mn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){ge(n,t,a)}bt(e,t,n);break;case 21:bt(e,t,n);break;case 22:n.mode&1?(be=(r=be)||n.memoizedState!==null,bt(e,t,n),be=r):bt(e,t,n);break;default:bt(e,t,n)}}function yu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Jd),t.forEach(function(r){var o=cf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function ht(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,a=i;e:for(;a!==null;){switch(a.tag){case 5:ze=a.stateNode,mt=!1;break e;case 3:ze=a.stateNode.containerInfo,mt=!0;break e;case 4:ze=a.stateNode.containerInfo,mt=!0;break e}a=a.return}if(ze===null)throw Error(u(160));vu(l,i,o),ze=null,mt=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(v){ge(o,t,v)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)wu(t,e),t=t.sibling}function wu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ht(t,e),kt(e),r&4){try{wr(3,e,e.return),wo(3,e)}catch(R){ge(e,e.return,R)}try{wr(5,e,e.return)}catch(R){ge(e,e.return,R)}}break;case 1:ht(t,e),kt(e),r&512&&n!==null&&Mn(n,n.return);break;case 5:if(ht(t,e),kt(e),r&512&&n!==null&&Mn(n,n.return),e.flags&32){var o=e.stateNode;try{Bn(o,"")}catch(R){ge(e,e.return,R)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&l.type==="radio"&&l.name!=null&&qi(o,l),qo(a,i);var v=qo(a,l);for(i=0;i<s.length;i+=2){var k=s[i],S=s[i+1];k==="style"?ta(o,S):k==="dangerouslySetInnerHTML"?Ji(o,S):k==="children"?Bn(o,S):Re(o,k,S,v)}switch(a){case"input":bo(o,l);break;case"textarea":Yi(o,l);break;case"select":var w=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var j=l.value;j!=null?pn(o,!!l.multiple,j,!1):w!==!!l.multiple&&(l.defaultValue!=null?pn(o,!!l.multiple,l.defaultValue,!0):pn(o,!!l.multiple,l.multiple?[]:"",!1))}o[sr]=l}catch(R){ge(e,e.return,R)}}break;case 6:if(ht(t,e),kt(e),r&4){if(e.stateNode===null)throw Error(u(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(R){ge(e,e.return,R)}}break;case 3:if(ht(t,e),kt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Xn(t.containerInfo)}catch(R){ge(e,e.return,R)}break;case 4:ht(t,e),kt(e);break;case 13:ht(t,e),kt(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(wi=we())),r&4&&yu(e);break;case 22:if(k=n!==null&&n.memoizedState!==null,e.mode&1?(be=(v=be)||k,ht(t,e),be=v):ht(t,e),kt(e),r&8192){if(v=e.memoizedState!==null,(e.stateNode.isHidden=v)&&!k&&(e.mode&1)!==0)for(L=e,k=e.child;k!==null;){for(S=L=k;L!==null;){switch(w=L,j=w.child,w.tag){case 0:case 11:case 14:case 15:wr(4,w,w.return);break;case 1:Mn(w,w.return);var D=w.stateNode;if(typeof D.componentWillUnmount=="function"){r=w,n=w.return;try{t=r,D.props=t.memoizedProps,D.state=t.memoizedState,D.componentWillUnmount()}catch(R){ge(r,n,R)}}break;case 5:Mn(w,w.return);break;case 22:if(w.memoizedState!==null){Su(S);continue}}j!==null?(j.return=w,L=j):Su(S)}k=k.sibling}e:for(k=null,S=e;;){if(S.tag===5){if(k===null){k=S;try{o=S.stateNode,v?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(a=S.stateNode,s=S.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=ea("display",i))}catch(R){ge(e,e.return,R)}}}else if(S.tag===6){if(k===null)try{S.stateNode.nodeValue=v?"":S.memoizedProps}catch(R){ge(e,e.return,R)}}else if((S.tag!==22&&S.tag!==23||S.memoizedState===null||S===e)&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===e)break e;for(;S.sibling===null;){if(S.return===null||S.return===e)break e;k===S&&(k=null),S=S.return}k===S&&(k=null),S.sibling.return=S.return,S=S.sibling}}break;case 19:ht(t,e),kt(e),r&4&&yu(e);break;case 21:break;default:ht(t,e),kt(e)}}function kt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(hu(n)){var r=n;break e}n=n.return}throw Error(u(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Bn(o,""),r.flags&=-33);var l=gu(e);gi(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,a=gu(e);hi(e,a,i);break;default:throw Error(u(161))}}catch(s){ge(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tf(e,t,n){L=e,xu(e)}function xu(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var o=L,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||yo;if(!i){var a=o.alternate,s=a!==null&&a.memoizedState!==null||be;a=yo;var v=be;if(yo=i,(be=s)&&!v)for(L=o;L!==null;)i=L,s=i.child,i.tag===22&&i.memoizedState!==null?Pu(o):s!==null?(s.return=i,L=s):Pu(o);for(;l!==null;)L=l,xu(l),l=l.sibling;L=o,yo=a,be=v}ku(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,L=l):ku(e)}}function ku(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:be||wo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!be)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:pt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Ss(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ss(t,i,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var v=t.alternate;if(v!==null){var k=v.memoizedState;if(k!==null){var S=k.dehydrated;S!==null&&Xn(S)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}be||t.flags&512&&mi(t)}catch(w){ge(t,t.return,w)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function Su(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function Pu(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{wo(4,t)}catch(s){ge(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(s){ge(t,o,s)}}var l=t.return;try{mi(t)}catch(s){ge(t,l,s)}break;case 5:var i=t.return;try{mi(t)}catch(s){ge(t,i,s)}}}catch(s){ge(t,t.return,s)}if(t===e){L=null;break}var a=t.sibling;if(a!==null){a.return=t.return,L=a;break}L=t.return}}var nf=Math.ceil,xo=ye.ReactCurrentDispatcher,vi=ye.ReactCurrentOwner,st=ye.ReactCurrentBatchConfig,Y=0,_e=null,Ee=null,Me=0,rt=0,An=It(0),Te=0,xr=null,ln=0,ko=0,yi=0,kr=null,Ye=null,wi=0,On=1/0,Lt=null,So=!1,xi=null,Ht=null,Po=!1,$t=null,Eo=0,Sr=0,ki=null,Co=-1,No=0;function Ve(){return(Y&6)!==0?we():Co!==-1?Co:Co=we()}function Vt(e){return(e.mode&1)===0?1:(Y&2)!==0&&Me!==0?Me&-Me:Ud.transition!==null?(No===0&&(No=ga()),No):(e=ne,e!==0||(e=window.event,e=e===void 0?16:Ca(e.type)),e)}function gt(e,t,n,r){if(50<Sr)throw Sr=0,ki=null,Error(u(185));Qn(e,n,r),((Y&2)===0||e!==_e)&&(e===_e&&((Y&2)===0&&(ko|=n),Te===4&&Qt(e,Me)),Xe(e,r),n===1&&Y===0&&(t.mode&1)===0&&(On=we()+500,Jr&&Ut()))}function Xe(e,t){var n=e.callbackNode;Uc(e,t);var r=Mr(e,e===_e?Me:0);if(r===0)n!==null&&pa(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&pa(n),t===1)e.tag===0?Fd(Cu.bind(null,e)):cs(Cu.bind(null,e)),Md(function(){(Y&6)===0&&Ut()}),n=null;else{switch(va(r)){case 1:n=el;break;case 4:n=ma;break;case 16:n=_r;break;case 536870912:n=ha;break;default:n=_r}n=zu(n,Eu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Eu(e,t){if(Co=-1,No=0,(Y&6)!==0)throw Error(u(327));var n=e.callbackNode;if(In()&&e.callbackNode!==n)return null;var r=Mr(e,e===_e?Me:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=jo(e,r);else{t=r;var o=Y;Y|=2;var l=ju();(_e!==e||Me!==t)&&(Lt=null,On=we()+500,sn(e,t));do try{lf();break}catch(a){Nu(e,a)}while(!0);Ul(),xo.current=l,Y=o,Ee!==null?t=0:(_e=null,Me=0,t=Te)}if(t!==0){if(t===2&&(o=tl(e),o!==0&&(r=o,t=Si(e,o))),t===1)throw n=xr,sn(e,0),Qt(e,r),Xe(e,we()),n;if(t===6)Qt(e,r);else{if(o=e.current.alternate,(r&30)===0&&!rf(o)&&(t=jo(e,r),t===2&&(l=tl(e),l!==0&&(r=l,t=Si(e,l))),t===1))throw n=xr,sn(e,0),Qt(e,r),Xe(e,we()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(u(345));case 2:un(e,Ye,Lt);break;case 3:if(Qt(e,r),(r&130023424)===r&&(t=wi+500-we(),10<t)){if(Mr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Ve(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Tl(un.bind(null,e,Ye,Lt),t);break}un(e,Ye,Lt);break;case 4:if(Qt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-ct(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=we()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*nf(r/1960))-r,10<r){e.timeoutHandle=Tl(un.bind(null,e,Ye,Lt),r);break}un(e,Ye,Lt);break;case 5:un(e,Ye,Lt);break;default:throw Error(u(329))}}}return Xe(e,we()),e.callbackNode===n?Eu.bind(null,e):null}function Si(e,t){var n=kr;return e.current.memoizedState.isDehydrated&&(sn(e,t).flags|=256),e=jo(e,t),e!==2&&(t=Ye,Ye=n,t!==null&&Pi(t)),e}function Pi(e){Ye===null?Ye=e:Ye.push.apply(Ye,e)}function rf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!dt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qt(e,t){for(t&=~yi,t&=~ko,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ct(t),r=1<<n;e[n]=-1,t&=~r}}function Cu(e){if((Y&6)!==0)throw Error(u(327));In();var t=Mr(e,0);if((t&1)===0)return Xe(e,we()),null;var n=jo(e,t);if(e.tag!==0&&n===2){var r=tl(e);r!==0&&(t=r,n=Si(e,r))}if(n===1)throw n=xr,sn(e,0),Qt(e,t),Xe(e,we()),n;if(n===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,un(e,Ye,Lt),Xe(e,we()),null}function Ei(e,t){var n=Y;Y|=1;try{return e(t)}finally{Y=n,Y===0&&(On=we()+500,Jr&&Ut())}}function an(e){$t!==null&&$t.tag===0&&(Y&6)===0&&In();var t=Y;Y|=1;var n=st.transition,r=ne;try{if(st.transition=null,ne=1,e)return e()}finally{ne=r,st.transition=n,Y=t,(Y&6)===0&&Ut()}}function Ci(){rt=An.current,se(An)}function sn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,zd(n)),Ee!==null)for(n=Ee.return;n!==null;){var r=n;switch(Ml(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Xr();break;case 3:Rn(),se(qe),se(Ue),ql();break;case 5:Vl(r);break;case 4:Rn();break;case 13:se(fe);break;case 19:se(fe);break;case 10:Bl(r.type._context);break;case 22:case 23:Ci()}n=n.return}if(_e=e,Ee=e=qt(e.current,null),Me=rt=t,Te=0,xr=null,yi=ko=ln=0,Ye=kr=null,nn!==null){for(t=0;t<nn.length;t++)if(n=nn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}nn=null}return e}function Nu(e,t){do{var n=Ee;try{if(Ul(),uo.current=mo,co){for(var r=pe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}co=!1}if(on=0,Le=je=pe=null,mr=!1,hr=0,vi.current=null,n===null||n.return===null){Te=1,xr=t,Ee=null;break}e:{var l=e,i=n.return,a=n,s=t;if(t=Me,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var v=s,k=a,S=k.tag;if((k.mode&1)===0&&(S===0||S===11||S===15)){var w=k.alternate;w?(k.updateQueue=w.updateQueue,k.memoizedState=w.memoizedState,k.lanes=w.lanes):(k.updateQueue=null,k.memoizedState=null)}var j=Xs(i);if(j!==null){j.flags&=-257,Zs(j,i,a,l,t),j.mode&1&&Ys(l,v,t),t=j,s=v;var D=t.updateQueue;if(D===null){var R=new Set;R.add(s),t.updateQueue=R}else D.add(s);break e}else{if((t&1)===0){Ys(l,v,t),Ni();break e}s=Error(u(426))}}else if(ce&&a.mode&1){var xe=Xs(i);if(xe!==null){(xe.flags&65536)===0&&(xe.flags|=256),Zs(xe,i,a,l,t),Il(zn(s,a));break e}}l=s=zn(s,a),Te!==4&&(Te=2),kr===null?kr=[l]:kr.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var p=Gs(l,s,t);ks(l,p);break e;case 1:a=s;var c=l.type,m=l.stateNode;if((l.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Ht===null||!Ht.has(m)))){l.flags|=65536,t&=-t,l.lanes|=t;var E=Ks(l,a,t);ks(l,E);break e}}l=l.return}while(l!==null)}Lu(n)}catch(M){t=M,Ee===n&&n!==null&&(Ee=n=n.return);continue}break}while(!0)}function ju(){var e=xo.current;return xo.current=mo,e===null?mo:e}function Ni(){(Te===0||Te===3||Te===2)&&(Te=4),_e===null||(ln&268435455)===0&&(ko&268435455)===0||Qt(_e,Me)}function jo(e,t){var n=Y;Y|=2;var r=ju();(_e!==e||Me!==t)&&(Lt=null,sn(e,t));do try{of();break}catch(o){Nu(e,o)}while(!0);if(Ul(),Y=n,xo.current=r,Ee!==null)throw Error(u(261));return _e=null,Me=0,Te}function of(){for(;Ee!==null;)Tu(Ee)}function lf(){for(;Ee!==null&&!_c();)Tu(Ee)}function Tu(e){var t=Ru(e.alternate,e,rt);e.memoizedProps=e.pendingProps,t===null?Lu(e):Ee=t,vi.current=null}function Lu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Xd(n,t,rt),n!==null){Ee=n;return}}else{if(n=Zd(n,t),n!==null){n.flags&=32767,Ee=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Te=6,Ee=null;return}}if(t=t.sibling,t!==null){Ee=t;return}Ee=t=e}while(t!==null);Te===0&&(Te=5)}function un(e,t,n){var r=ne,o=st.transition;try{st.transition=null,ne=1,af(e,t,n,r)}finally{st.transition=o,ne=r}return null}function af(e,t,n,r){do In();while($t!==null);if((Y&6)!==0)throw Error(u(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Bc(e,l),e===_e&&(Ee=_e=null,Me=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Po||(Po=!0,zu(_r,function(){return In(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=st.transition,st.transition=null;var i=ne;ne=1;var a=Y;Y|=4,vi.current=null,ef(e,n),wu(n,e),Nd(Nl),Ir=!!Cl,Nl=Cl=null,e.current=n,tf(n),Dc(),Y=a,ne=i,st.transition=l}else e.current=n;if(Po&&(Po=!1,$t=e,Eo=o),l=e.pendingLanes,l===0&&(Ht=null),Mc(n.stateNode),Xe(e,we()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(So)throw So=!1,e=xi,xi=null,e;return(Eo&1)!==0&&e.tag!==0&&In(),l=e.pendingLanes,(l&1)!==0?e===ki?Sr++:(Sr=0,ki=e):Sr=0,Ut(),null}function In(){if($t!==null){var e=va(Eo),t=st.transition,n=ne;try{if(st.transition=null,ne=16>e?16:e,$t===null)var r=!1;else{if(e=$t,$t=null,Eo=0,(Y&6)!==0)throw Error(u(331));var o=Y;for(Y|=4,L=e.current;L!==null;){var l=L,i=l.child;if((L.flags&16)!==0){var a=l.deletions;if(a!==null){for(var s=0;s<a.length;s++){var v=a[s];for(L=v;L!==null;){var k=L;switch(k.tag){case 0:case 11:case 15:wr(8,k,l)}var S=k.child;if(S!==null)S.return=k,L=S;else for(;L!==null;){k=L;var w=k.sibling,j=k.return;if(mu(k),k===v){L=null;break}if(w!==null){w.return=j,L=w;break}L=j}}}var D=l.alternate;if(D!==null){var R=D.child;if(R!==null){D.child=null;do{var xe=R.sibling;R.sibling=null,R=xe}while(R!==null)}}L=l}}if((l.subtreeFlags&2064)!==0&&i!==null)i.return=l,L=i;else e:for(;L!==null;){if(l=L,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:wr(9,l,l.return)}var p=l.sibling;if(p!==null){p.return=l.return,L=p;break e}L=l.return}}var c=e.current;for(L=c;L!==null;){i=L;var m=i.child;if((i.subtreeFlags&2064)!==0&&m!==null)m.return=i,L=m;else e:for(i=c;L!==null;){if(a=L,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:wo(9,a)}}catch(M){ge(a,a.return,M)}if(a===i){L=null;break e}var E=a.sibling;if(E!==null){E.return=a.return,L=E;break e}L=a.return}}if(Y=o,Ut(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(Dr,e)}catch{}r=!0}return r}finally{ne=n,st.transition=t}}return!1}function _u(e,t,n){t=zn(n,t),t=Gs(e,t,1),e=Wt(e,t,1),t=Ve(),e!==null&&(Qn(e,1,t),Xe(e,t))}function ge(e,t,n){if(e.tag===3)_u(e,e,n);else for(;t!==null;){if(t.tag===3){_u(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ht===null||!Ht.has(r))){e=zn(n,e),e=Ks(t,e,1),t=Wt(t,e,1),e=Ve(),t!==null&&(Qn(t,1,e),Xe(t,e));break}}t=t.return}}function sf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ve(),e.pingedLanes|=e.suspendedLanes&n,_e===e&&(Me&n)===n&&(Te===4||Te===3&&(Me&130023424)===Me&&500>we()-wi?sn(e,0):yi|=n),Xe(e,t)}function Du(e,t){t===0&&((e.mode&1)===0?t=1:(t=zr,zr<<=1,(zr&130023424)===0&&(zr=4194304)));var n=Ve();e=Nt(e,t),e!==null&&(Qn(e,t,n),Xe(e,n))}function uf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Du(e,n)}function cf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(t),Du(e,n)}var Ru;Ru=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||qe.current)Ke=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ke=!1,Yd(e,t,n);Ke=(e.flags&131072)!==0}else Ke=!1,ce&&(t.flags&1048576)!==0&&ds(t,to,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;vo(e,t),e=t.pendingProps;var o=Cn(t,Ue.current);Dn(t,n),o=Yl(null,t,r,e,o,n);var l=Xl();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ge(r)?(l=!0,Zr(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Hl(t),o.updater=ho,t.stateNode=o,o._reactInternals=t,ri(t,r,e,n),t=ai(null,t,r,!0,l,n)):(t.tag=0,ce&&l&&zl(t),$e(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(vo(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=ff(r),e=pt(r,e),o){case 0:t=ii(null,t,r,e,n);break e;case 1:t=ou(null,t,r,e,n);break e;case 11:t=Js(null,t,r,e,n);break e;case 14:t=eu(null,t,r,pt(r.type,e),n);break e}throw Error(u(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:pt(r,o),ii(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:pt(r,o),ou(e,t,r,o,n);case 3:e:{if(lu(t),e===null)throw Error(u(387));r=t.pendingProps,l=t.memoizedState,o=l.element,xs(e,t),ao(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=zn(Error(u(423)),t),t=iu(e,t,r,n,o);break e}else if(r!==o){o=zn(Error(u(424)),t),t=iu(e,t,r,n,o);break e}else for(nt=Ot(t.stateNode.containerInfo.firstChild),tt=t,ce=!0,ft=null,n=ys(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Tn(),r===o){t=Tt(e,t,n);break e}$e(e,t,r,n)}t=t.child}return t;case 5:return Ps(t),e===null&&Ol(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,jl(r,o)?i=null:l!==null&&jl(r,l)&&(t.flags|=32),ru(e,t),$e(e,t,i,n),t.child;case 6:return e===null&&Ol(t),null;case 13:return au(e,t,n);case 4:return $l(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ln(t,null,r,n):$e(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:pt(r,o),Js(e,t,r,o,n);case 7:return $e(e,t,t.pendingProps,n),t.child;case 8:return $e(e,t,t.pendingProps.children,n),t.child;case 12:return $e(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,ie(oo,r._currentValue),r._currentValue=i,l!==null)if(dt(l.value,i)){if(l.children===o.children&&!qe.current){t=Tt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var a=l.dependencies;if(a!==null){i=l.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(l.tag===1){s=jt(-1,n&-n),s.tag=2;var v=l.updateQueue;if(v!==null){v=v.shared;var k=v.pending;k===null?s.next=s:(s.next=k.next,k.next=s),v.pending=s}}l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),Wl(l.return,n,t),a.lanes|=n;break}s=s.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(u(341));i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Wl(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}$e(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Dn(t,n),o=it(o),r=r(o),t.flags|=1,$e(e,t,r,n),t.child;case 14:return r=t.type,o=pt(r,t.pendingProps),o=pt(r.type,o),eu(e,t,r,o,n);case 15:return tu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:pt(r,o),vo(e,t),t.tag=1,Ge(r)?(e=!0,Zr(t)):e=!1,Dn(t,n),Qs(t,r,o),ri(t,r,o,n),ai(null,t,r,!0,e,n);case 19:return uu(e,t,n);case 22:return nu(e,t,n)}throw Error(u(156,t.tag))};function zu(e,t){return fa(e,t)}function df(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,n,r){return new df(e,t,n,r)}function ji(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ff(e){if(typeof e=="function")return ji(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ne)return 11;if(e===He)return 14}return 2}function qt(e,t){var n=e.alternate;return n===null?(n=ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function To(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")ji(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Se:return cn(n.children,o,l,t);case ee:i=8,o|=8;break;case me:return e=ut(12,n,t,o|2),e.elementType=me,e.lanes=l,e;case re:return e=ut(13,n,t,o),e.elementType=re,e.lanes=l,e;case Fe:return e=ut(19,n,t,o),e.elementType=Fe,e.lanes=l,e;case he:return Lo(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Pe:i=10;break e;case Ie:i=9;break e;case Ne:i=11;break e;case He:i=14;break e;case Qe:i=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=ut(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function cn(e,t,n,r){return e=ut(7,e,r,t),e.lanes=n,e}function Lo(e,t,n,r){return e=ut(22,e,r,t),e.elementType=he,e.lanes=n,e.stateNode={isHidden:!1},e}function Ti(e,t,n){return e=ut(6,e,null,t),e.lanes=n,e}function Li(e,t,n){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function pf(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=nl(0),this.expirationTimes=nl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function _i(e,t,n,r,o,l,i,a,s){return e=new pf(e,t,n,a,s),t===1?(t=1,l===!0&&(t|=8)):t=0,l=ut(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hl(l),e}function mf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ce,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Mu(e){if(!e)return Ft;e=e._reactInternals;e:{if(Xt(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ge(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var n=e.type;if(Ge(n))return ss(e,n,t)}return t}function Au(e,t,n,r,o,l,i,a,s){return e=_i(n,r,!0,e,o,l,i,a,s),e.context=Mu(null),n=e.current,r=Ve(),o=Vt(n),l=jt(r,o),l.callback=t??null,Wt(n,l,o),e.current.lanes=o,Qn(e,o,r),Xe(e,r),e}function _o(e,t,n,r){var o=t.current,l=Ve(),i=Vt(o);return n=Mu(n),t.context===null?t.context=n:t.pendingContext=n,t=jt(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Wt(o,t,i),e!==null&&(gt(e,o,i,l),io(e,o,i)),i}function Do(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ou(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Di(e,t){Ou(e,t),(e=e.alternate)&&Ou(e,t)}function hf(){return null}var Iu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ri(e){this._internalRoot=e}Ro.prototype.render=Ri.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));_o(e,t,null,null)},Ro.prototype.unmount=Ri.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;an(function(){_o(null,e,null,null)}),t[St]=null}};function Ro(e){this._internalRoot=e}Ro.prototype.unstable_scheduleHydration=function(e){if(e){var t=xa();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zt.length&&t!==0&&t<zt[n].priority;n++);zt.splice(n,0,e),n===0&&Pa(e)}};function zi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Fu(){}function gf(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var v=Do(i);l.call(v)}}var i=Au(t,r,e,0,null,!1,!1,"",Fu);return e._reactRootContainer=i,e[St]=i.current,ir(e.nodeType===8?e.parentNode:e),an(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var a=r;r=function(){var v=Do(s);a.call(v)}}var s=_i(e,0,!1,null,null,!1,!1,"",Fu);return e._reactRootContainer=s,e[St]=s.current,ir(e.nodeType===8?e.parentNode:e),an(function(){_o(t,s,n,r)}),s}function Mo(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var a=o;o=function(){var s=Do(i);a.call(s)}}_o(t,i,e,o)}else i=gf(n,t,e,o,r);return Do(i)}ya=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Vn(t.pendingLanes);n!==0&&(rl(t,n|1),Xe(t,we()),(Y&6)===0&&(On=we()+500,Ut()))}break;case 13:an(function(){var r=Nt(e,1);if(r!==null){var o=Ve();gt(r,e,1,o)}}),Di(e,1)}},ol=function(e){if(e.tag===13){var t=Nt(e,134217728);if(t!==null){var n=Ve();gt(t,e,134217728,n)}Di(e,134217728)}},wa=function(e){if(e.tag===13){var t=Vt(e),n=Nt(e,t);if(n!==null){var r=Ve();gt(n,e,t,r)}Di(e,t)}},xa=function(){return ne},ka=function(e,t){var n=ne;try{return ne=e,t()}finally{ne=n}},Yo=function(e,t,n){switch(t){case"input":if(bo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Yr(r);if(!o)throw Error(u(90));Vi(r),bo(r,o)}}}break;case"textarea":Yi(e,n);break;case"select":t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}},la=Ei,ia=an;var vf={usingClientEntryPoint:!1,Events:[ur,Pn,Yr,ra,oa,Ei]},Pr={findFiberByHostInstance:Zt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yf={bundleType:Pr.bundleType,version:Pr.version,rendererPackageName:Pr.rendererPackageName,rendererConfig:Pr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ye.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ca(e),e===null?null:e.stateNode},findFiberByHostInstance:Pr.findFiberByHostInstance||hf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ao=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ao.isDisabled&&Ao.supportsFiber)try{Dr=Ao.inject(yf),vt=Ao}catch{}}return Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vf,Ze.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zi(t))throw Error(u(200));return mf(e,t,null,n)},Ze.createRoot=function(e,t){if(!zi(e))throw Error(u(299));var n=!1,r="",o=Iu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=_i(e,1,!1,null,null,n,!1,r,o),e[St]=t.current,ir(e.nodeType===8?e.parentNode:e),new Ri(t)},Ze.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=ca(t),e=e===null?null:e.stateNode,e},Ze.flushSync=function(e){return an(e)},Ze.hydrate=function(e,t,n){if(!zo(t))throw Error(u(200));return Mo(null,e,t,!0,n)},Ze.hydrateRoot=function(e,t,n){if(!zi(e))throw Error(u(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Iu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Au(t,null,e,1,n??null,o,!1,l,i),e[St]=t.current,ir(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Ro(t)},Ze.render=function(e,t,n){if(!zo(t))throw Error(u(200));return Mo(null,e,t,!1,n)},Ze.unmountComponentAtNode=function(e){if(!zo(e))throw Error(u(40));return e._reactRootContainer?(an(function(){Mo(null,null,e,!1,function(){e._reactRootContainer=null,e[St]=null})}),!0):!1},Ze.unstable_batchedUpdates=Ei,Ze.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!zo(n))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return Mo(e,t,n,!1,r)},Ze.version="18.3.1-next-f1338f8080-20240426",Ze}var Qu;function jf(){if(Qu)return Oi.exports;Qu=1;function g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g)}catch(d){console.error(d)}}return g(),Oi.exports=Nf(),Oi.exports}var qu;function Tf(){if(qu)return Oo;qu=1;var g=jf();return Oo.createRoot=g.createRoot,Oo.hydrateRoot=g.hydrateRoot,Oo}var Lf=Tf();const _f=oc(Lf),Df="modulepreload",Rf=function(g,d){return new URL(g,d).href},Gu={},fn=function(d,u,y){let P=Promise.resolve();if(u&&u.length>0){let F=function(V){return Promise.all(V.map(O=>Promise.resolve(O).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};const z=document.getElementsByTagName("link"),A=document.querySelector("meta[property=csp-nonce]"),K=(A==null?void 0:A.nonce)||(A==null?void 0:A.getAttribute("nonce"));P=F(u.map(V=>{if(V=Rf(V,y),V in Gu)return;Gu[V]=!0;const O=V.endsWith(".css"),T=O?'[rel="stylesheet"]':"";if(!!y)for(let U=z.length-1;U>=0;U--){const B=z[U];if(B.href===V&&(!O||B.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${V}"]${T}`))return;const I=document.createElement("link");if(I.rel=O?"stylesheet":Df,O||(I.as="script"),I.crossOrigin="",I.href=V,K&&I.setAttribute("nonce",K),document.head.appendChild(I),O)return new Promise((U,B)=>{I.addEventListener("load",U),I.addEventListener("error",()=>B(new Error(`Unable to preload CSS for ${V}`)))})}))}function C(F){const z=new Event("vite:preloadError",{cancelable:!0});if(z.payload=F,window.dispatchEvent(z),!z.defaultPrevented)throw F}return P.then(F=>{for(const z of F||[])z.status==="rejected"&&C(z.reason);return d().catch(C)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */var Fn;(function(g){g.Unimplemented="UNIMPLEMENTED",g.Unavailable="UNAVAILABLE"})(Fn||(Fn={}));class Ui extends Error{constructor(d,u,y){super(d),this.message=d,this.code=u,this.data=y}}const zf=g=>{var d,u;return g!=null&&g.androidBridge?"android":!((u=(d=g==null?void 0:g.webkit)===null||d===void 0?void 0:d.messageHandlers)===null||u===void 0)&&u.bridge?"ios":"web"},Mf=g=>{const d=g.CapacitorCustomPlatform||null,u=g.Capacitor||{},y=u.Plugins=u.Plugins||{},P=()=>d!==null?d.name:zf(g),C=()=>P()!=="web",F=O=>{const T=K.get(O);return!!(T!=null&&T.platforms.has(P())||z(O))},z=O=>{var T;return(T=u.PluginHeaders)===null||T===void 0?void 0:T.find(oe=>oe.name===O)},A=O=>g.console.error(O),K=new Map,V=(O,T={})=>{const oe=K.get(O);if(oe)return console.warn(`Capacitor plugin "${O}" already registered. Cannot register plugins twice.`),oe.proxy;const I=P(),U=z(O);let B;const ke=async()=>(!B&&I in T?B=typeof T[I]=="function"?B=await T[I]():B=T[I]:d!==null&&!B&&"web"in T&&(B=typeof T.web=="function"?B=await T.web():B=T.web),B),ve=(ee,me)=>{var Pe,Ie;if(U){const Ne=U==null?void 0:U.methods.find(re=>me===re.name);if(Ne)return Ne.rtype==="promise"?re=>u.nativePromise(O,me.toString(),re):(re,Fe)=>u.nativeCallback(O,me.toString(),re,Fe);if(ee)return(Pe=ee[me])===null||Pe===void 0?void 0:Pe.bind(ee)}else{if(ee)return(Ie=ee[me])===null||Ie===void 0?void 0:Ie.bind(ee);throw new Ui(`"${O}" plugin is not implemented on ${I}`,Fn.Unimplemented)}},Re=ee=>{let me;const Pe=(...Ie)=>{const Ne=ke().then(re=>{const Fe=ve(re,ee);if(Fe){const He=Fe(...Ie);return me=He==null?void 0:He.remove,He}else throw new Ui(`"${O}.${ee}()" is not implemented on ${I}`,Fn.Unimplemented)});return ee==="addListener"&&(Ne.remove=async()=>me()),Ne};return Pe.toString=()=>`${ee.toString()}() { [capacitor code] }`,Object.defineProperty(Pe,"name",{value:ee,writable:!1,configurable:!1}),Pe},ye=Re("addListener"),Oe=Re("removeListener"),Ce=(ee,me)=>{const Pe=ye({eventName:ee},me).then(re=>re),Ie=async()=>{const re=await Pe;await Oe({eventName:ee,callbackId:re})},Ne=new Promise(re=>Pe.then(()=>re({remove:Ie})));return Ne.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Ie()},Ne},Se=new Proxy({},{get(ee,me){switch(me){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return U?Ce:ye;case"removeListener":return Oe;default:return Re(me)}}});return y[O]=Se,K.set(O,{name:O,proxy:Se,platforms:new Set([...Object.keys(T),...U?[I]:[]])}),Se};return u.convertFileSrc||(u.convertFileSrc=O=>O),u.getPlatform=P,u.handleError=A,u.isNativePlatform=C,u.isPluginAvailable=F,u.registerPlugin=V,u.Exception=Ui,u.DEBUG=!!u.DEBUG,u.isLoggingEnabled=!!u.isLoggingEnabled,u},Af=g=>g.Capacitor=Mf(g),Wi=Af(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Bo=Wi.registerPlugin;class $i{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(d,u){let y=!1;this.listeners[d]||(this.listeners[d]=[],y=!0),this.listeners[d].push(u);const C=this.windowListeners[d];C&&!C.registered&&this.addWindowListener(C),y&&this.sendRetainedArgumentsForEvent(d);const F=async()=>this.removeListener(d,u);return Promise.resolve({remove:F})}async removeAllListeners(){this.listeners={};for(const d in this.windowListeners)this.removeWindowListener(this.windowListeners[d]);this.windowListeners={}}notifyListeners(d,u,y){const P=this.listeners[d];if(!P){if(y){let C=this.retainedEventArguments[d];C||(C=[]),C.push(u),this.retainedEventArguments[d]=C}return}P.forEach(C=>C(u))}hasListeners(d){var u;return!!(!((u=this.listeners[d])===null||u===void 0)&&u.length)}registerWindowListener(d,u){this.windowListeners[u]={registered:!1,windowEventName:d,pluginEventName:u,handler:y=>{this.notifyListeners(u,y)}}}unimplemented(d="not implemented"){return new Wi.Exception(d,Fn.Unimplemented)}unavailable(d="not available"){return new Wi.Exception(d,Fn.Unavailable)}async removeListener(d,u){const y=this.listeners[d];if(!y)return;const P=y.indexOf(u);P!==-1&&this.listeners[d].splice(P,1),this.listeners[d].length||this.removeWindowListener(this.windowListeners[d])}addWindowListener(d){window.addEventListener(d.windowEventName,d.handler),d.registered=!0}removeWindowListener(d){d&&(window.removeEventListener(d.windowEventName,d.handler),d.registered=!1)}sendRetainedArgumentsForEvent(d){const u=this.retainedEventArguments[d];u&&(delete this.retainedEventArguments[d],u.forEach(y=>{this.notifyListeners(d,y)}))}}const Ku=g=>encodeURIComponent(g).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Yu=g=>g.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Of extends $i{async getCookies(){const d=document.cookie,u={};return d.split(";").forEach(y=>{if(y.length<=0)return;let[P,C]=y.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");P=Yu(P).trim(),C=Yu(C).trim(),u[P]=C}),u}async setCookie(d){try{const u=Ku(d.key),y=Ku(d.value),P=d.expires?`; expires=${d.expires.replace("expires=","")}`:"",C=(d.path||"/").replace("path=",""),F=d.url!=null&&d.url.length>0?`domain=${d.url}`:"";document.cookie=`${u}=${y||""}${P}; path=${C}; ${F};`}catch(u){return Promise.reject(u)}}async deleteCookie(d){try{document.cookie=`${d.key}=; Max-Age=0`}catch(u){return Promise.reject(u)}}async clearCookies(){try{const d=document.cookie.split(";")||[];for(const u of d)document.cookie=u.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(d){return Promise.reject(d)}}async clearAllCookies(){try{await this.clearCookies()}catch(d){return Promise.reject(d)}}}Bo("CapacitorCookies",{web:()=>new Of});const If=async g=>new Promise((d,u)=>{const y=new FileReader;y.onload=()=>{const P=y.result;d(P.indexOf(",")>=0?P.split(",")[1]:P)},y.onerror=P=>u(P),y.readAsDataURL(g)}),Ff=(g={})=>{const d=Object.keys(g);return Object.keys(g).map(P=>P.toLocaleLowerCase()).reduce((P,C,F)=>(P[C]=g[d[F]],P),{})},Uf=(g,d=!0)=>g?Object.entries(g).reduce((y,P)=>{const[C,F]=P;let z,A;return Array.isArray(F)?(A="",F.forEach(K=>{z=d?encodeURIComponent(K):K,A+=`${C}=${z}&`}),A.slice(0,-1)):(z=d?encodeURIComponent(F):F,A=`${C}=${z}`),`${y}&${A}`},"").substr(1):null,Bf=(g,d={})=>{const u=Object.assign({method:g.method||"GET",headers:g.headers},d),P=Ff(g.headers)["content-type"]||"";if(typeof g.data=="string")u.body=g.data;else if(P.includes("application/x-www-form-urlencoded")){const C=new URLSearchParams;for(const[F,z]of Object.entries(g.data||{}))C.set(F,z);u.body=C.toString()}else if(P.includes("multipart/form-data")||g.data instanceof FormData){const C=new FormData;if(g.data instanceof FormData)g.data.forEach((z,A)=>{C.append(A,z)});else for(const z of Object.keys(g.data))C.append(z,g.data[z]);u.body=C;const F=new Headers(u.headers);F.delete("content-type"),u.headers=F}else(P.includes("application/json")||typeof g.data=="object")&&(u.body=JSON.stringify(g.data));return u};class Wf extends $i{async request(d){const u=Bf(d,d.webFetchExtra),y=Uf(d.params,d.shouldEncodeUrlParams),P=y?`${d.url}?${y}`:d.url,C=await fetch(P,u),F=C.headers.get("content-type")||"";let{responseType:z="text"}=C.ok?d:{};F.includes("application/json")&&(z="json");let A,K;switch(z){case"arraybuffer":case"blob":K=await C.blob(),A=await If(K);break;case"json":A=await C.json();break;case"document":case"text":default:A=await C.text()}const V={};return C.headers.forEach((O,T)=>{V[T]=O}),{data:A,headers:V,status:C.status,url:C.url}}async get(d){return this.request(Object.assign(Object.assign({},d),{method:"GET"}))}async post(d){return this.request(Object.assign(Object.assign({},d),{method:"POST"}))}async put(d){return this.request(Object.assign(Object.assign({},d),{method:"PUT"}))}async patch(d){return this.request(Object.assign(Object.assign({},d),{method:"PATCH"}))}async delete(d){return this.request(Object.assign(Object.assign({},d),{method:"DELETE"}))}}Bo("CapacitorHttp",{web:()=>new Wf});var Xu;(function(g){g.Dark="DARK",g.Light="LIGHT",g.Default="DEFAULT"})(Xu||(Xu={}));var Zu;(function(g){g.StatusBar="StatusBar",g.NavigationBar="NavigationBar"})(Zu||(Zu={}));class bf extends $i{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Bo("SystemBars",{web:()=>new bf});const Hf=Bo("SplashScreen",{web:()=>fn(()=>import("./web-DbrAR2lm.js"),[],import.meta.url).then(g=>new g.SplashScreenWeb)});/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=g=>g==null?void 0:g.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Vf(g,d,u=[]){if(d==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:$f(g),size:24,node:d,...u.length>0?{aliases:u}:{}}}/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=g=>{let d="",u=!1;for(const y of g){if(y==="-"||y==="_"||y<=" "){u=d.length>0;continue}d.length===0?d+=y.toLowerCase():d+=u?y.toUpperCase():y,u=!1}return d};/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=g=>{const d=Qf(g);return d.charAt(0).toUpperCase()+d.slice(1)};/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bi=(...g)=>g.filter((d,u,y)=>!!d&&d.trim()!==""&&y.indexOf(d)===u).join(" ").trim();/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Bi(g){return g!=null}function Gf(g,d={}){var T,oe;const u=d.attributeNames??{},y=I=>u[I]??I,P=g.size??g.width??dn.width,C=g.size??g.height??dn.height,F=((T=g.aliases)==null?void 0:T.filter(I=>typeof I=="string"&&I.trim()!=="").map(I=>`lucide-${I}`))??[],z=[...g.name?[`lucide-${g.name}`]:[],...F],A=((oe=d.className)==null?void 0:oe.split(" ").filter(Boolean))??[],K=d.includeDefaultClasses===!1?bi(...A):bi("lucide",...z,...A),V=d.absoluteStrokeWidth?Number(d.strokeWidth??dn["stroke-width"])*Number(g.size??g.width??dn.width)/Number(d.size??d.width??dn.width):d.strokeWidth??dn["stroke-width"];return["svg",{...Object.entries(dn).reduce((I,[U,B])=>(I[y(U)]=B,I),{}),..."color"in d&&d.color&&{[y("stroke")]:d.color},..."size"in d&&Bi(d.size)&&{[y("width")]:d.size,[y("height")]:d.size},..."width"in d&&Bi(d.width)&&{[y("width")]:d.width},..."height"in d&&Bi(d.height)&&{[y("height")]:d.height},[y("stroke-width")]:V,...K&&{[y("class")]:K},[y("viewBox")]:`0 0 ${P} ${C}`,...d.hasA11yProp===!1?{[y("aria-hidden")]:"true"}:{},..."attributes"in d&&d.attributes},g.node.map(I=>{const[U,B,ke]=I,ve=d.nonScalingStroke?{[y("vector-effect")]:"non-scaling-stroke",...B}:B;return ke?[U,ve,ke]:[U,ve]})]}/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Kf(g,d={}){return Gf(g,{...d,attributeNames:{...d.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=g=>{for(const d in g)if(d.startsWith("aria-")||d==="role"||d==="title")return!0;return!1},Xf=de.createContext({}),Zf=()=>de.useContext(Xf),Jf=de.forwardRef(({color:g,size:d,width:u,height:y,strokeWidth:P,absoluteStrokeWidth:C,nonScalingStroke:F,className:z="",children:A,iconNode:K=[],icon:V={node:K,aliases:[],size:24},...O},T)=>{const{size:oe=24,strokeWidth:I=2,absoluteStrokeWidth:U=!1,nonScalingStroke:B=!1,color:ke="currentColor",className:ve=""}=Zf()??{},Re=!!A||Yf(O),[ye,Oe,Ce=[]]=Kf(V,{color:g??ke,width:u??d??oe,height:y??d??oe,strokeWidth:P??I,absoluteStrokeWidth:C??U,nonScalingStroke:F??B,className:bi(ve,z),hasA11yProp:Re,attributes:O});return de.createElement(ye,{ref:T,...Oe},[...Ce.map(([Se,ee])=>de.createElement(Se,ee)),...Array.isArray(A)?A:[A]])});/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Ae(g,d=[],u=[]){const y=typeof g=="string"?Vf(g,d,u):g,P=de.forwardRef(({className:C,...F},z)=>de.createElement(Jf,{ref:z,icon:y,className:C,...F}));return y.name&&(P.displayName=qf(y.name)),P}/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lc={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};lc.node;const Ju=Ae(lc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ic={name:"building-complex",size:24,node:[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],aliases:["building-2"]};ic.node;const Io=Ae(ic);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ac={name:"calendar-days",size:24,node:[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]]};ac.node;const ep=Ae(ac);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sc={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};sc.node;const tp=Ae(sc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uc={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};uc.node;const np=Ae(uc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cc={name:"circle-user-round",size:24,node:[["path",{d:"M17.925 20.056a6 6 0 0 0-11.851.001",key:"z69sun"}],["circle",{cx:"12",cy:"11",r:"4",key:"1gt34v"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],aliases:["user-circle-2"]};cc.node;const rp=Ae(cc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dc={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]};dc.node;const op=Ae(dc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fc={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};fc.node;const Kt=Ae(fc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pc={name:"folder-kanban",size:24,node:[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M12 10v2",key:"hh53o1"}],["path",{d:"M16 10v6",key:"1d6xys"}]]};pc.node;const Fo=Ae(pc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mc={name:"hard-hat",size:24,node:[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5",key:"1p9q5i"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3",key:"1hnv84"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6",key:"9ciidu"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1",key:"g3x8cw"}]]};mc.node;const Uo=Ae(mc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hc={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};hc.node;const ec=Ae(hc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gc={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};gc.node;const lp=Ae(gc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vc={name:"leaf",size:24,node:[["path",{d:"M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",key:"1wjnjv"}],["path",{d:"M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13",key:"c1ejpn"}]]};vc.node;const tc=Ae(vc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yc={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};yc.node;const ip=Ae(yc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};wc.node;const ap=Ae(wc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc={name:"receipt-text",size:24,node:[["path",{d:"M13 16H8",key:"wsln4y"}],["path",{d:"M14 8H8",key:"1l3xfs"}],["path",{d:"M16 12H8",key:"1fr5h0"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]]};xc.node;const Yt=Ae(xc);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};kc.node;const sp=Ae(kc),nc={en:{appName:"SHREYA",appSubtitle:"ECOSITE MANAGER",workspace:"WORKSPACE",dashboardNav:"Dashboard",quotations:"Quotations",billingInvoices:"Billing & Invoices",laborManagement:"Labour Management",projectHandling:"Project Handling",logout:"Logout",buildToday:"Build Today",betterTomorrow:"For a Better Tomorrow",logoutAlert:"Logged out successfully",nameOfClient:"NAME OF CLIENT",nameOfProject:"NAME OF PROJECT",contactNoLabel:"Contact No.",topPlan:"Plan",topTrack:"Track",topBuild:"Build",topGrow:"Grow",siteManager:"Site Manager",workspaceSub:"EcoSite Workspace",yourWorkspace:"YOUR WORKSPACE",welcomeBack:"Welcome back,",welcomeDesc:"Manage your construction projects, billing, quotations and labour operations — all in one place.",workOrganized:"Work organized",buildSustainably:"Build sustainably",getThingsDone:"GET THINGS DONE",exploreModules:"Explore Modules",modulesLabel:"MODULES",openModule:"Open module",billingTitle:"Billing & Invoices",billingDesc:"Create and manage bills, payments and expense history.",quotationsTitle:"Quotations",quotationsDesc:"Prepare quotations, manage offers and track status.",labourTitle:"Labour Management",labourDesc:"Manage workers, attendance and wage records.",projectsTitle:"Project Handling",projectsDesc:"Manage construction sites, work and project progress.",projectWorkspace:"Project Workspace",projectWorkspaceSub:"Keep your construction work organized",openProjects:"Open projects",workspaceBannerTitle:"Everything for your site, in one workspace",workspaceBannerDesc:"Open Project Handling to add and manage construction projects. Use the modules above to manage quotations, bills and labour records.",quickActions:"Quick Actions",quickActionsSub:"Shortcuts to your daily work",newBill:"New Bill",newQuotation:"New Quotation",addLabour:"Add Labour",openProjects:"Open Projects",totalInvoices:"Total Invoices",totalBilling:"Total Billing",gstInvoices:"GST Invoices",footerTitle:"SHREYA EcoSite Manager",footerSlogan:"Build smarter. Build greener.",navHome:"Home",navProjects:"Projects",navLabour:"Labour",navBilling:"Billing",invoicesTitle:"Invoices & Billing",invoicesSub:"Manage project billing, GST and client invoices.",createNewInvoice:"Create New Invoice",invoiceNo:"Invoice No.",clientName:"Client Name",billingType:"Billing Type",date:"Date",finalAmount:"Final Amount",action:"Action",loadingInvoices:"Loading invoices...",noInvoicesYet:"No invoices yet",createFirstInvoice:"Create your first invoice to get started.",invoiceRecords:"Invoice Records",allGeneratedInvoices:"All generated project invoices",viewInvoice:"View Invoice",viewPdf:"View PDF",printSavePdf:"Print / Save PDF",cancel:"Cancel",saveGenerate:"Save & Generate Invoice",withGst:"With GST",withoutGst:"Without GST",gstRate:"GST Rate",laborPageTitle:"Labor Management & Payment Reports",laborPageSub:"Manage all registered site workers, track attendance, and process payouts",addNewLabor:"Add New Labor",laborDirectory:"Labor Directory",calendarAttendance:"Calendar Attendance",wageReports:"Wage Reports",dailyCharges:"Daily Charges",perDay:"/ day",viewDocs:"View Docs",selectAttendanceDate:"Select Attendance Date (dd/mm/yyyy)",workerRosterFor:"Worker Roster for",present:"Present",halfDay:"Half Day",absent:"Absent",notMarked:"Not Marked",past7DaysMatrix:"Past 7 Days Attendance Matrix",worker:"Worker",totalDaysCount:"Total Days Count",totalPaymentDue:"Total Payment Due",days:"Days",loadingProjects:"Loading your projects...",constructionWorkspace:"CONSTRUCTION WORKSPACE",projectManagementTitle:"Project Management",projectManagementSub:"Manage construction projects, site assets, engineering documents and material expenses.",createProject:"Create Project",noProjectsYet:"No projects created yet",noProjectsDesc:"Start organizing your construction work by creating your first project.",createFirstProject:"Create Your First Project",activeWorkspace:"ACTIVE WORKSPACE",addProject:"Add Project",delete:"Delete",inProgress:"In Progress",started:"Started",na:"N/A",locationNotSpecified:"Location not specified",clientNotSpecified:"Client not specified",projectBadge:"PROJECT",projectAssets:"PROJECT ASSETS",uploadedFiles:"Uploaded files",sitePhotosStat:"SITE PHOTOS",progressImages:"Progress images",documentsStat:"DOCUMENTS",projectRecords:"Project records",materialExpenses:"MATERIAL EXPENSES",billsRecorded:"bills recorded",projectResources:"PROJECT RESOURCES",projectFilesRecords:"Project Files & Records",projectFilesRecordsSub:"Everything related to this construction project, organized in one place.",uploadMaterialBill:"Upload Material Bill",uploadDocument:"Upload Document",uploadAsset:"Upload Asset",tabPhotosLabel:"Site Photos",tabPhotosDesc:"Construction progress",tabPlansLabel:"Floor Plans",tabPlansDesc:"Drawings and layouts",tabGalleryLabel:"Project Gallery",tabGalleryDesc:"Project visuals",tabDocsLabel:"Documents",tabDocsDesc:"Engineering files",tabBillsLabel:"Material Bills",tabBillsDesc:"Purchase records",filesCount:"FILES",documentsCount:"DOCUMENTS",noFilesUploadedYet:"No files uploaded yet",uploadFirstFilePrompt:"Upload your first {type} to keep your project records organized.",uploadFirstFile:"Upload First File",preview:"Preview",floorPlanBadge:"FLOOR PLAN",galleryBadge:"GALLERY",sitePhotoBadge:"SITE PHOTO",untitledAsset:"Untitled Asset",uploadedOn:"Uploaded",engineeringDocuments:"Engineering Documents",engineeringDocumentsSub:"Approved municipal and engineering project files.",noDocumentsAvailable:"No documents available",noDocumentsDesc:"Store drawings, approvals, PDFs and other engineering documents here.",fileUnavailable:"File",fileSizeUnavailable:"File size unavailable",view:"View",deleteDocument:"Delete document",expenseTracking:"EXPENSE TRACKING",materialPurchaseRecords:"Material Purchase Records",materialPurchaseRecordsSub:"Track construction material purchases and vendor bills.",totalRecordedExpense:"TOTAL RECORDED EXPENSE",invoicesCount:"invoices",invoiceNumber:"Invoice Number",vendor:"Vendor",category:"Category",amountCol:"Amount",actionCol:"Action",noMaterialBillsRecorded:"No material bills recorded",uploadedBillsAppearHere:"Uploaded purchase bills will appear here.",generalVendor:"General Vendor",generalCategory:"General",deleteBill:"Delete bill",createNewProjectTitle:"Create New Project",createNewProjectSub:"Add a new construction workspace.",projectNameLabel:"PROJECT NAME *",projectNamePlaceholder:"e.g. Skyline Heights Tower B",siteLocationLabel:"SITE LOCATION",siteLocationSample:"e.g. Baramati MIDC",clientNameLabel:"CLIENT NAME",clientNameSample:"e.g. Rameshwar Builders",creating:"Creating...",uploadSiteDocument:"Upload Site Document",uploadRecordTo:"Add a new record to {project}.",vendorSupplierLabel:"VENDOR / SUPPLIER NAME *",vendorSample:"e.g. UltraTech Cement Ltd",materialCategoryLabel:"MATERIAL CATEGORY",catRawMaterials:"Raw Materials (Cement/Steel)",catElectricalPlumbing:"Electrical & Plumbing",catFinishingTiles:"Finishing & Tiles",catLaborEquipment:"Labor & Equipment",billAmountLabel:"BILL AMOUNT (₹) *",assetTitleLabel:"ASSET TITLE / DESCRIPTION *",assetTitleSample:"e.g. Second Floor Slab Casting",selectFileFromDevice:"SELECT FILE FROM DEVICE",fileSelectedSuccess:"File selected successfully",chooseFileToUpload:"Choose a file to upload",docFileTypes:"PDF, DOC and DOCX files",imageFileTypes:"Select an image from your device",uploadPreviewAlt:"Upload preview",previewReady:"Preview ready",fileReadyToSave:"File selected and ready to save.",uploadAndSave:"Upload & Save",projectPreviewAlt:"Project preview",alertEnterProjectName:"Please enter a project name.",alertFailedCreateProject:"Failed to create project",alertBackendConnect:"Could not connect to the backend server.",confirmDeleteProject:"Are you sure you want to delete this entire project?",alertUnableDeleteProject:"Unable to delete project.",alertUnableSaveFiles:"Unable to save project files.",alertUnableDeleteItem:"Unable to delete item.",defaultLocationBaramati:"Baramati MIDC",defaultClientName:"Client Name",pdfType:"PDF",imageType:"Image",reportsTitle:"Reports",reportsDesc:"View and manage business reports",quotationsRecords:"Quotation Records",allQuotationsSaved:"All quotations saved in your database",searchPlaceholder:"Search quotation, client or project...",quotationId:"Quotation ID",project:"Project",type:"Type",noQuotationsFound:"No Quotations Found",tryAnotherKeyword:"Try searching with another keyword.",createFirstQuotationPrompt:"Create your first project quotation to get started.",prepareProfessionalEstimate:"Prepare a professional project estimate",quotationBillingType:"Quotation Billing Type",gstRatePercent:"GST Rate (%)",clientProjectDetails:"Client & Project Details",enterClientName:"Enter client name",enterProjectName:"Enter project name",siteLocationPlaceholder:"Site location",addWorkDetailsSub:"Add construction work details, quantity and rates.",workDescription:"Work Description",ratePlaceholder:"Rate (₹)",addLineItem:"Add Line Item",cancel:"Cancel",saving:"Saving...",saveGenerateQuotation:"Save & Generate Quotation",quotationsPageTitle:"Quotations & Estimates",quotationsPageSub:"Create, manage and track your project quotations",createNewQuotation:"Create New Quotation",totalQuotations:"Total Quotations",gstQuotations:"GST Quotations",totalQuotationValue:"Total Quotation Value",quotationsRecords:"Quotation Records",allGeneratedQuotations:"All generated project quotations",quotationNo:"Quotation No.",projectName:"Project Name",clientName:"Client Name",date:"Date",amount:"Amount",action:"Action",viewQuotation:"View Quotation",loadingQuotations:"Loading quotations...",noQuotationsYet:"No quotations yet",createFirstQuotation:"Create your first quotation to get started.",backToQuotations:"Back to quotations",printSavePdf:"Print / Save PDF",projectBudgetSummary:"PROJECT BUDGET SUMMARY",quotationLabel:"QUOTATION",quotationNumber:"QUOTATION NUMBER",addressSiteLocation:"ADDRESS / SITE LOCATION",layoutDetails:"LAYOUT DETAILS",builderContractorName:"BUILDER / CONTRACTOR NAME",descriptionOfWork:"DESCRIPTION OF WORK",srNo:"Sr. No.",unit:"Unit",qty:"QTY",rate:"RATE",totalAmount:"TOTAL AMOUNT",finalTotalAmount:"FINAL TOTAL AMOUNT",termsAndConditions:"TERMS & CONDITIONS",authorizedSignatory:"Authorized Signatory",laborPageTitle:"Labor Management & Payment Reports",laborPageSub:"Manage workers, attendance and payment records",addNewLabor:"Add New Labor",totalWorkers:"Total Workers",registeredLaborMembers:"Registered labor members",presentToday:"Present Today",halfDayAttendance:"half-day attendance",dailyWageTotal:"Daily Wage Total",combinedDailyWages:"Combined daily wages",totalEarnings:"Total Earnings",savedAttendanceRecords:"Based on saved attendance records",laborDirectory:"Labor Directory",attendance:"Attendance",wageReports:"Wage Reports",searchWorkers:"Search workers...",loadingLaborRecords:"Loading labor records...",noMatchingWorkers:"No matching workers found",noWorkerProfiles:"No worker profiles found",searchWorkerHint:"Try searching with another name, role or mobile number.",addFirstWorkerHint:"Add your first worker to start managing your labor records.",notProvided:"Not provided",locationNotProvided:"Location not provided",worker:"Worker",dailyCharges:"Daily Charges",perDay:"/ day",viewProfile:"View Profile",attendanceManagement:"Attendance Management",markAttendanceHint:"Mark daily worker attendance and review the last 7 days",workers:"Workers",selectAttendanceDate:"Select Attendance Date",present:"Present",halfDay:"Half Day",absent:"Absent",workerAttendanceRoster:"Worker Attendance Roster",noWorkersAvailable:"No workers available",addWorkersBeforeAttendance:"Add workers before marking attendance.",dailyWage:"Daily Wage",past7DaysAttendance:"Past 7 Days Attendance Matrix",selectStatusToUpdate:"Select a status to update attendance",notMarked:"Not Marked",noAttendanceRecords:"No attendance records available.",laborPaymentReports:"Labor Payment Reports",paymentCalculationHint:"Payment calculated from Present (1x) and Half Day (0.5x) attendance records",wageSummary:"Wage Summary",registeredWorkers:"Registered Workers",totalPaymentDue:"Total Payment Due",laborName:"Labor Name",totalDaysCount:"Total Days Count",noLaborRegistered:"No labor members registered.",days:"Days",workerVerificationProfile:"Worker Verification Profile",personalInfoDocuments:"Personal information and uploaded documents",profile:"Profile",profilePhoto:"Profile Photo",panCard:"PAN Card",aadhaarCard:"Aadhaar Card",closeProfile:"Close Profile",addNewLaborWorker:"Add New Labor Worker",enterWorkerDetails:"Enter worker details and upload verification documents",fullName:"Full Name",mobileNumber:"Mobile Number",locationNative:"Location / Native",roleTrade:"Role / Trade",mason:"Mason",electrician:"Electrician",plumber:"Plumber",helper:"Helper",barBender:"Bar Bender",dailyWageRequired:"Daily Wage (₹)",panCardPhoto:"PAN Card Photo",aadhaarCardPhoto:"Aadhaar Card Photo",uploaded:"Uploaded",cancel:"Cancel",saveWorker:"Save Worker",viewDocument:"View Document",notUploaded:"Not uploaded",exampleName:"e.g. Ramesh Kumar",unableToSaveWorker:"Unable to save worker: ",unableToSaveAttendance:"Unable to save attendance: "},mr:{appName:"नेक्स्टजेन",appSubtitle:"इकोसाईट मॅनेजर",workspace:"वर्कस्पेस",dashboardNav:"डॅशबोर्ड",quotations:"कोटेशन्स",billingInvoices:"बिलिंग आणि इनव्हॉइस",laborManagement:"कामगार व्यवस्थापन",projectHandling:"प्रकल्प व्यवस्थापन",logout:"बाहेर पडा",buildToday:"आज बांधकाम करा",betterTomorrow:"उद्याच्या चांगल्या भविष्यासाठी",logoutAlert:"यशस्वीरित्या बाहेर पडला",topPlan:"नियोजन",topTrack:"ट्रॅक",topBuild:"बांधकाम",topGrow:"वाढ",siteManager:"साईट मॅनेजर",workspaceSub:"इकोसाईट वर्कस्पेस",yourWorkspace:"तुमचे कार्यक्षेत्र",welcomeBack:"पुन्हा स्वागत आहे,",welcomeDesc:"तुमचे बांधकाम प्रकल्प, बिलिंग, कोटेशन आणि कामगार कामकाज एकाच ठिकाणी व्यवस्थापित करा.",workOrganized:"संघटित काम",buildSustainably:"शाश्वत बांधकाम",getThingsDone:"कामे पूर्ण करा",exploreModules:"मॉड्यूल्स तपासा",modulesLabel:"मॉड्यूल्स",openModule:"मॉड्यूल उघडा",billingTitle:"बिलिंग आणि इनव्हॉइस",billingDesc:"बिले, पेमेंट आणि खर्चाचा इतिहास तयार करा आणि व्यवस्थापित करा.",quotationsTitle:"कोटेशन्स",quotationsDesc:"कोटेशन तयार करा, ऑफर्स व्यवस्थापित करा आणि स्थिती ट्रॅक करा.",labourTitle:"कामगार व्यवस्थापन",labourDesc:"कामगार, हजेरी आणि मजुरीच्या नोंदी व्यवस्थापित करा.",projectsTitle:"प्रकल्प हाताळणी",projectsDesc:"बांधकाम साईट्स, काम आणि प्रकल्पाची प्रगती व्यवस्थापित करा.",projectWorkspace:"प्रकल्प कार्यक्षेत्र",projectWorkspaceSub:"तुमचे बांधकाम कार्य व्यवस्थित ठेवा",openProjects:"प्रकल्प उघडा",workspaceBannerTitle:"तुमच्या साईटसाठी सर्व काही, एकाच वर्कस्पेसमध्ये",workspaceBannerDesc:"बांधकाम प्रकल्प जोडण्यासाठी आणि व्यवस्थापित करण्यासाठी प्रकल्प हाताळणी उघडा. कोटेशन, बिले आणि कामगार नोंदी व्यवस्थापित करण्यासाठीवरील मॉड्यूल्स वापरा.",quickActions:"त्वरित कृती",quickActionsSub:"तुमच्या दैनंदिन कामाचे शॉर्टकट",newBill:"नवीन बिल",newQuotation:"नवीन कोटेशन",addLabour:"कामगार जोडा",openProjects:"प्रकल्प उघडा",footerTitle:"नेक्स्टजेन इकोसाईट मॅनेजर",footerSlogan:"स्मार्ट बांधकाम. पर्यावरणपूरक बांधकाम.",navHome:"होम",navProjects:"प्रकल्प",navLabour:"कामगार",navBilling:"बिलिंग",invoicesTitle:"बिले आणि इनव्हॉइस",invoicesSub:"प्रकल्प बिलिंग, GST आणि ग्राहकांची बिले व्यवस्थापित करा.",createNewInvoice:"नवीन बिल तयार करा",invoiceNo:"इनव्हॉइस क्र.",clientName:"ग्राहकाचे नाव",billingType:"बिलिंगचा प्रकार",date:"तारीख",finalAmount:"अंतिम रक्कम",action:"कृती",loadingInvoices:"बिले लोड होत आहेत...",noInvoicesYet:"कोणतीही बिले नाहीत",createFirstInvoice:"सुरुवात करण्यासाठी तुमचे पहिले इनव्हॉइस तयार करा.",invoiceRecords:"इनव्हॉइस नोंदी",allGeneratedInvoices:"सर्व तयार केलेले प्रकल्प इनव्हॉइस",viewInvoice:"इनव्हॉइस पहा",viewPdf:"PDF पहा",printSavePdf:"प्रिंट / PDF सेव्ह करा",cancel:"रद्द करा",saveGenerate:"सेव्ह आणि बिल तयार करा",withGst:"GST सह",withoutGst:"GST शिवाय",gstRate:"GST दर",nameOfClient:"ग्राहकाचे नाव",nameOfProject:"प्रकल्पाचे नाव",laborPageTitle:"कामगार व्यवस्थापन आणि पगार अहवाल",laborPageSub:"नोंदणीकृत कामगार, दैनिक हजेरी आणि पगार हिशोब व्यवस्थापित करा",addNewLabor:"नवीन कामगार جوडा",laborDirectory:"कामगार यादी",calendarAttendance:"कॅलेंडर हजेरी",wageReports:"पगार अहवाल",dailyCharges:"दैनिक मजुरी",perDay:"/ दिवस",viewDocs:"कागदपत्रे पहा",selectAttendanceDate:"हजेरी तारीख निवडा (dd/mm/yyyy)",workerRosterFor:"कामगार हजेरी यादी - तारीख:",present:"हजर",halfDay:"अर्धा दिवस",absent:"गैरहजर",notMarked:"नोंद नाही",past7DaysMatrix:"मागील ७ दिवसांचा हजेरी तक्ता",worker:"कामगार",totalDaysCount:"एकूण कामाचे दिवस",totalPaymentDue:"एकूण देय रक्कम",days:"दिवस",itemsWorkDetails:"वस्तू / कामाचे तपशील",itemNum:"आयटम",description:"वर्णन",workDescriptionPlaceholder:"कामाचे वर्णन प्रविष्ट करा",unit:"युनिट",quantity:"प्रमाण",rateLabel:"दर (₹)",discountPercent:"सूट (%)",lineAmount:"ओळ रक्कम",addAnotherItem:"दुसरा आयटम जोडा",invoiceSummary:"इनव्हॉइस सारांश",lumsumAmount:"एकत्रित रक्कम (Lumpsum)",totalInvoices:"एकूण बिले",totalBilling:"एकूण बिलिंग",gstInvoices:"GST बिले",loadingProjects:"तुमचे प्रकल्प लोड होत आहेत...",constructionWorkspace:"बांधकाम कार्यक्षेत्र",projectManagementTitle:"प्रकल्प व्यवस्थापन",projectManagementSub:"बांधकाम प्रकल्प, साईट साहित्य, अभियांत्रिकी कागदपत्रे आणि साहित्य खर्च व्यवस्थापित करा.",createProject:"प्रकल्प तयार करा",noProjectsYet:"अद्याप कोणतेही प्रकल्प तयार केलेले नाहीत",noProjectsDesc:"तुमचा पहिला प्रकल्प तयार करून बांधकाम कामाचे नियोजन सुरू करा.",createFirstProject:"तुमचा पहिला प्रकल्प तयार करा",activeWorkspace:"सक्रिय कार्यक्षेत्र",addProject:"प्रकल्प जोडा",delete:"हटवा",inProgress:"प्रगतीपथावर",started:"सुरुवात",na:"उपलब्ध नाही",locationNotSpecified:"ठिकाण नमूद केलेले नाही",clientNotSpecified:"ग्राहक नमूद केलेला नाही",projectBadge:"प्रकल्प",projectAssets:"प्रकल्प साहित्य",uploadedFiles:"अपलोड केलेल्या फाइल्स",sitePhotosStat:"साईट फोटो",progressImages:"प्रगतीचे फोटो",documentsStat:"कागदपत्रे",projectRecords:"प्रकल्प नोंदी",materialExpenses:"साहित्य खर्च",billsRecorded:"बिले नोंदवली",projectResources:"प्रकल्प संसाधने",projectFilesRecords:"प्रकल्प फाइल्स आणि नोंदी",projectFilesRecordsSub:"या बांधकाम प्रकल्पाशी संबंधित सर्व काही, एकाच ठिकाणी व्यवस्थित.",uploadMaterialBill:"साहित्य बिल अपलोड करा",uploadDocument:"कागदपत्र अपलोड करा",uploadAsset:"साहित्य अपलोड करा",tabPhotosLabel:"साईट फोटो",tabPhotosDesc:"बांधकामाची प्रगती",tabPlansLabel:"फ्लोअर प्लॅन्स",tabPlansDesc:"आराखडे आणि लेआउट",tabGalleryLabel:"प्रकल्प गॅलरी",tabGalleryDesc:"प्रकल्पाचे फोटो",tabDocsLabel:"कागदपत्रे",tabDocsDesc:"अभियांत्रिकी फाइल्स",tabBillsLabel:"साहित्य बिले",tabBillsDesc:"खरेदी नोंदी",filesCount:"फाइल्स",documentsCount:"कागदपत्रे",noFilesUploadedYet:"अद्याप कोणतीही फाइल अपलोड केलेली नाही",uploadFirstFilePrompt:"प्रकल्पाच्या नोंदी व्यवस्थित ठेवण्यासाठी पहिले {type} अपलोड करा.",uploadFirstFile:"पहिली फाइल अपलोड करा",preview:"पूर्वावलोकन",floorPlanBadge:"फ्लोअर प्लॅन",galleryBadge:"गॅलरी",sitePhotoBadge:"साईट फोटो",untitledAsset:"विनाशीर्षक साहित्य",uploadedOn:"अपलोड तारीख",engineeringDocuments:"अभियांत्रिकी कागदपत्रे",engineeringDocumentsSub:"मंजूर महापालिका आणि अभियांत्रिकी प्रकल्प फाइल्स.",noDocumentsAvailable:"कोणतीही कागदपत्रे उपलब्ध नाहीत",noDocumentsDesc:"आराखडे, मंजुरी, PDF आणि इतर अभियांत्रिकी कागदपत्रे येथे साठवा.",fileUnavailable:"फाइल",fileSizeUnavailable:"फाइलचा आकार उपलब्ध नाही",view:"पहा",deleteDocument:"कागदपत्र हटवा",expenseTracking:"खर्च ट्रॅकिंग",materialPurchaseRecords:"साहित्य खरेदी नोंदी",materialPurchaseRecordsSub:"बांधकाम साहित्य खरेदी आणि पुरवठादारांची बिले ट्रॅक करा.",totalRecordedExpense:"एकूण नोंदवलेला खर्च",invoicesCount:"बिले",invoiceNumber:"बिल क्रमांक",vendor:"पुरवठादार",category:"श्रेणी",amountCol:"रक्कम",actionCol:"कृती",noMaterialBillsRecorded:"कोणतीही साहित्य बिले नोंदवलेली नाहीत",uploadedBillsAppearHere:"अपलोड केलेली खरेदी बिले येथे दिसतील.",generalVendor:"सर्वसाधारण पुरवठादार",generalCategory:"सर्वसाधारण",deleteBill:"बिल हटवा",createNewProjectTitle:"नवीन प्रकल्प तयार करा",createNewProjectSub:"नवीन बांधकाम कार्यक्षेत्र जोडा.",projectNameLabel:"प्रकल्पाचे नाव *",projectNamePlaceholder:"उदा. स्कायलाईन हाईट्स टॉवर बी",siteLocationLabel:"साईटचे ठिकाण",siteLocationSample:"उदा. बारामती MIDC",clientNameLabel:"ग्राहकाचे नाव",clientNameSample:"उदा. रामेश्वर बिल्डर्स",creating:"तयार होत आहे...",uploadSiteDocument:"साईट कागदपत्र अपलोड करा",uploadRecordTo:"{project} मध्ये नवीन नोंद जोडा.",vendorSupplierLabel:"पुरवठादाराचे नाव *",vendorSample:"उदा. अल्ट्राटेक सिमेंट लि.",materialCategoryLabel:"साहित्याची श्रेणी",catRawMaterials:"कच्चा माल (सिमेंट / स्टील)",catElectricalPlumbing:"इलेक्ट्रिकल आणि प्लंबिंग",catFinishingTiles:"फिनिशिंग आणि टाइल्स",catLaborEquipment:"मजुरी आणि उपकरणे",billAmountLabel:"बिलाची रक्कम (₹) *",assetTitleLabel:"साहित्याचे शीर्षक / वर्णन *",assetTitleSample:"उदा. दुसऱ्या मजल्याचा स्लॅब कास्टिंग",selectFileFromDevice:"डिव्हाइसमधून फाइल निवडा",fileSelectedSuccess:"फाइल यशस्वीरित्या निवडली",chooseFileToUpload:"अपलोड करण्यासाठी फाइल निवडा",docFileTypes:"PDF, DOC आणि DOCX फाइल्स",imageFileTypes:"डिव्हाइसमधून फोटो निवडा",uploadPreviewAlt:"अपलोड पूर्वावलोकन",previewReady:"पूर्वावलोकन तयार आहे",fileReadyToSave:"फाइल निवडली आहे आणि सेव्ह करण्यासाठी तयार आहे.",uploadAndSave:"अपलोड आणि सेव्ह करा",projectPreviewAlt:"प्रकल्प पूर्वावलोकन",alertEnterProjectName:"कृपया प्रकल्पाचे नाव प्रविष्ट करा.",alertFailedCreateProject:"प्रकल्प तयार करता आला नाही",alertBackendConnect:"बॅकएंड सर्व्हरशी संपर्क होऊ शकला नाही.",confirmDeleteProject:"तुम्हाला खात्री आहे की तुम्हाला हा संपूर्ण प्रकल्प हटवायचा आहे?",alertUnableDeleteProject:"प्रकल्प हटवता आला नाही.",alertUnableSaveFiles:"प्रकल्पाच्या फाइल्स सेव्ह करता आल्या नाहीत.",alertUnableDeleteItem:"आयटम हटवता आला नाही.",defaultLocationBaramati:"बारामती MIDC",defaultClientName:"ग्राहकाचे नाव",pdfType:"PDF",imageType:"फोटो",quotationsRecords:"कोटेशन नोंदी",allQuotationsSaved:"तुमच्या डेटाबेसमध्ये सेव्ह केलेली सर्व कोटेशन्स",searchPlaceholder:"कोटेशन, ग्राहक किंवा प्रकल्प शोधा...",quotationId:"कोटेशन आयडी",project:"प्रकल्प",type:"प्रकार",noQuotationsFound:"कोणतीही कोटेशन्स सापडली नाहीत",tryAnotherKeyword:"दुसऱ्या कीवर्डसह शोधण्याचा प्रयत्न करा.",createFirstQuotationPrompt:"सुरुवात करण्यासाठी तुमचे पहिले प्रकल्प कोटेशन तयार करा.",prepareProfessionalEstimate:"व्यावसायिक प्रकल्प अंदाज तयार करा",quotationBillingType:"कोटेशन बिलिंग प्रकार",gstRatePercent:"GST दर (%)",clientProjectDetails:"ग्राहक आणि प्रकल्प तपशील",enterClientName:"ग्राहकाचे नाव प्रविष्ट करा",enterProjectName:"प्रकल्पाचे नाव प्रविष्ट करा",siteLocationPlaceholder:"साईटचे ठिकाण",addWorkDetailsSub:"बांधकामाच्या कामाचे तपशील, प्रमाण आणि दर जोडा.",workDescription:"कामाचे वर्णन",ratePlaceholder:"दर (₹)",addLineItem:"ओळ आयटम जोडा",cancel:"रद्द करा",saving:"सेव्ह होत आहे...",saveGenerateQuotation:"सेव्ह आणि कोटेशन तयार करा",quotationsPageTitle:"कोटेशन्स आणि अंदाजपत्रक",quotationsPageSub:"प्रकल्प कोटेशन तयार करा, व्यवस्थापित करा आणि ट्रॅक करा",createNewQuotation:"नवीन कोटेशन तयार करा",totalQuotations:"एकूण कोटेशन्स",gstQuotations:"GST कोटेशन्स",totalQuotationValue:"एकूण कोटेशन मूल्य",quotationsRecords:"कोटेशन नोंदी",allGeneratedQuotations:"सर्व तयार केलेले प्रकल्प कोटेशन",quotationNo:"कोटेशन क्र.",projectName:"प्रकल्पाचे नाव",clientName:"ग्राहकाचे नाव",date:"तारीख",amount:"रक्कम",action:"कृती",viewQuotation:"कोटेशन पहा",loadingQuotations:"कोटेशन्स लोड होत आहेत...",noQuotationsYet:"कोणतेही कोटेशन नाही",createFirstQuotation:"सुरुवात करण्यासाठी तुमचे पहिले कोटेशन तयार करा.",backToQuotations:"कोटेशनवर परत जा",printSavePdf:"प्रिंट / PDF सेव्ह करा",projectBudgetSummary:"प्रकल्प बजेट सारांश",quotationLabel:"कोटेशन",quotationNumber:"कोटेशन क्रमांक",addressSiteLocation:"पत्ता / साईटचे ठिकाण",layoutDetails:"लेआउट तपशील",builderContractorName:"빌डर / ठेकेदार नाव",descriptionOfWork:"कामाचे वर्णन",srNo:"अनु. क्र.",unit:"युनिट",qty:"प्रमाण",rate:"दर",totalAmount:"एकूण रक्कम",finalTotalAmount:"अंतिम एकूण रक्कम",termsAndConditions:"अटी आणि शर्ती",authorizedSignatory:"अधिकृत स्वाक्षरीकर्ता",laborPageTitle:"कामगार व्यवस्थापन आणि पेमेंट अहवाल",laborPageSub:"कामगार, हजेरी आणि पेमेंट नोंदी व्यवस्थापित करा",addNewLabor:"नवीन कामगार जोडा",totalWorkers:"एकूण कामगार",registeredLaborMembers:"नोंदणीकृत कामगार",presentToday:"आज उपस्थित",halfDayAttendance:"अर्ध्या दिवसाची हजेरी",dailyWageTotal:"एकूण दैनिक मजुरी",combinedDailyWages:"एकत्रित दैनिक मजुरी",totalEarnings:"एकूण कमाई",savedAttendanceRecords:"सेव्ह केलेल्या हजेरीच्या नोंदींनुसार",laborDirectory:"कामगार यादी",attendance:"हजेरी",wageReports:"मजुरी अहवाल",searchWorkers:"कामगार शोधा...",loadingLaborRecords:"कामगारांच्या नोंदी लोड होत आहेत...",noMatchingWorkers:"जुळणारे कामगार सापडले नाहीत",noWorkerProfiles:"कामगारांची प्रोफाइल उपलब्ध नाहीत",searchWorkerHint:"दुसरे नाव, कामाचा प्रकार किंवा मोबाईल क्रमांक वापरून शोधा.",addFirstWorkerHint:"कामगारांच्या नोंदी व्यवस्थापित करण्यासाठी पहिला कामगार जोडा.",notProvided:"दिलेली नाही",locationNotProvided:"ठिकाण दिलेले नाही",worker:"कामगार",dailyCharges:"दैनिक मजुरी",perDay:"/ दिवस",viewProfile:"प्रोफाइल पहा",attendanceManagement:"हजेरी व्यवस्थापन",markAttendanceHint:"दररोज कामगारांची हजेरी नोंदवा आणि मागील ७ दिवसांचा आढावा घ्या",workers:"कामगार",selectAttendanceDate:"हजेरीची तारीख निवडा",present:"उपस्थित",halfDay:"अर्धा दिवस",absent:"अनुपस्थित",workerAttendanceRoster:"कामगार हजेरी यादी",noWorkersAvailable:"कामगार उपलब्ध नाहीत",addWorkersBeforeAttendance:"हजेरी नोंदवण्यापूर्वी कामगार जोडा.",dailyWage:"दैनिक मजुरी",past7DaysAttendance:"मागील ७ दिवसांचा हजेरी तक्ता",selectStatusToUpdate:"हजेरी अपडेट करण्यासाठी स्थिती निवडा",notMarked:"नोंद नाही",noAttendanceRecords:"हजेरीच्या नोंदी उपलब्ध नाहीत.",laborPaymentReports:"कामगार पेमेंट अहवाल",paymentCalculationHint:"उपस्थित (१ पट) आणि अर्धा दिवस (०.५ पट) हजेरीनुसार पेमेंट मोजले जाते",wageSummary:"मजुरीचा सारांश",registeredWorkers:"नोंदणीकृत कामगार",totalPaymentDue:"एकूण देय रक्कम",laborName:"कामगाराचे नाव",totalDaysCount:"एकूण कामाचे दिवस",noLaborRegistered:"कोणतेही कामगार नोंदणीकृत नाहीत.",days:"दिवस",workerVerificationProfile:"कामगार पडताळणी प्रोफाइल",personalInfoDocuments:"वैयक्तिक माहिती आणि अपलोड केलेली कागदपत्रे",profile:"प्रोफाइल",profilePhoto:"प्रोफाइल फोटो",panCard:"पॅन कार्ड",aadhaarCard:"आधार कार्ड",closeProfile:"प्रोफाइल बंद करा",addNewLaborWorker:"नवीन कामगार जोडा",enterWorkerDetails:"कामगाराची माहिती भरा आणि पडताळणीची कागदपत्रे अपलोड करा",fullName:"पूर्ण नाव",mobileNumber:"मोबाईल क्रमांक",locationNative:"ठिकाण / मूळ गाव",roleTrade:"कामाचा प्रकार",mason:"गवंडी",electrician:"इलेक्ट्रिशियन",plumber:"प्लंबर",helper:"मदतनीस",barBender:"लोखंडी सळई बांधणारा",dailyWageRequired:"दैनिक मजुरी (₹)",panCardPhoto:"पॅन कार्ड फोटो",aadhaarCardPhoto:"आधार कार्ड फोटो",uploaded:"अपलोड झाले",cancel:"रद्द करा",saveWorker:"कामगार सेव्ह करा",viewDocument:"कागदपत्र पहा",notUploaded:"अपलोड केलेले नाही",exampleName:"उदा. रमेश कुमार",unableToSaveWorker:"कामगार सेव्ह करता आला नाही: ",unableToSaveAttendance:"हजेरी सेव्ह करता आली नाही: ",contactNoLabel:"संपर्क क्रमांक",reportsTitle:"अहवाल",reportsDesc:"व्यवसायाचे अहवाल पहा आणि व्यवस्थापित करा"}},Sc=de.createContext();function up({children:g}){const[d,u]=de.useState(()=>localStorage.getItem("appLang")||"en");de.useEffect(()=>{localStorage.setItem("appLang",d)},[d]);const y=()=>{u(C=>C==="en"?"mr":"en")},P=C=>{var F,z;return((F=nc[d])==null?void 0:F[C])||((z=nc.en)==null?void 0:z[C])||C};return h.jsx(Sc.Provider,{value:{lang:d,setLang:u,toggleLanguage:y,t:P},children:g})}const cp=()=>de.useContext(Sc),dp=de.lazy(()=>fn(()=>import("./QuotationPage-CvFjdQ7O.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)),fp=de.lazy(()=>fn(()=>import("./BillingPage-BXMsavnb.js"),__vite__mapDeps([8,2,1,3,4,9,6]),import.meta.url)),pp=de.lazy(()=>fn(()=>import("./LaborPage-zVHPOUV3.js"),__vite__mapDeps([10,1,11,5,7,12,6]),import.meta.url)),mp=de.lazy(()=>fn(()=>import("./ProjectHandlingPage-D0OdKBMA.js"),__vite__mapDeps([13,1,4,12,7,9,6]),import.meta.url)),hp=de.lazy(()=>fn(()=>import("./ReportPage-BYkBdwsi.js"),__vite__mapDeps([14,1,11,9,15,5,16]),import.meta.url)),gp=de.lazy(()=>fn(()=>import("./PaymentReceiptPage-DXBxFw_Q.js"),__vite__mapDeps([17,1,15,5,3]),import.meta.url)),rc=[{id:"billing",titleKey:"billingTitle",descKey:"billingDesc",icon:Yt,color:"billing",image:"/billing.png"},{id:"quotations",titleKey:"quotationsTitle",descKey:"quotationsDesc",icon:Kt,color:"quotation",image:"/quotation.png"},{id:"labors",titleKey:"labourTitle",descKey:"labourDesc",icon:Uo,color:"labour",image:"/labour.png"},{id:"projects",titleKey:"projectsTitle",descKey:"projectsDesc",icon:Fo,color:"projects",image:"/reports.png"},{id:"reports",titleKey:"reportsTitle",descKey:"reportsDesc",icon:Kt,color:"reports",image:"/reports.png"},{id:"paymentReceipts",titleKey:"paymentReceiptTitle",descKey:"paymentReceiptDesc",icon:Yt,color:"billing",image:"/billing.png"}],vp=`

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --eco-primary: #a87950;
  --eco-dark: #252d27;
  --eco-bg: #f5f3ef;
  --eco-white: #ffffff;
  --eco-text: #292e28;
  --eco-muted: #85847c;
  --eco-border: #e9e4dc;
}

* {
  box-sizing: border-box;
}

.eco-dashboard {
  min-height: 100vh;
  display: flex;
  background: var(--eco-bg);
  color: var(--eco-text);
font-family: Arial, sans-serif;
}

.eco-dashboard button {
  font-family: inherit;
  cursor: pointer;
}

/* SIDEBAR */

.eco-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  width: 250px;
  display: flex;
  flex-direction: column;
  padding: 27px 18px 20px;
  background: #222b25;
  color: white;
  transition: transform .3s ease;
}

.eco-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 5px 6px 25px;
  border-bottom: 1px solid rgba(255,255,255,.12);
}

.eco-brand-symbol {
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #354138;
  border: 1px solid rgba(196,154,115,.4);
  border-radius: 12px;
}

.eco-brand-logo {
  width: 100%;
  height: 100%;
  padding: 5px;
  object-fit: contain;
}

.eco-brand-text h2 {
  margin: 0;
font-family: Arial, sans-serif;  font-size: 20px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #fff;
}

.eco-brand-text span {
  display: block;
  margin-top: 3px;
  color: #c49a73;
  font-size: 8px;
  letter-spacing: 1.7px;
}

.eco-sidebar-close {
  display: none;
  margin-left: auto;
  border: 0;
  background: transparent;
  color: white;
}

.eco-sidebar-caption {
  padding: 30px 11px 13px;
  color: #a9aea5;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

.eco-sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.eco-nav-link {
  position: relative;
  width: 100%;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 0 13px;
  color: #c3c9c0;
  background: transparent;
  border: 0;
  border-radius: 10px;
  text-align: left;
  transition: .2s ease;
}

.eco-nav-link span {
  font-size: 12px;
  font-weight: 600;
}

.eco-nav-link:hover {
  color: white;
  background: rgba(255,255,255,.07);
}

.eco-nav-link.active {
  color: white;
  background: linear-gradient(120deg,#a87950,#805d40);
  box-shadow: 0 5px 15px rgba(0,0,0,.15);
}

.eco-nav-active-dot {
  width: 6px;
  height: 6px;
  margin-left: auto;
  background: white;
  border-radius: 50%;
}

.eco-sidebar-bottom {
  margin-top: auto;
}

.eco-sidebar-art {
  margin-bottom: 20px;
  padding: 20px 10px;
  color: #c49a73;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.1);
}

.eco-building-art {
  display: grid;
  place-items: center;
}

.eco-sidebar-art p {
  margin: 5px 0;
  color: #e0d3c5;
  font-size: 10px;
  letter-spacing: 1px;
}

.eco-main {
  min-width: 0;
  width: calc(100% - 250px);
  margin-left: 250px;
}

/* TOPBAR */

.eco-topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 0 34px;
  background: rgba(255,255,255,.94);
  border-bottom: 1px solid var(--eco-border);
  backdrop-filter: blur(15px);
}

.eco-topbar-left,
.eco-topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.eco-menu-button,
.eco-sidebar-overlay,
.eco-mobile-brand {
  display: none;
}

.eco-topbar-links {
  display: flex;
  gap: 23px;
}

.eco-topbar-links span {
  color: #777c72;
  font-size: 11px;
  font-weight: 600;
}

.eco-date-display {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #777c72;
  font-size: 11px;
  font-weight: 600;
}

.eco-notification,
.eco-settings-button,
.eco-lang-button {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  color: #596154;
  background: #f7f5f1;
  border: 1px solid #eee9e1;
  border-radius: 11px;
}

.eco-lang-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #f7f5f1;
  border: 1px solid #eee9e1;
  border-radius: 11px;
  color: #596154;
  font-size: 11px;
  font-weight: 700;
}

.eco-notification span {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 7px;
  height: 7px;
  background: #b47b4c;
  border: 1px solid white;
  border-radius: 50%;
}

.eco-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 16px;
  border-left: 1px solid var(--eco-border);
}

.eco-profile-avatar {
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  color: #946e4c;
  background: #f0e5d9;
  border-radius: 12px;
}

.eco-profile-info strong,
.eco-profile-info span {
  display: block;
}

.eco-profile-info strong {
  font-size: 11px;
}

.eco-profile-info span {
  margin-top: 3px;
  color: #99958d;
  font-size: 9px;
}

/* CONTENT */

.eco-content {
  width: 100%;
  max-width: 1600px;
  margin: auto;
  padding: 30px 35px 25px;
}

/* WELCOME */

.eco-welcome {
  position: relative;
  min-height: 235px;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 38px 42px;
  background:
    radial-gradient(circle at 85% 30%,rgba(196,154,115,.23),transparent 30%),
    linear-gradient(115deg,#26332c,#3e493d 65%,#554a3c);
  border-radius: 19px;
  box-shadow: 0 12px 30px rgba(36,43,35,.08);
}

.eco-welcome::before {
  content: "";
  position: absolute;
  top: -170px;
  right: 10%;
  width: 340px;
  height: 340px;
  border: 1px solid rgba(255,255,255,.14);
  border-radius: 50%;
  box-shadow: 0 0 0 35px rgba(255,255,255,.025),
              0 0 0 70px rgba(255,255,255,.02);
}

.eco-welcome-content {
  position: relative;
  z-index: 2;
  max-width: 550px;
}

.eco-eyebrow {
  color: #b1845f;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 2.5px;
}

.eco-welcome .eco-eyebrow {
  color: #d5b18c;
}

.eco-welcome h2 {
  margin: 13px 0;
  color: #fffaf2;
font-family: Arial, sans-serif;  font-size: clamp(30px,3vw,42px);
  line-height: 1.15;
  letter-spacing: -1.5px;
}

.eco-welcome p {
  max-width: 440px;
  color: #d5d8cf;
  font-size: 12px;
  line-height: 1.8;
}

.eco-welcome-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 19px;
}

.eco-welcome-tags span {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  color: #f0e6d9;
  background: rgba(255,255,255,.09);
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 30px;
  font-size: 9px;
}

.eco-welcome-decoration {
  position: absolute;
  right: 8%;
  bottom: -45px;
  color: #d5b28b;
  opacity: .2;
}

/* MODULE SECTION */

.eco-modules-section {
  margin-top: 35px;
}

.eco-section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 19px;
}

.eco-section-heading h2 {
  margin: 7px 0 0;
  color: #252923;
font-family: Arial, sans-serif;  font-size: 22px;
  font-weight: 800;
}

.eco-module-count {
  padding: 9px 12px;
  color: #866346;
  background: #eee5da;
  border: 1px solid #e6d9c9;
  border-radius: 8px;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

.eco-modules-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 15px;
}

.eco-module-card {
  position: relative;
  min-width: 0;
  min-height: 215px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 19px;
  overflow: hidden;
  text-align: left;
  background: #fff;
  border: 1px solid var(--eco-border);
  border-radius: 16px;
  transition: .3s ease;
}

.eco-module-card:hover {
  transform: translateY(-6px);
  border-color: #c9aa8d;
  box-shadow: 0 14px 30px rgba(45,47,38,.09);
}

.eco-module-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.eco-module-icon {
  width: 61px;
  height: 61px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #f3ede5;
  border: 1px solid #eee4d8;
  border-radius: 14px;
}

.eco-module-image {
  width: 43px;
  height: 43px;
  object-fit: contain;
}

.eco-module-arrow {
  color: #a87950;
  transition: transform .2s;
}

.eco-module-card:hover .eco-module-arrow {
  transform: translate(3px,-3px);
}

.eco-module-details {
  margin-top: 20px;
}

.eco-module-details h3 {
  margin: 0;
  color: #292e28;
  font-size: 13px;
  font-weight: 800;
}

.eco-module-details p {
  margin: 7px 0 0;
  color: #85847c;
  font-size: 10px;
  line-height: 1.7;
}

.eco-module-open {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: auto;
  padding-top: 14px;
  color: #a87950;
  font-size: 10px;
  font-weight: 800;
}

/* OVERVIEW */

.eco-overview-grid {
  display: grid;
  grid-template-columns: minmax(0,1.55fr) minmax(280px,.85fr);
  gap: 18px;
  margin-top: 26px;
}

.eco-right-column {
  min-width: 0;
}

.eco-panel {
  min-width: 0;
  padding: 22px;
  background: white;
  border: 1px solid var(--eco-border);
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(37,41,35,.025);
}

.eco-panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 17px;
  border-bottom: 1px solid #efebe5;
}

.eco-panel-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.eco-heading-icon {
  width: 41px;
  height: 41px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: #a87950;
  background: #f3ece3;
  border-radius: 11px;
}

.eco-panel-title h2 {
  margin: 0;
  color: #292e28;
  font-size: 13px;
  font-weight: 800;
}

.eco-panel-title p {
  margin: 5px 0 0;
  color: #929087;
  font-size: 9px;
}

.eco-text-button {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px;
  color: #a87950;
  background: transparent;
  border: 0;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}

.eco-workspace-message {
  min-height: 140px;
  display: flex;
  align-items: center;
  gap: 17px;
  margin-top: 19px;
  padding: 17px;
  background: #f8f6f1;
  border: 1px solid #eee8df;
  border-radius: 12px;
}

.eco-workspace-illustration {
  width: 68px;
  height: 68px;
  flex: 0 0 68px;
  display: grid;
  place-items: center;
  color: #a87950;
  background: #eee5d9;
  border-radius: 15px;
}

.eco-workspace-message h3 {
  margin: 0;
  color: #30362f;
  font-size: 12px;
  font-weight: 800;
}

.eco-workspace-message p {
  margin: 7px 0 0;
  color: #85847c;
  font-size: 10px;
  line-height: 1.8;
}

/* QUICK ACTIONS */

.eco-quick-actions {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 8px;
  margin-top: 18px;
}

.eco-quick-action {
  min-width: 0;
  min-height: 95px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 10px 4px;
  color: #53564d;
  background: #f8f6f1;
  border: 1px solid #eee8df;
  border-radius: 11px;
  transition: .2s ease;
}

.eco-quick-action:hover {
  background: #f0e6da;
  border-color: #d9c2a9;
  transform: translateY(-3px);
}

.eco-quick-icon {
  width: 39px;
  height: 39px;
  display: grid;
  place-items: center;
  color: #a87950;
  background: #eee5d9;
  border-radius: 11px;
}

.eco-quick-icon img {
  width: 27px;
  height: 27px;
  object-fit: contain;
}

.eco-quick-action > span:last-child {
  font-size: 9px;
  font-weight: 800;
  text-align: center;
  overflow-wrap: anywhere;
}

/* FOOTER */

.eco-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
  padding: 18px 2px 5px;
  color: #929087;
  border-top: 1px solid #e7e2d9;
  font-size: 10px;
}

.eco-footer span:last-child {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #a87950;
}

/* OTHER PAGES */

.eco-module-view {
  min-width: 0;
  min-height: calc(100vh - 76px);
}

/* BUTTON ACCESSIBILITY */

.eco-dashboard button:focus-visible {
  outline: 3px solid #c49a73;
  outline-offset: 3px;
}

/* TABLET */

@media (max-width: 1200px) {
  .eco-content {
    padding: 25px 22px;
  }

  .eco-modules-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }

  .eco-overview-grid {
    grid-template-columns: 1fr;
  }
}

.eco-mobile-bottom-nav {
  display: none;
}

/* MOBILE */

@media (max-width: 760px) {
  .eco-dashboard {
    display: block;
    padding-bottom: 72px;
  }
  .eco-mobile-bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 80;
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 5px;
    background: white;
    border-top: 1px solid #e9e4dc;
    box-shadow: 0 -5px 20px rgba(0,0,0,.04);
  }
  .eco-sidebar {
    width: min(285px,85vw);
    transform: translateX(-105%);
  }

  .eco-sidebar.eco-sidebar-open {
    transform: translateX(0);
  }

  .eco-sidebar-close {
    display: grid;
    place-items: center;
  }

  .eco-sidebar-overlay {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: block;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,.45);
    border: 0;
  }

  .eco-main {
    width: 100%;
    margin-left: 0;
  }

  .eco-topbar {
    min-height: 65px;
    padding: 0 14px;
  }

  .eco-menu-button {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    color: #394238;
    background: #f5f2ed;
    border: 0;
    border-radius: 10px;
  }

  .eco-mobile-brand {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #313a31;
    font-weight: 800;
    letter-spacing: 1px;
  }

  .eco-topbar-links,
  .eco-date-display,
  .eco-settings-button {
    display: none;
  }

  .eco-topbar-left,
  .eco-topbar-right {
    gap: 9px;
  }

  .eco-profile {
    padding-left: 9px;
  }

  .eco-profile-info {
    display: none;
  }

  .eco-content {
    padding: 18px 14px;
  }

  .eco-welcome {
    min-height: 225px;
    padding: 26px 22px;
    border-radius: 15px;
  }

  .eco-welcome h2 {
    font-size: 30px;
  }

  .eco-welcome p {
    max-width: 290px;
    font-size: 10px;
  }

  .eco-welcome-decoration {
    right: -70px;
    opacity: .1;
  }

  .eco-modules-section {
    margin-top: 27px;
  }

  .eco-section-heading h2 {
    font-size: 19px;
  }

  .eco-modules-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 10px;
  }

  .eco-module-card {
    min-height: 195px;
    padding: 13px;
  }

  .eco-module-icon {
    width: 49px;
    height: 49px;
  }

  .eco-module-image {
    width: 34px;
    height: 34px;
  }

  .eco-module-details h3 {
    font-size: 11px;
  }

  .eco-module-details p {
    font-size: 9px;
  }

  .eco-overview-grid {
    margin-top: 20px;
    gap: 13px;
  }

  .eco-panel {
    padding: 15px;
  }

  .eco-workspace-message {
    align-items: flex-start;
    padding: 12px;
    gap: 11px;
  }

  .eco-workspace-illustration {
    width: 48px;
    height: 48px;
    flex-basis: 48px;
  }

  .eco-workspace-message h3 {
    font-size: 10px;
  }

  .eco-workspace-message p {
    font-size: 9px;
  }

  .eco-quick-actions {
    grid-template-columns: repeat(4,minmax(0,1fr));
    gap: 5px;
  }

  .eco-quick-action {
    min-height: 80px;
    padding: 7px 2px;
  }

  .eco-quick-icon {
    width: 32px;
    height: 32px;
  }

  .eco-quick-icon img {
    width: 23px;
    height: 23px;
  }

  .eco-quick-action > span:last-child {
    font-size: 8px;
  }

  .eco-footer {
    font-size: 9px;
  }

  .eco-mobile-bottom-nav button {
    min-width: 55px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 7px;
    color: #85847c;
    background: transparent;
    border: 0;
    border-radius: 9px;
  }

  .eco-mobile-bottom-nav button span {
    font-size: 9px;
    font-weight: 700;
  }

  .eco-mobile-bottom-nav button.active {
    color: #a87950;
    background: #f5eee7;
  }

  .eco-module-view {
    min-height: calc(100vh - 65px);
  }
}

/* VERY SMALL PHONES */

@media (max-width: 390px) {
  .eco-modules-grid {
    grid-template-columns: 1fr;
  }

  .eco-module-card {
    min-height: 175px;
  }

  .eco-quick-actions {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }

  .eco-welcome h2 {
    font-size: 27px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eco-dashboard *,
  .eco-dashboard *::before,
  .eco-dashboard *::after {
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
  }
}


/* FIX MOBILE HORIZONTAL SCROLLING */

html,
body,
#root {
  width: 100%;
  max-width: 100%;
  margin: 0;
  overflow-x: hidden;
}

.eco-dashboard {
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
}

.eco-main {
  min-width: 0;
  max-width: 100%;
  overflow-x: hidden;
}

@media (max-width: 760px) {
  .eco-topbar {
    width: 100%;
    min-width: 0;
    gap: 6px;
    padding-left: 10px;
    padding-right: 10px;
  }

  .eco-topbar-left,
  .eco-topbar-right {
    min-width: 0;
    gap: 6px;
  }

  .eco-topbar-left {
    flex-shrink: 1;
  }

  .eco-topbar-right {
    flex-shrink: 0;
  }

  .eco-mobile-brand {
    min-width: 0;
    white-space: nowrap;
    gap: 5px;
    font-size: 13px;
  }

  .eco-lang-pill {
    flex-shrink: 0;
    white-space: nowrap;
    gap: 4px;
    padding: 6px 8px;
    font-size: 10px;
  }

  .eco-content {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .eco-modules-grid,
  .eco-overview-grid,
  .eco-panel,
  .eco-workspace-message {
    min-width: 0;
    max-width: 100%;
  }

  .eco-workspace-message > div:last-child {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .eco-mobile-bottom-nav {
    width: 100%;
    max-width: 100%;
  }
}

`;function yp(){de.useEffect(()=>{(()=>{requestAnimationFrame(()=>{requestAnimationFrame(async()=>{try{await Hf.hide()}catch(U){console.log("Splash screen error:",U)}})})})()},[]);const g=()=>h.jsx("div",{style:{minHeight:"300px",display:"flex",alignItems:"center",justifyContent:"center",color:"#a87950",fontFamily:"DM Sans, sans-serif",fontSize:"14px",fontWeight:"600"},children:"Loading module..."}),{lang:d,toggleLanguage:u,t:y}=cp(),[P,C]=de.useState("home"),[F,z]=de.useState(!1),[A,K]=de.useState("");de.useEffect(()=>{K(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))},[]);const V=[{id:"home",title:y("dashboardNav"),icon:ec},{id:"billing",title:y("billingInvoices"),icon:Yt},{id:"quotations",title:y("quotations"),icon:Kt},{id:"labors",title:y("laborManagement"),icon:Uo},{id:"projects",title:y("projectHandling"),icon:Fo},{id:"reports",title:y("reportsTitle"),icon:Kt},{id:"paymentReceipts",title:"Payment Receipt",icon:Yt}],O=[{title:y("newBill"),id:"billing",icon:Yt},{title:y("newQuotation"),id:"quotations",icon:Kt},{title:y("addLabour"),id:"labors",icon:Uo},{title:y("openProjects"),id:"projects",icon:ap},{title:y("reportsTitle"),id:"reports",icon:Kt},{title:"Payment Receipt",id:"paymentReceipts",icon:Yt}],T=I=>{C(I),z(!1)},oe=()=>{switch(P){case"quotations":return h.jsx(dp,{});case"billing":return h.jsx(fp,{});case"labors":return h.jsx(pp,{});case"projects":return h.jsx(mp,{});case"reports":return h.jsx(hp,{});case"paymentReceipts":return h.jsx(gp,{});default:return null}};return h.jsxs("div",{className:"eco-dashboard",children:[h.jsx("style",{children:vp}),F&&h.jsx("button",{className:"eco-sidebar-overlay","aria-label":"Close navigation menu",onClick:()=>z(!1)}),h.jsxs("aside",{className:`eco-sidebar ${F?"eco-sidebar-open":""}`,children:[h.jsxs("div",{className:"eco-sidebar-brand",children:[h.jsx("div",{className:"eco-brand-symbol",children:h.jsx("img",{src:"./logo.png",alt:"NextGen Logo",className:"eco-brand-logo"})}),h.jsxs("div",{className:"eco-brand-text",children:[h.jsx("h2",{children:y("appName")}),h.jsx("span",{children:y("appSubtitle")})]}),h.jsx("button",{className:"eco-sidebar-close","aria-label":"Close sidebar",onClick:()=>z(!1),children:h.jsx(sp,{size:21})})]}),h.jsx("div",{className:"eco-sidebar-caption",children:y("workspace")}),h.jsx("nav",{className:"eco-sidebar-nav",children:V.map(({id:I,title:U,icon:B})=>h.jsxs("button",{className:`eco-nav-link ${P===I?"active":""}`,onClick:()=>T(I),children:[h.jsx(B,{size:19,strokeWidth:2}),h.jsx("span",{children:U}),P===I&&h.jsx("span",{className:"eco-nav-active-dot"})]},I))}),h.jsx("div",{className:"eco-sidebar-bottom",children:h.jsxs("div",{className:"eco-sidebar-art",children:[h.jsx("div",{className:"eco-building-art",children:h.jsx(Io,{size:76,strokeWidth:1.1})}),h.jsx("p",{children:y("buildToday")}),h.jsx("p",{children:y("betterTomorrow")})]})})]}),h.jsxs("main",{className:"eco-main",children:[h.jsxs("header",{className:"eco-topbar",children:[h.jsxs("div",{className:"eco-topbar-left",children:[h.jsx("button",{className:"eco-menu-button","aria-label":"Open navigation menu",onClick:()=>z(!0),children:h.jsx(ip,{size:23})}),h.jsxs("div",{className:"eco-mobile-brand",children:[h.jsx(Io,{size:22}),h.jsx("span",{children:y("appName")})]}),h.jsxs("div",{className:"eco-topbar-links",children:[h.jsx("span",{children:y("topPlan")}),h.jsx("span",{children:y("topTrack")}),h.jsx("span",{children:y("topBuild")}),h.jsx("span",{children:y("topGrow")})]})]}),h.jsxs("div",{className:"eco-topbar-right",children:[h.jsxs("button",{onClick:u,className:"eco-lang-pill",title:"Switch Language / भाषा बदला",children:[h.jsx(lp,{size:15}),h.jsx("span",{children:d==="en"?"मराठी":"English"})]}),h.jsxs("div",{className:"eco-date-display",children:[h.jsx(ep,{size:16}),h.jsx("span",{children:A})]}),h.jsxs("div",{className:"eco-profile",children:[h.jsx("div",{className:"eco-profile-avatar",children:h.jsx(rp,{size:25})}),h.jsxs("div",{className:"eco-profile-info",children:[h.jsx("strong",{children:y("siteManager")}),h.jsx("span",{children:y("workspaceSub")})]})]})]})]}),P==="home"?h.jsxs("div",{className:"eco-content",children:[h.jsxs("section",{className:"eco-welcome",children:[h.jsxs("div",{className:"eco-welcome-content",children:[h.jsx("span",{className:"eco-eyebrow",children:y("yourWorkspace")}),h.jsx("h2",{children:y("welcomeBack")}),h.jsx("p",{children:y("welcomeDesc")}),h.jsxs("div",{className:"eco-welcome-tags",children:[h.jsxs("span",{children:[h.jsx(np,{size:14}),y("workOrganized")]}),h.jsxs("span",{children:[h.jsx(tc,{size:14}),y("buildSustainably")]})]})]}),h.jsx("div",{className:"eco-welcome-decoration","aria-hidden":"true",children:h.jsx(Io,{size:190,strokeWidth:.8})})]}),h.jsxs("section",{className:"eco-modules-section",children:[h.jsxs("div",{className:"eco-section-heading",children:[h.jsxs("div",{children:[h.jsx("span",{className:"eco-eyebrow",children:y("getThingsDone")}),h.jsx("h2",{children:y("exploreModules")})]}),h.jsxs("span",{className:"eco-module-count",children:[String(rc.length).padStart(2,"0")," ",y("modulesLabel")]})]}),h.jsx("div",{className:"eco-modules-grid",children:rc.map(({id:I,titleKey:U,descKey:B,image:ke,color:ve})=>h.jsxs("button",{className:`eco-module-card ${ve}`,onClick:()=>T(I),children:[h.jsxs("div",{className:"eco-module-card-top",children:[h.jsx("div",{className:"eco-module-icon",children:h.jsx("img",{src:ke,alt:y(U),className:"eco-module-image"})}),h.jsx(Ju,{className:"eco-module-arrow",size:19})]}),h.jsxs("div",{className:"eco-module-details",children:[h.jsx("h3",{children:y(U)}),h.jsx("p",{children:y(B)})]}),h.jsxs("span",{className:"eco-module-open",children:[y("openModule"),h.jsx(tp,{size:15})]})]},I))})]}),h.jsxs("section",{className:"eco-overview-grid",children:[h.jsxs("div",{className:"eco-panel eco-project-panel",children:[h.jsxs("div",{className:"eco-panel-heading",children:[h.jsxs("div",{className:"eco-panel-title",children:[h.jsx("div",{className:"eco-heading-icon",children:h.jsx(Fo,{size:19})}),h.jsxs("div",{children:[h.jsx("h2",{children:y("projectWorkspace")}),h.jsx("p",{children:y("projectWorkspaceSub")})]})]}),h.jsxs("button",{className:"eco-text-button",onClick:()=>T("projects"),children:[y("openProjects"),h.jsx(Ju,{size:15})]})]}),h.jsxs("div",{className:"eco-workspace-message",children:[h.jsx("div",{className:"eco-workspace-illustration",children:h.jsx(Io,{size:42,strokeWidth:1.4})}),h.jsxs("div",{children:[h.jsx("h3",{children:y("workspaceBannerTitle")}),h.jsx("p",{children:y("workspaceBannerDesc")})]})]})]}),h.jsx("div",{className:"eco-right-column",children:h.jsxs("div",{className:"eco-panel eco-quick-panel",children:[h.jsx("div",{className:"eco-panel-heading",children:h.jsxs("div",{className:"eco-panel-title",children:[h.jsx("div",{className:"eco-heading-icon",children:h.jsx(op,{size:19})}),h.jsxs("div",{children:[h.jsx("h2",{children:y("quickActions")}),h.jsx("p",{children:y("quickActionsSub")})]})]})}),h.jsx("div",{className:"eco-quick-actions",children:O.map(({title:I,id:U,icon:B})=>{const ke={billing:"/billing.png",labors:"/labour.png",quotations:"/quotation.png",projects:"/reports.png"};return h.jsxs("button",{className:"eco-quick-action",onClick:()=>T(U),children:[h.jsxs("span",{className:"eco-quick-icon",children:[h.jsx("img",{src:ke[U],alt:I,onError:ve=>{ve.currentTarget.style.display="none"}}),h.jsx(B,{size:21,style:{display:"none"}})]}),h.jsx("span",{children:I})]},U)})})]})})]}),h.jsxs("footer",{className:"eco-footer",children:[h.jsxs("span",{children:["© ",new Date().getFullYear()," ",y("footerTitle")]}),h.jsxs("span",{children:[h.jsx(tc,{size:14}),y("footerSlogan")]})]})]}):h.jsx("div",{className:"eco-module-view",children:h.jsx(de.Suspense,{fallback:h.jsx(g,{}),children:oe()})})]}),h.jsxs("nav",{className:"eco-mobile-bottom-nav",children:[h.jsxs("button",{className:P==="home"?"active":"",onClick:()=>T("home"),children:[h.jsx(ec,{size:20}),h.jsx("span",{children:y("navHome")})]}),h.jsxs("button",{className:P==="billing"?"active":"",onClick:()=>T("billing"),children:[h.jsx(Yt,{size:20}),h.jsx("span",{children:y("navBilling")})]}),h.jsxs("button",{className:P==="quotations"?"active":"",onClick:()=>T("quotations"),children:[h.jsx(Kt,{size:20}),h.jsx("span",{children:y("quotations")})]}),h.jsxs("button",{className:P==="labors"?"active":"",onClick:()=>T("labors"),children:[h.jsx(Uo,{size:20}),h.jsx("span",{children:y("navLabour")})]}),h.jsxs("button",{className:P==="projects"?"active":"",onClick:()=>T("projects"),children:[h.jsx(Fo,{size:20}),h.jsx("span",{children:y("navProjects")})]}),h.jsxs("button",{className:P==="reports"?"active":"",onClick:()=>T("reports"),children:[h.jsx(Kt,{size:20}),h.jsx("span",{children:y("reportsTitle")})]}),h.jsxs("button",{className:P==="paymentReceipts"?"active":"",onClick:()=>T("paymentReceipts"),children:[h.jsx(Yt,{size:20}),h.jsx("span",{children:"Receipt"})]})]})]})}_f.createRoot(document.getElementById("root")).render(h.jsx(Pf.StrictMode,{children:h.jsx(up,{children:h.jsx(yp,{})})}));export{Ju as A,Io as B,Wi as C,Kt as F,Uo as H,ap as P,Yt as R,$i as W,sp as X,fn as _,np as a,Bo as b,Ae as c,Fo as d,ep as e,wp as f,oc as g,Bf as h,h as j,de as r,cp as u};
