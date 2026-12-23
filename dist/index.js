"use strict";var n=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(t){throw (r=0, t)}};};var s=n(function(Z,d){
var v=require('@stdlib/math-base-assert-is-nan/dist'),o=require('@stdlib/math-base-assert-is-positive-zero/dist');function p(e,r,t,u){var a,i;return e<=0?NaN:e===1||t===0?r[u]:(a=r[u],i=r[u+(e-1)*t],v(a)||v(i)?NaN:a===i?o(a)||o(i)?0:a:a>i?a:i)}d.exports=p
});var c=n(function(b,q){
var y=require('@stdlib/strided-base-stride2offset/dist'),S=s();function l(e,r,t){return S(e,r,t,y(e,t))}q.exports=l
});var m=n(function(g,x){
var N=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),f=c(),O=s();N(f,"ndarray",O);x.exports=f
});var P=m();module.exports=P;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
