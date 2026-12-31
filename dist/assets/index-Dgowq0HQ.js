(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="170",hd=0,wc=1,dd=2,Xa=1,ud=2,Hn=3,oi=0,Xe=1,fe=2,ii=0,ns=1,yn=2,Mc=3,Sc=4,fd=5,yi=100,pd=101,md=102,gd=103,vd=104,xd=200,yd=201,_d=202,wd=203,ta=204,ea=205,Md=206,Sd=207,bd=208,Ed=209,Td=210,Ad=211,Cd=212,Rd=213,Pd=214,na=0,ia=1,sa=2,rs=3,oa=4,ra=5,aa=6,ca=7,qa=0,Id=1,Ld=2,si=0,Dd=1,Nd=2,Bd=3,hh=4,Ud=5,Fd=6,zd=7,dh=300,as=301,cs=302,la=303,ha=304,er=306,da=1e3,Mi=1001,ua=1002,tn=1003,Od=1004,io=1005,Tn=1006,hr=1007,Si=1008,Xn=1009,uh=1010,fh=1011,Gs=1012,Ya=1013,bi=1014,An=1015,Ks=1016,ja=1017,Za=1018,ls=1020,ph=35902,mh=1021,gh=1022,vn=1023,vh=1024,xh=1025,is=1026,hs=1027,$a=1028,Ka=1029,yh=1030,Ja=1031,Qa=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,fa=35840,pa=35841,ma=35842,ga=35843,va=36196,xa=37492,ya=37496,_a=37808,wa=37809,Ma=37810,Sa=37811,ba=37812,Ea=37813,Ta=37814,Aa=37815,Ca=37816,Ra=37817,Pa=37818,Ia=37819,La=37820,Da=37821,Yo=36492,Na=36494,Ba=36495,_h=36283,Ua=36284,Fa=36285,za=36286,kd=3200,Gd=3201,tc=0,Hd=1,ni="",Be="srgb",fs="srgb-linear",nr="linear",ue="srgb",Ii=7680,bc=519,Vd=512,Wd=513,Xd=514,wh=515,qd=516,Yd=517,jd=518,Zd=519,Oa=35044,Hs=35048,Ec="300 es",Vn=2e3,$o=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const Us=Math.PI/180,Vs=180/Math.PI;function Cn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[o&255]+ze[o>>8&255]+ze[o>>16&255]+ze[o>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Ue(o,t,e){return Math.max(t,Math.min(e,o))}function ec(o,t){return(o%t+t)%t}function $d(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Kd(o,t,e){return o!==t?(e-o)/(t-o):0}function Fs(o,t,e){return(1-e)*o+e*t}function Jd(o,t,e,n){return Fs(o,t,1-Math.exp(-e*n))}function Qd(o,t=1){return t-Math.abs(ec(o,t*2)-t)}function tu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function eu(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function nu(o,t){return o+Math.floor(Math.random()*(t-o+1))}function iu(o,t){return o+Math.random()*(t-o)}function su(o){return o*(.5-Math.random())}function ou(o){o!==void 0&&(Tc=o);let t=Tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ru(o){return o*Us}function au(o){return o*Vs}function cu(o){return(o&o-1)===0&&o!==0}function lu(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function hu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function du(o,t,e,n,i){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),l=s((t+n)/2),h=r((t+n)/2),u=s((t-n)/2),d=r((t-n)/2),f=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":o.set(a*h,c*u,c*d,a*l);break;case"YZY":o.set(c*d,a*h,c*u,a*l);break;case"ZXZ":o.set(c*u,c*d,a*h,a*l);break;case"XZX":o.set(a*h,c*p,c*f,a*l);break;case"YXY":o.set(c*f,a*h,c*p,a*l);break;case"ZYZ":o.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function le(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:Us,RAD2DEG:Vs,generateUUID:Cn,clamp:Ue,euclideanModulo:ec,mapLinear:$d,inverseLerp:Kd,lerp:Fs,damp:Jd,pingpong:Qd,smoothstep:tu,smootherstep:eu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ou,degToRad:ru,radToDeg:au,isPowerOfTwo:cu,ceilPowerOfTwo:lu,floorPowerOfTwo:hu,setQuaternionFromProperEuler:du,normalize:le,denormalize:gn};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,i,s,r,a,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l)}set(t,e,n,i,s,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],_=i[4],x=i[7],E=i[2],M=i[5],T=i[8];return s[0]=r*v+a*y+c*E,s[3]=r*g+a*_+c*M,s[6]=r*m+a*x+c*T,s[1]=l*v+h*y+u*E,s[4]=l*g+h*_+u*M,s[7]=l*m+h*x+u*T,s[2]=d*v+f*y+p*E,s[5]=d*g+f*_+p*M,s[8]=d*m+f*x+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*s,f=l*s-r*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(dr.makeScale(t,e)),this}rotate(t){return this.premultiply(dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const dr=new Xt;function Mh(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ko(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function uu(){const o=Ko("canvas");return o.style.display="block",o}const Ac={};function Ns(o){o in Ac||(Ac[o]=!0,console.warn(o))}function fu(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function pu(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mu(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(o,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(o.r=Wn(o.r),o.g=Wn(o.g),o.b=Wn(o.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(o.r=ss(o.r),o.g=ss(o.g),o.b=ss(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ni?nr:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,e){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Wn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ss(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Cc=[.64,.33,.3,.6,.15,.06],Rc=[.2126,.7152,.0722],Pc=[.3127,.329],Ic=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[fs]:{primaries:Cc,whitePoint:Pc,transfer:nr,toXYZ:Ic,fromXYZ:Lc,luminanceCoefficients:Rc,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Cc,whitePoint:Pc,transfer:ue,toXYZ:Ic,fromXYZ:Lc,luminanceCoefficients:Rc,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Li;class gu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Ko("canvas")),Li.width=t.width,Li.height=t.height;const n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Wn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vu=0;class Sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(ur(i[r].image)):s.push(ur(i[r]))}else s=ur(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ur(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?gu.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xu=0;class ke extends ps{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Mi,i=Mi,s=Tn,r=Si,a=vn,c=Xn,l=ke.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Cn(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case da:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case da:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=dh;ke.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(f+1)/2,E=(m+1)/2,M=(h+d)/4,T=(u+v)/4,C=(p+g)/4;return _>x&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=M/n,s=T/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=C/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=T/s,i=C/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yu extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends yu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bh extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _u extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let Ci=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],p=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==p){let g=1-a;const m=c*d+l*f+h*p+u*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const E=Math.sqrt(_),M=Math.atan2(E,m*y);g=Math.sin(g*M)/E,a=Math.sin(a*M)/E}const x=a*y;if(c=c*g+d*x,l=l*g+f*x,h=h*g+p*x,u=u*g+v*x,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fr.copy(this).projectOnVector(t),this.sub(fr)}reflect(t){return this.sub(fr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fr=new I,Dc=new Ci;class Ri{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ln):ln.fromBufferAttribute(s,r),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),oo.subVectors(this.max,ys),Di.subVectors(t.a,ys),Ni.subVectors(t.b,ys),Bi.subVectors(t.c,ys),Zn.subVectors(Ni,Di),$n.subVectors(Bi,Ni),ci.subVectors(Di,Bi);let e=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-ci.z,ci.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,ci.z,0,-ci.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-ci.y,ci.x,0];return!pr(e,Di,Ni,Bi,oo)||(e=[1,0,0,0,1,0,0,0,1],!pr(e,Di,Ni,Bi,oo))?!1:(ro.crossVectors(Zn,$n),e=[ro.x,ro.y,ro.z],pr(e,Di,Ni,Bi,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new I,new I,new I,new I,new I,new I,new I,new I],ln=new I,so=new Ri,Di=new I,Ni=new I,Bi=new I,Zn=new I,$n=new I,ci=new I,ys=new I,oo=new I,ro=new I,li=new I;function pr(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){li.fromArray(o,s);const a=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),c=t.dot(li),l=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const wu=new Ri,_s=new I,mr=new I;let ms=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(mr)),this.expandByPoint(_s.copy(t.center).sub(mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};const Dn=new I,gr=new I,ao=new I,Kn=new I,vr=new I,co=new I,xr=new I;let Eh=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gr.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(gr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ao),a=Kn.dot(this.direction),c=-Kn.dot(ao),l=Kn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*c-a,d=r*a-c,p=s*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gr).addScaledVector(ao,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,s){vr.subVectors(e,t),co.subVectors(n,t),xr.crossVectors(vr,co);let r=this.direction.dot(xr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Kn.subVectors(this.origin,t);const c=a*this.direction.dot(co.crossVectors(Kn,co));if(c<0)return null;const l=a*this.direction.dot(vr.cross(Kn));if(l<0||c+l>r)return null;const h=-a*Kn.dot(xr);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class he{constructor(t,e,n,i,s,r,a,c,l,h,u,d,f,p,v,g){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l,h,u,d,f,p,v,g)}set(t,e,n,i,s,r,a,c,l,h,u,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ui.setFromMatrixColumn(t,0).length(),s=1/Ui.setFromMatrixColumn(t,1).length(),r=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,f=r*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mu,t,Su)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Jn.crossVectors(n,Ze),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Jn.crossVectors(n,Ze)),Jn.normalize(),lo.crossVectors(Ze,Jn),i[0]=Jn.x,i[4]=lo.x,i[8]=Ze.x,i[1]=Jn.y,i[5]=lo.y,i[9]=Ze.y,i[2]=Jn.z,i[6]=lo.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],E=n[15],M=i[0],T=i[4],C=i[8],b=i[12],w=i[1],P=i[5],U=i[9],D=i[13],F=i[2],O=i[6],N=i[10],j=i[14],W=i[3],K=i[7],lt=i[11],ft=i[15];return s[0]=r*M+a*w+c*F+l*W,s[4]=r*T+a*P+c*O+l*K,s[8]=r*C+a*U+c*N+l*lt,s[12]=r*b+a*D+c*j+l*ft,s[1]=h*M+u*w+d*F+f*W,s[5]=h*T+u*P+d*O+f*K,s[9]=h*C+u*U+d*N+f*lt,s[13]=h*b+u*D+d*j+f*ft,s[2]=p*M+v*w+g*F+m*W,s[6]=p*T+v*P+g*O+m*K,s[10]=p*C+v*U+g*N+m*lt,s[14]=p*b+v*D+g*j+m*ft,s[3]=y*M+_*w+x*F+E*W,s[7]=y*T+_*P+x*O+E*K,s[11]=y*C+_*U+x*N+E*lt,s[15]=y*b+_*D+x*j+E*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+v*(+e*c*f-e*l*d+s*r*d-i*r*f+i*l*h-s*c*h)+g*(+e*l*u-e*a*f-s*r*u+n*r*f+s*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*d+i*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=u*g*l-v*d*l+v*c*f-a*g*f-u*c*m+a*d*m,_=p*d*l-h*g*l-p*c*f+r*g*f+h*c*m-r*d*m,x=h*v*l-p*u*l+p*a*f-r*v*f-h*a*m+r*u*m,E=p*u*c-h*v*c-p*a*d+r*v*d+h*a*g-r*u*g,M=e*y+n*_+i*x+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return t[0]=y*T,t[1]=(v*d*s-u*g*s-v*i*f+n*g*f+u*i*m-n*d*m)*T,t[2]=(a*g*s-v*c*s+v*i*l-n*g*l-a*i*m+n*c*m)*T,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*T,t[4]=_*T,t[5]=(h*g*s-p*d*s+p*i*f-e*g*f-h*i*m+e*d*m)*T,t[6]=(p*c*s-r*g*s-p*i*l+e*g*l+r*i*m-e*c*m)*T,t[7]=(r*d*s-h*c*s+h*i*l-e*d*l-r*i*f+e*c*f)*T,t[8]=x*T,t[9]=(p*u*s-h*v*s-p*n*f+e*v*f+h*n*m-e*u*m)*T,t[10]=(r*v*s-p*a*s+p*n*l-e*v*l-r*n*m+e*a*m)*T,t[11]=(h*a*s-r*u*s-h*n*l+e*u*l+r*n*f-e*a*f)*T,t[12]=E*T,t[13]=(h*v*i-p*u*i+p*n*d-e*v*d-h*n*g+e*u*g)*T,t[14]=(p*a*i-r*v*i-p*n*c+e*v*c+r*n*g-e*a*g)*T,t[15]=(r*u*i-h*a*i+h*n*c-e*u*c-r*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,h=r+r,u=a+a,d=s*l,f=s*h,p=s*u,v=r*h,g=r*u,m=a*u,y=c*l,_=c*h,x=c*u,E=n.x,M=n.y,T=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+x)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(f-x)*M,i[5]=(1-(d+m))*M,i[6]=(g+y)*M,i[7]=0,i[8]=(p+_)*T,i[9]=(g-y)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ui.set(i[0],i[1],i[2]).length();const r=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const l=1/s,h=1/r,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Vn){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,p;if(a===Vn)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===$o)f=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Vn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-s),d=(e+t)*l,f=(n+i)*h;let p,v;if(a===Vn)p=(r+s)*u,v=-2*u;else if(a===$o)p=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new I,hn=new he,Mu=new I(0,0,0),Su=new I(1,1,1),Jn=new I,lo=new I,Ze=new I,Nc=new he,Bc=new Ci;class _n{constructor(t=0,e=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bu=0;const Uc=new I,Fi=new Ci,Nn=new he,ho=new I,ws=new I,Eu=new I,Tu=new Ci,Fc=new I(1,0,0),zc=new I(0,1,0),Oc=new I(0,0,1),kc={type:"added"},Au={type:"removed"},zi={type:"childadded",child:null},yr={type:"childremoved",child:null};class se extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=se.DEFAULT_UP.clone();const t=new I,e=new _n,n=new Ci,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Xt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Uc.copy(t).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ws,ho,this.up):Nn.lookAt(ho,ws,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kc),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Au),yr.child=t,this.dispatchEvent(yr),yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kc),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}se.DEFAULT_UP=new I(0,1,0);se.DEFAULT_MATRIX_AUTO_UPDATE=!0;se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new I,Bn=new I,_r=new I,Un=new I,Oi=new I,ki=new I,Gc=new I,wr=new I,Mr=new I,Sr=new I,br=new pe,Er=new pe,Tr=new pe;class rn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){dn.subVectors(i,e),Bn.subVectors(n,e),_r.subVectors(t,e);const r=dn.dot(dn),a=dn.dot(Bn),c=dn.dot(_r),l=Bn.dot(Bn),h=Bn.dot(_r),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,p=(r*h-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,s,r,a,c){return this.getBarycoord(t,e,n,i,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Un.x),c.addScaledVector(r,Un.y),c.addScaledVector(a,Un.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return br.setScalar(0),Er.setScalar(0),Tr.setScalar(0),br.fromBufferAttribute(t,e),Er.fromBufferAttribute(t,n),Tr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(br,s.x),r.addScaledVector(Er,s.y),r.addScaledVector(Tr,s.z),r}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Bn.subVectors(t,e),dn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),dn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,a;Oi.subVectors(i,n),ki.subVectors(s,n),wr.subVectors(t,n);const c=Oi.dot(wr),l=ki.dot(wr);if(c<=0&&l<=0)return e.copy(n);Mr.subVectors(t,i);const h=Oi.dot(Mr),u=ki.dot(Mr);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Oi,r);Sr.subVectors(t,s);const f=Oi.dot(Sr),p=ki.dot(Sr);if(p>=0&&f<=p)return e.copy(s);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ki,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Gc.subVectors(s,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Gc,a);const m=1/(g+v+d);return r=v*m,a=d*m,e.copy(n).addScaledVector(Oi,r).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Ar(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=ec(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ar(r,s,t+1/3),this.g=Ar(r,s,t),this.b=Ar(r,s,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return te.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,s=Oe.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Be){te.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(uo);const n=Fs(Qn.h,uo.h,e),i=Fs(Qn.s,uo.s,e),s=Fs(Qn.l,uo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Et;Et.NAMES=Ah;let Cu=0,ri=class extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Cn(),this.name="",this.blending=ns,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};class Dt extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new I,fo=new vt;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}}class Ch extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rh extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ru=0;const sn=new he,Cr=new se,Gi=new I,$e=new Ri,Ms=new Ri,Ne=new I;class Pe extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Rh:Ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Cr.lookAt(t),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];$e.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors($e.min,Ms.min),$e.expandByPoint(Ne),Ne.addVectors($e.max,Ms.max),$e.expandByPoint(Ne)):($e.expandByPoint(Ms.min),$e.expandByPoint(Ms.max))}$e.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ne.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(t,l),Ne.add(Gi)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,d=new vt,f=new vt,p=new vt,v=new I,g=new I;function m(C,b,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),p.sub(d);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(v),a[b].add(v),a[w].add(v),c[C].add(g),c[b].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){const w=y[C],P=w.start,U=w.count;for(let D=P,F=P+U;D<F;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new I,x=new I,E=new I,M=new I;function T(C){E.fromBufferAttribute(i,C),M.copy(E);const b=a[C];_.copy(b),_.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(M,b);const P=x.dot(c[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,b=y.length;C<b;++C){const w=y[C],P=w.start,U=w.count;for(let D=P,F=P+U;D<F;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new I,s=new I,r=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new he,hi=new Eh,po=new ms,Vc=new I,mo=new I,go=new I,vo=new I,Rr=new I,xo=new I,Wc=new I,yo=new I;class B extends se{constructor(t=new Pe,e=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){xo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Rr.fromBufferAttribute(u,t),r?xo.addScaledVector(Rr,h):xo.addScaledVector(Rr.sub(e),h))}e.add(xo)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),hi.copy(t.ray).recast(t.near),!(po.containsPoint(hi.origin)===!1&&(hi.intersectSphere(po,Vc)===null||hi.origin.distanceToSquared(Vc)>(t.far-t.near)**2))&&(Hc.copy(s).invert(),hi.copy(t.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,E=_;x<E;x+=3){const M=a.getX(x),T=a.getX(x+1),C=a.getX(x+2);i=_o(this,m,t,n,l,h,u,M,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);i=_o(this,r,t,n,l,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,E=_;x<E;x+=3){const M=x,T=x+1,C=x+2;i=_o(this,m,t,n,l,h,u,M,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=g,_=g+1,x=g+2;i=_o(this,r,t,n,l,h,u,y,_,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Pu(o,t,e,n,i,s,r,a){let c;if(t.side===Xe?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,t.side===oi,a),c===null)return null;yo.copy(a),yo.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(yo);return l<e.near||l>e.far?null:{distance:l,point:yo.clone(),object:o}}function _o(o,t,e,n,i,s,r,a,c,l){o.getVertexPosition(a,mo),o.getVertexPosition(c,go),o.getVertexPosition(l,vo);const h=Pu(o,t,e,n,mo,go,vo,Wc);if(h){const u=new I;rn.getBarycoord(Wc,mo,go,vo,u),i&&(h.uv=rn.getInterpolatedAttribute(i,a,c,l,u,new vt)),s&&(h.uv1=rn.getInterpolatedAttribute(s,a,c,l,u,new vt)),r&&(h.normal=rn.getInterpolatedAttribute(r,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};rn.getNormal(mo,go,vo,d.normal),h.face=d,h.barycoord=u}return h}class it extends Pe{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function p(v,g,m,y,_,x,E,M,T,C,b){const w=x/T,P=E/C,U=x/2,D=E/2,F=M/2,O=T+1,N=C+1;let j=0,W=0;const K=new I;for(let lt=0;lt<N;lt++){const ft=lt*P-D;for(let at=0;at<O;at++){const Ht=at*w-U;K[v]=Ht*y,K[g]=ft*_,K[m]=F,l.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[m]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(at/T),u.push(1-lt/C),j+=1}}for(let lt=0;lt<C;lt++)for(let ft=0;ft<T;ft++){const at=d+ft+O*lt,Ht=d+ft+O*(lt+1),$=d+(ft+1)+O*(lt+1),st=d+(ft+1)+O*lt;c.push(at,Ht,st),c.push(Ht,$,st),W+=6}a.addGroup(f,W,b),f+=W,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new it(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(o){const t={};for(let e=0;e<o.length;e++){const n=ds(o[e]);for(const i in n)t[i]=n[i]}return t}function Iu(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Ph(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Lu={clone:ds,merge:We};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ih extends se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new I,Xc=new vt,qc=new vt;class Je extends Ih{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Xc,qc),e.subVectors(qc,Xc)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class Bu extends se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Je(Hi,Vi,t,e);i.layers=this.layers,this.add(i);const s=new Je(Hi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new Je(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new Je(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const c=new Je(Hi,Vi,t,e);c.layers=this.layers,this.add(c);const l=new Je(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,c]=e;for(const l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Lh extends ke{constructor(t,e,n,i,s,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,i,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),s=new qn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:ii});s.uniforms.tEquirect.value=e;const r=new B(i,s),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Tn),new Bu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}const Pr=new I,Fu=new I,zu=new Xt;let vi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Pr.subVectors(n,e).cross(Fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zu.getNormalMatrix(t),i=this.coplanarPoint(Pr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};const di=new ms,wo=new I;class nc{constructor(t=new vi,e=new vi,n=new vi,i=new vi,s=new vi,r=new vi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,i=t.elements,s=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],y=i[13],_=i[14],x=i[15];if(n[0].setComponents(c-s,d-l,g-f,x-m).normalize(),n[1].setComponents(c+s,d+l,g+f,x+m).normalize(),n[2].setComponents(c+r,d+h,g+p,x+y).normalize(),n[3].setComponents(c-r,d-h,g-p,x-y).normalize(),n[4].setComponents(c-a,d-u,g-v,x-_).normalize(),e===Vn)n[5].setComponents(c+a,d+u,g+v,x+_).normalize();else if(e===$o)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(wo.x=i.normal.x>0?t.max.x:t.min.x,wo.y=i.normal.y>0?t.max.y:t.min.y,wo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dh(){let o=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function Ou(o){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=o.createBuffer();o.bindBuffer(c,d),o.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=o.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=o.SHORT;else if(l instanceof Uint32Array)f=o.UNSIGNED_INT;else if(l instanceof Int32Array)f=o.INT;else if(l instanceof Int8Array)f=o.BYTE;else if(l instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(o.bindBuffer(l,a),u.length===0)o.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];o.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(o.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:r}}class Me extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const y=m*d-r;for(let _=0;_<l;_++){const x=_*u-s;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const _=y+l*m,x=y+l*(m+1),E=y+1+l*(m+1),M=y+1+l*m;f.push(_,x,M),f.push(x,E,M)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}var ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,df=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,uf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Df=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Of=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cm=`#define PHONG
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
}`,lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hm=`#define STANDARD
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
}`,dm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,um=`#define TOON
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
}`,fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:ku,alphahash_pars_fragment:Gu,alphamap_fragment:Hu,alphamap_pars_fragment:Vu,alphatest_fragment:Wu,alphatest_pars_fragment:Xu,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:ju,batching_vertex:Zu,begin_vertex:$u,beginnormal_vertex:Ku,bsdfs:Ju,iridescence_fragment:Qu,bumpmap_pars_fragment:tf,clipping_planes_fragment:ef,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:of,color_fragment:rf,color_pars_fragment:af,color_pars_vertex:cf,color_vertex:lf,common:hf,cube_uv_reflection_fragment:df,defaultnormal_vertex:uf,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:vf,colorspace_pars_fragment:xf,envmap_fragment:yf,envmap_common_pars_fragment:_f,envmap_pars_fragment:wf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Df,envmap_vertex:Sf,fog_vertex:bf,fog_pars_vertex:Ef,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Rf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:If,lights_pars_begin:Lf,lights_toon_fragment:Nf,lights_toon_pars_fragment:Bf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Ff,lights_physical_fragment:zf,lights_physical_pars_fragment:Of,lights_fragment_begin:kf,lights_fragment_maps:Gf,lights_fragment_end:Hf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:qf,map_fragment:Yf,map_pars_fragment:jf,map_particle_fragment:Zf,map_particle_pars_fragment:$f,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Qf,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:op,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:cp,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:vp,dithering_fragment:xp,dithering_pars_fragment:yp,roughnessmap_fragment:_p,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:bp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Ap,skinning_vertex:Cp,skinnormal_vertex:Rp,specularmap_fragment:Pp,specularmap_pars_fragment:Ip,tonemapping_fragment:Lp,tonemapping_pars_fragment:Dp,transmission_fragment:Np,transmission_pars_fragment:Bp,uv_pars_fragment:Up,uv_pars_vertex:Fp,uv_vertex:zp,worldpos_vertex:Op,background_vert:kp,background_frag:Gp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Wp,cube_frag:Xp,depth_vert:qp,depth_frag:Yp,distanceRGBA_vert:jp,distanceRGBA_frag:Zp,equirect_vert:$p,equirect_frag:Kp,linedashed_vert:Jp,linedashed_frag:Qp,meshbasic_vert:tm,meshbasic_frag:em,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:om,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:cm,meshphong_frag:lm,meshphysical_vert:hm,meshphysical_frag:dm,meshtoon_vert:um,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:vm,sprite_vert:xm,sprite_frag:ym},pt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},En={basic:{uniforms:We([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:We([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:We([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:We([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:We([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:We([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:We([pt.points,pt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:We([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:We([pt.common,pt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:We([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:We([pt.sprite,pt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:We([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:We([pt.lights,pt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};En.physical={uniforms:We([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Mo={r:0,b:0,g:0},ui=new _n,_m=new he;function wm(o,t,e,n,i,s,r){const a=new Et(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const x=p(y);x===null?m(a,c):x&&x.isColor&&(m(x,1),_=!0);const E=o.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(y,_){const x=p(_);x&&(x.isCubeTexture||x.mapping===er)?(h===void 0&&(h=new B(new it(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:ds(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ui.copy(_.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(ui)),h.material.toneMapped=te.getTransfer(x.colorSpace)!==ue,(u!==x||d!==x.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new B(new Me(2,2),new qn({name:"BackgroundMaterial",uniforms:ds(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==o.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=o.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Mo,Ph(o)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:v,addToRenderList:g}}function Mm(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function a(w,P,U,D,F){let O=!1;const N=u(D,U,P);s!==N&&(s=N,l(s.object)),O=f(w,D,U,F),O&&p(w,D,U,F),F!==null&&t.update(F,o.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,x(w,P,U,D),F!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return o.createVertexArray()}function l(w){return o.bindVertexArray(w)}function h(w){return o.deleteVertexArray(w)}function u(w,P,U){const D=U.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let O=F[P.id];O===void 0&&(O={},F[P.id]=O);let N=O[D];return N===void 0&&(N=d(c()),O[D]=N),N}function d(w){const P=[],U=[],D=[];for(let F=0;F<e;F++)P[F]=0,U[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,P,U,D){const F=s.attributes,O=P.attributes;let N=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){const lt=F[W];let ft=O[W];if(ft===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function p(w,P,U,D){const F={},O=P.attributes;let N=0;const j=U.getAttributes();for(const W in j)if(j[W].location>=0){let lt=O[W];lt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor));const ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),F[W]=ft,N++}s.attributes=F,s.attributesNum=N,s.index=D}function v(){const w=s.newAttributes;for(let P=0,U=w.length;P<U;P++)w[P]=0}function g(w){m(w,0)}function m(w,P){const U=s.newAttributes,D=s.enabledAttributes,F=s.attributeDivisors;U[w]=1,D[w]===0&&(o.enableVertexAttribArray(w),D[w]=1),F[w]!==P&&(o.vertexAttribDivisor(w,P),F[w]=P)}function y(){const w=s.newAttributes,P=s.enabledAttributes;for(let U=0,D=P.length;U<D;U++)P[U]!==w[U]&&(o.disableVertexAttribArray(U),P[U]=0)}function _(w,P,U,D,F,O,N){N===!0?o.vertexAttribIPointer(w,P,U,F,O):o.vertexAttribPointer(w,P,U,D,F,O)}function x(w,P,U,D){v();const F=D.attributes,O=U.getAttributes(),N=P.defaultAttributeValues;for(const j in O){const W=O[j];if(W.location>=0){let K=F[j];if(K===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){const lt=K.normalized,ft=K.itemSize,at=t.get(K);if(at===void 0)continue;const Ht=at.buffer,$=at.type,st=at.bytesPerElement,St=$===o.INT||$===o.UNSIGNED_INT||K.gpuType===Ya;if(K.isInterleavedBufferAttribute){const dt=K.data,Bt=dt.stride,xt=K.offset;if(dt.isInstancedInterleavedBuffer){for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut,dt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut);o.bindBuffer(o.ARRAY_BUFFER,Ht);for(let ut=0;ut<W.locationSize;ut++)_(W.location+ut,ft/W.locationSize,$,lt,Bt*st,(xt+ft/W.locationSize*ut)*st,St)}else{if(K.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt,K.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<W.locationSize;dt++)g(W.location+dt);o.bindBuffer(o.ARRAY_BUFFER,Ht);for(let dt=0;dt<W.locationSize;dt++)_(W.location+dt,ft/W.locationSize,$,lt,ft*st,ft/W.locationSize*dt*st,St)}}else if(N!==void 0){const lt=N[j];if(lt!==void 0)switch(lt.length){case 2:o.vertexAttrib2fv(W.location,lt);break;case 3:o.vertexAttrib3fv(W.location,lt);break;case 4:o.vertexAttrib4fv(W.location,lt);break;default:o.vertexAttrib1fv(W.location,lt)}}}}y()}function E(){C();for(const w in n){const P=n[w];for(const U in P){const D=P[U];for(const F in D)h(D[F].object),delete D[F];delete P[U]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;const P=n[w.id];for(const U in P){const D=P[U];for(const F in D)h(D[F].object),delete D[F];delete P[U]}delete n[w.id]}function T(w){for(const P in n){const U=n[P];if(U[w.id]===void 0)continue;const D=U[w.id];for(const F in D)h(D[F].object),delete D[F];delete U[w.id]}}function C(){b(),r=!0,s!==i&&(s=i,l(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Sm(o,t,e){let n;function i(l){n=l}function s(l,h){o.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(o.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)r(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bm(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==vn&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==An&&!C)}function c(T){if(T==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),_=o.getParameter(o.MAX_VARYING_VECTORS),x=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,M=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:M}}function Em(o){const t=this;let e=null,n=0,i=!1,s=!1;const r=new vi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=o.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):l();else{const y=s?0:n,_=y*4;let x=m.clippingState||null;c.value=x,x=h(p,d,_,f);for(let E=0;E!==_;++E)x[E]=e[E];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=f;_!==v;++_,x+=4)r.copy(u[_]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Tm(o){let t=new WeakMap;function e(r,a){return a===la?r.mapping=as:a===ha&&(r.mapping=cs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===la||a===ha)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Uu(c.height);return l.fromEquirectangularTexture(o,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Nh extends Ih{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,Yc=[.125,.215,.35,.446,.526,.582],_i=20,Ir=new Nh,jc=new Et;let Lr=null,Dr=0,Nr=0,Br=!1;const xi=(1+Math.sqrt(5))/2,Wi=1/xi,Zc=[new I(-xi,Wi,0),new I(xi,Wi,0),new I(-Wi,0,xi),new I(Wi,0,xi),new I(0,xi,-Wi),new I(0,xi,Wi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class $c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Lr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lr,Dr,Nr),this._renderer.xr.enabled=Br,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ks,format:vn,colorSpace:fs,depthBuffer:!1},i=Kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Am(s)),this._blurMaterial=Cm(s,t,e)}return i}_compileMaterial(t){const e=new B(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,i){const a=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(jc),h.toneMapping=si,h.autoClear=!1;const f=new Dt({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),p=new B(new it,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(jc),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const _=this._cubeSize;So(i,y*_,m>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===as||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new B(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;So(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zc[(i-s-1)%Zc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new B(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_i-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):_i;g>_i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_i}`);const m=[];let y=0;for(let T=0;T<_i;++T){const C=T/v,b=Math.exp(-C*C/2);m.push(b),T===0?y+=b:T<g&&(y+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;const x=this._sizeLods[i],E=3*x*(i>_-Qi?i-_+Qi:0),M=4*(this._cubeSize-x);So(e,E,M,3*x,2*x),c.setRenderTarget(e),c.render(u,Ir)}}function Am(o){const t=[],e=[],n=[];let i=o;const s=o-Qi+1+Yc.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>o-Qi?c=Yc[r-o+Qi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*f),_=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let M=0;M<f;M++){const T=M%3*2/3-1,C=M>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(b,v*p*M),_.set(d,g*p*M);const w=[M,M,M,M,M,M];x.set(w,m*p*M)}const E=new Pe;E.setAttribute("position",new Ge(y,v)),E.setAttribute("uv",new Ge(_,g)),E.setAttribute("faceIndex",new Ge(x,m)),t.push(E),i>Qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kc(o,t,e){const n=new Ei(o,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function Cm(o,t,e){const n=new Float32Array(_i),i=new I(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Jc(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Qc(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rm(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===la||c===ha,h=c===as||c===cs;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $c(o)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new $c(o)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Pm(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Im(o,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);for(const p in d.morphAttributes){const v=d.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],o.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const v=f[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],o.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){const E=y[_+0],M=y[_+1],T=y[_+2];d.push(E,M,M,T,T,E)}}else if(p!==void 0){const y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const E=_+0,M=_+1,T=_+2;d.push(E,M,M,T,T,E)}}else return;const g=new(Mh(d)?Rh:Ch)(d,1);g.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lm(o,t,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function c(d,f){o.drawElements(n,f,s,d*r),e.update(f,n,1)}function l(d,f,p){p!==0&&(o.drawElementsInstanced(n,f,s,d*r,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*v[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dm(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Nm(o,t,e){const n=new WeakMap,i=new pe;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let E=a.attributes.position.count*x,M=1;E>t.maxTextureSize&&(M=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*M*4*u),C=new bh(T,E,M,u);C.type=An,C.needsUpdate=!0;const b=x*4;for(let P=0;P<u;P++){const U=m[P],D=y[P],F=_[P],O=E*M*4*P;for(let N=0;N<U.count;N++){const j=N*b;p===!0&&(i.fromBufferAttribute(U,N),T[O+j+0]=i.x,T[O+j+1]=i.y,T[O+j+2]=i.z,T[O+j+3]=0),v===!0&&(i.fromBufferAttribute(D,N),T[O+j+4]=i.x,T[O+j+5]=i.y,T[O+j+6]=i.z,T[O+j+7]=0),g===!0&&(i.fromBufferAttribute(F,N),T[O+j+8]=i.x,T[O+j+9]=i.y,T[O+j+10]=i.z,T[O+j+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new vt(E,M)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(o,"morphTargetBaseInfluence",v),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function Bm(o,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}class Bh extends ke{constructor(t,e,n,i,s,r,a,c,l,h=is){if(h!==is&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=bi),n===void 0&&h===hs&&(n=ls),super(null,i,s,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Uh=new ke,tl=new Bh(1,1),Fh=new bh,zh=new _u,Oh=new Lh,el=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),ol=new Float32Array(4);function gs(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=el[i];if(s===void 0&&(s=new Float32Array(i),el[i]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Le(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function De(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function ir(o,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Um(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Fm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;o.uniform2fv(this.addr,t),De(e,t)}}function zm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;o.uniform3fv(this.addr,t),De(e,t)}}function Om(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;o.uniform4fv(this.addr,t),De(e,t)}}function km(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ol.set(n),o.uniformMatrix2fv(this.addr,!1,ol),De(e,n)}}function Gm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;sl.set(n),o.uniformMatrix3fv(this.addr,!1,sl),De(e,n)}}function Hm(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;il.set(n),o.uniformMatrix4fv(this.addr,!1,il),De(e,n)}}function Vm(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Wm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;o.uniform2iv(this.addr,t),De(e,t)}}function Xm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;o.uniform3iv(this.addr,t),De(e,t)}}function qm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;o.uniform4iv(this.addr,t),De(e,t)}}function Ym(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function jm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;o.uniform2uiv(this.addr,t),De(e,t)}}function Zm(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;o.uniform3uiv(this.addr,t),De(e,t)}}function $m(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;o.uniform4uiv(this.addr,t),De(e,t)}}function Km(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(tl.compareFunction=wh,s=tl):s=Uh,e.setTexture2D(t||s,i)}function Jm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zh,i)}function Qm(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Oh,i)}function t0(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fh,i)}function e0(o){switch(o){case 5126:return Um;case 35664:return Fm;case 35665:return zm;case 35666:return Om;case 35674:return km;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return jm;case 36295:return Zm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t0}}function n0(o,t){o.uniform1fv(this.addr,t)}function i0(o,t){const e=gs(t,this.size,2);o.uniform2fv(this.addr,e)}function s0(o,t){const e=gs(t,this.size,3);o.uniform3fv(this.addr,e)}function o0(o,t){const e=gs(t,this.size,4);o.uniform4fv(this.addr,e)}function r0(o,t){const e=gs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function a0(o,t){const e=gs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function c0(o,t){const e=gs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function l0(o,t){o.uniform1iv(this.addr,t)}function h0(o,t){o.uniform2iv(this.addr,t)}function d0(o,t){o.uniform3iv(this.addr,t)}function u0(o,t){o.uniform4iv(this.addr,t)}function f0(o,t){o.uniform1uiv(this.addr,t)}function p0(o,t){o.uniform2uiv(this.addr,t)}function m0(o,t){o.uniform3uiv(this.addr,t)}function g0(o,t){o.uniform4uiv(this.addr,t)}function v0(o,t,e){const n=this.cache,i=t.length,s=ir(e,i);Le(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Uh,s[r])}function x0(o,t,e){const n=this.cache,i=t.length,s=ir(e,i);Le(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||zh,s[r])}function y0(o,t,e){const n=this.cache,i=t.length,s=ir(e,i);Le(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Oh,s[r])}function _0(o,t,e){const n=this.cache,i=t.length,s=ir(e,i);Le(n,s)||(o.uniform1iv(this.addr,s),De(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Fh,s[r])}function w0(o){switch(o){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return o0;case 35674:return r0;case 35675:return a0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return h0;case 35668:case 35672:return d0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return _0}}class M0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e0(e.type)}}class S0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w0(e.type)}}class b0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function rl(o,t){o.seq.push(t),o.map[t.id]=t}function E0(o,t,e){const n=o.name,i=n.length;for(Ur.lastIndex=0;;){const s=Ur.exec(n),r=Ur.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){rl(e,l===void 0?new M0(a,o,t):new S0(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new b0(a),rl(e,u)),e=u}}}class jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);E0(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function al(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const T0=37297;let A0=0;function C0(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const cl=new Xt;function R0(o){te._getMatrix(cl,te.workingColorSpace,o);const t=`mat3( ${cl.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(o)){case nr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function ll(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=o.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+C0(o.getShaderSource(t),r)}else return i}function P0(o,t){const e=R0(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I0(o,t){let e;switch(t){case Dd:e="Linear";break;case Nd:e="Reinhard";break;case Bd:e="Cineon";break;case hh:e="ACESFilmic";break;case Fd:e="AgX";break;case zd:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new I;function L0(){te.getLuminanceCoefficients(bo);const o=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function N0(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Bs(o){return o!==""}function hl(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(o){return o.replace(U0,z0)}const F0=new Map;function z0(o,t){let e=Yt[t];if(e===void 0){const n=F0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(o){return o.replace(O0,k0)}function k0(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fl(o){let t=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function G0(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Xa?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function H0(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case as:case cs:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V0(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function W0(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case Id:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function X0(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function q0(o,t,e,n){const i=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=G0(e),l=H0(e),h=V0(e),u=W0(e),d=X0(e),f=D0(e),p=N0(s),v=i.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(g=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Yt.tonemapping_pars_fragment:"",e.toneMapping!==si?I0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,P0("linearToOutputTexel",e.outputColorSpace),L0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),r=ka(r),r=hl(r,e),r=dl(r,e),a=ka(a),a=hl(a,e),a=dl(a,e),r=ul(r),a=ul(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+g+r,x=y+m+a,E=al(i,i.VERTEX_SHADER,_),M=al(i,i.FRAGMENT_SHADER,x);i.attachShader(v,E),i.attachShader(v,M),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(P){if(o.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(E).trim(),F=i.getShaderInfoLog(M).trim();let O=!0,N=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(O=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,E,M);else{const j=ll(i,E,"vertex"),W=ll(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+j+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||F==="")&&(N=!1);N&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:D,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(E),i.deleteShader(M),C=new jo(i,v),b=B0(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,T0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=M,this}let Y0=0;class j0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Z0(t),e.set(t,n)),n}}class Z0{constructor(t){this.id=Y0++,this.code=t,this.usedTimes=0}}function $0(o,t,e,n,i,s,r){const a=new Th,c=new j0,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,P,U,D){const F=U.fog,O=D.geometry,N=b.isMeshStandardMaterial?U.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),W=j&&j.mapping===er?j.image.height:null,K=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const lt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=lt!==void 0?lt.length:0;let at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let Ht,$,st,St;if(K){const ce=En[K];Ht=ce.vertexShader,$=ce.fragmentShader}else Ht=b.vertexShader,$=b.fragmentShader,c.update(b),st=c.getVertexShaderID(b),St=c.getFragmentShaderID(b);const dt=o.getRenderTarget(),Bt=o.state.buffers.depth.getReversed(),xt=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Ot=!!b.map,Ft=!!b.matcap,ae=!!j,k=!!b.aoMap,He=!!b.lightMap,Zt=!!b.bumpMap,$t=!!b.normalMap,Nt=!!b.displacementMap,de=!!b.emissiveMap,It=!!b.metalnessMap,L=!!b.roughnessMap,A=b.anisotropy>0,X=b.clearcoat>0,tt=b.dispersion>0,nt=b.iridescence>0,z=b.sheen>0,J=b.transmission>0,Q=A&&!!b.anisotropyMap,ot=X&&!!b.clearcoatMap,Lt=X&&!!b.clearcoatNormalMap,rt=X&&!!b.clearcoatRoughnessMap,Mt=nt&&!!b.iridescenceMap,zt=nt&&!!b.iridescenceThicknessMap,kt=z&&!!b.sheenColorMap,Tt=z&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,qt=!!b.specularColorMap,ge=!!b.specularIntensityMap,G=J&&!!b.transmissionMap,gt=J&&!!b.thicknessMap,Z=!!b.gradientMap,et=!!b.alphaMap,wt=b.alphaTest>0,yt=!!b.alphaHash,Vt=!!b.extensions;let Ee=si;b.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ee=o.toneMapping);const Fe={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Ht,fragmentShader:$,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:xt,instancingColor:xt&&D.instanceColor!==null,instancingMorph:xt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:fs,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:Ft,envMap:ae,envMapMode:ae&&j.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:He,bumpMap:Zt,normalMap:$t,displacementMap:d&&Nt,emissiveMap:de,normalMapObjectSpace:$t&&b.normalMapType===Hd,normalMapTangentSpace:$t&&b.normalMapType===tc,metalnessMap:It,roughnessMap:L,anisotropy:A,anisotropyMap:Q,clearcoat:X,clearcoatMap:ot,clearcoatNormalMap:Lt,clearcoatRoughnessMap:rt,dispersion:tt,iridescence:nt,iridescenceMap:Mt,iridescenceThicknessMap:zt,sheen:z,sheenColorMap:kt,sheenRoughnessMap:Tt,specularMap:Kt,specularColorMap:qt,specularIntensityMap:ge,transmission:J,transmissionMap:G,thicknessMap:gt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===ns&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:wt,alphaHash:yt,combine:b.combine,mapUv:Ot&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:He&&v(b.lightMap.channel),bumpMapUv:Zt&&v(b.bumpMap.channel),normalMapUv:$t&&v(b.normalMap.channel),displacementMapUv:Nt&&v(b.displacementMap.channel),emissiveMapUv:de&&v(b.emissiveMap.channel),metalnessMapUv:It&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:Q&&v(b.anisotropyMap.channel),clearcoatMapUv:ot&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(b.sheenRoughnessMap.channel),specularMapUv:Kt&&v(b.specularMap.channel),specularColorMapUv:qt&&v(b.specularColorMap.channel),specularIntensityMapUv:ge&&v(b.specularIntensityMap.channel),transmissionMapUv:G&&v(b.transmissionMap.channel),thicknessMapUv:gt&&v(b.thicknessMap.channel),alphaMapUv:et&&v(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($t||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Ot||et),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Bt,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:at,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fe,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Vt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&b.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function m(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(w,b),_(w,b),w.push(o.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const w=p[b.type];let P;if(w){const U=En[w];P=Lu.clone(U.uniforms)}else P=b.uniforms;return P}function E(b,w){let P;for(let U=0,D=h.length;U<D;U++){const F=h[U];if(F.cacheKey===w){P=F,++P.usedTimes;break}}return P===void 0&&(P=new q0(o,w,b,s),h.push(P)),P}function M(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:C}}function K0(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,c){o.get(r)[a]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function J0(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function pl(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function ml(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,p,v,g){let m=o[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},o[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,d,f,p,v,g){const m=r(u,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(u,d,f,p,v,g){const m=r(u,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||J0),n.length>1&&n.sort(d||pl),i.length>1&&i.sort(d||pl)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Q0(){let o=new WeakMap;function t(n,i){const s=o.get(n);let r;return s===void 0?(r=new ml,o.set(n,[r])):i>=s.length?(r=new ml,s.push(r)):r=s[i],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function tg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Et};break;case"SpotLight":e={position:new I,direction:new I,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new I,halfWidth:new I,halfHeight:new I};break}return o[t.id]=e,e}}}function eg(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let ng=0;function ig(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function sg(o){const t=new tg,e=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,s=new he,r=new he;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,E=0,M=0,T=0;l.sort(ig);for(let b=0,w=l.length;b<w;b++){const P=l[b],U=P.color,D=P.intensity,F=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],D);T++}else if(P.isDirectionalLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=N,f++}else if(P.isSpotLight){const N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(U).multiplyScalar(D),N.distance=F,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[v]=N;const j=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,j.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[v]=j.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=O,x++}v++}else if(P.isRectAreaLight){const N=t.get(P);N.color.copy(U).multiplyScalar(D),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=N,g++}else if(P.isPointLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=P.shadow.matrix,_++}n.point[p]=N,p++}else if(P.isHemisphereLight){const N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(D),N.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[m]=N,m++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,C.directionalLength=f,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=T,n.version=ng++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const _=l[m];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),r.identity(),s.copy(_.matrixWorld),s.premultiply(g),r.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function gl(o){const t=new sg(o),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function og(o){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let a;return r===void 0?(a=new gl(o),t.set(i,[a])):s>=r.length?(a=new gl(o),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class rg extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ag extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function hg(o,t,e){let n=new nc;const i=new vt,s=new vt,r=new pe,a=new rg({depthPacking:Gd}),c=new ag,l={},h=e.maxTextureSize,u={[oi]:Xe,[Xe]:oi,[fe]:fe},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:cg,fragmentShader:lg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Pe;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let m=this.type;this.render=function(M,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const b=o.getRenderTarget(),w=o.getActiveCubeFace(),P=o.getActiveMipmapLevel(),U=o.state;U.setBlending(ii),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=m!==Hn&&this.type===Hn,F=m===Hn&&this.type!==Hn;for(let O=0,N=M.length;O<N;O++){const j=M[O],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const K=W.getFrameExtents();if(i.multiply(K),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,W.mapSize.y=s.y)),W.map===null||D===!0||F===!0){const ft=this.type!==Hn?{minFilter:tn,magFilter:tn}:{};W.map!==null&&W.map.dispose(),W.map=new Ei(i.x,i.y,ft),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const lt=W.getViewportCount();for(let ft=0;ft<lt;ft++){const at=W.getViewport(ft);r.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),U.viewport(r),W.updateMatrices(j,ft),n=W.getFrustum(),x(T,C,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&y(W,C),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,o.setRenderTarget(b,w,P)};function y(M,T){const C=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ei(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,o.setRenderTarget(M.mapPass),o.clear(),o.renderBufferDirect(T,null,C,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,o.setRenderTarget(M.map),o.clear(),o.renderBufferDirect(T,null,C,f,v,null)}function _(M,T,C,b){let w=null;const P=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)w=P;else if(w=C.isPointLight===!0?c:a,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=w.uuid,D=T.uuid;let F=l[U];F===void 0&&(F={},l[U]=F);let O=F[D];O===void 0&&(O=w.clone(),F[D]=O,T.addEventListener("dispose",E)),w=O}if(w.visible=T.visible,w.wireframe=T.wireframe,b===Hn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=o.properties.get(w);U.light=C}return w}function x(M,T,C,b,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Hn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const D=t.update(M),F=M.material;if(Array.isArray(F)){const O=D.groups;for(let N=0,j=O.length;N<j;N++){const W=O[N],K=F[W.materialIndex];if(K&&K.visible){const lt=_(M,K,b,w);M.onBeforeShadow(o,M,T,C,D,lt,W),o.renderBufferDirect(C,null,D,lt,M,W),M.onAfterShadow(o,M,T,C,D,lt,W)}}}else if(F.visible){const O=_(M,F,b,w);M.onBeforeShadow(o,M,T,C,D,O,null),o.renderBufferDirect(C,null,D,O,M,null),M.onAfterShadow(o,M,T,C,D,O,null)}}const U=M.children;for(let D=0,F=U.length;D<F;D++)x(U[D],T,C,b,w)}function E(M){M.target.removeEventListener("dispose",E);for(const C in l){const b=l[C],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const dg={[na]:ia,[sa]:aa,[oa]:ca,[rs]:ra,[ia]:na,[aa]:sa,[ca]:oa,[ra]:rs};function ug(o,t){function e(){let G=!1;const gt=new pe;let Z=null;const et=new pe(0,0,0,0);return{setMask:function(wt){Z!==wt&&!G&&(o.colorMask(wt,wt,wt,wt),Z=wt)},setLocked:function(wt){G=wt},setClear:function(wt,yt,Vt,Ee,Fe){Fe===!0&&(wt*=Ee,yt*=Ee,Vt*=Ee),gt.set(wt,yt,Vt,Ee),et.equals(gt)===!1&&(o.clearColor(wt,yt,Vt,Ee),et.copy(gt))},reset:function(){G=!1,Z=null,et.set(-1,0,0,0)}}}function n(){let G=!1,gt=!1,Z=null,et=null,wt=null;return{setReversed:function(yt){if(gt!==yt){const Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=wt;wt=null,this.setClear(Ee)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?dt(o.DEPTH_TEST):Bt(o.DEPTH_TEST)},setMask:function(yt){Z!==yt&&!G&&(o.depthMask(yt),Z=yt)},setFunc:function(yt){if(gt&&(yt=dg[yt]),et!==yt){switch(yt){case na:o.depthFunc(o.NEVER);break;case ia:o.depthFunc(o.ALWAYS);break;case sa:o.depthFunc(o.LESS);break;case rs:o.depthFunc(o.LEQUAL);break;case oa:o.depthFunc(o.EQUAL);break;case ra:o.depthFunc(o.GEQUAL);break;case aa:o.depthFunc(o.GREATER);break;case ca:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}et=yt}},setLocked:function(yt){G=yt},setClear:function(yt){wt!==yt&&(gt&&(yt=1-yt),o.clearDepth(yt),wt=yt)},reset:function(){G=!1,Z=null,et=null,wt=null,gt=!1}}}function i(){let G=!1,gt=null,Z=null,et=null,wt=null,yt=null,Vt=null,Ee=null,Fe=null;return{setTest:function(ce){G||(ce?dt(o.STENCIL_TEST):Bt(o.STENCIL_TEST))},setMask:function(ce){gt!==ce&&!G&&(o.stencilMask(ce),gt=ce)},setFunc:function(ce,an,Pn){(Z!==ce||et!==an||wt!==Pn)&&(o.stencilFunc(ce,an,Pn),Z=ce,et=an,wt=Pn)},setOp:function(ce,an,Pn){(yt!==ce||Vt!==an||Ee!==Pn)&&(o.stencilOp(ce,an,Pn),yt=ce,Vt=an,Ee=Pn)},setLocked:function(ce){G=ce},setClear:function(ce){Fe!==ce&&(o.clearStencil(ce),Fe=ce)},reset:function(){G=!1,gt=null,Z=null,et=null,wt=null,yt=null,Vt=null,Ee=null,Fe=null}}}const s=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,E=null,M=null,T=new Et(0,0,0),C=0,b=!1,w=null,P=null,U=null,D=null,F=null;const O=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,j=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=j>=2);let K=null,lt={};const ft=o.getParameter(o.SCISSOR_BOX),at=o.getParameter(o.VIEWPORT),Ht=new pe().fromArray(ft),$=new pe().fromArray(at);function st(G,gt,Z,et){const wt=new Uint8Array(4),yt=o.createTexture();o.bindTexture(G,yt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Vt=0;Vt<Z;Vt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(gt,0,o.RGBA,1,1,et,0,o.RGBA,o.UNSIGNED_BYTE,wt):o.texImage2D(gt+Vt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,wt);return yt}const St={};St[o.TEXTURE_2D]=st(o.TEXTURE_2D,o.TEXTURE_2D,1),St[o.TEXTURE_CUBE_MAP]=st(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[o.TEXTURE_2D_ARRAY]=st(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),St[o.TEXTURE_3D]=st(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),dt(o.DEPTH_TEST),r.setFunc(rs),Zt(!1),$t(wc),dt(o.CULL_FACE),k(ii);function dt(G){h[G]!==!0&&(o.enable(G),h[G]=!0)}function Bt(G){h[G]!==!1&&(o.disable(G),h[G]=!1)}function xt(G,gt){return u[G]!==gt?(o.bindFramebuffer(G,gt),u[G]=gt,G===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=gt),G===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=gt),!0):!1}function ut(G,gt){let Z=f,et=!1;if(G){Z=d.get(gt),Z===void 0&&(Z=[],d.set(gt,Z));const wt=G.textures;if(Z.length!==wt.length||Z[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Vt=wt.length;yt<Vt;yt++)Z[yt]=o.COLOR_ATTACHMENT0+yt;Z.length=wt.length,et=!0}}else Z[0]!==o.BACK&&(Z[0]=o.BACK,et=!0);et&&o.drawBuffers(Z)}function Ot(G){return p!==G?(o.useProgram(G),p=G,!0):!1}const Ft={[yi]:o.FUNC_ADD,[pd]:o.FUNC_SUBTRACT,[md]:o.FUNC_REVERSE_SUBTRACT};Ft[gd]=o.MIN,Ft[vd]=o.MAX;const ae={[xd]:o.ZERO,[yd]:o.ONE,[_d]:o.SRC_COLOR,[ta]:o.SRC_ALPHA,[Td]:o.SRC_ALPHA_SATURATE,[bd]:o.DST_COLOR,[Md]:o.DST_ALPHA,[wd]:o.ONE_MINUS_SRC_COLOR,[ea]:o.ONE_MINUS_SRC_ALPHA,[Ed]:o.ONE_MINUS_DST_COLOR,[Sd]:o.ONE_MINUS_DST_ALPHA,[Ad]:o.CONSTANT_COLOR,[Cd]:o.ONE_MINUS_CONSTANT_COLOR,[Rd]:o.CONSTANT_ALPHA,[Pd]:o.ONE_MINUS_CONSTANT_ALPHA};function k(G,gt,Z,et,wt,yt,Vt,Ee,Fe,ce){if(G===ii){v===!0&&(Bt(o.BLEND),v=!1);return}if(v===!1&&(dt(o.BLEND),v=!0),G!==fd){if(G!==g||ce!==b){if((m!==yi||x!==yi)&&(o.blendEquation(o.FUNC_ADD),m=yi,x=yi),ce)switch(G){case ns:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case yn:o.blendFunc(o.ONE,o.ONE);break;case Mc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Sc:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ns:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case yn:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Mc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Sc:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,_=null,E=null,M=null,T.set(0,0,0),C=0,g=G,b=ce}return}wt=wt||gt,yt=yt||Z,Vt=Vt||et,(gt!==m||wt!==x)&&(o.blendEquationSeparate(Ft[gt],Ft[wt]),m=gt,x=wt),(Z!==y||et!==_||yt!==E||Vt!==M)&&(o.blendFuncSeparate(ae[Z],ae[et],ae[yt],ae[Vt]),y=Z,_=et,E=yt,M=Vt),(Ee.equals(T)===!1||Fe!==C)&&(o.blendColor(Ee.r,Ee.g,Ee.b,Fe),T.copy(Ee),C=Fe),g=G,b=!1}function He(G,gt){G.side===fe?Bt(o.CULL_FACE):dt(o.CULL_FACE);let Z=G.side===Xe;gt&&(Z=!Z),Zt(Z),G.blending===ns&&G.transparent===!1?k(ii):k(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);const et=G.stencilWrite;a.setTest(et),et&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),de(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(G){w!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),w=G)}function $t(G){G!==hd?(dt(o.CULL_FACE),G!==P&&(G===wc?o.cullFace(o.BACK):G===dd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Bt(o.CULL_FACE),P=G}function Nt(G){G!==U&&(N&&o.lineWidth(G),U=G)}function de(G,gt,Z){G?(dt(o.POLYGON_OFFSET_FILL),(D!==gt||F!==Z)&&(o.polygonOffset(gt,Z),D=gt,F=Z)):Bt(o.POLYGON_OFFSET_FILL)}function It(G){G?dt(o.SCISSOR_TEST):Bt(o.SCISSOR_TEST)}function L(G){G===void 0&&(G=o.TEXTURE0+O-1),K!==G&&(o.activeTexture(G),K=G)}function A(G,gt,Z){Z===void 0&&(K===null?Z=o.TEXTURE0+O-1:Z=K);let et=lt[Z];et===void 0&&(et={type:void 0,texture:void 0},lt[Z]=et),(et.type!==G||et.texture!==gt)&&(K!==Z&&(o.activeTexture(Z),K=Z),o.bindTexture(G,gt||St[G]),et.type=G,et.texture=gt)}function X(){const G=lt[K];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function tt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(G){Ht.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Ht.copy(G))}function Tt(G){$.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),$.copy(G))}function Kt(G,gt){let Z=l.get(gt);Z===void 0&&(Z=new WeakMap,l.set(gt,Z));let et=Z.get(G);et===void 0&&(et=o.getUniformBlockIndex(gt,G.name),Z.set(G,et))}function qt(G,gt){const et=l.get(gt).get(G);c.get(gt)!==et&&(o.uniformBlockBinding(gt,et,G.__bindingPointIndex),c.set(gt,et))}function ge(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},K=null,lt={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,E=null,M=null,T=new Et(0,0,0),C=0,b=!1,w=null,P=null,U=null,D=null,F=null,Ht.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:dt,disable:Bt,bindFramebuffer:xt,drawBuffers:ut,useProgram:Ot,setBlending:k,setMaterial:He,setFlipSided:Zt,setCullFace:$t,setLineWidth:Nt,setPolygonOffset:de,setScissorTest:It,activeTexture:L,bindTexture:A,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:Mt,texImage3D:zt,updateUBOMapping:Kt,uniformBlockBinding:qt,texStorage2D:Lt,texStorage3D:rt,texSubImage2D:z,texSubImage3D:J,compressedTexSubImage2D:Q,compressedTexSubImage3D:ot,scissor:kt,viewport:Tt,reset:ge}}function vl(o,t,e,n){const i=fg(n);switch(e){case mh:return o*t;case vh:return o*t;case xh:return o*t*2;case $a:return o*t/i.components*i.byteLength;case Ka:return o*t/i.components*i.byteLength;case yh:return o*t*2/i.components*i.byteLength;case Ja:return o*t*2/i.components*i.byteLength;case gh:return o*t*3/i.components*i.byteLength;case vn:return o*t*4/i.components*i.byteLength;case Qa:return o*t*4/i.components*i.byteLength;case Vo:case Wo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(o,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(o,8)*Math.max(t,8)/2;case va:case xa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Na:case Ba:return Math.ceil(o/4)*Math.ceil(t/4)*16;case _h:case Ua:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Fa:case za:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(o){switch(o){case Xn:case uh:return{byteLength:1,components:1};case Gs:case fh:case Ks:return{byteLength:2,components:1};case ja:case Za:return{byteLength:2,components:4};case bi:case Ya:case An:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function pg(o,t,e,n,i,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return f?new OffscreenCanvas(L,A):Ko("canvas")}function v(L,A,X){let tt=1;const nt=It(L);if((nt.width>X||nt.height>X)&&(tt=X/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const z=Math.floor(tt*nt.width),J=Math.floor(tt*nt.height);u===void 0&&(u=p(z,J));const Q=A?p(z,J):u;return Q.width=z,Q.height=J,Q.getContext("2d").drawImage(L,0,0,z,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+z+"x"+J+")."),Q}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){o.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function _(L,A,X,tt,nt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let z=A;if(A===o.RED&&(X===o.FLOAT&&(z=o.R32F),X===o.HALF_FLOAT&&(z=o.R16F),X===o.UNSIGNED_BYTE&&(z=o.R8)),A===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(z=o.R8UI),X===o.UNSIGNED_SHORT&&(z=o.R16UI),X===o.UNSIGNED_INT&&(z=o.R32UI),X===o.BYTE&&(z=o.R8I),X===o.SHORT&&(z=o.R16I),X===o.INT&&(z=o.R32I)),A===o.RG&&(X===o.FLOAT&&(z=o.RG32F),X===o.HALF_FLOAT&&(z=o.RG16F),X===o.UNSIGNED_BYTE&&(z=o.RG8)),A===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(z=o.RG8UI),X===o.UNSIGNED_SHORT&&(z=o.RG16UI),X===o.UNSIGNED_INT&&(z=o.RG32UI),X===o.BYTE&&(z=o.RG8I),X===o.SHORT&&(z=o.RG16I),X===o.INT&&(z=o.RG32I)),A===o.RGB_INTEGER&&(X===o.UNSIGNED_BYTE&&(z=o.RGB8UI),X===o.UNSIGNED_SHORT&&(z=o.RGB16UI),X===o.UNSIGNED_INT&&(z=o.RGB32UI),X===o.BYTE&&(z=o.RGB8I),X===o.SHORT&&(z=o.RGB16I),X===o.INT&&(z=o.RGB32I)),A===o.RGBA_INTEGER&&(X===o.UNSIGNED_BYTE&&(z=o.RGBA8UI),X===o.UNSIGNED_SHORT&&(z=o.RGBA16UI),X===o.UNSIGNED_INT&&(z=o.RGBA32UI),X===o.BYTE&&(z=o.RGBA8I),X===o.SHORT&&(z=o.RGBA16I),X===o.INT&&(z=o.RGBA32I)),A===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(z=o.RGB9_E5),A===o.RGBA){const J=nt?nr:te.getTransfer(tt);X===o.FLOAT&&(z=o.RGBA32F),X===o.HALF_FLOAT&&(z=o.RGBA16F),X===o.UNSIGNED_BYTE&&(z=J===ue?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(z=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(z=o.RGB5_A1)}return(z===o.R16F||z===o.R32F||z===o.RG16F||z===o.RG32F||z===o.RGBA16F||z===o.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function x(L,A){let X;return L?A===null||A===bi||A===ls?X=o.DEPTH24_STENCIL8:A===An?X=o.DEPTH32F_STENCIL8:A===Gs&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===bi||A===ls?X=o.DEPTH_COMPONENT24:A===An?X=o.DEPTH_COMPONENT32F:A===Gs&&(X=o.DEPTH_COMPONENT16),X}function E(L,A){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function M(L){const A=L.target;A.removeEventListener("dispose",M),C(A),A.isVideoTexture&&h.delete(A)}function T(L){const A=L.target;A.removeEventListener("dispose",T),w(A)}function C(L){const A=n.get(L);if(A.__webglInit===void 0)return;const X=L.source,tt=d.get(X);if(tt){const nt=tt[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(L),Object.keys(tt).length===0&&d.delete(X)}n.remove(L)}function b(L){const A=n.get(L);o.deleteTexture(A.__webglTexture);const X=L.source,tt=d.get(X);delete tt[A.__cacheKey],r.memory.textures--}function w(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let nt=0;nt<A.__webglFramebuffer[tt].length;nt++)o.deleteFramebuffer(A.__webglFramebuffer[tt][nt]);else o.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)o.deleteFramebuffer(A.__webglFramebuffer[tt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=L.textures;for(let tt=0,nt=X.length;tt<nt;tt++){const z=n.get(X[tt]);z.__webglTexture&&(o.deleteTexture(z.__webglTexture),r.memory.textures--),n.remove(X[tt])}n.remove(L)}let P=0;function U(){P=0}function D(){const L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function F(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function O(L,A){const X=n.get(L);if(L.isVideoTexture&&Nt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,L,A);return}}e.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+A)}function N(L,A){const X=n.get(L);if(L.version>0&&X.__version!==L.version){$(X,L,A);return}e.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+A)}function j(L,A){const X=n.get(L);if(L.version>0&&X.__version!==L.version){$(X,L,A);return}e.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+A)}function W(L,A){const X=n.get(L);if(L.version>0&&X.__version!==L.version){st(X,L,A);return}e.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+A)}const K={[da]:o.REPEAT,[Mi]:o.CLAMP_TO_EDGE,[ua]:o.MIRRORED_REPEAT},lt={[tn]:o.NEAREST,[Od]:o.NEAREST_MIPMAP_NEAREST,[io]:o.NEAREST_MIPMAP_LINEAR,[Tn]:o.LINEAR,[hr]:o.LINEAR_MIPMAP_NEAREST,[Si]:o.LINEAR_MIPMAP_LINEAR},ft={[Vd]:o.NEVER,[Zd]:o.ALWAYS,[Wd]:o.LESS,[wh]:o.LEQUAL,[Xd]:o.EQUAL,[jd]:o.GEQUAL,[qd]:o.GREATER,[Yd]:o.NOTEQUAL};function at(L,A){if(A.type===An&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Tn||A.magFilter===hr||A.magFilter===io||A.magFilter===Si||A.minFilter===Tn||A.minFilter===hr||A.minFilter===io||A.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,K[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,K[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,K[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,lt[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,lt[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,ft[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===tn||A.minFilter!==io&&A.minFilter!==Si||A.type===An&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ht(L,A){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",M));const tt=A.source;let nt=d.get(tt);nt===void 0&&(nt={},d.set(tt,nt));const z=F(A);if(z!==L.__cacheKey){nt[z]===void 0&&(nt[z]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,X=!0),nt[z].usedTimes++;const J=nt[L.__cacheKey];J!==void 0&&(nt[L.__cacheKey].usedTimes--,J.usedTimes===0&&b(A)),L.__cacheKey=z,L.__webglTexture=nt[z].texture}return X}function $(L,A,X){let tt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=o.TEXTURE_3D);const nt=Ht(L,A),z=A.source;e.bindTexture(tt,L.__webglTexture,o.TEXTURE0+X);const J=n.get(z);if(z.version!==J.__version||nt===!0){e.activeTexture(o.TEXTURE0+X);const Q=te.getPrimaries(te.workingColorSpace),ot=A.colorSpace===ni?null:te.getPrimaries(A.colorSpace),Lt=A.colorSpace===ni||Q===ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let rt=v(A.image,!1,i.maxTextureSize);rt=de(A,rt);const Mt=s.convert(A.format,A.colorSpace),zt=s.convert(A.type);let kt=_(A.internalFormat,Mt,zt,A.colorSpace,A.isVideoTexture);at(tt,A);let Tt;const Kt=A.mipmaps,qt=A.isVideoTexture!==!0,ge=J.__version===void 0||nt===!0,G=z.dataReady,gt=E(A,rt);if(A.isDepthTexture)kt=x(A.format===hs,A.type),ge&&(qt?e.texStorage2D(o.TEXTURE_2D,1,kt,rt.width,rt.height):e.texImage2D(o.TEXTURE_2D,0,kt,rt.width,rt.height,0,Mt,zt,null));else if(A.isDataTexture)if(Kt.length>0){qt&&ge&&e.texStorage2D(o.TEXTURE_2D,gt,kt,Kt[0].width,Kt[0].height);for(let Z=0,et=Kt.length;Z<et;Z++)Tt=Kt[Z],qt?G&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Mt,zt,Tt.data):e.texImage2D(o.TEXTURE_2D,Z,kt,Tt.width,Tt.height,0,Mt,zt,Tt.data);A.generateMipmaps=!1}else qt?(ge&&e.texStorage2D(o.TEXTURE_2D,gt,kt,rt.width,rt.height),G&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,rt.width,rt.height,Mt,zt,rt.data)):e.texImage2D(o.TEXTURE_2D,0,kt,rt.width,rt.height,0,Mt,zt,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qt&&ge&&e.texStorage3D(o.TEXTURE_2D_ARRAY,gt,kt,Kt[0].width,Kt[0].height,rt.depth);for(let Z=0,et=Kt.length;Z<et;Z++)if(Tt=Kt[Z],A.format!==vn)if(Mt!==null)if(qt){if(G)if(A.layerUpdates.size>0){const wt=vl(Tt.width,Tt.height,A.format,A.type);for(const yt of A.layerUpdates){const Vt=Tt.data.subarray(yt*wt/Tt.data.BYTES_PER_ELEMENT,(yt+1)*wt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,yt,Tt.width,Tt.height,1,Mt,Vt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,rt.depth,Mt,Tt.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Z,kt,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?G&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,rt.depth,Mt,zt,Tt.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Z,kt,Tt.width,Tt.height,rt.depth,0,Mt,zt,Tt.data)}else{qt&&ge&&e.texStorage2D(o.TEXTURE_2D,gt,kt,Kt[0].width,Kt[0].height);for(let Z=0,et=Kt.length;Z<et;Z++)Tt=Kt[Z],A.format!==vn?Mt!==null?qt?G&&e.compressedTexSubImage2D(o.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Mt,Tt.data):e.compressedTexImage2D(o.TEXTURE_2D,Z,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?G&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Mt,zt,Tt.data):e.texImage2D(o.TEXTURE_2D,Z,kt,Tt.width,Tt.height,0,Mt,zt,Tt.data)}else if(A.isDataArrayTexture)if(qt){if(ge&&e.texStorage3D(o.TEXTURE_2D_ARRAY,gt,kt,rt.width,rt.height,rt.depth),G)if(A.layerUpdates.size>0){const Z=vl(rt.width,rt.height,A.format,A.type);for(const et of A.layerUpdates){const wt=rt.data.subarray(et*Z/rt.data.BYTES_PER_ELEMENT,(et+1)*Z/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,Mt,zt,wt)}A.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,zt,rt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,kt,rt.width,rt.height,rt.depth,0,Mt,zt,rt.data);else if(A.isData3DTexture)qt?(ge&&e.texStorage3D(o.TEXTURE_3D,gt,kt,rt.width,rt.height,rt.depth),G&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,zt,rt.data)):e.texImage3D(o.TEXTURE_3D,0,kt,rt.width,rt.height,rt.depth,0,Mt,zt,rt.data);else if(A.isFramebufferTexture){if(ge)if(qt)e.texStorage2D(o.TEXTURE_2D,gt,kt,rt.width,rt.height);else{let Z=rt.width,et=rt.height;for(let wt=0;wt<gt;wt++)e.texImage2D(o.TEXTURE_2D,wt,kt,Z,et,0,Mt,zt,null),Z>>=1,et>>=1}}else if(Kt.length>0){if(qt&&ge){const Z=It(Kt[0]);e.texStorage2D(o.TEXTURE_2D,gt,kt,Z.width,Z.height)}for(let Z=0,et=Kt.length;Z<et;Z++)Tt=Kt[Z],qt?G&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Mt,zt,Tt):e.texImage2D(o.TEXTURE_2D,Z,kt,Mt,zt,Tt);A.generateMipmaps=!1}else if(qt){if(ge){const Z=It(rt);e.texStorage2D(o.TEXTURE_2D,gt,kt,Z.width,Z.height)}G&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt,zt,rt)}else e.texImage2D(o.TEXTURE_2D,0,kt,Mt,zt,rt);g(A)&&m(tt),J.__version=z.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function st(L,A,X){if(A.image.length!==6)return;const tt=Ht(L,A),nt=A.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+X);const z=n.get(nt);if(nt.version!==z.__version||tt===!0){e.activeTexture(o.TEXTURE0+X);const J=te.getPrimaries(te.workingColorSpace),Q=A.colorSpace===ni?null:te.getPrimaries(A.colorSpace),ot=A.colorSpace===ni||J===Q?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);const Lt=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!Lt&&!rt?Mt[et]=v(A.image[et],!0,i.maxCubemapSize):Mt[et]=rt?A.image[et].image:A.image[et],Mt[et]=de(A,Mt[et]);const zt=Mt[0],kt=s.convert(A.format,A.colorSpace),Tt=s.convert(A.type),Kt=_(A.internalFormat,kt,Tt,A.colorSpace),qt=A.isVideoTexture!==!0,ge=z.__version===void 0||tt===!0,G=nt.dataReady;let gt=E(A,zt);at(o.TEXTURE_CUBE_MAP,A);let Z;if(Lt){qt&&ge&&e.texStorage2D(o.TEXTURE_CUBE_MAP,gt,Kt,zt.width,zt.height);for(let et=0;et<6;et++){Z=Mt[et].mipmaps;for(let wt=0;wt<Z.length;wt++){const yt=Z[wt];A.format!==vn?kt!==null?qt?G&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,Kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?G&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,yt.width,yt.height,kt,Tt,yt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,Kt,yt.width,yt.height,0,kt,Tt,yt.data)}}}else{if(Z=A.mipmaps,qt&&ge){Z.length>0&&gt++;const et=It(Mt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,gt,Kt,et.width,et.height)}for(let et=0;et<6;et++)if(rt){qt?G&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,kt,Tt,Mt[et].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Mt[et].width,Mt[et].height,0,kt,Tt,Mt[et].data);for(let wt=0;wt<Z.length;wt++){const Vt=Z[wt].image[et].image;qt?G&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Vt.width,Vt.height,kt,Tt,Vt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,Kt,Vt.width,Vt.height,0,kt,Tt,Vt.data)}}else{qt?G&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,Tt,Mt[et]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,kt,Tt,Mt[et]);for(let wt=0;wt<Z.length;wt++){const yt=Z[wt];qt?G&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,kt,Tt,yt.image[et]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,Kt,kt,Tt,yt.image[et])}}}g(A)&&m(o.TEXTURE_CUBE_MAP),z.__version=nt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function St(L,A,X,tt,nt,z){const J=s.convert(X.format,X.colorSpace),Q=s.convert(X.type),ot=_(X.internalFormat,J,Q,X.colorSpace),Lt=n.get(A),rt=n.get(X);if(rt.__renderTarget=A,!Lt.__hasExternalTextures){const Mt=Math.max(1,A.width>>z),zt=Math.max(1,A.height>>z);nt===o.TEXTURE_3D||nt===o.TEXTURE_2D_ARRAY?e.texImage3D(nt,z,ot,Mt,zt,A.depth,0,J,Q,null):e.texImage2D(nt,z,ot,Mt,zt,0,J,Q,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),$t(A)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,tt,nt,rt.__webglTexture,0,Zt(A)):(nt===o.TEXTURE_2D||nt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,tt,nt,rt.__webglTexture,z),e.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(L,A,X){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const tt=A.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,z=x(A.stencilBuffer,nt),J=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Q=Zt(A);$t(A)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Q,z,A.width,A.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,Q,z,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,z,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,L)}else{const tt=A.textures;for(let nt=0;nt<tt.length;nt++){const z=tt[nt],J=s.convert(z.format,z.colorSpace),Q=s.convert(z.type),ot=_(z.internalFormat,J,Q,z.colorSpace),Lt=Zt(A);X&&$t(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,ot,A.width,A.height):$t(A)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,ot,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,ot,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Bt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);const nt=tt.__webglTexture,z=Zt(A);if(A.depthTexture.format===is)$t(A)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,nt,0,z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,nt,0);else if(A.depthTexture.format===hs)$t(A)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,nt,0,z):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function xt(L){const A=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){const nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=tt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Bt(A.__webglFramebuffer,L)}else if(X){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=o.createRenderbuffer(),dt(A.__webglDepthbuffer[tt],L,!1);else{const nt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,z=A.__webglDepthbuffer[tt];o.bindRenderbuffer(o.RENDERBUFFER,z),o.framebufferRenderbuffer(o.FRAMEBUFFER,nt,o.RENDERBUFFER,z)}}else if(e.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),dt(A.__webglDepthbuffer,L,!1);else{const tt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,tt,o.RENDERBUFFER,nt)}e.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(L,A,X){const tt=n.get(L);A!==void 0&&St(tt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&xt(L)}function Ot(L){const A=L.texture,X=n.get(L),tt=n.get(A);L.addEventListener("dispose",T);const nt=L.textures,z=L.isWebGLCubeRenderTarget===!0,J=nt.length>1;if(J||(tt.__webglTexture===void 0&&(tt.__webglTexture=o.createTexture()),tt.__version=A.version,r.memory.textures++),z){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ot=0;ot<A.mipmaps.length;ot++)X.__webglFramebuffer[Q][ot]=o.createFramebuffer()}else X.__webglFramebuffer[Q]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[Q]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(J)for(let Q=0,ot=nt.length;Q<ot;Q++){const Lt=n.get(nt[Q]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture(),r.memory.textures++)}if(L.samples>0&&$t(L)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){const ot=nt[Q];X.__webglColorRenderbuffer[Q]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const Lt=s.convert(ot.format,ot.colorSpace),rt=s.convert(ot.type),Mt=_(ot.internalFormat,Lt,rt,ot.colorSpace,L.isXRRenderTarget===!0),zt=Zt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,zt,Mt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Q,o.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(z){e.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture),at(o.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps&&A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)St(X.__webglFramebuffer[Q][ot],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ot);else St(X.__webglFramebuffer[Q],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(A)&&m(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(J){for(let Q=0,ot=nt.length;Q<ot;Q++){const Lt=nt[Q],rt=n.get(Lt);e.bindTexture(o.TEXTURE_2D,rt.__webglTexture),at(o.TEXTURE_2D,Lt),St(X.__webglFramebuffer,L,Lt,o.COLOR_ATTACHMENT0+Q,o.TEXTURE_2D,0),g(Lt)&&m(o.TEXTURE_2D)}e.unbindTexture()}else{let Q=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(Q,tt.__webglTexture),at(Q,A),A.mipmaps&&A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)St(X.__webglFramebuffer[ot],L,A,o.COLOR_ATTACHMENT0,Q,ot);else St(X.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Q,0);g(A)&&m(Q),e.unbindTexture()}L.depthBuffer&&xt(L)}function Ft(L){const A=L.textures;for(let X=0,tt=A.length;X<tt;X++){const nt=A[X];if(g(nt)){const z=y(L),J=n.get(nt).__webglTexture;e.bindTexture(z,J),m(z),e.unbindTexture()}}}const ae=[],k=[];function He(L){if(L.samples>0){if($t(L)===!1){const A=L.textures,X=L.width,tt=L.height;let nt=o.COLOR_BUFFER_BIT;const z=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,J=n.get(L),Q=A.length>1;if(Q)for(let ot=0;ot<A.length;ot++)e.bindFramebuffer(o.FRAMEBUFFER,J.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ot,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,J.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ot,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ot=0;ot<A.length;ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=o.STENCIL_BUFFER_BIT)),Q){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,J.__webglColorRenderbuffer[ot]);const Lt=n.get(A[ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Lt,0)}o.blitFramebuffer(0,0,X,tt,0,0,X,tt,nt,o.NEAREST),c===!0&&(ae.length=0,k.length=0,ae.push(o.COLOR_ATTACHMENT0+ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(z),k.push(z),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Q)for(let ot=0;ot<A.length;ot++){e.bindFramebuffer(o.FRAMEBUFFER,J.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ot,o.RENDERBUFFER,J.__webglColorRenderbuffer[ot]);const Lt=n.get(A[ot]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,J.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ot,o.TEXTURE_2D,Lt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Zt(L){return Math.min(i.maxSamples,L.samples)}function $t(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Nt(L){const A=r.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function de(L,A){const X=L.colorSpace,tt=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==fs&&X!==ni&&(te.getTransfer(X)===ue?(tt!==vn||nt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function It(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=ut,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=$t}function mg(o,t){function e(n,i=ni){let s;const r=te.getTransfer(i);if(n===Xn)return o.UNSIGNED_BYTE;if(n===ja)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return o.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return o.BYTE;if(n===fh)return o.SHORT;if(n===Gs)return o.UNSIGNED_SHORT;if(n===Ya)return o.INT;if(n===bi)return o.UNSIGNED_INT;if(n===An)return o.FLOAT;if(n===Ks)return o.HALF_FLOAT;if(n===mh)return o.ALPHA;if(n===gh)return o.RGB;if(n===vn)return o.RGBA;if(n===vh)return o.LUMINANCE;if(n===xh)return o.LUMINANCE_ALPHA;if(n===is)return o.DEPTH_COMPONENT;if(n===hs)return o.DEPTH_STENCIL;if(n===$a)return o.RED;if(n===Ka)return o.RED_INTEGER;if(n===yh)return o.RG;if(n===Ja)return o.RG_INTEGER;if(n===Qa)return o.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(r===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===xa||n===ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===va||n===xa)return r===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ya)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_a||n===wa||n===Ma||n===Sa||n===ba||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_a)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Na||n===Ba)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Yo)return r===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===Ua||n===Fa||n===za)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}class gg extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jt extends se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vg={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class _g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ke,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qn({vertexShader:xg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wg extends ps{constructor(t,e){super();const n=this;let i=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const v=new _g,g=e.getContextAttributes();let m=null,y=null;const _=[],x=[],E=new vt;let M=null;const T=new Je;T.viewport=new pe;const C=new Je;C.viewport=new pe;const b=[T,C],w=new gg;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=_[$];return st===void 0&&(st=new Fr,_[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=_[$];return st===void 0&&(st=new Fr,_[$]=st),st.getGripSpace()},this.getHand=function($){let st=_[$];return st===void 0&&(st=new Fr,_[$]=st),st.getHandSpace()};function D($){const st=x.indexOf($.inputSource);if(st===-1)return;const St=_[st];St!==void 0&&(St.update($.inputSource,$.frame,l||r),St.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",O);for(let $=0;$<_.length;$++){const st=x[$];st!==null&&(x[$]=null,_[$].disconnect(st))}P=null,U=null,v.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ei(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,St=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?hs:is,St=g.stencil?ls:bi);const Bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ei(d.textureWidth,d.textureHeight,{format:vn,type:Xn,depthTexture:new Bh(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O($){for(let st=0;st<$.removed.length;st++){const St=$.removed[st],dt=x.indexOf(St);dt>=0&&(x[dt]=null,_[dt].disconnect(St))}for(let st=0;st<$.added.length;st++){const St=$.added[st];let dt=x.indexOf(St);if(dt===-1){for(let xt=0;xt<_.length;xt++)if(xt>=x.length){x.push(St),dt=xt;break}else if(x[xt]===null){x[xt]=St,dt=xt;break}if(dt===-1)break}const Bt=_[dt];Bt&&Bt.connect(St)}}const N=new I,j=new I;function W($,st,St){N.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(St.matrixWorld);const dt=N.distanceTo(j),Bt=st.projectionMatrix.elements,xt=St.projectionMatrix.elements,ut=Bt[14]/(Bt[10]-1),Ot=Bt[14]/(Bt[10]+1),Ft=(Bt[9]+1)/Bt[5],ae=(Bt[9]-1)/Bt[5],k=(Bt[8]-1)/Bt[0],He=(xt[8]+1)/xt[0],Zt=ut*k,$t=ut*He,Nt=dt/(-k+He),de=Nt*-k;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(de),$.translateZ(Nt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Bt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const It=ut+Nt,L=Ot+Nt,A=Zt-de,X=$t+(dt-de),tt=Ft*Ot/L*It,nt=ae*Ot/L*It;$.projectionMatrix.makePerspective(A,X,tt,nt,It,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let st=$.near,St=$.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(St=v.depthFar)),w.near=C.near=T.near=st,w.far=C.far=T.far=St,(P!==w.near||U!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,U=w.far),T.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,w.layers.mask=T.layers.mask|C.layers.mask;const dt=$.parent,Bt=w.cameras;K(w,dt);for(let xt=0;xt<Bt.length;xt++)K(Bt[xt],dt);Bt.length===2?W(w,T,C):w.projectionMatrix.copy(T.projectionMatrix),lt($,w,dt)};function lt($,st,St){St===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let ft=null;function at($,st){if(h=st.getViewerPose(l||r),p=st,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let dt=!1;St.length!==w.cameras.length&&(w.cameras.length=0,dt=!0);for(let xt=0;xt<St.length;xt++){const ut=St[xt];let Ot=null;if(f!==null)Ot=f.getViewport(ut);else{const ae=u.getViewSubImage(d,ut);Ot=ae.viewport,xt===0&&(t.setRenderTargetTextures(y,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(y))}let Ft=b[xt];Ft===void 0&&(Ft=new Je,Ft.layers.enable(xt),Ft.viewport=new pe,b[xt]=Ft),Ft.matrix.fromArray(ut.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ut.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),xt===0&&(w.matrix.copy(Ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),dt===!0&&w.cameras.push(Ft)}const Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){const xt=u.getDepthInformation(St[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let St=0;St<_.length;St++){const dt=x[St],Bt=_[St];dt!==null&&Bt!==void 0&&Bt.update(dt,st,l||r)}ft&&ft($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}const Ht=new Dh;Ht.setAnimationLoop(at),this.setAnimationLoop=function($){ft=$},this.dispose=function(){}}}const fi=new _n,Mg=new he;function Sg(o,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ph(o)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,fi.copy(x),fi.x*=-1,fi.y*=-1,fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),g.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(fi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bg(o,t,e,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=i[y.id];x===void 0&&(p(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(y,E);const M=t.render.frame;s[y.id]!==M&&(d(y),s[y.id]=M)}function h(y){const _=u();y.__bindingPointIndex=_;const x=o.createBuffer(),E=y.__size,M=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,x),o.bufferData(o.UNIFORM_BUFFER,E,M),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=i[y.id],x=y.uniforms,E=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,_);for(let M=0,T=x.length;M<T;M++){const C=Array.isArray(x[M])?x[M]:[x[M]];for(let b=0,w=C.length;b<w;b++){const P=C[b];if(f(P,M,b,E)===!0){const U=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let O=0;O<D.length;O++){const N=D[O],j=v(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,o.bufferSubData(o.UNIFORM_BUFFER,U+F,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,U,P.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(y,_,x,E){const M=y.value,T=_+"_"+x;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:E[T]=M.clone(),!0;{const C=E[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(y){const _=y.uniforms;let x=0;const E=16;for(let T=0,C=_.length;T<C;T++){const b=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,P=b.length;w<P;w++){const U=b[w],D=Array.isArray(U.value)?U.value:[U.value];for(let F=0,O=D.length;F<O;F++){const N=D[F],j=v(N),W=x%E,K=W%j.boundary,lt=W+K;x+=K,lt!==0&&E-lt<j.storage&&(x+=E-lt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=j.storage}}}const M=x%E;return M>0&&(x+=E-M),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),o.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function m(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:c,update:l,dispose:m}}class Eg{constructor(t={}){const{canvas:e=uu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=si,this.toneMappingExposure=1;const x=this;let E=!1,M=0,T=0,C=null,b=-1,w=null;const P=new pe,U=new pe;let D=null;const F=new Et(0);let O=0,N=e.width,j=e.height,W=1,K=null,lt=null;const ft=new pe(0,0,N,j),at=new pe(0,0,N,j);let Ht=!1;const $=new nc;let st=!1,St=!1;const dt=new he,Bt=new he,xt=new I,ut=new pe,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function ae(){return C===null?W:1}let k=n;function He(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wa}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),k===null){const H="webgl2";if(k=He(H,R),k===null)throw He(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Zt,$t,Nt,de,It,L,A,X,tt,nt,z,J,Q,ot,Lt,rt,Mt,zt,kt,Tt,Kt,qt,ge,G;function gt(){Zt=new Pm(k),Zt.init(),qt=new mg(k,Zt),$t=new bm(k,Zt,t,qt),Nt=new ug(k,Zt),$t.reverseDepthBuffer&&d&&Nt.buffers.depth.setReversed(!0),de=new Dm(k),It=new K0,L=new pg(k,Zt,Nt,It,$t,qt,de),A=new Tm(x),X=new Rm(x),tt=new Ou(k),ge=new Mm(k,tt),nt=new Im(k,tt,de,ge),z=new Bm(k,nt,tt,de),kt=new Nm(k,$t,L),rt=new Em(It),J=new $0(x,A,X,Zt,$t,ge,rt),Q=new Sg(x,It),ot=new Q0,Lt=new og(Zt),zt=new wm(x,A,X,Nt,z,f,c),Mt=new hg(x,z,$t),G=new bg(k,de,$t,Nt),Tt=new Sm(k,Zt,de),Kt=new Lm(k,Zt,de),de.programs=J.programs,x.capabilities=$t,x.extensions=Zt,x.properties=It,x.renderLists=ot,x.shadowMap=Mt,x.state=Nt,x.info=de}gt();const Z=new wg(x,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(N,j,!1))},this.getSize=function(R){return R.set(N,j)},this.setSize=function(R,H,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,j=H,e.width=Math.floor(R*W),e.height=Math.floor(H*W),q===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(N*W,j*W).floor()},this.setDrawingBufferSize=function(R,H,q){N=R,j=H,W=q,e.width=Math.floor(R*q),e.height=Math.floor(H*q),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(ft)},this.setViewport=function(R,H,q,Y){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,H,q,Y),Nt.viewport(P.copy(ft).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,H,q,Y){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,H,q,Y),Nt.scissor(U.copy(at).multiplyScalar(W).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(R){Nt.setScissorTest(Ht=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(R=!0,H=!0,q=!0){let Y=0;if(R){let V=!1;if(C!==null){const ht=C.texture.format;V=ht===Qa||ht===Ja||ht===Ka}if(V){const ht=C.texture.type,_t=ht===Xn||ht===bi||ht===Gs||ht===ls||ht===ja||ht===Za,At=zt.getClearColor(),Ct=zt.getClearAlpha(),Gt=At.r,Wt=At.g,Rt=At.b;_t?(p[0]=Gt,p[1]=Wt,p[2]=Rt,p[3]=Ct,k.clearBufferuiv(k.COLOR,0,p)):(v[0]=Gt,v[1]=Wt,v[2]=Rt,v[3]=Ct,k.clearBufferiv(k.COLOR,0,v))}else Y|=k.COLOR_BUFFER_BIT}H&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ot.dispose(),Lt.dispose(),It.dispose(),A.dispose(),X.dispose(),z.dispose(),ge.dispose(),G.dispose(),J.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",fc),Z.removeEventListener("sessionend",pc),ai.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=de.autoReset,H=Mt.enabled,q=Mt.autoUpdate,Y=Mt.needsUpdate,V=Mt.type;gt(),de.autoReset=R,Mt.enabled=H,Mt.autoUpdate=q,Mt.needsUpdate=Y,Mt.type=V}function yt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){const H=R.target;H.removeEventListener("dispose",Vt),Ee(H)}function Ee(R){Fe(R),It.remove(R)}function Fe(R){const H=It.get(R).programs;H!==void 0&&(H.forEach(function(q){J.releaseProgram(q)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,q,Y,V,ht){H===null&&(H=Ot);const _t=V.isMesh&&V.matrixWorld.determinant()<0,At=ad(R,H,q,Y,V);Nt.setMaterial(Y,_t);let Ct=q.index,Gt=1;if(Y.wireframe===!0){if(Ct=nt.getWireframeAttribute(q),Ct===void 0)return;Gt=2}const Wt=q.drawRange,Rt=q.attributes.position;let ee=Wt.start*Gt,ve=(Wt.start+Wt.count)*Gt;ht!==null&&(ee=Math.max(ee,ht.start*Gt),ve=Math.min(ve,(ht.start+ht.count)*Gt)),Ct!==null?(ee=Math.max(ee,0),ve=Math.min(ve,Ct.count)):Rt!=null&&(ee=Math.max(ee,0),ve=Math.min(ve,Rt.count));const xe=ve-ee;if(xe<0||xe===1/0)return;ge.setup(V,Y,At,q,Ct);let qe,oe=Tt;if(Ct!==null&&(qe=tt.get(Ct),oe=Kt,oe.setIndex(qe)),V.isMesh)Y.wireframe===!0?(Nt.setLineWidth(Y.wireframeLinewidth*ae()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if(V.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),Nt.setLineWidth(Pt*ae()),V.isLineSegments?oe.setMode(k.LINES):V.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else V.isPoints?oe.setMode(k.POINTS):V.isSprite&&oe.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)oe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Pt=V._multiDrawStarts,In=V._multiDrawCounts,re=V._multiDrawCount,cn=Ct?tt.get(Ct).bytesPerElement:1,Pi=It.get(Y).currentProgram.getUniforms();for(let je=0;je<re;je++)Pi.setValue(k,"_gl_DrawID",je),oe.render(Pt[je]/cn,In[je])}else if(V.isInstancedMesh)oe.renderInstances(ee,xe,V.count);else if(q.isInstancedBufferGeometry){const Pt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,In=Math.min(q.instanceCount,Pt);oe.renderInstances(ee,xe,In)}else oe.render(ee,xe)};function ce(R,H,q){R.transparent===!0&&R.side===fe&&R.forceSinglePass===!1?(R.side=Xe,R.needsUpdate=!0,no(R,H,q),R.side=oi,R.needsUpdate=!0,no(R,H,q),R.side=fe):no(R,H,q)}this.compile=function(R,H,q=null){q===null&&(q=R),m=Lt.get(q),m.init(H),_.push(m),q.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),R!==q&&R.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Y=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ht=V.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){const At=ht[_t];ce(At,q,V),Y.add(At)}else ce(ht,q,V),Y.add(ht)}),_.pop(),m=null,Y},this.compileAsync=function(R,H,q=null){const Y=this.compile(R,H,q);return new Promise(V=>{function ht(){if(Y.forEach(function(_t){It.get(_t).currentProgram.isReady()&&Y.delete(_t)}),Y.size===0){V(R);return}setTimeout(ht,10)}Zt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let an=null;function Pn(R){an&&an(R)}function fc(){ai.stop()}function pc(){ai.start()}const ai=new Dh;ai.setAnimationLoop(Pn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(R){an=R,Z.setAnimationLoop(R),R===null?ai.stop():ai.start()},Z.addEventListener("sessionstart",fc),Z.addEventListener("sessionend",pc),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,H,C),m=Lt.get(R,_.length),m.init(H),_.push(m),Bt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(Bt),St=this.localClippingEnabled,st=rt.init(this.clippingPlanes,St),g=ot.get(R,y.length),g.init(),y.push(g),Z.enabled===!0&&Z.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&lr(ht,H,-1/0,x.sortObjects)}lr(R,H,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(K,lt),Ft=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ft&&zt.addToRenderList(g,R),this.info.render.frame++,st===!0&&rt.beginShadows();const q=m.state.shadowsArray;Mt.render(q,R,H),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){const ht=H.cameras;if(V.length>0)for(let _t=0,At=ht.length;_t<At;_t++){const Ct=ht[_t];gc(Y,V,R,Ct)}Ft&&zt.render(R);for(let _t=0,At=ht.length;_t<At;_t++){const Ct=ht[_t];mc(g,R,Ct,Ct.viewport)}}else V.length>0&&gc(Y,V,R,H),Ft&&zt.render(R),mc(g,R,H);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,H),ge.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(m=_[_.length-1],st===!0&&rt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function lr(R,H,q,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){Y&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Bt);const _t=z.update(R),At=R.material;At.visible&&g.push(R,_t,At,q,ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){const _t=z.update(R),At=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ut.copy(_t.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4(Bt)),Array.isArray(At)){const Ct=_t.groups;for(let Gt=0,Wt=Ct.length;Gt<Wt;Gt++){const Rt=Ct[Gt],ee=At[Rt.materialIndex];ee&&ee.visible&&g.push(R,_t,ee,q,ut.z,Rt)}}else At.visible&&g.push(R,_t,At,q,ut.z,null)}}const ht=R.children;for(let _t=0,At=ht.length;_t<At;_t++)lr(ht[_t],H,q,Y)}function mc(R,H,q,Y){const V=R.opaque,ht=R.transmissive,_t=R.transparent;m.setupLightsView(q),st===!0&&rt.setGlobalState(x.clippingPlanes,q),Y&&Nt.viewport(P.copy(Y)),V.length>0&&eo(V,H,q),ht.length>0&&eo(ht,H,q),_t.length>0&&eo(_t,H,q),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function gc(R,H,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Ei(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Ks:Xn,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ht=m.state.transmissionRenderTarget[Y.id],_t=Y.viewport||P;ht.setSize(_t.z,_t.w);const At=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(F),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Ft&&zt.render(q);const Ct=x.toneMapping;x.toneMapping=si;const Gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),st===!0&&rt.setGlobalState(x.clippingPlanes,Y),eo(R,q,Y),L.updateMultisampleRenderTarget(ht),L.updateRenderTargetMipmap(ht),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Rt=0,ee=H.length;Rt<ee;Rt++){const ve=H[Rt],xe=ve.object,qe=ve.geometry,oe=ve.material,Pt=ve.group;if(oe.side===fe&&xe.layers.test(Y.layers)){const In=oe.side;oe.side=Xe,oe.needsUpdate=!0,vc(xe,q,Y,qe,oe,Pt),oe.side=In,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(L.updateMultisampleRenderTarget(ht),L.updateRenderTargetMipmap(ht))}x.setRenderTarget(At),x.setClearColor(F,O),Gt!==void 0&&(Y.viewport=Gt),x.toneMapping=Ct}function eo(R,H,q){const Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ht=R.length;V<ht;V++){const _t=R[V],At=_t.object,Ct=_t.geometry,Gt=Y===null?_t.material:Y,Wt=_t.group;At.layers.test(q.layers)&&vc(At,H,q,Ct,Gt,Wt)}}function vc(R,H,q,Y,V,ht){R.onBeforeRender(x,H,q,Y,V,ht),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(x,H,q,Y,R,ht),V.transparent===!0&&V.side===fe&&V.forceSinglePass===!1?(V.side=Xe,V.needsUpdate=!0,x.renderBufferDirect(q,H,Y,V,R,ht),V.side=oi,V.needsUpdate=!0,x.renderBufferDirect(q,H,Y,V,R,ht),V.side=fe):x.renderBufferDirect(q,H,Y,V,R,ht),R.onAfterRender(x,H,q,Y,V,ht)}function no(R,H,q){H.isScene!==!0&&(H=Ot);const Y=It.get(R),V=m.state.lights,ht=m.state.shadowsArray,_t=V.state.version,At=J.getParameters(R,V.state,ht,H,q),Ct=J.getProgramCacheKey(At);let Gt=Y.programs;Y.environment=R.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(R.isMeshStandardMaterial?X:A).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",Vt),Gt=new Map,Y.programs=Gt);let Wt=Gt.get(Ct);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===_t)return yc(R,At),Wt}else At.uniforms=J.getUniforms(R),R.onBeforeCompile(At,x),Wt=J.acquireProgram(At,Ct),Gt.set(Ct,Wt),Y.uniforms=At.uniforms;const Rt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),yc(R,At),Y.needsLights=ld(R),Y.lightsStateVersion=_t,Y.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function xc(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=jo.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function yc(R,H){const q=It.get(R);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function ad(R,H,q,Y,V){H.isScene!==!0&&(H=Ot),L.resetTextureUnits();const ht=H.fog,_t=Y.isMeshStandardMaterial?H.environment:null,At=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fs,Ct=(Y.isMeshStandardMaterial?X:A).get(Y.envMap||_t),Gt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!q.morphAttributes.position,ee=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color;let xe=si;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=x.toneMapping);const qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,oe=qe!==void 0?qe.length:0,Pt=It.get(Y),In=m.state.lights;if(st===!0&&(St===!0||R!==w)){const nn=R===w&&Y.id===b;rt.setState(Y,R,nn)}let re=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==In.state.version||Pt.outputColorSpace!==At||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Ct||Y.fog===!0&&Pt.fog!==ht||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Gt||Pt.vertexTangents!==Wt||Pt.morphTargets!==Rt||Pt.morphNormals!==ee||Pt.morphColors!==ve||Pt.toneMapping!==xe||Pt.morphTargetsCount!==oe)&&(re=!0):(re=!0,Pt.__version=Y.version);let cn=Pt.currentProgram;re===!0&&(cn=no(Y,H,V));let Pi=!1,je=!1,vs=!1;const ye=cn.getUniforms(),wn=Pt.uniforms;if(Nt.useProgram(cn.program)&&(Pi=!0,je=!0,vs=!0),Y.id!==b&&(b=Y.id,je=!0),Pi||w!==R){Nt.buffers.depth.getReversed()?(dt.copy(R.projectionMatrix),pu(dt),mu(dt),ye.setValue(k,"projectionMatrix",dt)):ye.setValue(k,"projectionMatrix",R.projectionMatrix),ye.setValue(k,"viewMatrix",R.matrixWorldInverse);const Yn=ye.map.cameraPosition;Yn!==void 0&&Yn.setValue(k,xt.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&ye.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,je=!0,vs=!0)}if(V.isSkinnedMesh){ye.setOptional(k,V,"bindMatrix"),ye.setOptional(k,V,"bindMatrixInverse");const nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ye.setValue(k,"boneTexture",nn.boneTexture,L))}V.isBatchedMesh&&(ye.setOptional(k,V,"batchingTexture"),ye.setValue(k,"batchingTexture",V._matricesTexture,L),ye.setOptional(k,V,"batchingIdTexture"),ye.setValue(k,"batchingIdTexture",V._indirectTexture,L),ye.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&ye.setValue(k,"batchingColorTexture",V._colorsTexture,L));const xs=q.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&kt.update(V,q,cn),(je||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,ye.setValue(k,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(wn.envMap.value=Ct,wn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(wn.envMapIntensity.value=H.environmentIntensity),je&&(ye.setValue(k,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&cd(wn,vs),ht&&Y.fog===!0&&Q.refreshFogUniforms(wn,ht),Q.refreshMaterialUniforms(wn,Y,W,j,m.state.transmissionRenderTarget[R.id]),jo.upload(k,xc(Pt),wn,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(jo.upload(k,xc(Pt),wn,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(k,"center",V.center),ye.setValue(k,"modelViewMatrix",V.modelViewMatrix),ye.setValue(k,"normalMatrix",V.normalMatrix),ye.setValue(k,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const nn=Y.uniformsGroups;for(let Yn=0,jn=nn.length;Yn<jn;Yn++){const _c=nn[Yn];G.update(_c,cn),G.bind(_c,cn)}}return cn}function cd(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ld(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,q){It.get(R.texture).__webglTexture=H,It.get(R.depthTexture).__webglTexture=q;const Y=It.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const q=It.get(R);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,q=0){C=R,M=H,T=q;let Y=!0,V=null,ht=!1,_t=!1;if(R){const Ct=It.get(R);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Ct.__hasExternalTextures)L.rebindTextures(R,It.get(R.texture).__webglTexture,It.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Rt=R.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&It.has(Rt)&&(R.width!==Rt.image.width||R.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(_t=!0);const Wt=It.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?V=Wt[H][q]:V=Wt[H],ht=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?V=It.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[q]:V=Wt,P.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else P.copy(ft).multiplyScalar(W).floor(),U.copy(at).multiplyScalar(W).floor(),D=Ht;if(Nt.bindFramebuffer(k.FRAMEBUFFER,V)&&Y&&Nt.drawBuffers(R,V),Nt.viewport(P),Nt.scissor(U),Nt.setScissorTest(D),ht){const Ct=It.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,q)}else if(_t){const Ct=It.get(R.texture),Gt=H||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.__webglTexture,q||0,Gt)}b=-1},this.readRenderTargetPixels=function(R,H,q,Y,V,ht,_t){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){Nt.bindFramebuffer(k.FRAMEBUFFER,At);try{const Ct=R.texture,Gt=Ct.format,Wt=Ct.type;if(!$t.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&q>=0&&q<=R.height-V&&k.readPixels(H,q,Y,V,qt.convert(Gt),qt.convert(Wt),ht)}finally{const Ct=C!==null?It.get(C).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(R,H,q,Y,V,ht,_t){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){const Ct=R.texture,Gt=Ct.format,Wt=Ct.type;if(!$t.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-Y&&q>=0&&q<=R.height-V){Nt.bindFramebuffer(k.FRAMEBUFFER,At);const Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(H,q,Y,V,qt.convert(Gt),qt.convert(Wt),0);const ee=C!==null?It.get(C).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,ee);const ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await fu(k,ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.deleteBuffer(Rt),k.deleteSync(ve),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,q=0){R.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const Y=Math.pow(2,-q),V=Math.floor(R.image.width*Y),ht=Math.floor(R.image.height*Y),_t=H!==null?H.x:0,At=H!==null?H.y:0;L.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,_t,At,V,ht),Nt.unbindTexture()},this.copyTextureToTexture=function(R,H,q=null,Y=null,V=0){R.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],H=arguments[2],V=arguments[3]||0,q=null);let ht,_t,At,Ct,Gt,Wt,Rt,ee,ve;const xe=R.isCompressedTexture?R.mipmaps[V]:R.image;q!==null?(ht=q.max.x-q.min.x,_t=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,Gt=q.min.y,Wt=q.isBox3?q.min.z:0):(ht=xe.width,_t=xe.height,At=xe.depth||1,Ct=0,Gt=0,Wt=0),Y!==null?(Rt=Y.x,ee=Y.y,ve=Y.z):(Rt=0,ee=0,ve=0);const qe=qt.convert(H.format),oe=qt.convert(H.type);let Pt;H.isData3DTexture?(L.setTexture3D(H,0),Pt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Pt=k.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Pt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);const In=k.getParameter(k.UNPACK_ROW_LENGTH),re=k.getParameter(k.UNPACK_IMAGE_HEIGHT),cn=k.getParameter(k.UNPACK_SKIP_PIXELS),Pi=k.getParameter(k.UNPACK_SKIP_ROWS),je=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ct),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wt);const vs=R.isDataArrayTexture||R.isData3DTexture,ye=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const wn=It.get(R),xs=It.get(H),nn=It.get(wn.__renderTarget),Yn=It.get(xs.__renderTarget);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,nn.__webglFramebuffer),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let jn=0;jn<At;jn++)vs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(R).__webglTexture,V,Wt+jn),R.isDepthTexture?(ye&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(H).__webglTexture,V,ve+jn),k.blitFramebuffer(Ct,Gt,ht,_t,Rt,ee,ht,_t,k.DEPTH_BUFFER_BIT,k.NEAREST)):ye?k.copyTexSubImage3D(Pt,V,Rt,ee,ve+jn,Ct,Gt,ht,_t):k.copyTexSubImage2D(Pt,V,Rt,ee,ve+jn,Ct,Gt,ht,_t);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ye?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Pt,V,Rt,ee,ve,ht,_t,At,qe,oe,xe.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,V,Rt,ee,ve,ht,_t,At,qe,xe.data):k.texSubImage3D(Pt,V,Rt,ee,ve,ht,_t,At,qe,oe,xe):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,V,Rt,ee,ht,_t,qe,oe,xe.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,V,Rt,ee,xe.width,xe.height,qe,xe.data):k.texSubImage2D(k.TEXTURE_2D,V,Rt,ee,ht,_t,qe,oe,xe);k.pixelStorei(k.UNPACK_ROW_LENGTH,In),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),k.pixelStorei(k.UNPACK_SKIP_PIXELS,cn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Pi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,je),V===0&&H.generateMipmaps&&k.generateMipmap(Pt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,q=null,Y=null,V=0){return R.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],H=arguments[3],V=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,q,Y,V)},this.initRenderTarget=function(R){It.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Nt.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,Nt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class sc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new sc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tg extends se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ag{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new I;class Jo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Jo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sr extends ri{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xi;const Ss=new I,qi=new I,Yi=new I,ji=new vt,bs=new vt,kh=new he,Eo=new I,Es=new I,To=new I,xl=new vt,zr=new vt,yl=new vt;class oc extends se{constructor(t=new sr){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ag(e,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new Jo(n,3,0,!1)),Xi.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=Xi,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-Yi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;Ao(Eo.set(-.5,-.5,0),Yi,r,qi,i,s),Ao(Es.set(.5,-.5,0),Yi,r,qi,i,s),Ao(To.set(.5,.5,0),Yi,r,qi,i,s),xl.set(0,0),zr.set(1,0),yl.set(1,1);let a=t.ray.intersectTriangle(Eo,Es,To,!1,Ss);if(a===null&&(Ao(Es.set(-.5,.5,0),Yi,r,qi,i,s),zr.set(0,1),a=t.ray.intersectTriangle(Eo,To,Es,!1,Ss),a===null))return;const c=t.ray.origin.distanceTo(Ss);c<t.near||c>t.far||e.push({distance:c,point:Ss.clone(),uv:rn.getInterpolation(Ss,Eo,Es,To,xl,zr,yl,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ao(o,t,e,n,i,s){ji.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(bs.x=s*ji.x-i*ji.y,bs.y=i*ji.x+s*ji.y):bs.copy(ji),o.copy(t),o.x+=bs.x,o.y+=bs.y,o.applyMatrix4(kh)}class Cg extends ke{constructor(t=null,e=1,n=1,i,s,r,a,c,l=tn,h=tn,u,d){super(null,r,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new he,wl=new he,Co=[],Ml=new Ri,Rg=new he,Ts=new B,As=new ms;class ne extends B{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Ml.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Ml)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),As.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),t.ray.intersectsSphere(As)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Zi),wl.multiplyMatrices(n,Zi),Ts.matrixWorld=wl,Ts.raycast(t,Co);for(let r=0,a=Co.length;r<a;r++){const c=Co[r];c.instanceId=s,c.object=this,e.push(c)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cg(new Float32Array(i*this.count),i,this.count,$a,An));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ws extends ri{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sl=new he,Ga=new Eh,Ro=new ms,Po=new I;class Qo extends se{constructor(t=new Pe,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(i),Ro.radius+=s,t.ray.intersectsSphere(Ro)===!1)return;Sl.copy(i).invert(),Ga.copy(t.ray).applyMatrix4(Sl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=d,v=f;p<v;p++){const g=l.getX(p);Po.fromBufferAttribute(u,g),bl(Po,g,c,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,v=f;p<v;p++)Po.fromBufferAttribute(u,p),bl(Po,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bl(o,t,e,n,i,s,r){const a=Ga.distanceSqToPoint(o);if(a<e){const c=new I;Ga.closestPointToPoint(o,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Js extends ke{constructor(t,e,n,i,s,r,a,c,l){super(t,e,n,i,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),c=e||(r.isVector2?new vt:new I);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],s=[],r=[],a=new I,c=new he;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new I)}s[0]=new I,r[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ue(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Ue(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rc extends Rn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pg extends rc{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ac(){let o=0,t=0,e=0,n=0;function i(s,r,a,c){o=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){i(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,u){let d=(r-s)/l-(a-s)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+n*a}}}const Io=new I,Or=new ac,kr=new ac,Gr=new ac;class Ig extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Io.subVectors(i[0],i[1]).add(i[0]),l=Io);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Io.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Io),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Or.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,v,g),kr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,v,g),Gr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Or.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),kr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Gr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Or.calc(c),kr.calc(c),Gr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function El(o,t,e,n,i){const s=(n-t)*.5,r=(i-e)*.5,a=o*o,c=o*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*o+e}function Lg(o,t){const e=1-o;return e*e*t}function Dg(o,t){return 2*(1-o)*o*t}function Ng(o,t){return o*o*t}function zs(o,t,e,n){return Lg(o,t)+Dg(o,e)+Ng(o,n)}function Bg(o,t){const e=1-o;return e*e*e*t}function Ug(o,t){const e=1-o;return 3*e*e*o*t}function Fg(o,t){return 3*(1-o)*o*o*t}function zg(o,t){return o*o*o*t}function Os(o,t,e,n,i){return Bg(o,t)+Ug(o,e)+Fg(o,n)+zg(o,i)}class Gh extends Rn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Os(t,i.x,s.x,r.x,a.x),Os(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Og extends Rn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Os(t,i.x,s.x,r.x,a.x),Os(t,i.y,s.y,r.y,a.y),Os(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hh extends Rn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kg extends Rn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vh extends Rn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(zs(t,i.x,s.x,r.x),zs(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gg extends Rn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(zs(t,i.x,s.x,r.x),zs(t,i.y,s.y,r.y),zs(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(El(a,c.x,l.x,h.x,u.x),El(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new vt().fromArray(i))}return this}}var Tl=Object.freeze({__proto__:null,ArcCurve:Pg,CatmullRomCurve3:Ig,CubicBezierCurve:Gh,CubicBezierCurve3:Og,EllipseCurve:rc,LineCurve:Hh,LineCurve3:kg,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Gg,SplineCurve:Wh});class Hg extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Tl[i.type]().fromJSON(i))}return this}}class Al extends Hg{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hh(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Vh(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){const a=new Gh(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,r,a,c),this}absellipse(t,e,n,i,s,r,a,c){const l=new rc(t,e,n,i,s,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pn extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],a=[],c=[],l=new I,h=new vt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ut extends Pe{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function y(){const x=new I,E=new I;let M=0;const T=(e-t)/n;for(let C=0;C<=s;C++){const b=[],w=C/s,P=w*(e-t)+t;for(let U=0;U<=i;U++){const D=U/i,F=D*c+a,O=Math.sin(F),N=Math.cos(F);E.x=P*O,E.y=-w*n+g,E.z=P*N,u.push(E.x,E.y,E.z),x.set(O,T,N).normalize(),d.push(x.x,x.y,x.z),f.push(D,1-w),b.push(p++)}v.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){const w=v[b][C],P=v[b+1][C],U=v[b+1][C+1],D=v[b][C+1];(t>0||b!==0)&&(h.push(w,P,D),M+=3),(e>0||b!==s-1)&&(h.push(P,U,D),M+=3)}l.addGroup(m,M,0),m+=M}function _(x){const E=p,M=new vt,T=new I;let C=0;const b=x===!0?t:e,w=x===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;const P=p;for(let U=0;U<=i;U++){const F=U/i*c+a,O=Math.cos(F),N=Math.sin(F);T.x=b*N,T.y=g*w,T.z=b*O,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=O*.5+.5,M.y=N*.5*w+.5,f.push(M.x,M.y),p++}for(let U=0;U<i;U++){const D=E+U,F=P+U;x===!0?h.push(F,F+1,D):h.push(F+1,F,D),C+=3}l.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Te extends Ut{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Te(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class or extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];a(i),l(n),h(),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(s.slice(),3)),this.setAttribute("uv",new me(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new I,x=new I,E=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],_),f(e[M+1],x),f(e[M+2],E),c(_,x,E,y)}function c(y,_,x,E){const M=E+1,T=[];for(let C=0;C<=M;C++){T[C]=[];const b=y.clone().lerp(x,C/M),w=_.clone().lerp(x,C/M),P=M-C;for(let U=0;U<=P;U++)U===0&&C===M?T[C][U]=b:T[C][U]=b.clone().lerp(w,U/P)}for(let C=0;C<M;C++)for(let b=0;b<2*(M-C)-1;b++){const w=Math.floor(b/2);b%2===0?(d(T[C][w+1]),d(T[C+1][w]),d(T[C][w])):(d(T[C][w+1]),d(T[C+1][w+1]),d(T[C+1][w]))}}function l(y){const _=new I;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){const y=new I;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const x=g(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;r.push(x,1-E)}p(),u()}function u(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],E=r[y+4],M=Math.max(_,x,E),T=Math.min(_,x,E);M>.9&&T<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),E<.2&&(r[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){const y=new I,_=new I,x=new I,E=new I,M=new vt,T=new vt,C=new vt;for(let b=0,w=0;b<s.length;b+=9,w+=6){y.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),M.set(r[w+0],r[w+1]),T.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),E.copy(y).add(_).add(x).divideScalar(3);const P=g(E);v(M,w+0,y,P),v(T,w+2,_,P),v(C,w+4,x,P)}}function v(y,_,x,E){E<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.vertices,t.indices,t.radius,t.details)}}class mn extends or{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mn(t.radius,t.detail)}}let Xh=class extends Al{constructor(t){super(t),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Al().fromJSON(i))}return this}};const Vg={triangulate:function(o,t,e=2){const n=t&&t.length,i=n?t[0]*e:o.length;let s=qh(o,0,i,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,h,u,d,f;if(n&&(s=jg(o,t,s,e)),o.length>80*e){a=l=o[0],c=h=o[1];for(let p=e;p<i;p+=e)u=o[p],d=o[p+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Xs(s,r,e,a,c,f,0),r}};function qh(o,t,e,n,i){let s,r;if(i===ov(o,t,e,n)>0)for(s=t;s<e;s+=n)r=Cl(s,o[s],o[s+1],r);else for(s=e-n;s>=t;s-=n)r=Cl(s,o[s],o[s+1],r);return r&&rr(r,r.next)&&(Ys(r),r=r.next),r}function Ti(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||be(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(o,t,e,n,i,s,r){if(!o)return;!r&&s&&Qg(o,n,i,s);let a=o,c,l;for(;o.prev!==o.next;){if(c=o.prev,l=o.next,s?Xg(o,n,i,s):Wg(o)){t.push(c.i/e|0),t.push(o.i/e|0),t.push(l.i/e|0),Ys(o),o=l.next,a=l.next;continue}if(o=l,o===a){r?r===1?(o=qg(Ti(o),t,e),Xs(o,t,e,n,i,s,2)):r===2&&Yg(o,t,e,n,i,s):Xs(Ti(o),t,e,n,i,s,1);break}}}function Wg(o){const t=o.prev,e=o,n=o.next;if(be(t,e,n)>=0)return!1;const i=t.x,s=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=i<s?i<r?i:r:s<r?s:r,u=a<c?a<l?a:l:c<l?c:l,d=i>s?i>r?i:r:s>r?s:r,f=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ts(i,a,s,c,r,l,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xg(o,t,e,n){const i=o.prev,s=o,r=o.next;if(be(i,s,r)>=0)return!1;const a=i.x,c=s.x,l=r.x,h=i.y,u=s.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,m=Ha(f,p,t,e,n),y=Ha(v,g,t,e,n);let _=o.prevZ,x=o.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&ts(a,h,c,u,l,d,_.x,_.y)&&be(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&ts(a,h,c,u,l,d,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&ts(a,h,c,u,l,d,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&ts(a,h,c,u,l,d,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qg(o,t,e){let n=o;do{const i=n.prev,s=n.next.next;!rr(i,s)&&Yh(i,n,n.next,s)&&qs(i,s)&&qs(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ys(n),Ys(n.next),n=o=s),n=n.next}while(n!==o);return Ti(n)}function Yg(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&nv(r,a)){let c=jh(r,a);r=Ti(r,r.next),c=Ti(c,c.next),Xs(r,t,e,n,i,s,0),Xs(c,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function jg(o,t,e,n){const i=[];let s,r,a,c,l;for(s=0,r=t.length;s<r;s++)a=t[s]*n,c=s<r-1?t[s+1]*n:o.length,l=qh(o,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(ev(l));for(i.sort(Zg),s=0;s<i.length;s++)e=$g(i[s],e);return e}function Zg(o,t){return o.x-t.x}function $g(o,t){const e=Kg(o,t);if(!e)return t;const n=jh(e,o);return Ti(n,n.next),Ti(e,e.next)}function Kg(o,t){let e=t,n=-1/0,i;const s=o.x,r=o.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&ts(r<l?s:n,r,c,l,r<l?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),qs(e,o)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Jg(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Jg(o,t){return be(o.prev,o,t.prev)<0&&be(t.next,o,o.next)<0}function Qg(o,t,e,n){let i=o;do i.z===0&&(i.z=Ha(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,tv(i)}function tv(o){let t,e,n,i,s,r,a,c,l=1;do{for(e=o,o=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;e=n}s.nextZ=null,l*=2}while(r>1);return o}function Ha(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function ev(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function ts(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function nv(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!iv(o,t)&&(qs(o,t)&&qs(t,o)&&sv(o,t)&&(be(o.prev,o,t.prev)||be(o,t.prev,t))||rr(o,t)&&be(o.prev,o,o.next)>0&&be(t.prev,t,t.next)>0)}function be(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function rr(o,t){return o.x===t.x&&o.y===t.y}function Yh(o,t,e,n){const i=Do(be(o,t,e)),s=Do(be(o,t,n)),r=Do(be(e,n,o)),a=Do(be(e,n,t));return!!(i!==s&&r!==a||i===0&&Lo(o,e,t)||s===0&&Lo(o,n,t)||r===0&&Lo(e,o,n)||a===0&&Lo(e,t,n))}function Lo(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function Do(o){return o>0?1:o<0?-1:0}function iv(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Yh(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function qs(o,t){return be(o.prev,o,o.next)<0?be(o,t,o.next)>=0&&be(o,o.prev,t)>=0:be(o,t,o.prev)<0||be(o,o.next,t)<0}function sv(o,t){let e=o,n=!1;const i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function jh(o,t){const e=new Va(o.i,o.x,o.y),n=new Va(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Cl(o,t,e,n){const i=new Va(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ys(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Va(o,t,e){this.i=o,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ov(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class ks{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return ks.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Rl(t),Pl(n,t);let r=t.length;e.forEach(Rl);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,Pl(n,e[c]);const a=Vg.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Rl(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Pl(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class js extends or{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new js(t.radius,t.detail)}}class Ai extends Pe{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new I,p=new vt;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=s+g/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const y=m+g,_=y,x=y+n+1,E=y+n+2,M=y+1;a.push(_,x,M),a.push(x,E,M)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class cc extends Pe{constructor(t=new Xh([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new me(i,3)),this.setAttribute("normal",new me(s,3)),this.setAttribute("uv",new me(r,2));function l(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;ks.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const y=p[g];ks.isClockWise(y)===!0&&(p[g]=y.reverse())}const v=ks.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){const y=f[g];i.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){const y=v[g],_=y[0]+u,x=y[1]+u,E=y[2]+u;n.push(_,x,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return rv(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const r=e[t.shapes[i]];n.push(r)}return new cc(n,t.curveSegments)}}function rv(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,n=o.length;e<n;e++){const i=o[e];t.shapes.push(i.uuid)}else t.shapes.push(o.uuid);return t}class Ae extends Pe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new I,d=new I,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let x=0;m===0&&r===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const M=E/e;u.x=-t*Math.cos(i+M*s)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(i+M*s)*Math.sin(r+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(M+x,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=h[m][y+1],x=h[m][y],E=h[m+1][y],M=h[m+1][y+1];(m!==0||r>0)&&f.push(_,x,M),(m!==n-1||c<Math.PI)&&f.push(x,E,M)}this.setIndex(f),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zs extends Pe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,y=(i+1)*f+p;r.push(v,g,y),r.push(g,m,y)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qt extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ct extends ri{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ar extends se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class av extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Hr=new he,Il=new I,Ll=new I;class Zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ll),e.updateMatrixWorld(),Hr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dl=new he,Cs=new I,Vr=new I;class cv extends Zh{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cs),Vr.copy(n.position),Vr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Vr),n.updateMatrixWorld(),i.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Dl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl)}}class lv extends ar{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hv extends Zh{constructor(){super(new Nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dv extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.target=new se,this.shadow=new hv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uv extends ar{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);class xn{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);const n=this.elements,i=t.x,s=t.y,r=t.z;return e.x=n[0]*i+n[1]*s+n[2]*r,e.y=n[3]*i+n[4]*s+n[5]*r,e.z=n[6]*i+n[7]*s+n[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new xn);const n=this.elements,i=t.elements,s=e.elements,r=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],p=n[8],v=i[0],g=i[1],m=i[2],y=i[3],_=i[4],x=i[5],E=i[6],M=i[7],T=i[8];return s[0]=r*v+a*y+c*E,s[1]=r*g+a*_+c*M,s[2]=r*m+a*x+c*T,s[3]=l*v+h*y+u*E,s[4]=l*g+h*_+u*M,s[5]=l*m+h*x+u*T,s[6]=d*v+f*y+p*E,s[7]=d*g+f*_+p*M,s[8]=d*m+f*x+p*T,e}scale(t,e){e===void 0&&(e=new xn);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new S);const n=3,i=4,s=[];let r,a;for(r=0;r<n*i;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+i*a]=this.elements[r+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let c=3;const l=c;let h;const u=4;let d;do{if(r=l-c,s[r+i*r]===0){for(a=r+1;a<l;a++)if(s[r+i*a]!==0){h=u;do d=u-h,s[d+i*r]+=s[d+i*a];while(--h);break}}if(s[r+i*r]!==0)for(a=r+1;a<l;a++){const f=s[r+i*a]/s[r+i*r];h=u;do d=u-h,s[d+i*a]=d<=r?0:s[d+i*a]-s[d+i*r]*f;while(--h)}}while(--c);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new xn);const e=3,n=6,i=fv;let s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)i[s+n*r]=this.elements[s+3*r];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const c=a;let l;const h=n;let u;do{if(s=c-a,i[s+n*s]===0){for(r=s+1;r<c;r++)if(i[s+n*r]!==0){l=h;do u=h-l,i[u+n*s]+=i[u+n*r];while(--l);break}}if(i[s+n*s]!==0)for(r=s+1;r<c;r++){const d=i[s+n*r]/i[s+n*s];l=h;do u=h-l,i[u+n*r]=u<=s?0:i[u+n*r]-i[u+n*s]*d;while(--l)}}while(--a);s=2;do{r=s-1;do{const d=i[s+n*r]/i[s+n*s];l=n;do u=n-l,i[u+n*r]=i[u+n*r]-i[u+n*s]*d;while(--l)}while(r--)}while(--s);s=2;do{const d=1/i[s+n*s];l=n;do u=n-l,i[u+n*s]=i[u+n*s]*d;while(--l)}while(s--);s=2;do{r=2;do{if(u=i[e+r+n*s],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,r,u)}while(r--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,r=e+e,a=n+n,c=i+i,l=e*r,h=e*a,u=e*c,d=n*a,f=n*c,p=i*c,v=s*r,g=s*a,m=s*c,y=this.elements;return y[0]=1-(d+p),y[1]=h-m,y[2]=u+g,y[3]=h+m,y[4]=1-(l+p),y[5]=f-v,y[6]=u-g,y[7]=f+v,y[8]=1-(l+d),this}transpose(t){t===void 0&&(t=new xn);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const fv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class S{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,c=this.z;return e.x=a*s-c*i,e.y=c*n-r*s,e.z=r*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new S(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new S(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new xn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new S);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z;return(s-e)*(s-e)+(r-n)*(r-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new S);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new S),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new S),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new S),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=pv,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const r=mv;Math.abs(i.x)<.9?(r.set(1,0,0),i.cross(r,t)):(r.set(0,1,0),i.cross(r,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,r=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Nl),Nl.almostEquals(t,e)}clone(){return new S(this.x,this.y,this.z)}}S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);const pv=new S,mv=new S,Nl=new S;class en{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,r=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),r.copy(s);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,Bl),l=Bl),l.x>r.x&&(r.x=l.x),l.x<s.x&&(s.x=l.x),l.y>r.y&&(r.y=l.y),l.y<s.y&&(s.y=l.y),l.z>r.z&&(r.z=l.z),l.z<s.z&&(s.z=l.z)}return e&&(e.vadd(s,s),e.vadd(r,r)),i&&(s.x-=i,s.y-=i,s.z-=i,r.x+=i,r.y+=i,r.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new en().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,r=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,c=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return r&&a&&c}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,r,a,c){const l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),s.set(h.x,l.y,h.z),r.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){const n=Ul,i=n[0],s=n[1],r=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,s,r,a,c,l,h,u);for(let d=0;d!==8;d++){const f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Ul,i=n[0],s=n[1],r=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,s,r,a,c,l,h,u);for(let d=0;d!==8;d++){const f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,r=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,u=(this.lowerBound.z-n.z)*r,d=(this.upperBound.z-n.z)*r,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),p=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(p<0||f>p)}}const Bl=new S,Ul=[new S,new S,new S,new S,new S,new S,new S,new S];class Fl{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const r=s;s=i,i=r}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class $h{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class Se{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=gv,i=vv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Se);const n=this.x,i=this.y,s=this.z,r=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+r*a+i*l-s*c,e.y=i*h+r*c+s*a-n*l,e.z=s*h+r*l+n*c-i*a,e.w=r*h-n*a-i*c-s*l,e}inverse(t){t===void 0&&(t=new Se);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const r=1/(e*e+n*n+i*i+s*s);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new Se),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,r=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*s-c*i,u=l*i+c*n-r*s,d=l*s+r*i-a*n,f=-r*n-a*i-c*s;return e.x=h*l+f*-r+u*-c-d*-a,e.y=u*l+f*-a+d*-r-h*-c,e.z=d*l+f*-c+h*-a-u*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const r=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":const h=r*a+c*l;if(h>.499&&(n=2*Math.atan2(r,l),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(r,l),i=-Math.PI/2,s=0),n===void 0){const u=r*r,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*r*c,1-2*d-2*f),i=Math.asin(2*h),s=Math.atan2(2*r*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*r*a+s*l*h,this.y=s*l*a-c*r*h,this.z=s*r*h+c*l*a,this.w=s*r*a-c*l*h):i==="YXZ"?(this.x=c*r*a+s*l*h,this.y=s*l*a-c*r*h,this.z=s*r*h-c*l*a,this.w=s*r*a+c*l*h):i==="ZXY"?(this.x=c*r*a-s*l*h,this.y=s*l*a+c*r*h,this.z=s*r*h+c*l*a,this.w=s*r*a-c*l*h):i==="ZYX"?(this.x=c*r*a-s*l*h,this.y=s*l*a+c*r*h,this.z=s*r*h-c*l*a,this.w=s*r*a+c*l*h):i==="YZX"?(this.x=c*r*a+s*l*h,this.y=s*l*a+c*r*h,this.z=s*r*h-c*l*a,this.w=s*r*a-c*l*h):i==="XZY"&&(this.x=c*r*a-s*l*h,this.y=s*l*a-c*r*h,this.z=s*r*h+c*l*a,this.w=s*r*a+c*l*h),this}clone(){return new Se(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new Se);const i=this.x,s=this.y,r=this.z,a=this.w;let c=t.x,l=t.y,h=t.z,u=t.w,d,f,p,v,g;return f=i*c+s*l+r*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),p=Math.sin(d),v=Math.sin((1-e)*d)/p,g=Math.sin(e*d)/p):(v=1-e,g=e),n.x=v*i+g*c,n.y=v*s+g*l,n.z=v*r+g*h,n.w=v*a+g*u,n}integrate(t,e,n,i){i===void 0&&(i=new Se);const s=t.x*n.x,r=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(s*u+r*h-a*l),i.y+=d*(r*u+a*c-s*h),i.z+=d*(a*u+s*l-r*c),i.w+=d*(-s*c-r*l-a*h),i}}const gv=new S,vv=new S,xv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class bt{constructor(t){t===void 0&&(t={}),this.id=bt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}bt.idCounter=0;bt.types=xv;class ie{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new Se,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return ie.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return ie.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),n.vsub(t,i),e.conjugate(zl),zl.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new S),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new S),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const zl=new Se;class os extends bt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:r}=t;super({type:bt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new S;for(let s=0;s!==t.length;s++){const r=t[s],a=r.length;for(let c=0;c!==a;c++){const l=(c+1)%a;e[r[c]].vsub(e[r[l]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],r=this.vertices[n[2]];os.computeNormal(i,s,r,e)}static computeNormal(t,e,n,i){const s=new S,r=new S;e.vsub(t,r),n.vsub(e,s),s.cross(r,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,r,a,c,l){const h=new S;let u=-1,d=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),s.vmult(h,h);const v=h.dot(r);v>d&&(d=v,u=p)}const f=[];for(let p=0;p<n.faces[u].length;p++){const v=n.vertices[n.faces[u][p]],g=new S;g.copy(v),s.vmult(g,g),i.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(r,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,s,r,a,c){const l=new S,h=new S,u=new S,d=new S,f=new S,p=new S;let v=Number.MAX_VALUE;const g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],l);const y=g.testSepAxis(l,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,r.copy(l))}else{const m=a?a.length:g.faces.length;for(let y=0;y<m;y++){const _=a?a[y]:y;l.copy(g.faceNormals[_]),n.vmult(l,l);const x=g.testSepAxis(l,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,r.copy(l))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){s.vmult(t.uniqueAxes[m],h);const y=g.testSepAxis(h,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,r.copy(h))}else{const m=c?c.length:t.faces.length;for(let y=0;y<m;y++){const _=c?c[y]:y;h.copy(t.faceNormals[_]),s.vmult(h,h);const x=g.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,r.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],d);for(let y=0;y!==t.uniqueEdges.length;y++)if(s.vmult(t.uniqueEdges[y],f),d.cross(f,p),!p.almostZero()){p.normalize();const _=g.testSepAxis(p,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,r.copy(p))}}return i.vsub(e,u),u.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,n,i,s,r){const a=this;os.project(a,t,n,i,Wr),os.project(e,t,s,r,Xr);const c=Wr[0],l=Wr[1],h=Xr[0],u=Xr[1];if(c<u||h<l)return!1;const d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){const n=new S,i=new S;this.computeLocalAABB(i,n);const s=n.x-i.x,r=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,r,a){const c=new S,l=new S,h=new S,u=new S,d=new S,f=new S,p=new S,v=new S,g=this,m=[],y=i,_=m;let x=-1,E=Number.MAX_VALUE;for(let w=0;w<g.faces.length;w++){c.copy(g.faceNormals[w]),n.vmult(c,c);const P=c.dot(t);P<E&&(E=P,x=w)}if(x<0)return;const M=g.faces[x];M.connectedFaces=[];for(let w=0;w<g.faces.length;w++)for(let P=0;P<g.faces[w].length;P++)M.indexOf(g.faces[w][P])!==-1&&w!==x&&M.connectedFaces.indexOf(w)===-1&&M.connectedFaces.push(w);const T=M.length;for(let w=0;w<T;w++){const P=g.vertices[M[w]],U=g.vertices[M[(w+1)%T]];P.vsub(U,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[x]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(P),n.vmult(f,f),e.vadd(f,f);const D=M.connectedFaces[w];p.copy(this.faceNormals[D]);const F=this.getPlaneConstantOfFace(D);v.copy(p),n.vmult(v,v);const O=F-v.dot(e);for(this.clipFaceAgainstPlane(y,_,v,O);y.length;)y.shift();for(;_.length;)y.push(_.shift())}p.copy(this.faceNormals[x]);const C=this.getPlaneConstantOfFace(x);v.copy(p),n.vmult(v,v);const b=C-v.dot(e);for(let w=0;w<y.length;w++){let P=v.dot(y[w])+b;if(P<=s&&(console.log(`clamped: depth=${P} to minDist=${s}`),P=s),P<=r){const U=y[w];if(P<=1e-6){const D={point:U,normal:v,depth:P};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,r;const a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];s=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],r=n.dot(l)+i,s<0)if(r<0){const u=new S;u.copy(l),e.push(u)}else{const u=new S;c.lerp(l,s/(s-r),u),e.push(u)}else if(r<0){const u=new S;c.lerp(l,s/(s-r),u),e.push(u),e.push(l)}c=l,s=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let r,a,c,l,h,u,d=new S;for(let f=0;f<s.length;f++){d.copy(s[f]),e.vmult(d,d),t.vadd(d,d);const p=d;(r===void 0||p.x<r)&&(r=p.x),(l===void 0||p.x>l)&&(l=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(c===void 0||p.z<c)&&(c=p.z),(u===void 0||p.z>u)&&(u=p.z)}n.set(r,a,c),i.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const r=i[s];e.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){const r=this.faceNormals[s];e.vmult(r,r)}}if(t)for(let s=0;s<n;s++){const r=i[s];r.vadd(t,r)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new S;this.getAveragePointLocal(s);for(let r=0;r<this.faces.length;r++){let a=i[r];const c=e[n[r][0]],l=new S;t.vsub(c,l);const h=a.dot(l),u=new S;s.vsub(c,u);const d=a.dot(u);if(h<0&&d>0||h>0&&d<0)return!1}return-1}static project(t,e,n,i,s){const r=t.vertices.length,a=yv;let c=0,l=0;const h=_v,u=t.vertices;h.setZero(),ie.vectorToLocalFrame(n,i,e,a),ie.pointToLocalFrame(n,i,h,h);const d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<r;f++){const p=u[f].dot(a);p>c&&(c=p),p<l&&(l=p)}if(l-=d,c-=d,l>c){const f=l;l=c,c=f}s[0]=c,s[1]=l}}const Wr=[],Xr=[];new S;const yv=new S,_v=new S;class Qe extends bt{constructor(t){super({type:bt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=S,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new os({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),Qe.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let r=0;r<s.length;r++)ei.set(s[r][0],s[r][1],s[r][2]),e.vmult(ei,ei),t.vadd(ei,ei),n(ei.x,ei.y,ei.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;Mn[0].set(s.x,s.y,s.z),Mn[1].set(-s.x,s.y,s.z),Mn[2].set(-s.x,-s.y,s.z),Mn[3].set(-s.x,-s.y,-s.z),Mn[4].set(s.x,-s.y,-s.z),Mn[5].set(s.x,s.y,-s.z),Mn[6].set(-s.x,s.y,-s.z),Mn[7].set(s.x,-s.y,s.z);const r=Mn[0];e.vmult(r,r),t.vadd(r,r),i.copy(r),n.copy(r);for(let a=1;a<8;a++){const c=Mn[a];e.vmult(c,c),t.vadd(c,c);const l=c.x,h=c.y,u=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),u>i.z&&(i.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}}const ei=new S,Mn=[new S,new S,new S,new S,new S,new S,new S,new S],lc={DYNAMIC:1,STATIC:2,KINEMATIC:4},hc={AWAKE:0,SLEEPY:1,SLEEPING:2};class mt extends $h{constructor(t){t===void 0&&(t={}),super(),this.id=mt.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?mt.STATIC:mt.DYNAMIC,typeof t.type==typeof mt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=mt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new Se,this.initQuaternion=new Se,this.previousQuaternion=new Se,this.interpolatedQuaternion=new Se,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new xn,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new xn,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new en,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=mt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===mt.SLEEPING&&this.dispatchEvent(mt.wakeupEvent)}sleep(){this.sleepState=mt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===mt.AWAKE&&n<i?(this.sleepState=mt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(mt.sleepyEvent)):e===mt.SLEEPY&&n>i?this.wakeUp():e===mt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(mt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===mt.SLEEPING||this.type===mt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new S,s=new Se;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const r=t[s];r.updateBoundingSphereRadius();const a=e[s].length(),c=r.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=wv,r=Mv,a=this.quaternion,c=this.aabb,l=Sv;for(let h=0;h!==i;h++){const u=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],r),u.calculateWorldAABB(s,r,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=bv,i=Ev;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==mt.DYNAMIC)return;this.sleepState===mt.SLEEPING&&this.wakeUp();const n=Tv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==mt.DYNAMIC)return;const n=Av,i=Cv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===mt.DYNAMIC&&(this.sleepState===mt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==mt.DYNAMIC)return;this.sleepState===mt.SLEEPING&&this.wakeUp();const n=e,i=Rv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=Pv;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==mt.DYNAMIC)return;const n=Iv,i=Lv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=Dv;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Qe.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new S;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===mt.DYNAMIC||this.type===mt.KINEMATIC)||this.sleepState===mt.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;const p=u.elements,v=this.angularFactor,g=c.x*v.x,m=c.y*v.y,y=c.z*v.z;s.x+=t*(p[0]*g+p[1]*m+p[2]*y),s.y+=t*(p[3]*g+p[4]*m+p[5]*y),s.z+=t*(p[6]*g+p[7]*m+p[8]*y),r.x+=i.x*t,r.y+=i.y*t,r.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}mt.idCounter=0;mt.COLLIDE_EVENT_NAME="collide";mt.DYNAMIC=lc.DYNAMIC;mt.STATIC=lc.STATIC;mt.KINEMATIC=lc.KINEMATIC;mt.AWAKE=hc.AWAKE;mt.SLEEPY=hc.SLEEPY;mt.SLEEPING=hc.SLEEPING;mt.wakeupEvent={type:"wakeup"};mt.sleepyEvent={type:"sleepy"};mt.sleepEvent={type:"sleep"};const wv=new S,Mv=new Se,Sv=new en,bv=new xn,Ev=new xn;new xn;const Tv=new S,Av=new S,Cv=new S,Rv=new S,Pv=new S,Iv=new S,Lv=new S,Dv=new S;class Kh{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&mt.STATIC)!==0||t.sleepState===mt.SLEEPING)&&((e.type&mt.STATIC)!==0||e.sleepState===mt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=Nv;e.position.vsub(t.position,s);const r=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<r&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=Bv,i=Uv,s=Fv,r=t.length;for(let a=0;a!==r;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){const c=i[a].id,l=s[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){const c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(s[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new S;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const Nv=new S;new S;new Se;new S;const Bv={keys:[]},Uv=[],Fv=[];new S;new S;new S;class zv extends Kh{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let r,a;for(let c=0;c!==s;c++)for(let l=0;l!==c;l++)r=i[c],a=i[l],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class $s{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=r,this.distance=a}}let Jh,Qh,td,ed,nd,id,sd;const dc={CLOSEST:1,ANY:2,ALL:4};Jh=bt.types.SPHERE;Qh=bt.types.PLANE;td=bt.types.BOX;ed=bt.types.CYLINDER;nd=bt.types.CONVEXPOLYHEDRON;id=bt.types.HEIGHTFIELD;sd=bt.types.TRIMESH;class Re{get[Jh](){return this._intersectSphere}get[Qh](){return this._intersectPlane}get[td](){return this._intersectBox}get[ed](){return this._intersectConvex}get[nd](){return this._intersectConvex}get[id](){return this._intersectHeightfield}get[sd](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Re.ANY,this.result=new $s,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||Re.ANY,this.result=e.result||new $s,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Ol),qr.length=0,t.broadphase.aabbQuery(t,Ol,qr),this.intersectBodies(qr),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=Ov,s=kv;for(let r=0,a=t.shapes.length;r<a;r++){const c=t.shapes[r];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],s),t.quaternion.vmult(t.shapeOffsets[r],i),i.vadd(t.position,i),this.intersectShape(c,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(tx(s,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const r=this.from,a=this.to,c=this.direction,l=new S(0,0,1);e.vmult(l,l);const h=new S;r.vsub(n,h);const u=h.dot(l);a.vsub(n,h);const d=h.dot(l);if(u*d>0||r.distanceTo(a)<u)return;const f=l.dot(c);if(Math.abs(f)<this.precision)return;const p=new S,v=new S,g=new S;r.vsub(n,p);const m=-l.dot(p)/f;c.scale(m,v),r.vadd(v,g),this.reportIntersection(l,g,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const r=Gv;r.from.copy(this.from),r.to.copy(this.to),ie.pointToLocalFrame(n,e,r.from,r.from),ie.pointToLocalFrame(n,e,r.to,r.to),r.updateDirection();const a=Hv;let c,l,h,u;c=l=0,h=u=t.data.length-1;const d=new en;r.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let p=l;p<u;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,d),!!d.overlapsRay(r)){if(t.getConvexTrianglePillar(f,p,!1),ie.pointToWorldFrame(n,e,t.pillarOffset,No),this._intersectConvex(t.pillarConvex,e,No,i,s,kl),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),ie.pointToWorldFrame(n,e,t.pillarOffset,No),this._intersectConvex(t.pillarConvex,e,No,i,s,kl)}}}_intersectSphere(t,e,n,i,s){const r=this.from,a=this.to,c=t.radius,l=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),u=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-c**2,d=h**2-4*l*u,f=Vv,p=Wv;if(!(d<0))if(d===0)r.lerp(a,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1);else{const v=(-h-Math.sqrt(d))/(2*l),g=(-h+Math.sqrt(d))/(2*l);if(v>=0&&v<=1&&(r.lerp(a,v,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(r.lerp(a,g,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,r){const a=Xv,c=Gl,l=r&&r.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,p=this.from,v=this.to,g=p.distanceTo(v),m=l?l.length:h.length,y=this.result;for(let _=0;!y.shouldStop&&_<m;_++){const x=l?l[_]:_,E=h[x],M=d[x],T=e,C=n;c.copy(u[E[0]]),T.vmult(c,c),c.vadd(C,c),c.vsub(p,c),T.vmult(M,a);const b=f.dot(a);if(Math.abs(b)<this.precision)continue;const w=a.dot(c)/b;if(!(w<0)){f.scale(w,Ye),Ye.vadd(p,Ye),un.copy(u[E[0]]),T.vmult(un,un),C.vadd(un,un);for(let P=1;!y.shouldStop&&P<E.length-1;P++){Sn.copy(u[E[P]]),bn.copy(u[E[P+1]]),T.vmult(Sn,Sn),T.vmult(bn,bn),C.vadd(Sn,Sn),C.vadd(bn,bn);const U=Ye.distanceTo(p);!(Re.pointInTriangle(Ye,un,Sn,bn)||Re.pointInTriangle(Ye,Sn,un,bn))||U>g||this.reportIntersection(a,Ye,s,i,x)}}}}_intersectTrimesh(t,e,n,i,s,r){const a=qv,c=Jv,l=Qv,h=Gl,u=Yv,d=jv,f=Zv,p=Kv,v=$v,g=t.indices;t.vertices;const m=this.from,y=this.to,_=this.direction;l.position.copy(n),l.quaternion.copy(e),ie.vectorToLocalFrame(n,e,_,u),ie.pointToLocalFrame(n,e,m,d),ie.pointToLocalFrame(n,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();const x=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let E=0,M=c.length;!this.result.shouldStop&&E!==M;E++){const T=c[E];t.getNormal(T,a),t.getVertex(g[T*3],un),un.vsub(d,h);const C=u.dot(a),b=a.dot(h)/C;if(b<0)continue;u.scale(b,Ye),Ye.vadd(d,Ye),t.getVertex(g[T*3+1],Sn),t.getVertex(g[T*3+2],bn);const w=Ye.distanceSquared(d);!(Re.pointInTriangle(Ye,Sn,un,bn)||Re.pointInTriangle(Ye,un,Sn,bn))||w>x||(ie.vectorToWorldFrame(e,a,v),ie.pointToWorldFrame(n,e,Ye,p),this.reportIntersection(v,p,s,i,T))}c.length=0}reportIntersection(t,e,n,i,s){const r=this.from,a=this.to,c=r.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case Re.ALL:this.hasHit=!0,l.set(r,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case Re.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(r,a,t,e,n,i,c));break;case Re.ANY:this.hasHit=!0,l.hasHit=!0,l.set(r,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,wi),n.vsub(e,Rs),t.vsub(e,Yr);const s=wi.dot(wi),r=wi.dot(Rs),a=wi.dot(Yr),c=Rs.dot(Rs),l=Rs.dot(Yr);let h,u;return(h=c*a-r*l)>=0&&(u=s*l-r*a)>=0&&h+u<s*c-r*r}}Re.CLOSEST=dc.CLOSEST;Re.ANY=dc.ANY;Re.ALL=dc.ALL;const Ol=new en,qr=[],Rs=new S,Yr=new S,Ov=new S,kv=new Se,Ye=new S,un=new S,Sn=new S,bn=new S;new S;new $s;const kl={faceList:[0]},No=new S,Gv=new Re,Hv=[],Vv=new S,Wv=new S,Xv=new S;new S;new S;const Gl=new S,qv=new S,Yv=new S,jv=new S,Zv=new S,$v=new S,Kv=new S;new en;const Jv=[],Qv=new ie,wi=new S,Bo=new S;function tx(o,t,e){e.vsub(o,wi);const n=wi.dot(t);return t.scale(n,Bo),Bo.vadd(o,Bo),e.distanceTo(Bo)}class es extends Kh{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);const r=t.boundingRadius,a=e.boundingRadius,c=i+r;return s-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){const i=t[e];let s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;const e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{const i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){const i=this.axisList,s=i.length,r=this.axisIndex;let a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const l=i[a];for(c=a+1;c<s;c++){const h=i[c];if(this.needBroadphaseCollision(l,h)){if(!es.checkBounds(l,h,r))break;this.intersectionTest(l,h,e,n)}}}}sortList(){const t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){const s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?es.insertionSortX(t):e===1?es.insertionSortY(t):e===2&&es.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,r=0;const a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){const p=a[f],v=p.position.x;t+=v,e+=v*v;const g=p.position.y;n+=g,i+=g*g;const m=p.position.z;s+=m,r+=m*m}const h=e-t*t*l,u=i-n*n*l,d=r-s*s*l;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const i=this.axisIndex;let s="x";i===1&&(s="y"),i===2&&(s="z");const r=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<r.length;a++){const c=r[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}}class uc{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class cr{constructor(t,e,n){n===void 0&&(n={}),n=uc.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=cr.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){const t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){const t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}}cr.idCounter=0;class Hl{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class Qs{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Qs.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Hl,this.jacobianElementB=new Hl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,r=n;this.a=4/(r*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(r*r*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*t-i*e-r*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,r=i.position;return t.spatial.dot(s)+e.spatial.dot(r)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,r=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(r,c)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,r=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(r,c)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,r=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return s.scale(l,Vl),a.scale(h,Wl),n.invInertiaWorldSolve.vmult(r,Xl),i.invInertiaWorldSolve.vmult(c,ql),t.multiplyVectors(Vl,Xl)+e.multiplyVectors(Wl,ql)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,r=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve;let l=s+r;return a.vmult(t.rotational,Uo),l+=Uo.dot(t.rotational),c.vmult(e.rotational,Uo),l+=Uo.dot(e.rotational),l}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,r=ex;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,r),i.wlambda.addScaledVector(t,r,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,r),s.wlambda.addScaledVector(t,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Qs.idCounter=0;const Vl=new S,Wl=new S,Xl=new S,ql=new S,Uo=new S,ex=new S;class Zo extends Qs{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,r=this.ri,a=this.rj,c=nx,l=ix,h=i.velocity,u=i.angularVelocity;i.force,i.torque;const d=s.velocity,f=s.angularVelocity;s.force,s.torque;const p=sx,v=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;r.cross(m,c),a.cross(m,l),m.negate(v.spatial),c.negate(v.rotational),g.spatial.copy(m),g.rotational.copy(l),p.copy(s.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(r,p);const y=m.dot(p),_=this.restitution+1,x=_*d.dot(m)-_*h.dot(m)+f.dot(l)-u.dot(c),E=this.computeGiMf();return-y*e-x*n-t*E}getImpactVelocityAlongNormal(){const t=ox,e=rx,n=ax,i=cx,s=lx;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const nx=new S,ix=new S,sx=new S,ox=new S,rx=new S,ax=new S,cx=new S,lx=new S;class hx extends cr{constructor(t,e,n,i,s){e===void 0&&(e=new S),i===void 0&&(i=new S),s===void 0&&(s=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();const r=this.equationX=new Zo(t,n),a=this.equationY=new Zo(t,n),c=this.equationZ=new Zo(t,n);this.equations.push(r,a,c),r.minForce=a.minForce=c.minForce=-s,r.maxForce=a.maxForce=c.maxForce=s,r.ni.set(1,0,0),a.ni.set(0,1,0),c.ni.set(0,0,1)}update(){const t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,s=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj)}}new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class Yl extends Qs{constructor(t,e,n){super(t,e,-n,n),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=dx,r=ux,a=this.t;n.cross(a,s),i.cross(a,r);const c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),s.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(r);const h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}}const dx=new S,ux=new S;class to{constructor(t,e,n){n=uc.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=to.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}to.idCounter=0;class us{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=us.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}us.idCounter=0;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class fx{constructor(t){t===void 0&&(t={}),t=uc.defaults(t,{chassisConnectionPointLocal:new S,chassisConnectionPointWorld:new S,directionLocal:new S,directionWorld:new S,axleLocal:new S,axleWorld:new S,suspensionRestLength:1,suspensionMaxLength:2,radius:1,suspensionStiffness:100,dampingCompression:10,dampingRelaxation:10,frictionSlip:10.5,forwardAcceleration:1,sideAcceleration:1,steering:0,rotation:0,deltaRotation:0,rollInfluence:.01,maxSuspensionForce:Number.MAX_VALUE,isFrontWheel:!0,clippedInvContactDotSuspension:1,suspensionRelativeVelocity:0,suspensionForce:0,slipInfo:0,skidInfo:0,suspensionLength:0,maxSuspensionTravel:1,useCustomSlidingRotationalSpeed:!1,customSlidingRotationalSpeed:-.1}),this.maxSuspensionTravel=t.maxSuspensionTravel,this.customSlidingRotationalSpeed=t.customSlidingRotationalSpeed,this.useCustomSlidingRotationalSpeed=t.useCustomSlidingRotationalSpeed,this.sliding=!1,this.chassisConnectionPointLocal=t.chassisConnectionPointLocal.clone(),this.chassisConnectionPointWorld=t.chassisConnectionPointWorld.clone(),this.directionLocal=t.directionLocal.clone(),this.directionWorld=t.directionWorld.clone(),this.axleLocal=t.axleLocal.clone(),this.axleWorld=t.axleWorld.clone(),this.suspensionRestLength=t.suspensionRestLength,this.suspensionMaxLength=t.suspensionMaxLength,this.radius=t.radius,this.suspensionStiffness=t.suspensionStiffness,this.dampingCompression=t.dampingCompression,this.dampingRelaxation=t.dampingRelaxation,this.frictionSlip=t.frictionSlip,this.forwardAcceleration=t.forwardAcceleration,this.sideAcceleration=t.sideAcceleration,this.steering=0,this.rotation=0,this.deltaRotation=0,this.rollInfluence=t.rollInfluence,this.maxSuspensionForce=t.maxSuspensionForce,this.engineForce=0,this.brake=0,this.isFrontWheel=t.isFrontWheel,this.clippedInvContactDotSuspension=1,this.suspensionRelativeVelocity=0,this.suspensionForce=0,this.slipInfo=0,this.skidInfo=0,this.suspensionLength=0,this.sideImpulse=0,this.forwardImpulse=0,this.raycastResult=new $s,this.worldTransform=new ie,this.isInContact=!1}updateWheel(t){const e=this.raycastResult;if(this.isInContact){const n=e.hitNormalWorld.dot(e.directionWorld);e.hitPointWorld.vsub(t.position,Zl),t.getVelocityAtWorldPoint(Zl,jl);const i=e.hitNormalWorld.dot(jl);if(n>=-.1)this.suspensionRelativeVelocity=0,this.clippedInvContactDotSuspension=1/.1;else{const s=-1/n;this.suspensionRelativeVelocity=i*s,this.clippedInvContactDotSuspension=s}}else e.suspensionLength=this.suspensionRestLength,this.suspensionRelativeVelocity=0,e.directionWorld.scale(-1,e.hitNormalWorld),this.clippedInvContactDotSuspension=1}}const jl=new S,Zl=new S;class px{constructor(t){this.chassisBody=t.chassisBody,this.wheelInfos=[],this.sliding=!1,this.world=null,this.indexRightAxis=typeof t.indexRightAxis<"u"?t.indexRightAxis:2,this.indexForwardAxis=typeof t.indexForwardAxis<"u"?t.indexForwardAxis:0,this.indexUpAxis=typeof t.indexUpAxis<"u"?t.indexUpAxis:1,this.constraints=[],this.preStepCallback=()=>{},this.currentVehicleSpeedKmHour=0,this.numWheelsOnGround=0}addWheel(t){t===void 0&&(t={});const e=new fx(t),n=this.wheelInfos.length;return this.wheelInfos.push(e),n}setSteeringValue(t,e){const n=this.wheelInfos[e];n.steering=t}applyEngineForce(t,e){this.wheelInfos[e].engineForce=t}setBrake(t,e){this.wheelInfos[e].brake=t}addToWorld(t){t.addBody(this.chassisBody);const e=this;this.preStepCallback=()=>{e.updateVehicle(t.dt)},t.addEventListener("preStep",this.preStepCallback),this.world=t}getVehicleAxisWorld(t,e){e.set(t===0?1:0,t===1?1:0,t===2?1:0),this.chassisBody.vectorToWorldFrame(e,e)}updateVehicle(t){const e=this.wheelInfos,n=e.length,i=this.chassisBody;for(let u=0;u<n;u++)this.updateWheelTransform(u);this.currentVehicleSpeedKmHour=3.6*i.velocity.length();const s=new S;this.getVehicleAxisWorld(this.indexForwardAxis,s),s.dot(i.velocity)<0&&(this.currentVehicleSpeedKmHour*=-1);for(let u=0;u<n;u++)this.castRay(e[u]);this.updateSuspension(t);const r=new S,a=new S;for(let u=0;u<n;u++){const d=e[u];let f=d.suspensionForce;f>d.maxSuspensionForce&&(f=d.maxSuspensionForce),d.raycastResult.hitNormalWorld.scale(f*t,r),d.raycastResult.hitPointWorld.vsub(i.position,a),i.applyImpulse(r,a)}this.updateFriction(t);const c=new S,l=new S,h=new S;for(let u=0;u<n;u++){const d=e[u];i.getVelocityAtWorldPoint(d.chassisConnectionPointWorld,h);let f=1;switch(this.indexUpAxis){case 1:f=-1;break}if(d.isInContact){this.getVehicleAxisWorld(this.indexForwardAxis,l);const p=l.dot(d.raycastResult.hitNormalWorld);d.raycastResult.hitNormalWorld.scale(p,c),l.vsub(c,l);const v=l.dot(h);d.deltaRotation=f*v*t/d.radius}(d.sliding||!d.isInContact)&&d.engineForce!==0&&d.useCustomSlidingRotationalSpeed&&(d.deltaRotation=(d.engineForce>0?1:-1)*d.customSlidingRotationalSpeed*t),Math.abs(d.brake)>Math.abs(d.engineForce)&&(d.deltaRotation=0),d.rotation+=d.deltaRotation,d.deltaRotation*=.99}}updateSuspension(t){const n=this.chassisBody.mass,i=this.wheelInfos,s=i.length;for(let r=0;r<s;r++){const a=i[r];if(a.isInContact){let c;const l=a.suspensionRestLength,h=a.suspensionLength,u=l-h;c=a.suspensionStiffness*u*a.clippedInvContactDotSuspension;const d=a.suspensionRelativeVelocity;let f;d<0?f=a.dampingCompression:f=a.dampingRelaxation,c-=f*d,a.suspensionForce=c*n,a.suspensionForce<0&&(a.suspensionForce=0)}else a.suspensionForce=0}}removeFromWorld(t){this.constraints,t.removeBody(this.chassisBody),t.removeEventListener("preStep",this.preStepCallback),this.world=null}castRay(t){const e=xx,n=yx;this.updateWheelTransformWorld(t);const i=this.chassisBody;let s=-1;const r=t.suspensionRestLength+t.radius;t.directionWorld.scale(r,e);const a=t.chassisConnectionPointWorld;a.vadd(e,n);const c=t.raycastResult;c.reset();const l=i.collisionResponse;i.collisionResponse=!1,this.world.rayTest(a,n,c),i.collisionResponse=l;const h=c.body;if(t.raycastResult.groundObject=0,h){s=c.distance,t.raycastResult.hitNormalWorld=c.hitNormalWorld,t.isInContact=!0;const u=c.distance;t.suspensionLength=u-t.radius;const d=t.suspensionRestLength-t.maxSuspensionTravel,f=t.suspensionRestLength+t.maxSuspensionTravel;t.suspensionLength<d&&(t.suspensionLength=d),t.suspensionLength>f&&(t.suspensionLength=f,t.raycastResult.reset());const p=t.raycastResult.hitNormalWorld.dot(t.directionWorld),v=new S;i.getVelocityAtWorldPoint(t.raycastResult.hitPointWorld,v);const g=t.raycastResult.hitNormalWorld.dot(v);if(p>=-.1)t.suspensionRelativeVelocity=0,t.clippedInvContactDotSuspension=1/.1;else{const m=-1/p;t.suspensionRelativeVelocity=g*m,t.clippedInvContactDotSuspension=m}}else t.suspensionLength=t.suspensionRestLength+0*t.maxSuspensionTravel,t.suspensionRelativeVelocity=0,t.directionWorld.scale(-1,t.raycastResult.hitNormalWorld),t.clippedInvContactDotSuspension=1;return s}updateWheelTransformWorld(t){t.isInContact=!1;const e=this.chassisBody;e.pointToWorldFrame(t.chassisConnectionPointLocal,t.chassisConnectionPointWorld),e.vectorToWorldFrame(t.directionLocal,t.directionWorld),e.vectorToWorldFrame(t.axleLocal,t.axleWorld)}updateWheelTransform(t){const e=mx,n=gx,i=vx,s=this.wheelInfos[t];this.updateWheelTransformWorld(s),s.directionLocal.scale(-1,e),n.copy(s.axleLocal),e.cross(n,i),i.normalize(),n.normalize();const r=s.steering,a=new Se;a.setFromAxisAngle(e,r);const c=new Se;c.setFromAxisAngle(n,s.rotation);const l=s.worldTransform.quaternion;this.chassisBody.quaternion.mult(a,l),l.mult(c,l),l.normalize();const h=s.worldTransform.position;h.copy(s.directionWorld),h.scale(s.suspensionLength,h),h.vadd(s.chassisConnectionPointWorld,h)}getWheelTransformWorld(t){return this.wheelInfos[t].worldTransform}updateFriction(t){const e=wx,n=this.wheelInfos,i=n.length,s=this.chassisBody,r=Sx,a=Mx;this.numWheelsOnGround=0;for(let h=0;h<i;h++){const u=n[h];u.raycastResult.body&&this.numWheelsOnGround++,u.sideImpulse=0,u.forwardImpulse=0,r[h]||(r[h]=new S),a[h]||(a[h]=new S)}for(let h=0;h<i;h++){const u=n[h],d=u.raycastResult.body;if(d){const f=a[h];this.getWheelTransformWorld(h).vectorToWorldFrame(_x[this.indexRightAxis],f);const v=u.raycastResult.hitNormalWorld,g=f.dot(v);v.scale(g,e),f.vsub(e,f),f.normalize(),v.cross(f,r[h]),r[h].normalize(),u.sideImpulse=Ux(s,u.raycastResult.hitPointWorld,d,u.raycastResult.hitPointWorld,f),u.sideImpulse*=bx}}const c=1,l=.5;this.sliding=!1;for(let h=0;h<i;h++){const u=n[h],d=u.raycastResult.body;let f=0;if(u.slipInfo=1,d){const v=u.brake?u.brake:0;f=Cx(s,d,u.raycastResult.hitPointWorld,r[h],v),f+=u.engineForce*t;const g=v/f;u.slipInfo*=g}if(u.forwardImpulse=0,u.skidInfo=1,d){u.skidInfo=1;const p=u.suspensionForce*t*u.frictionSlip,g=p*p;u.forwardImpulse=f;const m=u.forwardImpulse*l/u.forwardAcceleration,y=u.sideImpulse*c/u.sideAcceleration,_=m*m+y*y;if(u.sliding=!1,_>g){this.sliding=!0,u.sliding=!0;const x=p/Math.sqrt(_);u.skidInfo*=x}}}if(this.sliding)for(let h=0;h<i;h++){const u=n[h];u.sideImpulse!==0&&u.skidInfo<1&&(u.forwardImpulse*=u.skidInfo,u.sideImpulse*=u.skidInfo)}for(let h=0;h<i;h++){const u=n[h],d=new S;if(u.raycastResult.hitPointWorld.vsub(s.position,d),u.forwardImpulse!==0){const f=new S;r[h].scale(u.forwardImpulse,f),s.applyImpulse(f,d)}if(u.sideImpulse!==0){const f=u.raycastResult.body,p=new S;u.raycastResult.hitPointWorld.vsub(f.position,p);const v=new S;a[h].scale(u.sideImpulse,v),s.vectorToLocalFrame(d,d),d["xyz"[this.indexUpAxis]]*=u.rollInfluence,s.vectorToWorldFrame(d,d),s.applyImpulse(v,d),v.scale(-1,v),f.applyImpulse(v,p)}}}}new S;new S;new S;const mx=new S,gx=new S,vx=new S;new Re;new S;const xx=new S,yx=new S,_x=[new S(1,0,0),new S(0,1,0),new S(0,0,1)],wx=new S,Mx=[],Sx=[],bx=1,Ex=new S,Tx=new S,Ax=new S;function Cx(o,t,e,n,i){let s=0;const r=e,a=Ex,c=Tx,l=Ax;o.getVelocityAtWorldPoint(r,a),t.getVelocityAtWorldPoint(r,c),a.vsub(c,l);const h=n.dot(l),u=$l(o,e,n),d=$l(t,e,n),p=1/(u+d);return s=-h*p,i<s&&(s=i),s<-i&&(s=-i),s}const Rx=new S,Px=new S,Ix=new S,Lx=new S;function $l(o,t,e){const n=Rx,i=Px,s=Ix,r=Lx;return t.vsub(o.position,n),n.cross(e,i),o.invInertiaWorld.vmult(i,r),r.cross(n,s),o.invMass+e.dot(s)}const Dx=new S,Nx=new S,Bx=new S;function Ux(o,t,e,n,i){if(i.lengthSquared()>1.1)return 0;const r=Dx,a=Nx,c=Bx;o.getVelocityAtWorldPoint(t,r),e.getVelocityAtWorldPoint(n,a),r.vsub(a,c);const l=i.dot(c),h=1/(o.invMass+e.invMass);return-.2*l*h}class Fx extends bt{constructor(t){if(super({type:bt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new S);const n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){const s=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){const c=r[a];n[c]=t[c]-s,i[c]=t[c]+s}}}new S;new S;new S;new S;new S;new S;new S;new S;new S;class tr extends os{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");const s=i,r=[],a=[],c=[],l=[],h=[],u=Math.cos,d=Math.sin;r.push(new S(-e*d(0),-n*.5,e*u(0))),l.push(0),r.push(new S(-t*d(0),n*.5,t*u(0))),h.push(1);for(let p=0;p<s;p++){const v=2*Math.PI/s*(p+1),g=2*Math.PI/s*(p+.5);p<s-1?(r.push(new S(-e*d(v),-n*.5,e*u(v))),l.push(2*p+2),r.push(new S(-t*d(v),n*.5,t*u(v))),h.push(2*p+3),c.push([2*p,2*p+1,2*p+3,2*p+2])):c.push([2*p,2*p+1,1,0]),(s%2===1||p<s/2)&&a.push(new S(-d(g),0,u(g)))}c.push(l),a.push(new S(0,1,0));const f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);c.push(f),super({vertices:r,faces:c,axes:a}),this.type=bt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}}class zx extends bt{constructor(){super({type:bt.types.PLANE}),this.worldNormal=new S,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){const e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new S),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Fn.set(0,0,1),e.vmult(Fn,Fn);const s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),Fn.x===1?i.x=t.x:Fn.x===-1&&(n.x=t.x),Fn.y===1?i.y=t.y:Fn.y===-1&&(n.y=t.y),Fn.z===1?i.z=t.z:Fn.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const Fn=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new en;new S;new en;new S;new S;new S;new S;new S;new S;new S;new en;new S;new ie;new en;class Ox{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class kx extends Ox{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,c=e.bodies,l=c.length,h=t;let u,d,f,p,v,g;if(a!==0)for(let x=0;x!==l;x++)c[x].updateSolveMassProperties();const m=Hx,y=Vx,_=Gx;m.length=a,y.length=a,_.length=a;for(let x=0;x!==a;x++){const E=r[x];_[x]=0,y[x]=E.computeB(h),m[x]=1/E.computeC()}if(a!==0){for(let M=0;M!==l;M++){const T=c[M],C=T.vlambda,b=T.wlambda;C.set(0,0,0),b.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let M=0;M!==a;M++){const T=r[M];u=y[M],d=m[M],g=_[M],v=T.computeGWlambda(),f=d*(u-v-T.eps*g),g+f<T.minForce?f=T.minForce-g:g+f>T.maxForce&&(f=T.maxForce-g),_[M]+=f,p+=f>0?f:-f,T.addToWlambda(f)}if(p*p<s)break}for(let M=0;M!==l;M++){const T=c[M],C=T.velocity,b=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),C.vadd(T.vlambda,C),T.wlambda.vmul(T.angularFactor,T.wlambda),b.vadd(T.wlambda,b)}let x=r.length;const E=1/h;for(;x--;)r[x].multiplier=_[x]*E}return n}}const Gx=[],Hx=[],Vx=[];class Wx{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class Xx extends Wx{constructor(){super(...arguments),this.type=S}constructObject(){return new S}}const _e={sphereSphere:bt.types.SPHERE,spherePlane:bt.types.SPHERE|bt.types.PLANE,boxBox:bt.types.BOX|bt.types.BOX,sphereBox:bt.types.SPHERE|bt.types.BOX,planeBox:bt.types.PLANE|bt.types.BOX,convexConvex:bt.types.CONVEXPOLYHEDRON,sphereConvex:bt.types.SPHERE|bt.types.CONVEXPOLYHEDRON,planeConvex:bt.types.PLANE|bt.types.CONVEXPOLYHEDRON,boxConvex:bt.types.BOX|bt.types.CONVEXPOLYHEDRON,sphereHeightfield:bt.types.SPHERE|bt.types.HEIGHTFIELD,boxHeightfield:bt.types.BOX|bt.types.HEIGHTFIELD,convexHeightfield:bt.types.CONVEXPOLYHEDRON|bt.types.HEIGHTFIELD,sphereParticle:bt.types.PARTICLE|bt.types.SPHERE,planeParticle:bt.types.PLANE|bt.types.PARTICLE,boxParticle:bt.types.BOX|bt.types.PARTICLE,convexParticle:bt.types.PARTICLE|bt.types.CONVEXPOLYHEDRON,cylinderCylinder:bt.types.CYLINDER,sphereCylinder:bt.types.SPHERE|bt.types.CYLINDER,planeCylinder:bt.types.PLANE|bt.types.CYLINDER,boxCylinder:bt.types.BOX|bt.types.CYLINDER,convexCylinder:bt.types.CONVEXPOLYHEDRON|bt.types.CYLINDER,heightfieldCylinder:bt.types.HEIGHTFIELD|bt.types.CYLINDER,particleCylinder:bt.types.PARTICLE|bt.types.CYLINDER,sphereTrimesh:bt.types.SPHERE|bt.types.TRIMESH,planeTrimesh:bt.types.PLANE|bt.types.TRIMESH};class qx{get[_e.sphereSphere](){return this.sphereSphere}get[_e.spherePlane](){return this.spherePlane}get[_e.boxBox](){return this.boxBox}get[_e.sphereBox](){return this.sphereBox}get[_e.planeBox](){return this.planeBox}get[_e.convexConvex](){return this.convexConvex}get[_e.sphereConvex](){return this.sphereConvex}get[_e.planeConvex](){return this.planeConvex}get[_e.boxConvex](){return this.boxConvex}get[_e.sphereHeightfield](){return this.sphereHeightfield}get[_e.boxHeightfield](){return this.boxHeightfield}get[_e.convexHeightfield](){return this.convexHeightfield}get[_e.sphereParticle](){return this.sphereParticle}get[_e.planeParticle](){return this.planeParticle}get[_e.boxParticle](){return this.boxParticle}get[_e.convexParticle](){return this.convexParticle}get[_e.cylinderCylinder](){return this.convexConvex}get[_e.sphereCylinder](){return this.sphereConvex}get[_e.planeCylinder](){return this.planeConvex}get[_e.boxCylinder](){return this.boxConvex}get[_e.convexCylinder](){return this.convexConvex}get[_e.heightfieldCylinder](){return this.heightfieldCylinder}get[_e.particleCylinder](){return this.particleCylinder}get[_e.sphereTrimesh](){return this.sphereTrimesh}get[_e.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Xx,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Zo(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);const l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=s||n,a.sj=r||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,r=t.sj,a=this.world,c=this.currentContactMaterial;let l=c.friction;const h=s.material||n.material,u=r.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){const d=l*(a.frictionGravity||a.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const p=this.frictionEquationPool,v=p.length?p.pop():new Yl(n,i,d*f),g=p.length?p.pop():new Yl(n,i,d*f);return v.bi=g.bi=n,v.bj=g.bj=i,v.minForce=g.minForce=-d*f,v.maxForce=g.maxForce=d*f,v.ri.copy(t.ri),v.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(v.t,g.t),v.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),v.enabled=g.enabled=t.enabled,e.push(v,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];pi.setZero(),$i.setZero(),Ki.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(pi.vadd(e.ni,pi),$i.vadd(e.ri,$i),Ki.vadd(e.rj,Ki)):(pi.vsub(e.ni,pi),$i.vadd(e.rj,$i),Ki.vadd(e.ri,Ki));const r=1/t;$i.scale(r,n.ri),Ki.scale(r,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),pi.normalize(),pi.tangents(n.t,i.t)}getContacts(t,e,n,i,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=r;const c=Zx,l=$x,h=Yx,u=jx;for(let d=0,f=t.length;d!==f;d++){const p=t[d],v=e[d];let g=null;p.material&&v.material&&(g=n.getContactMaterial(p.material,v.material)||null);const m=p.type&mt.KINEMATIC&&v.type&mt.STATIC||p.type&mt.STATIC&&v.type&mt.KINEMATIC||p.type&mt.KINEMATIC&&v.type&mt.KINEMATIC;for(let y=0;y<p.shapes.length;y++){p.quaternion.mult(p.shapeOrientations[y],c),p.quaternion.vmult(p.shapeOffsets[y],h),h.vadd(p.position,h);const _=p.shapes[y];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],l),v.quaternion.vmult(v.shapeOffsets[x],u),u.vadd(v.position,u);const E=v.shapes[x];if(!(_.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(u)>_.boundingSphereRadius+E.boundingSphereRadius)continue;let M=null;_.material&&E.material&&(M=n.getContactMaterial(_.material,E.material)||null),this.currentContactMaterial=M||g||n.defaultContactMaterial;const T=_.type|E.type,C=this[T];if(C){let b=!1;_.type<E.type?b=C.call(this,_,E,h,u,c,l,p,v,_,E,m):b=C.call(this,E,_,u,h,l,c,v,p,_,E,m),b&&m&&(n.shapeOverlapKeeper.set(_.id,E.id),n.bodyOverlapKeeper.set(p.id,v.id))}}}}}sphereSphere(t,e,n,i,s,r,a,c,l,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;const d=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,s,r,a,c,l,h,u){const d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),r.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,Fo),d.ni.scale(d.ni.dot(Fo),Kl),Fo.vsub(Kl,d.rj),-Fo.dot(d.ni)<=t.radius){if(u)return!0;const f=d.ri,p=d.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(c.position,p),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,s,r,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,r,a,c,t,e,u)}sphereBox(t,e,n,i,s,r,a,c,l,h,u){const d=this.v3pool,f=My;n.vsub(i,zo),e.getSideNormals(f,r);const p=t.radius;let v=!1;const g=by,m=Ey,y=Ty;let _=null,x=0,E=0,M=0,T=null;for(let N=0,j=f.length;N!==j&&v===!1;N++){const W=yy;W.copy(f[N]);const K=W.length();W.normalize();const lt=zo.dot(W);if(lt<K+p&&lt>0){const ft=_y,at=wy;ft.copy(f[(N+1)%3]),at.copy(f[(N+2)%3]);const Ht=ft.length(),$=at.length();ft.normalize(),at.normalize();const st=zo.dot(ft),St=zo.dot(at);if(st<Ht&&st>-Ht&&St<$&&St>-$){const dt=Math.abs(lt-K-p);if((T===null||dt<T)&&(T=dt,E=st,M=St,_=K,g.copy(W),m.copy(ft),y.copy(at),x++,u))return!0}}}if(x){v=!0;const N=this.createContactEquation(a,c,t,e,l,h);g.scale(-p,N.ri),N.ni.copy(g),N.ni.negate(N.ni),g.scale(_,g),m.scale(E,m),g.vadd(m,g),y.scale(M,y),g.vadd(y,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(c.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let C=d.get();const b=Sy;for(let N=0;N!==2&&!v;N++)for(let j=0;j!==2&&!v;j++)for(let W=0;W!==2&&!v;W++)if(C.set(0,0,0),N?C.vadd(f[0],C):C.vsub(f[0],C),j?C.vadd(f[1],C):C.vsub(f[1],C),W?C.vadd(f[2],C):C.vsub(f[2],C),i.vadd(C,b),b.vsub(n,b),b.lengthSquared()<p*p){if(u)return!0;v=!0;const K=this.createContactEquation(a,c,t,e,l,h);K.ri.copy(b),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(p,K.ri),K.rj.copy(C),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(i,K.rj),K.rj.vsub(c.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}d.release(C),C=null;const w=d.get(),P=d.get(),U=d.get(),D=d.get(),F=d.get(),O=f.length;for(let N=0;N!==O&&!v;N++)for(let j=0;j!==O&&!v;j++)if(N%3!==j%3){f[j].cross(f[N],w),w.normalize(),f[N].vadd(f[j],P),U.copy(n),U.vsub(P,U),U.vsub(i,U);const W=U.dot(w);w.scale(W,D);let K=0;for(;K===N%3||K===j%3;)K++;F.copy(n),F.vsub(D,F),F.vsub(P,F),F.vsub(i,F);const lt=Math.abs(W),ft=F.length();if(lt<f[K].length()&&ft<p){if(u)return!0;v=!0;const at=this.createContactEquation(a,c,t,e,l,h);P.vadd(D,at.rj),at.rj.copy(at.rj),F.negate(at.ni),at.ni.normalize(),at.ri.copy(at.rj),at.ri.vadd(i,at.ri),at.ri.vsub(n,at.ri),at.ri.normalize(),at.ri.scale(p,at.ri),at.ri.vadd(n,at.ri),at.ri.vsub(a.position,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(c.position,at.rj),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult)}}d.release(w,P,U,D,F)}planeBox(t,e,n,i,s,r,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,r,a,c,t,e,u)}convexConvex(t,e,n,i,s,r,a,c,l,h,u,d,f){const p=Gy;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,r,p,d,f)){const v=[],g=Hy;t.clipAgainstHull(n,s,e,i,r,p,-100,100,v);let m=0;for(let y=0;y!==v.length;y++){if(u)return!0;const _=this.createContactEquation(a,c,t,e,l,h),x=_.ri,E=_.rj;p.negate(_.ni),v[y].normal.negate(g),g.scale(v[y].depth,g),v[y].point.vadd(g,x),E.copy(v[y].point),x.vsub(n,x),E.vsub(i,E),x.vadd(n,x),x.vsub(a.position,x),E.vadd(i,E),E.vsub(c.position,E),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,s,r,a,c,l,h,u){const d=this.v3pool;n.vsub(i,Ay);const f=e.faceNormals,p=e.faces,v=e.vertices,g=t.radius;let m=!1;for(let y=0;y!==v.length;y++){const _=v[y],x=Iy;r.vmult(_,x),i.vadd(x,x);const E=Py;if(x.vsub(n,E),E.lengthSquared()<g*g){if(u)return!0;m=!0;const M=this.createContactEquation(a,c,t,e,l,h);M.ri.copy(E),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(g,M.ri),x.vsub(i,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(c.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let y=0,_=p.length;y!==_&&m===!1;y++){const x=f[y],E=p[y],M=Ly;r.vmult(x,M);const T=Dy;r.vmult(v[E[0]],T),T.vadd(i,T);const C=Ny;M.scale(-g,C),n.vadd(C,C);const b=By;C.vsub(T,b);const w=b.dot(M),P=Uy;if(n.vsub(T,P),w<0&&P.dot(M)>0){const U=[];for(let D=0,F=E.length;D!==F;D++){const O=d.get();r.vmult(v[E[D]],O),i.vadd(O,O),U.push(O)}if(xy(U,M,n)){if(u)return!0;m=!0;const D=this.createContactEquation(a,c,t,e,l,h);M.scale(-g,D.ri),M.negate(D.ni);const F=d.get();M.scale(-w,F);const O=d.get();M.scale(-g,O),n.vsub(i,D.rj),D.rj.vadd(O,D.rj),D.rj.vadd(F,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(c.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),d.release(F),d.release(O),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let N=0,j=U.length;N!==j;N++)d.release(U[N]);return}else for(let D=0;D!==E.length;D++){const F=d.get(),O=d.get();r.vmult(v[E[(D+1)%E.length]],F),r.vmult(v[E[(D+2)%E.length]],O),i.vadd(F,F),i.vadd(O,O);const N=Cy;O.vsub(F,N);const j=Ry;N.unit(j);const W=d.get(),K=d.get();n.vsub(F,K);const lt=K.dot(j);j.scale(lt,W),W.vadd(F,W);const ft=d.get();if(W.vsub(n,ft),lt>0&&lt*lt<N.lengthSquared()&&ft.lengthSquared()<g*g){if(u)return!0;const at=this.createContactEquation(a,c,t,e,l,h);W.vsub(i,at.rj),W.vsub(n,at.ni),at.ni.normalize(),at.ni.scale(g,at.ri),at.rj.vadd(i,at.rj),at.rj.vsub(c.position,at.rj),at.ri.vadd(n,at.ri),at.ri.vsub(a.position,at.ri),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult);for(let Ht=0,$=U.length;Ht!==$;Ht++)d.release(U[Ht]);d.release(F),d.release(O),d.release(W),d.release(ft),d.release(K);return}d.release(F),d.release(O),d.release(W),d.release(ft),d.release(K)}for(let D=0,F=U.length;D!==F;D++)d.release(U[D])}}}planeConvex(t,e,n,i,s,r,a,c,l,h,u){const d=Fy,f=zy;f.set(0,0,1),s.vmult(f,f);let p=0;const v=Oy;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),r.vmult(d,d),i.vadd(d,d),d.vsub(n,v),f.dot(v)<=0){if(u)return!0;const y=this.createContactEquation(a,c,t,e,l,h),_=ky;f.scale(f.dot(v),_),d.vsub(_,_),_.vsub(n,y.ri),y.ni.copy(f),d.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,s,r,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,r,a,c,t,e,u)}sphereHeightfield(t,e,n,i,s,r,a,c,l,h,u){const d=e.data,f=t.radius,p=e.elementSize,v=t_,g=Qy;ie.pointToLocalFrame(i,r,n,g);let m=Math.floor((g.x-f)/p)-1,y=Math.ceil((g.x+f)/p)+1,_=Math.floor((g.y-f)/p)-1,x=Math.ceil((g.y+f)/p)+1;if(y<0||x<0||m>d.length||_>d[0].length)return;m<0&&(m=0),y<0&&(y=0),_<0&&(_=0),x<0&&(x=0),m>=d.length&&(m=d.length-1),y>=d.length&&(y=d.length-1),x>=d[0].length&&(x=d[0].length-1),_>=d[0].length&&(_=d[0].length-1);const E=[];e.getRectMinMax(m,_,y,x,E);const M=E[0],T=E[1];if(g.z-f>T||g.z+f<M)return;const C=this.result;for(let b=m;b<y;b++)for(let w=_;w<x;w++){const P=C.length;let U=!1;if(e.getConvexTrianglePillar(b,w,!1),ie.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(U=this.sphereConvex(t,e.pillarConvex,n,v,s,r,a,c,t,e,u)),u&&U||(e.getConvexTrianglePillar(b,w,!0),ie.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(U=this.sphereConvex(t,e.pillarConvex,n,v,s,r,a,c,t,e,u)),u&&U))return!0;if(C.length-P>2)return}}boxHeightfield(t,e,n,i,s,r,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,r,a,c,t,e,u)}convexHeightfield(t,e,n,i,s,r,a,c,l,h,u){const d=e.data,f=e.elementSize,p=t.boundingSphereRadius,v=Ky,g=Jy,m=$y;ie.pointToLocalFrame(i,r,n,m);let y=Math.floor((m.x-p)/f)-1,_=Math.ceil((m.x+p)/f)+1,x=Math.floor((m.y-p)/f)-1,E=Math.ceil((m.y+p)/f)+1;if(_<0||E<0||y>d.length||x>d[0].length)return;y<0&&(y=0),_<0&&(_=0),x<0&&(x=0),E<0&&(E=0),y>=d.length&&(y=d.length-1),_>=d.length&&(_=d.length-1),E>=d[0].length&&(E=d[0].length-1),x>=d[0].length&&(x=d[0].length-1);const M=[];e.getRectMinMax(y,x,_,E,M);const T=M[0],C=M[1];if(!(m.z-p>C||m.z+p<T))for(let b=y;b<_;b++)for(let w=x;w<E;w++){let P=!1;if(e.getConvexTrianglePillar(b,w,!1),ie.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,v,s,r,a,c,null,null,u,g,null)),u&&P||(e.getConvexTrianglePillar(b,w,!0),ie.pointToWorldFrame(i,r,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,v,s,r,a,c,null,null,u,g,null)),u&&P))return!0}}sphereParticle(t,e,n,i,s,r,a,c,l,h,u){const d=qy;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;const p=this.createContactEquation(c,a,e,t,l,h);d.normalize(),p.rj.copy(d),p.rj.scale(t.radius,p.rj),p.ni.copy(d),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,s,r,a,c,l,h,u){const d=Vy;d.set(0,0,1),a.quaternion.vmult(d,d);const f=Wy;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;const v=this.createContactEquation(c,a,e,t,l,h);v.ni.copy(d),v.ni.negate(v.ni),v.ri.set(0,0,0);const g=Xy;d.scale(d.dot(i),g),i.vsub(g,g),v.rj.copy(g),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,i,s,r,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,r,a,c,t,e,u)}convexParticle(t,e,n,i,s,r,a,c,l,h,u){let d=-1;const f=jy,p=Zy;let v=null;const g=Yy;if(g.copy(i),g.vsub(n,g),s.conjugate(Jl),Jl.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let m=0,y=t.faces.length;m!==y;m++){const _=[t.worldVertices[t.faces[m][0]]],x=t.worldFaceNormals[m];i.vsub(_[0],Ql);const E=-x.dot(Ql);if(v===null||Math.abs(E)<Math.abs(v)){if(u)return!0;v=E,d=m,f.copy(x)}}if(d!==-1){const m=this.createContactEquation(c,a,e,t,l,h);f.scale(v,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),f.negate(m.ni),m.ri.set(0,0,0);const y=m.ri,_=m.rj;y.vadd(i,y),y.vsub(c.position,y),_.vadd(n,_),_.vsub(a.position,_),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,r,a,c,l,h,u){return this.convexHeightfield(e,t,i,n,r,s,c,a,l,h,u)}particleCylinder(t,e,n,i,s,r,a,c,l,h,u){return this.convexParticle(e,t,i,n,r,s,c,a,l,h,u)}sphereTrimesh(t,e,n,i,s,r,a,c,l,h,u){const d=sy,f=oy,p=ry,v=ay,g=cy,m=ly,y=fy,_=iy,x=ey,E=py;ie.pointToLocalFrame(i,r,n,g);const M=t.radius;y.lowerBound.set(g.x-M,g.y-M,g.z-M),y.upperBound.set(g.x+M,g.y+M,g.z+M),e.getTrianglesInAABB(y,E);const T=ny,C=t.radius*t.radius;for(let D=0;D<E.length;D++)for(let F=0;F<3;F++)if(e.getVertex(e.indices[E[D]*3+F],T),T.vsub(g,x),x.lengthSquared()<=C){if(_.copy(T),ie.pointToWorldFrame(i,r,_,T),T.vsub(n,x),u)return!0;let O=this.createContactEquation(a,c,t,e,l,h);O.ni.copy(x),O.ni.normalize(),O.ri.copy(O.ni),O.ri.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.copy(T),O.rj.vsub(c.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}for(let D=0;D<E.length;D++)for(let F=0;F<3;F++){e.getVertex(e.indices[E[D]*3+F],d),e.getVertex(e.indices[E[D]*3+(F+1)%3],f),f.vsub(d,p),g.vsub(f,m);const O=m.dot(p);g.vsub(d,m);let N=m.dot(p);if(N>0&&O<0&&(g.vsub(d,m),v.copy(p),v.normalize(),N=m.dot(v),v.scale(N,m),m.vadd(d,m),m.distanceTo(g)<t.radius)){if(u)return!0;const W=this.createContactEquation(a,c,t,e,l,h);m.vsub(g,W.ni),W.ni.normalize(),W.ni.scale(t.radius,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),ie.pointToWorldFrame(i,r,m,m),m.vsub(c.position,W.rj),ie.vectorToWorldFrame(r,W.ni,W.ni),ie.vectorToWorldFrame(r,W.ri,W.ri),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}}const b=hy,w=dy,P=uy,U=ty;for(let D=0,F=E.length;D!==F;D++){e.getTriangleVertices(E[D],b,w,P),e.getNormal(E[D],U),g.vsub(b,m);let O=m.dot(U);if(U.scale(O,m),g.vsub(m,m),O=m.distanceTo(g),Re.pointInTriangle(m,b,w,P)&&O<t.radius){if(u)return!0;let N=this.createContactEquation(a,c,t,e,l,h);m.vsub(g,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),ie.pointToWorldFrame(i,r,m,m),m.vsub(c.position,N.rj),ie.vectorToWorldFrame(r,N.ni,N.ni),ie.vectorToWorldFrame(r,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}E.length=0}planeTrimesh(t,e,n,i,s,r,a,c,l,h,u){const d=new S,f=Kx;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,d);const v=new S;v.copy(d),ie.pointToWorldFrame(i,r,v,d);const g=Jx;if(d.vsub(n,g),f.dot(g)<=0){if(u)return!0;const y=this.createContactEquation(a,c,t,e,l,h);y.ni.copy(f);const _=Qx;f.scale(g.dot(f),_),d.vsub(_,_),y.ri.copy(_),y.ri.vsub(a.position,y.ri),y.rj.copy(d),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}}const pi=new S,$i=new S,Ki=new S,Yx=new S,jx=new S,Zx=new Se,$x=new Se,Kx=new S,Jx=new S,Qx=new S,ty=new S,ey=new S;new S;const ny=new S,iy=new S,sy=new S,oy=new S,ry=new S,ay=new S,cy=new S,ly=new S,hy=new S,dy=new S,uy=new S,fy=new en,py=[],Fo=new S,Kl=new S,my=new S,gy=new S,vy=new S;function xy(o,t,e){let n=null;const i=o.length;for(let s=0;s!==i;s++){const r=o[s],a=my;o[(s+1)%i].vsub(r,a);const c=gy;a.cross(t,c);const l=vy;e.vsub(r,l);const h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const zo=new S,yy=new S,_y=new S,wy=new S,My=[new S,new S,new S,new S,new S,new S],Sy=new S,by=new S,Ey=new S,Ty=new S,Ay=new S,Cy=new S,Ry=new S,Py=new S,Iy=new S,Ly=new S,Dy=new S,Ny=new S,By=new S,Uy=new S;new S;new S;const Fy=new S,zy=new S,Oy=new S,ky=new S,Gy=new S,Hy=new S,Vy=new S,Wy=new S,Xy=new S,qy=new S,Jl=new Se,Yy=new S;new S;const jy=new S,Ql=new S,Zy=new S,$y=new S,Ky=new S,Jy=[0],Qy=new S,t_=new S;class th{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let r=i.length-1;r>=s;r--)i[r+1]=i[r];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,r=i.length;let a=0;for(let c=0;c<s;c++){let l=!1;const h=n[c];for(;h>i[a];)a++;l=h===i[a],l||eh(t,h)}a=0;for(let c=0;c<r;c++){let l=!1;const h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||eh(e,h)}}}function eh(o,t){o.push((t&4294901760)>>16,t&65535)}const jr=(o,t)=>o<t?`${o}-${t}`:`${t}-${o}`;class e_{constructor(){this.data={keys:[]}}get(t,e){const n=jr(t,e);return this.data[n]}set(t,e,n){const i=jr(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=jr(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}let n_=class extends $h{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new zv,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new kx,this.constraints=[],this.narrowphase=new qx(this),this.collisionMatrix=new Fl,this.collisionMatrixPrevious=new Fl,this.bodyOverlapKeeper=new th,this.shapeOverlapKeeper=new th,this.contactmaterials=[],this.contactMaterialTable=new e_,this.defaultMaterial=new us("default"),this.defaultContactMaterial=new to(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof $s?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Re.ALL,n.from=t,n.to=e,n.callback=i,Zr.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Re.ANY,n.from=t,n.to=e,n.result=i,Zr.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Re.CLOSEST,n.from=t,n.to=e,n.result=i,Zr.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof mt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const r=i[s];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=Ie.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=Ie.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Ie.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const c=this.bodies[a];c.previousPosition.lerp(c.position,r,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,r,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=a_,i=c_,s=this.bodies.length,r=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=mt.DYNAMIC;let d=-1/0;const f=this.constraints,p=r_;c.length();const v=c.x,g=c.y,m=c.z;let y=0;for(l&&(d=Ie.now()),y=0;y!==s;y++){const D=r[y];if(D.type===u){const F=D.force,O=D.mass;F.x+=O*v,F.y+=O*g,F.z+=O*m}}for(let D=0,F=this.subsystems.length;D!==F;D++)this.subsystems[D].update();l&&(d=Ie.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Ie.now()-d);let _=f.length;for(y=0;y!==_;y++){const D=f[y];if(!D.collideConnected)for(let F=n.length-1;F>=0;F-=1)(D.bodyA===n[F]&&D.bodyB===i[F]||D.bodyB===n[F]&&D.bodyA===i[F])&&(n.splice(F,1),i.splice(F,1))}this.collisionMatrixTick(),l&&(d=Ie.now());const x=o_,E=e.length;for(y=0;y!==E;y++)x.push(e[y]);e.length=0;const M=this.frictionEquations.length;for(y=0;y!==M;y++)p.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,x,this.frictionEquations,p),l&&(h.narrowphase=Ie.now()-d),l&&(d=Ie.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);const T=e.length;for(let D=0;D!==T;D++){const F=e[D],O=F.bi,N=F.bj,j=F.si,W=F.sj;let K;if(O.material&&N.material?K=this.getContactMaterial(O.material,N.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,O.material&&N.material&&(O.material.friction>=0&&N.material.friction>=0&&O.material.friction*N.material.friction,O.material.restitution>=0&&N.material.restitution>=0&&(F.restitution=O.material.restitution*N.material.restitution)),a.addEquation(F),O.allowSleep&&O.type===mt.DYNAMIC&&O.sleepState===mt.SLEEPING&&N.sleepState===mt.AWAKE&&N.type!==mt.STATIC){const lt=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),ft=N.sleepSpeedLimit**2;lt>=ft*2&&(O.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===mt.DYNAMIC&&N.sleepState===mt.SLEEPING&&O.sleepState===mt.AWAKE&&O.type!==mt.STATIC){const lt=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),ft=O.sleepSpeedLimit**2;lt>=ft*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(O,N,!0),this.collisionMatrixPrevious.get(O,N)||(Ps.body=N,Ps.contact=F,O.dispatchEvent(Ps),Ps.body=O,N.dispatchEvent(Ps)),this.bodyOverlapKeeper.set(O.id,N.id),this.shapeOverlapKeeper.set(j.id,W.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Ie.now()-d,d=Ie.now()),y=0;y!==s;y++){const D=r[y];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(_=f.length,y=0;y!==_;y++){const D=f[y];D.update();for(let F=0,O=D.equations.length;F!==O;F++){const N=D.equations[F];a.addEquation(N)}}a.solve(t,this),l&&(h.solve=Ie.now()-d),a.removeAllEquations();const C=Math.pow;for(y=0;y!==s;y++){const D=r[y];if(D.type&u){const F=C(1-D.linearDamping,t),O=D.velocity;O.scale(F,O);const N=D.angularVelocity;if(N){const j=C(1-D.angularDamping,t);N.scale(j,N)}}}this.dispatchEvent(s_),l&&(d=Ie.now());const w=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(y=0;y!==s;y++)r[y].integrate(t,w,P);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Ie.now()-d),this.stepnumber+=1,this.dispatchEvent(i_);let U=!0;if(this.allowSleep)for(U=!1,y=0;y!==s;y++){const D=r[y];D.sleepTick(this.time),D.sleepState!==mt.SLEEPING&&(U=!0)}this.hasActiveBodies=U}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(zn,On),t){for(let s=0,r=zn.length;s<r;s+=2)Is.bodyA=this.getBodyById(zn[s]),Is.bodyB=this.getBodyById(zn[s+1]),this.dispatchEvent(Is);Is.bodyA=Is.bodyB=null}if(e){for(let s=0,r=On.length;s<r;s+=2)Ls.bodyA=this.getBodyById(On[s]),Ls.bodyB=this.getBodyById(On[s+1]),this.dispatchEvent(Ls);Ls.bodyA=Ls.bodyB=null}zn.length=On.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(zn,On),n){for(let s=0,r=zn.length;s<r;s+=2){const a=this.getShapeById(zn[s]),c=this.getShapeById(zn[s+1]);kn.shapeA=a,kn.shapeB=c,a&&(kn.bodyA=a.body),c&&(kn.bodyB=c.body),this.dispatchEvent(kn)}kn.bodyA=kn.bodyB=kn.shapeA=kn.shapeB=null}if(i){for(let s=0,r=On.length;s<r;s+=2){const a=this.getShapeById(On[s]),c=this.getShapeById(On[s+1]);Gn.shapeA=a,Gn.shapeB=c,a&&(Gn.bodyA=a.body),c&&(Gn.bodyB=c.body),this.dispatchEvent(Gn)}Gn.bodyA=Gn.bodyB=Gn.shapeA=Gn.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new en;const Zr=new Re,Ie=globalThis.performance||{};if(!Ie.now){let o=Date.now();Ie.timing&&Ie.timing.navigationStart&&(o=Ie.timing.navigationStart),Ie.now=()=>Date.now()-o}new S;const i_={type:"postStep"},s_={type:"preStep"},Ps={type:mt.COLLIDE_EVENT_NAME,body:null,contact:null},o_=[],r_=[],a_=[],c_=[],zn=[],On=[],Is={type:"beginContact",bodyA:null,bodyB:null},Ls={type:"endContact",bodyA:null,bodyB:null},kn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Gn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},l_=[{x:-25,z:-25},{x:25,z:-25},{x:25,z:-75},{x:-25,z:25}],Ke=[{x:-75,z:25},{x:-75,z:75}],od=[{x:75,z:25},{x:75,z:-25}],Ds={bakery:{id:"bakery",name:"Sweet Spot Bakery",mapColor:"#fb7185",mapIcon:"🧁",bayPos:{x:-4.5,z:-25},bayRadius:6.4,buildingPos:{x:-28,z:-25},colliderSize:{w:14,h:8,d:18},camPos:{x:4.5,y:4.4,z:-14.5},camLook:{x:-18.5,y:2.8,z:-25}},flower_shop:{id:"flower_shop",name:"Blossom Flower Shop",mapColor:"#f472b6",mapIcon:"💐",bayPos:{x:25,z:-4.5},bayRadius:6.4,buildingPos:{x:25,z:-28.5},colliderSize:{w:16,h:7,d:13},camPos:{x:36.5,y:4.4,z:2.5},camLook:{x:25,y:2.6,z:-21}},railway_station:{id:"railway_station",name:"Central Railway Station",mapColor:"#38bdf8",mapIcon:"🚂",bayPos:{x:25,z:-96.5},bayRadius:6.8,buildingPos:{x:25,z:-81},colliderSize:{w:22,h:8,d:12},camPos:{x:11.5,y:5.2,z:-104.5},camLook:{x:25,y:3.1,z:-84}},starlight_cafe:{id:"starlight_cafe",name:"Starlight Cafe",mapColor:"#facc15",mapIcon:"☕",bayPos:{x:-25,z:5.5},bayRadius:6.4,buildingPos:{x:-25,z:28},colliderSize:{w:16,h:7,d:12},camPos:{x:-36.5,y:4.4,z:-1.5},camLook:{x:-25,y:2.6,z:21}}};function mi(o,t,e,n,i="#ffffff"){const s=document.createElement("canvas");s.width=512,s.height=128;const r=s.getContext("2d");r&&(r.fillStyle=e,r.beginPath(),r.roundRect(10,10,492,108,22),r.fill(),r.lineWidth=7,r.strokeStyle=n,r.stroke(),r.textAlign="center",r.textBaseline="middle",r.fillStyle=i,r.font='900 44px "Trebuchet MS", system-ui, sans-serif',r.fillText(o,256,t?50:66),t&&(r.font='700 22px "Trebuchet MS", system-ui, sans-serif',r.fillStyle=n,r.fillText(t,256,92)));const a=new Js(s);return a.colorSpace=Be,a}function h_(o){const t=document.createElement("canvas");t.width=384,t.height=96;const e=t.getContext("2d");e&&(e.fillStyle="rgba(15, 23, 42, 0.88)",e.beginPath(),e.roundRect(10,12,364,72,36),e.fill(),e.lineWidth=5,e.strokeStyle="#fde047",e.stroke(),e.font='900 32px "Trebuchet MS", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fef9c3",e.fillText(o,192,49));const n=new Js(t);n.colorSpace=Be;const i=new oc(new sr({map:n,transparent:!0,depthWrite:!1}));return i.scale.set(5.4,1.35,1),i}function Oo({shirtColor:o,apronColor:t,hatType:e,hatColor:n}){const i=new jt,s=new ct({color:"#fbd3b6"}),r=new ct({color:o}),a=new ct({color:"#1e293b"}),c=t?new ct({color:t}):null,l=new B(new it(.18,.62,.18),a);l.position.set(-.13,.31,0);const h=new B(new it(.18,.62,.18),a);h.position.set(.13,.31,0);const u=new B(new it(.48,.64,.28),r);u.position.set(0,.94,0);const d=new B(new it(.34,.34,.34),s);d.position.set(0,1.46,0);const f=new B(new it(.15,.52,.15),r);f.position.set(-.33,.96,0);const p=new B(new it(.15,.52,.15),r);if(p.position.set(.33,.96,0),i.add(l,h,u,d,f,p),c){const g=new B(new it(.46,.52,.04),c);g.position.set(0,.8,.16),i.add(g)}const v=new ct({color:n||"#ffffff"});if(e==="chef"){const g=new B(new Ut(.18,.19,.12,10),v);g.position.set(0,1.68,0);const m=new B(new Ae(.22,10,8),v);m.scale.set(1,.72,1),m.position.set(0,1.82,0),i.add(g,m)}else if(e==="conductor"){const g=new B(new Ut(.2,.19,.14,10),v);g.position.set(0,1.68,0);const m=new B(new it(.3,.04,.18),new ct({color:"#0f172a"}));m.position.set(0,1.63,.16);const y=new B(new Ae(.04,6,6),new Dt({color:"#fde047"}));y.position.set(0,1.71,.19),i.add(g,m,y)}else if(e==="sunhat"){const g=new B(new Ut(.34,.34,.04,12),v);g.position.set(0,1.65,0);const m=new B(new Ut(.17,.19,.15,10),v);m.position.set(0,1.74,0),i.add(g,m)}else{const g=new B(new it(.36,.12,.36),v);g.position.set(0,1.66,0),i.add(g)}return{group:i,rightArm:p}}class d_{constructor(t,e,n,i){this.scene=t,this.physicsWorld=e,this.worldMaterial=n,this.buildingBoxes=i,this.elapsed=0,this.entries={},this.activeLandmarkId=null,this.steamPuffs=[],this.fairyMats=[],this.windowEmissiveMats=[],this._buildBakery(),this._buildFlowerShop(),this._buildRailwayStation(),this._buildStarlightCafe(),this._buildRailwayAndTrain(),this._buildBoostGates(),this._buildRoadGpsTrail(),this._buildBlossomForest(),this._buildCarnivalCorner(),this._buildFountainPark(),this._buildSunsetWaterfront(),this._buildDaytimeBirds()}_registerCollider({x:t,z:e},{w:n,h:i,d:s}){const r=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});r.addShape(new Qe(new S(n/2,i/2,s/2))),r.position.set(t,i/2,e),this.physicsWorld.addBody(r),this.buildingBoxes.push({minX:t-n/2-.5,maxX:t+n/2+.5,minZ:e-s/2-.5,maxZ:e+s/2+.5})}_createParkingBay(t,e){const n=new jt;n.position.set(t.bayPos.x,.05,t.bayPos.z);const i=new Dt({color:"#fde047",transparent:!0,opacity:.22,side:fe,depthWrite:!1}),s=new B(new pn(t.bayRadius*.72,28),i);s.rotation.x=-Math.PI/2,n.add(s);const r=new Dt({color:"#fde047",transparent:!0,opacity:.85,side:fe,depthWrite:!1}),a=new B(new Ai(t.bayRadius*.72,t.bayRadius*.86,32),r);a.rotation.x=-Math.PI/2,a.position.y=.01,n.add(a);const c=new Dt({color:t.mapColor,transparent:!0,opacity:.24,side:fe,depthWrite:!1,blending:yn}),l=new B(new Ut(1.1,2.2,34,14,1,!0),c);l.position.y=17,n.add(l);const h=h_(e);return h.position.set(0,3.6,0),n.add(h),n.visible=!1,this.scene.add(n),{group:n,fillMat:i,ringMat:r,ring:a,beam:l,label:h}}_buildAwning(t,e,n,i){const s=new jt,r=8,a=t/r,c=new it(a+.02,.16,e),l=new ct({color:n}),h=new ct({color:i});for(let u=0;u<r;u++){const d=new B(c,u%2===0?l:h);d.position.x=-t/2+a*(u+.5),s.add(d)}return s.rotation.x=.26,s}_buildBakery(){const t=Ds.bakery;this._registerCollider(t.buildingPos,t.colliderSize);const e=new jt;e.position.set(t.buildingPos.x,.16,t.buildingPos.z),e.rotation.y=Math.PI/2;const n=new ct({color:"#fff1f2"}),i=new ct({color:"#ec4899"}),s=new ct({color:"#be185d"}),r=new Qt({color:"#fef3c7",emissive:"#fbbf24",emissiveIntensity:.45,roughness:.3});this.windowEmissiveMats.push(r);const a=new B(new it(17.5,6.4,13.5),n);a.position.y=3.2,a.castShadow=!0,a.receiveShadow=!0,e.add(a);const c=new B(new it(18.2,.65,14.2),i);c.position.y=6.5,e.add(c);const l=new B(new it(17,.9,13),s);l.position.y=7.2,e.add(l);const h=new B(new Ut(1.15,.85,1.3,12),new ct({color:"#d97706"}));h.position.set(0,8.2,1.5);const u=new B(new Ae(1.3,12,10),new ct({color:"#f472b6"}));u.scale.set(1,.72,1),u.position.set(0,9.1,1.5);const d=new B(new Ae(.32,8,8),new Dt({color:"#ef4444"}));d.position.set(0,9.95,1.5),e.add(h,u,d);const f=new B(new it(1.2,2.2,1.2),new ct({color:"#9d174d"}));f.position.set(-5.6,8.1,-2.5),e.add(f);for(let E=0;E<4;E++){const M=new B(new mn(.45,0),new Dt({color:"#ffffff",transparent:!0,opacity:.65}));e.add(M),this.steamPuffs.push({mesh:M,base:new I(-5.6,9.5,-2.5),phase:E*.25})}for(const E of[-4.7,4.7]){const M=new B(new it(4.8,2.7,.2),r);M.position.set(E,2.3,6.8),e.add(M);const T=new B(new it(4.9,.18,.7),i);T.position.set(E,1.15,7),e.add(T)}const p=new B(new it(2.3,3.2,.25),new ct({color:"#831843"}));p.position.set(0,1.6,6.8),e.add(p);const v=this._buildAwning(15.2,2.8,"#ec4899","#fff7ed");v.position.set(0,4.15,8),e.add(v);const g=mi("BAKERY","SWEET SPOT · FRESH PASTRIES","#9d174d","#fde047"),m=new B(new Me(10.6,2.65),new Dt({map:g}));m.position.set(0,5.55,7.12),e.add(m);const y=new B(new it(17.5,.12,4.8),new ct({color:"#fbcfe8"}));y.position.set(0,.06,9.2),y.receiveShadow=!0,e.add(y);const _=Oo({shirtColor:"#f472b6",apronColor:"#ffffff",hatType:"chef",hatColor:"#ffffff"});_.group.position.set(0,0,9.3),e.add(_.group),this.scene.add(e);const x=this._createParkingBay(t,"🧁 SWEET SPOT BAKERY");this.entries.bakery={spec:t,group:e,bay:x,npc:_}}_buildFlowerShop(){const t=Ds.flower_shop;this._registerCollider(t.buildingPos,t.colliderSize);const e=new jt;e.position.set(t.buildingPos.x,.16,t.buildingPos.z);const n=new ct({color:"#ecfdf5"});new ct({color:"#10b981"});const i=new ct({color:"#047857"}),s=new Qt({color:"#fef9c3",emissive:"#f472b6",emissiveIntensity:.35,roughness:.3});this.windowEmissiveMats.push(s);const r=new B(new it(15.5,5.8,12.2),n);r.position.y=2.9,r.castShadow=!0,e.add(r);const a=new B(new it(16.4,.75,13),i);a.position.y=6,e.add(a);const c=new B(new Ut(3.2,3.8,1.8,10),new Qt({color:"#a7f3d0",emissive:"#34d399",emissiveIntensity:.18,transparent:!0,opacity:.72}));c.position.set(0,7.25,0),e.add(c);const l=this._buildAwning(13.6,2.5,"#10b981","#fef9c3");l.position.set(0,3.8,7.2),e.add(l);for(const g of[-4.2,4.2]){const m=new B(new it(4.2,2.5,.2),s);m.position.set(g,2.1,6.15),e.add(m)}const h=["#f472b6","#facc15","#fb7185","#c084fc","#38bdf8"],u=new ct({color:"#92400e"});for(let g=0;g<6;g++){const m=g<3?-5.8+g*1.45:2.9+(g-3)*1.45,y=new B(new Ut(.42,.34,.65,8),u);y.position.set(m,.38,7.8);const _=new B(new mn(.48,0),new ct({color:h[g%h.length]}));_.position.set(m,.95,7.8),e.add(y,_)}const d=mi("FLOWERS","BLOSSOM SHOP · BOUQUETS","#065f46","#fbcfe8"),f=new B(new Me(10,2.5),new Dt({map:d}));f.position.set(0,5.1,6.45),e.add(f);const p=Oo({shirtColor:"#34d399",apronColor:"#fef9c3",hatType:"sunhat",hatColor:"#fde68a"});p.group.position.set(0,0,8.8),e.add(p.group),this.scene.add(e);const v=this._createParkingBay(t,"💐 BLOSSOM FLOWERS");this.entries.flower_shop={spec:t,group:e,bay:v,npc:p}}_buildRailwayStation(){const t=Ds.railway_station;this._registerCollider(t.buildingPos,t.colliderSize);const e=new jt;e.position.set(t.buildingPos.x,.16,t.buildingPos.z),e.rotation.y=Math.PI;const n=new ct({color:"#e0f2fe"}),i=new ct({color:"#0369a1"}),s=new ct({color:"#1e3a8a"}),r=new Qt({color:"#fef08a",emissive:"#f59e0b",emissiveIntensity:.45});this.windowEmissiveMats.push(r);const a=new B(new it(21.5,6.2,11.4),n);a.position.y=3.1,a.castShadow=!0,e.add(a);const c=new B(new it(22.6,.9,13.5),s);c.position.set(0,6.45,.7),e.add(c);const l=new B(new it(4.2,12,4.2),i);l.position.set(0,6,1.8),e.add(l);const h=new B(new Te(3.2,3.2,4),s);h.rotation.y=Math.PI/4,h.position.set(0,13.5,1.8),e.add(h);const u=new B(new pn(1.18,20),new Dt({color:"#fef9c3"}));u.position.set(0,10.2,3.96);const d=new B(new it(.12,.78,.05),new Dt({color:"#0f172a"}));d.position.set(0,10.48,4);const f=new B(new it(.65,.12,.05),new Dt({color:"#db2777"}));f.position.set(.24,10.2,4),e.add(u,d,f);const p=new B(new it(22.5,.2,4.6),new ct({color:"#cbd5e1"}));p.position.set(0,.1,7.6),e.add(p);for(const _ of[-7,7]){const x=new B(new it(5.2,2.7,.2),r);x.position.set(_,2.3,5.75),e.add(x)}const v=mi("CENTRAL STATION","PLATFORM 1 · PRACHI EXPRESS","#1e3a8a","#fde047"),g=new B(new Me(13,3.2),new Dt({map:v}));g.position.set(0,5.15,6.9),e.add(g);const m=Oo({shirtColor:"#2563eb",apronColor:null,hatType:"conductor",hatColor:"#1e3a8a"});m.group.position.set(0,0,9.2),e.add(m.group),this.scene.add(e);const y=this._createParkingBay(t,"🚂 CENTRAL STATION");this.entries.railway_station={spec:t,group:e,bay:y,npc:m}}_buildStarlightCafe(){const t=Ds.starlight_cafe;this._registerCollider(t.buildingPos,t.colliderSize);const e=new jt;e.position.set(t.buildingPos.x,.16,t.buildingPos.z),e.rotation.y=Math.PI;const n=new ct({color:"#3b0764"}),i=new ct({color:"#f59e0b"}),s=new ct({color:"#1e1b4b"}),r=new Qt({color:"#fef3c7",emissive:"#fbbf24",emissiveIntensity:.55});this.windowEmissiveMats.push(r);const a=new B(new it(15.5,5.8,11.4),n);a.position.y=2.9,a.castShadow=!0,e.add(a);const c=new B(new it(16.2,.75,12.2),s);c.position.y=6,e.add(c);const l=new B(new Ut(1.05,.85,1.8,12),new Qt({color:"#fffbeb",emissive:"#fde68a",emissiveIntensity:.35}));l.position.set(0,7.3,1.8);const h=new B(new Ut(1,.94,.58,12),new ct({color:"#f59e0b"}));h.position.set(0,7.25,1.8),e.add(l,h);for(const x of[-4.2,4.2]){const E=new B(new it(4.4,2.5,.2),r);E.position.set(x,2.15,5.75),e.add(E)}const u=this._buildAwning(13.6,2.6,"#7c3aed","#fde047");u.position.set(0,3.85,6.9),e.add(u);const d=new B(new it(15.8,.12,5.6),new ct({color:"#451a03"}));d.position.set(0,.06,8.6),e.add(d);const f=new Ut(.14,.14,4.4,6),p=new Ae(.18,6,6),v=new Dt({color:"#fef08a"});this.fairyMats.push(v);for(const x of[-6.8,6.8]){const E=new B(f,i);E.position.set(x,2.2,10.6),e.add(E)}for(let x=0;x<=8;x++){const E=x/8,M=we.lerp(-6.8,6.8,E),T=4.25-Math.sin(E*Math.PI)*.65,C=new B(p,v);C.position.set(M,T,10.6),e.add(C)}const g=mi("STARLIGHT CAFE","WARM NIGHTS · SWEET NOTES","#2e1065","#fde047"),m=new B(new Me(10.6,2.65),new Dt({map:g}));m.position.set(0,5.15,6.08),e.add(m);const y=Oo({shirtColor:"#f59e0b",apronColor:"#312e81",hatType:"cap",hatColor:"#7c3aed"});y.group.position.set(0,0,10.8),e.add(y.group),this.scene.add(e);const _=this._createParkingBay(t,"☕ STARLIGHT CAFE");this.entries.starlight_cafe={spec:t,group:e,bay:_,npc:y}}_buildRailwayAndTrain(){const n=new Qt({color:"#94a3b8",metalness:.7,roughness:.35}),i=new it(228,.22,.18);for(const E of[-1.25,1.25]){const M=new B(i,n);M.position.set(0,.26,-111+E),this.scene.add(M)}const s=new it(.42,.12,3.6),r=new ct({color:"#78350f"}),a=92,c=new ne(s,r,a),l=new se;for(let E=0;E<a;E++)l.position.set(-112+E/(a-1)*224,.19,-111),l.updateMatrix(),c.setMatrixAt(E,l.matrix);c.instanceMatrix.needsUpdate=!0,this.scene.add(c),this.trainGroup=new jt;const h=new ct({color:"#db2777"}),u=new ct({color:"#fde047"}),d=new ct({color:"#0f172a"}),f=new Dt({color:"#fef9c3"}),p=new B(new it(5.6,2.3,2.7),h);p.position.set(0,1.55,0);const v=new B(new it(2.6,1.4,2.8),h);v.position.set(-1.5,3.1,0);const g=new B(new Ut(.32,.42,1.3,8),u);g.position.set(1.9,3.2,0);const m=new B(new pn(.38,10),f);m.rotation.y=Math.PI/2,m.position.set(2.82,1.9,0),this.trainGroup.add(p,v,g,m),["#38bdf8","#a855f7","#fbbf24"].forEach((E,M)=>{const T=-6.8-M*6.4,C=new B(new it(5.4,2.5,2.65),new ct({color:E}));C.position.set(T,1.65,0);const b=new B(new it(5.45,.28,2.7),u);b.position.set(T,2.82,0),this.trainGroup.add(C,b);for(let P=-1.6;P<=1.6;P+=1.6){const U=new B(new it(.95,.72,2.72),f);U.position.set(T+P,1.95,0),this.trainGroup.add(U)}const w=new Ut(.38,.38,2.9,8);w.rotateX(Math.PI/2);for(const P of[-1.7,1.7]){const U=new B(w,d);U.position.set(T+P,.55,0),this.trainGroup.add(U)}}),this.trainSmoke=[];const _=new mn(.42,0),x=new Dt({color:"#f8fafc",transparent:!0,opacity:.72});for(let E=0;E<4;E++){const M=new B(_,x);this.trainGroup.add(M),this.trainSmoke.push({mesh:M,phase:E*.25})}this.trainX=-40,this.trainGroup.position.set(this.trainX,.14,-111),this.scene.add(this.trainGroup)}_buildBoostGates(){this.boostGates=[];const t=[{x:0,z:-10,rotY:0},{x:0,z:-75,rotY:0},{x:50,z:-25,rotY:0},{x:0,z:25,rotY:0}],e=new ct({color:"#ec4899"}),n=new Qt({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.65}),i=new Dt({color:"#f472b6",transparent:!0,opacity:.16,side:fe,depthWrite:!1,blending:yn});for(const s of t){const r=new jt;r.position.set(s.x,0,s.z),r.rotation.y=s.rotY;for(const l of[-4.8,4.8]){const h=new B(new Ut(.18,.22,5.8,8),e);h.position.set(l,2.9,0),r.add(h)}const a=new B(new it(10.2,.55,.55),n);a.position.set(0,5.8,0);const c=new B(new Me(9.2,5.2),i);c.position.set(0,2.8,0),r.add(a,c),this.scene.add(r),this.boostGates.push({pos:new I(s.x,0,s.z),cooldown:0})}}_buildForestArch(t,e,n,i){const s=new jt;s.position.set(t,.18,e),s.rotation.y=Math.PI/2;const r=new ct({color:"#78350f"}),a=new ct({color:"#f472b6"}),c=new Ut(.28,.36,5.4,7);for(const f of[-5.5,5.5]){const p=new B(c,r);p.position.set(f,2.7,0),s.add(p);const v=new B(new mn(.75,0),a);v.position.set(f,5.4,0),s.add(v)}const l=new B(new it(12.2,.55,.55),r);l.position.set(0,5.2,0),s.add(l);const h=mi(n,i,"#14532d","#fbcfe8","#fef9c3"),u=new Dt({map:h,side:fe}),d=new B(new Me(7.2,1.8),u);d.position.set(0,5.95,.3),s.add(d);for(const f of[-5.5,5.5]){const p=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});p.addShape(new tr(.32,.32,5.2,6)),p.position.set(t,2.6,e+f),this.physicsWorld.addBody(p)}this.scene.add(s)}_buildBlossomForest(){this.fireflies=[],this.fireflyMat=null,this.pondMat=null;let t=2026;const e=()=>(t=(t*1664525+1013904223)%4294967296,t/4294967296),n=new ct({color:"#2d6a4f"}),i=new ct({color:"#347a57"}),s=new it(36.2,.04,36.2);Ke.forEach((z,J)=>{const Q=new B(s,J===0?n:i);Q.position.set(z.x,.19,z.z),Q.receiveShadow=!0,this.scene.add(Q)});const r=[{x:-57,z:25},{x:-64,z:25.5},{x:-70,z:28},{x:-73.5,z:33.5},{x:-74.5,z:40},{x:-74.5,z:60},{x:-73.5,z:66.5},{x:-70,z:72},{x:-64,z:74.5},{x:-57,z:75}],a=(z,J)=>{let Q=1/0;for(const ot of r){const Lt=Math.hypot(z-ot.x,J-ot.z);Lt<Q&&(Q=Lt)}return Q},c=new pn(3.55,16);c.rotateX(-Math.PI/2);const l=new ct({color:"#d4b483"}),h=new pn(4.15,16);h.rotateX(-Math.PI/2);const u=new ct({color:"#528258"}),d=new ne(c,l,40),f=new ne(h,u,40),p=new se;let v=0;const g=(z,J,Q)=>{for(let ot=0;ot<=Q&&!(v>=40);ot++){const Lt=ot/Q,rt=we.lerp(z.x,J.x,Lt),Mt=we.lerp(z.z,J.z,Lt);p.position.set(rt,.214,Mt),p.rotation.set(0,0,0),p.scale.set(1,1,1),p.updateMatrix(),f.setMatrixAt(v,p.matrix),p.position.set(rt,.222,Mt),p.updateMatrix(),d.setMatrixAt(v,p.matrix),v++}};for(let z=0;z<4;z++)g(r[z],r[z+1],3);for(let z=5;z<9;z++)g(r[z],r[z+1],3);d.count=v,f.count=v,d.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,this.scene.add(f,d),this._buildForestArch(-57.6,25,"BLOSSOM FOREST","PEACEFUL GROVE · EXPLORE"),this._buildForestArch(-57.6,75,"FLOWER GLADE","HIDDEN MEADOW · FIREFLIES");const m={x:-83,z:16.5},y=new B(new pn(6.7,24),new ct({color:"#94a3b8"}));y.rotation.x=-Math.PI/2,y.position.set(m.x,.216,m.z),this.pondMat=new Qt({color:"#38bdf8",emissive:"#0ea5e9",emissiveIntensity:.22,roughness:.18,metalness:.25});const _=new B(new pn(5.9,24),this.pondMat);_.rotation.x=-Math.PI/2,_.position.set(m.x,.228,m.z),this.scene.add(y,_);const x=new ct({color:"#22c55e"}),E=new ct({color:"#f9a8d4"});[[-1.8,-1.2],[1.9,-1.6],[.4,2.2],[-2.4,1.5]].forEach(([z,J])=>{const Q=new B(new pn(.68,12),x);Q.rotation.x=-Math.PI/2,Q.position.set(m.x+z,.245,m.z+J);const ot=new B(new mn(.24,0),E);ot.position.set(m.x+z,.34,m.z+J),this.scene.add(Q,ot)});const T={x:-82.5,z:79.5},C=new jt;C.position.set(T.x,.21,T.z);const b=new ct({color:"#92400e"}),w=new B(new Ut(4.3,4.5,.14,12),new ct({color:"#b45309"}));w.position.y=.07,C.add(w);for(let z=0;z<4;z++){const J=z/4*Math.PI*2+Math.PI/4,Q=Math.cos(J)*3.1,ot=Math.sin(J)*3.1,Lt=new B(new Ut(.16,.18,3.6,6),b);Lt.position.set(Q,1.8,ot),C.add(Lt)}const P=new B(new Zs(3.2,.22,6,12),b);P.rotation.x=Math.PI/2,P.position.y=3.55,C.add(P);const U=new Dt({color:"#fef08a"});this.fairyMats.push(U);const D=new Ae(.16,6,6);for(let z=0;z<10;z++){const J=z/10*Math.PI*2,Q=new B(D,U);Q.position.set(Math.cos(J)*3.15,3.35-z%2*.2,Math.sin(J)*3.15),C.add(Q)}for(const z of[-1.4,1.4]){const J=new B(new it(2.4,.18,.62),b);J.position.set(0,.56,z),C.add(J)}this.scene.add(C);const F=[],O=(z,J)=>{if(a(z,J)<5.6||Math.hypot(z-m.x,J-m.z)<8.1||Math.hypot(z-T.x,J-T.z)<7.2||z>-63&&(Math.abs(J-25)<7.5||Math.abs(J-75)<7.5))return!1;for(const Q of F)if(Math.hypot(z-Q.x,J-Q.z)<3.4)return!1;return!0},N=["#22c55e","#16a34a","#10b981","#4ade80","#f472b6","#f9a8d4"];for(const z of Ke){let J=0,Q=0;for(;Q<34&&J<280;){J++;const ot=z.x+(e()-.5)*31.6,Lt=z.z+(e()-.5)*31.6;if(!O(ot,Lt))continue;const rt=e()<.34,Mt=rt?N[4+Math.floor(e()*2)]:N[Math.floor(e()*4)];F.push({x:ot,z:Lt,scale:.85+e()*.58,isBlossom:rt,color:Mt}),Q++}}const j=new Ut(.24,.36,2.3,6),W=new ct({color:"#6b3a1e"}),K=new ne(j,W,F.length),lt=new Te(1.75,2.9,7),ft=new Te(1.22,2.35,7),at=new ct({color:"#ffffff"}),Ht=new ne(lt,at,F.length),$=new ne(ft,at,F.length),st=new Et;F.forEach((z,J)=>{p.position.set(z.x,1.15*z.scale+.2,z.z),p.rotation.set(0,e()*Math.PI*2,0),p.scale.set(z.scale,z.scale,z.scale),p.updateMatrix(),K.setMatrixAt(J,p.matrix),st.set(z.color),p.position.set(z.x,3.05*z.scale+.2,z.z),z.isBlossom&&p.scale.set(z.scale*1.18,z.scale*.78,z.scale*1.18),p.updateMatrix(),Ht.setMatrixAt(J,p.matrix),Ht.setColorAt(J,st),p.position.set(z.x,4.45*z.scale+.2,z.z),p.scale.set(z.scale*(z.isBlossom?.96:1),z.scale*(z.isBlossom?.78:1),z.scale*(z.isBlossom?.96:1)),p.updateMatrix(),$.setMatrixAt(J,p.matrix),$.setColorAt(J,st)}),K.instanceMatrix.needsUpdate=!0,Ht.instanceMatrix.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0,Ht.instanceColor&&(Ht.instanceColor.needsUpdate=!0),$.instanceColor&&($.instanceColor.needsUpdate=!0),this.scene.add(K,Ht,$);const St=220,dt=new Ut(.04,.05,.42,4),Bt=new ct({color:"#15803d"}),xt=new mn(.22,0),ut=new ct({color:"#ffffff"}),Ot=new ne(dt,Bt,St),Ft=new ne(xt,ut,St),ae=["#f472b6","#fde047","#c084fc","#f8fafc","#fb7185","#7dd3fc"];let k=0,He=0;for(;k<St&&He<900;){He++;const z=Ke[k%Ke.length],J=z.x+(e()-.5)*33.4,Q=z.z+(e()-.5)*33.4;if(a(J,Q)<3.6||Math.hypot(J-m.x,Q-m.z)<6.6||Math.hypot(J-T.x,Q-T.z)<4.8)continue;const ot=.8+e()*.7;p.position.set(J,.4+.02*ot,Q),p.rotation.set(0,e()*Math.PI,0),p.scale.set(ot,ot,ot),p.updateMatrix(),Ot.setMatrixAt(k,p.matrix),p.position.set(J,.62+.08*ot,Q),p.scale.set(ot*1.15,ot*.72,ot*1.15),p.updateMatrix(),Ft.setMatrixAt(k,p.matrix),Ft.setColorAt(k,st.set(ae[Math.floor(e()*ae.length)])),k++}Ot.count=k,Ft.count=k,Ot.instanceMatrix.needsUpdate=!0,Ft.instanceMatrix.needsUpdate=!0,Ft.instanceColor&&(Ft.instanceColor.needsUpdate=!0),this.scene.add(Ot,Ft);const Zt=new mn(.65,0),$t=new ct({color:"#64748b"}),Nt=new ne(Zt,$t,26);for(let z=0;z<26;z++){let J,Q;if(z<12){const Lt=z/12*Math.PI*2;J=m.x+Math.cos(Lt)*6.55,Q=m.z+Math.sin(Lt)*6.55}else{const Lt=Ke[z%Ke.length];J=Lt.x+(z%2===0?-15.5:15.5)*(.75+e()*.25),Q=Lt.z+(e()-.5)*30,a(J,Q)<4.5&&(J=Lt.x-15.5)}const ot=.65+e()*.7;p.position.set(J,.34*ot,Q),p.rotation.set(e(),e(),e()),p.scale.set(ot*1.2,ot*.72,ot),p.updateMatrix(),Nt.setMatrixAt(z,p.matrix)}Nt.instanceMatrix.needsUpdate=!0,this.scene.add(Nt);const de=72,It=new Float32Array(de*3);for(let z=0;z<de;z++){const J=Ke[z%Ke.length],Q=J.x+(e()-.5)*32,ot=1+e()*3.8,Lt=J.z+(e()-.5)*32;It[z*3]=Q,It[z*3+1]=ot,It[z*3+2]=Lt,this.fireflies.push({baseX:Q,baseY:ot,baseZ:Lt,phase:e()*Math.PI*2})}const L=new Pe;L.setAttribute("position",new Ge(It,3)),this.fireflyGeo=L,this.fireflyMat=new Ws({color:"#fef08a",size:.75,transparent:!0,opacity:.18,depthWrite:!1,blending:yn}),this.scene.add(new Qo(L,this.fireflyMat)),this.sakuraPetals=[],this.sakuraDummy=new se;const A=56,X=new js(.16,0),tt=new Dt({color:"#ffffff",transparent:!0,opacity:.88});this.sakuraInst=new ne(X,tt,A),this.sakuraInst.instanceMatrix.setUsage(Hs),this.sakuraInst.frustumCulled=!1;const nt=["#f9a8d4","#fbcfe8","#ffffff","#f472b6"];for(let z=0;z<A;z++){const J=Ke[z%Ke.length];this.sakuraPetals.push({x:J.x+(e()-.5)*33,y:.6+e()*10.5,z:J.z+(e()-.5)*33,vy:.85+e()*.75,phase:e()*Math.PI*2,spin:(e()-.5)*3,blockX:J.x,blockZ:J.z}),this.sakuraInst.setColorAt(z,st.set(nt[z%nt.length]))}this.sakuraInst.instanceColor&&(this.sakuraInst.instanceColor.needsUpdate=!0),this.scene.add(this.sakuraInst)}_buildCarnivalCorner(){const n=new ct({color:"#3b0764"}),i=new B(new it(36.2,.04,36.2),n);i.position.set(75,.19,25),i.receiveShadow=!0,this.scene.add(i);const s=new B(new Ai(10.5,11.4,32),new Dt({color:"#fde047",transparent:!0,opacity:.65,side:fe,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(75,.22,25),this.scene.add(s);const r=new jt;r.position.set(76,.2,25),r.rotation.y=Math.PI/2;const a=new ct({color:"#e2e8f0"}),c=new Qt({color:"#f472b6",emissive:"#ec4899",emissiveIntensity:.38}),l=new Dt({color:"#fef08a"});this.fairyMats.push(l);const h=14,u=10.2;for(const w of[-1.85,1.85])for(const P of[-.34,.34]){const U=new B(new it(.55,16,.55),a);U.position.set(Math.sin(P)*4.4,7.6,w),U.rotation.z=P,r.add(U)}const d=new B(new it(11.5,.55,5.2),new ct({color:"#1e1b4b"}));d.position.set(0,.28,0),r.add(d),this.ferrisRotor=new jt,this.ferrisRotor.position.set(0,h,0);for(const w of[-1.15,1.15]){const P=new B(new Zs(u,.22,6,28),c);P.position.z=w,this.ferrisRotor.add(P)}const f=["#f472b6","#38bdf8","#fde047","#a855f7","#34d399"],p=new it(.18,u*2,.18),v=new it(1.85,1.5,1.65),g=new Te(1.35,.72,4),m=new Ae(.24,6,6);this.ferrisGondolas=[];const y=10;for(let w=0;w<y;w++){const P=w/y*Math.PI*2;if(w<y/2){const lt=new B(p,a);lt.rotation.z=P,this.ferrisRotor.add(lt)}const U=Math.cos(P)*u,D=Math.sin(P)*u,F=new B(m,l);F.position.set(U,D,1.38),this.ferrisRotor.add(F);const O=new B(m,l);O.position.set(U,D,-1.38),this.ferrisRotor.add(O);const N=new jt;N.position.set(U,D,0);const j=new ct({color:f[w%f.length]}),W=new B(v,j);W.position.y=-.85;const K=new B(g,l);K.rotation.y=Math.PI/4,K.position.y=.25,N.add(W,K),this.ferrisRotor.add(N),this.ferrisGondolas.push(N)}const _=new B(new Ut(1.1,1.1,4.4,12),l);_.rotation.x=Math.PI/2,this.ferrisRotor.add(_),r.add(this.ferrisRotor),this.scene.add(r),this._registerCollider({x:76,z:25},{w:5.2,h:4,d:11.2});const x=new jt;x.position.set(75+9.5,.2,25-10.5);const E=new B(new Ut(3.4,3.6,3,10),new ct({color:"#fff1f2"}));E.position.y=1.5;const M=new B(new Te(4.1,2.8,10),new ct({color:"#ec4899"}));M.position.y=4.3;const T=new B(new Ae(.35,6,6),l);T.position.y=5.85,x.add(E,M,T),this.scene.add(x),this._registerCollider({x:75+9.5,z:25-10.5},{w:6.4,h:4,d:6.4});const C=mi("CARNIVAL","FERRIS WHEEL · NIGHT LIGHTS","#581c87","#fde047"),b=new B(new Me(7.2,1.8),new Dt({map:C,side:fe}));b.rotation.y=-Math.PI/2,b.position.set(75-17.2,4.4,25),this.scene.add(b);for(const w of[-3.4,3.4]){const P=new B(new Ut(.14,.16,4.6,6),a);P.position.set(75-17.2,2.3,25+w),this.scene.add(P)}}_buildFountainPark(){const n=new B(new it(36.2,.04,36.2),new ct({color:"#2f855a"}));n.position.set(75,.19,-25),n.receiveShadow=!0,this.scene.add(n);const i=new ct({color:"#cbd5e1"}),s=new B(new it(36,.04,5.2),i);s.position.set(75,.212,-25);const r=new B(new it(5.2,.04,36),i);r.position.set(75,.212,-25),this.scene.add(s,r);const a=new jt;a.position.set(75,.22,-25);const c=new ct({color:"#e2e8f0"}),l=new Qt({color:"#38bdf8",emissive:"#0ea5e9",emissiveIntensity:.28,roughness:.15,metalness:.3});this.fountainWaterMat=l;const h=new B(new Ut(4.1,4.4,.9,16),c);h.position.y=.45;const u=new B(new pn(3.65,16),l);u.rotation.x=-Math.PI/2,u.position.y=.92;const d=new B(new Ut(.62,.85,2.2,10),c);d.position.y=1.6;const f=new B(new Ut(1.7,.9,.55,12),c);f.position.y=2.65;const p=new B(new Te(.32,.9,8),c);p.position.y=3.2,a.add(h,u,d,f,p),this.scene.add(a);const v=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});v.addShape(new tr(4.15,4.15,2.2,10)),v.position.set(75,1.1,-25),this.physicsWorld.addBody(v),this.buildingBoxes.push({minX:75-4.4,maxX:75+4.4,minZ:-25-4.4,maxZ:-25+4.4}),this.fountainDrops=[];const g=28,m=new Float32Array(g*3);for(let b=0;b<g;b++){const w=b/g*Math.PI*2;this.fountainDrops.push({cx:75,cz:-25,angle:w,phase:b/g*1,radius:.4+b%3*.45}),m[b*3]=75,m[b*3+1]=3.5,m[b*3+2]=-25}const y=new Pe;y.setAttribute("position",new Ge(m,3)),this.fountainDropGeo=y;const _=new Ws({color:"#bae6fd",size:.42,transparent:!0,opacity:.85,depthWrite:!1});this.scene.add(new Qo(y,_));const x=new ct({color:"#92400e"}),E=new ct({color:"#34d399"}),M=new ct({color:"#78350f"}),T=["#f472b6","#fde047","#c084fc","#fb7185"].map(b=>new ct({color:b}));[[-10.5,-10.5],[10.5,-10.5],[-10.5,10.5],[10.5,10.5]].forEach(([b,w],P)=>{const U=new B(new Ut(.24,.34,2.2,6),M);U.position.set(75+b,1.3,-25+w);const D=new B(new Te(1.85,3.6,7),E);D.position.set(75+b,3.8,-25+w);const F=new B(new it(2.6,.45,.72),x);F.position.set(75+b*.62,.45,-25+w*.62),F.rotation.y=b*w>0?Math.PI/4:-Math.PI/4;const O=new B(new Ut(1.6,1.7,.25,8),T[P]);O.position.set(75+b,.32,-25+w),this.scene.add(U,D,F,O)})}_buildSunsetWaterfront(){const t=new B(new Me(420,26),new ct({color:"#f3d59b"}));t.rotation.x=-Math.PI/2,t.position.set(0,.05,126),this.scene.add(t),this.oceanMat=new Qt({color:"#0ea5e9",emissive:"#0284c7",emissiveIntensity:.22,roughness:.22,metalness:.28});const e=new B(new Me(420,120),this.oceanMat);e.rotation.x=-Math.PI/2,e.position.set(0,.02,195),this.scene.add(e),this.foamMesh=new B(new Me(420,2.2),new Dt({color:"#e0f2fe",transparent:!0,opacity:.68,depthWrite:!1})),this.foamMesh.rotation.x=-Math.PI/2,this.foamMesh.position.set(0,.08,136),this.scene.add(this.foamMesh);const n=new ct({color:"#92400e"}),i=new B(new it(8.5,.35,32),n);i.position.set(0,.6,133),this.scene.add(i);const s=new Dt({color:"#fde68a"});this.fairyMats.push(s);const r=new Ut(.16,.18,2.8,6),a=new Ae(.19,6,6);for(let v=119;v<=147;v+=7)for(const g of[-3.9,3.9]){const m=new B(r,n);m.position.set(g,1.9,v);const y=new B(a,s);y.position.set(g,3.4,v),this.scene.add(m,y)}const c=mi("SUNSET PIER","WATERFRONT · BREATHE IT IN","#0f766e","#fde047"),l=new B(new Me(7.6,1.9),new Dt({map:c,side:fe}));l.rotation.y=Math.PI,l.position.set(0,4.4,118.6),this.scene.add(l);const h=[-96,-82,-68,-52,-36,-22,-11,11,22,36,52,68,82,96],u=new Ut(.22,.38,6.2,6),d=new ct({color:"#92400e"}),f=new Te(1.15,3.6,5);f.rotateZ(Math.PI/2);const p=new ct({color:"#16a34a"});h.forEach((v,g)=>{const m=new jt;m.position.set(v,.05,119.2+g%2*1.4);const y=(g%2===0?1:-1)*.14,_=new B(u,d);_.position.y=3,_.rotation.z=y,m.add(_);const x=-Math.sin(y)*3;for(let E=0;E<5;E++){const M=new B(f,p);M.position.set(x,5.9,0),M.rotation.y=E/5*Math.PI*2+g*.3,M.rotation.z=-.35,m.add(M)}this.scene.add(m)})}_buildDaytimeBirds(){this.birdsGroup=new jt,this.birds=[];const t=new Dt({color:"#f8fafc",side:fe}),e=new Me(1.2,.36);e.rotateX(-Math.PI/2),e.translate(-.6,0,0);const n=new Me(1.2,.36);n.rotateX(-Math.PI/2),n.translate(.6,0,0);for(let i=0;i<9;i++){const s=new jt,r=new B(e,t),a=new B(n,t);s.add(r,a),this.birdsGroup.add(s),this.birds.push({group:s,leftWing:r,rightWing:a,angle:i/9*Math.PI*2,radius:42+i%3*14,y:35+i%4*3.4,speed:.11+i%3*.025,flapPhase:i*1.1})}this.scene.add(this.birdsGroup)}_buildRoadGpsTrail(){this.gpsCount=12;const t=new Xh;t.moveTo(0,.95),t.lineTo(.82,-.35),t.lineTo(.38,-.35),t.lineTo(0,.3),t.lineTo(-.38,-.35),t.lineTo(-.82,-.35),t.closePath();const e=new cc(t);e.rotateX(-Math.PI/2);const n=new Dt({color:"#fde047",transparent:!0,opacity:.78,depthWrite:!1,side:fe});this.gpsInst=new ne(e,n,this.gpsCount),this.gpsInst.frustumCulled=!1,this.gpsInst.visible=!1,this.gpsDummy=new se,this.scene.add(this.gpsInst)}setActiveLandmark(t){this.activeLandmarkId=t||null;for(const[e,n]of Object.entries(this.entries))n.bay.group.visible=e===t}getLandmarkSpec(t){return Ds[t]||null}isInsideActiveBay(t){if(!this.activeLandmarkId)return!1;const e=this.entries[this.activeLandmarkId];if(!e)return!1;const n=t.x-e.spec.bayPos.x,i=t.z-e.spec.bayPos.z;return n*n+i*i<=e.spec.bayRadius*e.spec.bayRadius}checkBoostGates(t){for(const e of this.boostGates){if(e.cooldown>0)continue;const n=t.x-e.pos.x,i=t.z-e.pos.z;if(n*n+i*i<4.8*4.8)return e.cooldown=3.5,e.pos}return null}updateGpsTrail(t,e,n){if(!this.gpsInst)return;if(!n||!e){this.gpsInst.visible=!1;return}const i=e.x-t.x,s=e.z-t.z,r=Math.hypot(i,s);if(r<10){this.gpsInst.visible=!1;return}this.gpsInst.visible=!0;const a=i/r,c=s/r,l=Math.atan2(a,c)+Math.PI,h=this.elapsed*5%5.5;let u=0;for(let d=0;d<this.gpsCount;d++){const f=6.5+d*5.5+h;if(f>=r-5.5)this.gpsDummy.scale.set(0,0,0),this.gpsDummy.position.set(0,-10,0);else{const p=.92+Math.sin(this.elapsed*6-d*.55)*.16;this.gpsDummy.position.set(t.x+a*f,.14,t.z+c*f),this.gpsDummy.rotation.set(0,l,0),this.gpsDummy.scale.set(p,p,p),u++}this.gpsDummy.updateMatrix(),this.gpsInst.setMatrixAt(d,this.gpsDummy.matrix)}this.gpsInst.visible=u>0,this.gpsInst.instanceMatrix.needsUpdate=!0}setNightIntensity(t){for(const e of this.windowEmissiveMats)e.emissiveIntensity=.25+t*1.15;for(const e of this.fairyMats)e.color.set(t>.35?"#fde047":"#fef9c3");this.fireflyMat&&(this.fireflyMat.opacity=.18+t*.82),this.pondMat&&(this.pondMat.emissiveIntensity=.18+t*.45),this.fountainWaterMat&&(this.fountainWaterMat.emissiveIntensity=.22+t*.42),this.oceanMat&&(this.oceanMat.emissiveIntensity=.18+t*.34),this.birdsGroup&&(this.birdsGroup.visible=t<.72)}update(t,e){this.elapsed+=t,this.trainX+=t*11.5,this.trainX>128&&(this.trainX=-112),this.trainGroup.position.x=this.trainX;for(const n of this.trainSmoke){const i=(this.elapsed*.8+n.phase)%1;n.mesh.position.set(1.9-i*3.6,4+i*2.8,Math.sin(i*6)*.25);const s=.6+i*1.4;n.mesh.scale.set(s,s,s)}for(const n of this.steamPuffs){const i=(this.elapsed*.45+n.phase)%1;n.mesh.position.set(n.base.x+Math.sin(i*5)*.4,n.base.y+i*3.8,n.base.z);const s=.55+(1-Math.abs(i-.5)*2)*.9;n.mesh.scale.set(s,s,s)}for(const n of this.boostGates)n.cooldown>0&&(n.cooldown=Math.max(0,n.cooldown-t));if(this.fireflyGeo&&this.fireflies.length>0){const n=this.fireflyGeo.attributes.position;for(let i=0;i<this.fireflies.length;i++){const s=this.fireflies[i],r=this.elapsed*.9+s.phase;n.setXYZ(i,s.baseX+Math.sin(r)*1.1,s.baseY+Math.sin(r*1.6)*.45,s.baseZ+Math.cos(r*.85)*1.1)}n.needsUpdate=!0}if(this.sakuraInst&&this.sakuraPetals.length>0){for(let n=0;n<this.sakuraPetals.length;n++){const i=this.sakuraPetals[n];i.y-=i.vy*t,i.y<.26&&(i.y=10.5,i.x=i.blockX+Math.sin(this.elapsed+i.phase)*14.5,i.z=i.blockZ+Math.cos(this.elapsed*.8+i.phase)*14.5),i.x+=Math.sin(this.elapsed*1.5+i.phase)*.65*t,this.sakuraDummy.position.set(i.x,i.y,i.z),this.sakuraDummy.rotation.set(this.elapsed*i.spin,this.elapsed*1.4,i.phase),this.sakuraDummy.scale.set(1.25,.4,1),this.sakuraDummy.updateMatrix(),this.sakuraInst.setMatrixAt(n,this.sakuraDummy.matrix)}this.sakuraInst.instanceMatrix.needsUpdate=!0}if(this.ferrisRotor){this.ferrisRotor.rotation.z+=t*.26;const n=-this.ferrisRotor.rotation.z;for(const i of this.ferrisGondolas)i.rotation.z=n}if(this.fountainDropGeo&&this.fountainDrops.length>0){const n=this.fountainDropGeo.attributes.position;for(let i=0;i<this.fountainDrops.length;i++){const s=this.fountainDrops[i],r=(this.elapsed*.95+s.phase)%1,a=r*2.6+s.radius*.35,c=3.45+Math.sin(r*Math.PI)*1.85-r*2.25;n.setXYZ(i,s.cx+Math.cos(s.angle)*a,Math.max(1.1,c),s.cz+Math.sin(s.angle)*a)}n.needsUpdate=!0}if(this.foamMesh&&(this.foamMesh.position.z=135.8+Math.sin(this.elapsed*1.2)*1.6),this.birdsGroup&&this.birdsGroup.visible)for(const n of this.birds){n.angle+=n.speed*t;const i=Math.cos(n.angle)*n.radius,s=Math.sin(n.angle)*n.radius;n.group.position.set(i,n.y+Math.sin(this.elapsed*1.4+n.flapPhase)*1.2,s),n.group.rotation.y=-n.angle;const r=Math.sin(this.elapsed*7.2+n.flapPhase)*.45;n.leftWing.rotation.z=-r,n.rightWing.rotation.z=r}for(const[n,i]of Object.entries(this.entries))if(i.npc.rightArm.rotation.z=-.35+Math.sin(this.elapsed*3.8)*.32,n===this.activeLandmarkId){const s=1+Math.sin(this.elapsed*4.5)*.06;i.bay.ring.scale.set(s,s,1);const r=e?this.isInsideActiveBay(e):!1,a=r?"#4ade80":"#fde047";i.bay.ringMat.color.set(a),i.bay.fillMat.color.set(a),i.bay.fillMat.opacity=r?.34:.2}}}function nh(o,t){return l_.some(e=>e.x===o&&e.z===t)||Ke.some(e=>e.x===o&&e.z===t)||od.some(e=>e.x===o&&e.z===t)}function u_(o,t){return Ke.some(e=>e.x===o&&e.z===t)||od.some(e=>e.x===o&&e.z===t)}const Jt={WORLD:1,CAR:2,RAGDOLL:4},on={roadCenters:[-100,-50,0,50,100],blockCenters:[-75,-25,25,75],blockSize:36,sidewalkWidth:3.2,boundaryHalfSize:116};class f_{constructor(t,e,n){this.scene=t,this.physicsWorld=e,this.worldMaterial=n,this.buildingColliders=[],this.buildingBoxes=[],this.sidewalkNodes=[],this.lampHeadMaterial=null,this.lampGlowMaterial=null,this.windowMaterial=null,this.beaconTipMaterial=null,this.sunLight=null,this.hemiLight=null,this.ambientLight=null,this.skyColor=new Et("#6bc4ff"),this.fog=null,this.clouds=[],this.starsMat=null,this.celestialDisc=null,this.celestialMat=null,this.skyMat=null,this._buildLightsAndSky(),this._buildSkyDecor(),this._buildGroundAndRoads(),this._buildSidewalksAndWaypoints(),this._buildBuildings(),this._buildTrees(),this._buildStreetLights(),this._buildRamps(),this._buildBoundary()}_buildLightsAndSky(){this.scene.background=this.skyColor.clone(),this.fog=new sc("#8bd8ff",.0028),this.scene.fog=this.fog,this.ambientLight=new uv("#ffffff",.5),this.scene.add(this.ambientLight),this.hemiLight=new av("#d6f0ff","#4b5563",.8),this.hemiLight.position.set(0,80,0),this.scene.add(this.hemiLight),this.sunLight=new dv("#fff5d6",1.45),this.sunLight.position.set(60,100,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=320;const t=130;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight)}_buildSkyDecor(){this.skyMat=new qn({side:Xe,depthWrite:!1,uniforms:{topColor:{value:new Et("#38bdf8")},horizonColor:{value:new Et("#bae6fd")}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float t = pow(clamp(h, 0.0, 1.0), 0.55);
          gl_FragColor = vec4(mix(horizonColor, topColor, t), 1.0);
        }
      `});const t=new B(new Ae(370,24,16),this.skyMat);this.scene.add(t),this.celestialMat=new Dt({color:"#fef08a",fog:!1}),this.celestialDisc=new B(new Ae(11,16,12),this.celestialMat),this.scene.add(this.celestialDisc);const e=280,n=new Float32Array(e*3);for(let h=0;h<e;h++){const u=Math.random()*Math.PI*2,d=Math.random()*Math.PI*.44,f=340;n[h*3]=f*Math.sin(d)*Math.cos(u),n[h*3+1]=f*Math.cos(d)+10,n[h*3+2]=f*Math.sin(d)*Math.sin(u)}const i=new Pe;i.setAttribute("position",new Ge(n,3)),this.starsMat=new Ws({color:"#fef9c3",size:2.2,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.scene.add(new Qo(i,this.starsMat));const s=[[-34,104],[-34,113],[-34,122],[-34,131],[-34,140],[-26,140],[-19,137],[-17,131],[-19,125],[-26,122]];for(let h=0;h<16;h++){const u=h/16*Math.PI*2,d=16*Math.pow(Math.sin(u),3),f=13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u);s.push([18+d*1.15,122+f*1.15])}const r=new Float32Array(s.length*3);s.forEach(([h,u],d)=>{r[d*3]=h,r[d*3+1]=u,r[d*3+2]=-245});const a=new Pe;a.setAttribute("position",new Ge(r,3)),this.constellationMat=new Ws({color:"#f9a8d4",size:4.5,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.scene.add(new Qo(a,this.constellationMat));const c=new ct({color:"#ffffff",transparent:!0,opacity:.9});this.cloudMat=c;const l=new mn(3.4,1);for(let h=0;h<14;h++){const u=new jt,d=3+h%2;for(let g=0;g<d;g++){const m=new B(l,c);m.position.set((g-1)*3.8,g%2*1.1,(Math.random()-.5)*1.8);const y=g===1?1.25:.85;m.scale.set(y*1.2,y*.72,y),u.add(m)}const f=(Math.random()-.5)*290,p=62+Math.random()*20,v=(Math.random()-.5)*290;u.position.set(f,p,v),this.scene.add(u),this.clouds.push({group:u,speed:1.6+Math.random()*1.8})}}updateEnvironment(t){for(const e of this.clouds)e.group.position.x+=e.speed*t,e.group.position.x>165&&(e.group.position.x=-165)}updateDayNight(t){const e=t*Math.PI*2,n=Math.cos(e),i=we.clamp((n+.25)/1.1,0,1),s=we.clamp(1-Math.abs(n)*2.5,0,1);this.sunLight.position.set(Math.sin(e)*120,Math.max(18,n*110+15),45);const r=new Et("#2596f3"),a=new Et("#bae6fd"),c=new Et("#6d28d9"),l=new Et("#fb7185"),h=new Et("#090d24"),u=new Et("#231b4d"),d=new Et().lerpColors(h,r,i);d.lerp(c,s*.72);const f=new Et().lerpColors(u,a,i);if(f.lerp(l,s*.78),this.skyMat&&(this.skyMat.uniforms.topColor.value.copy(d),this.skyMat.uniforms.horizonColor.value.copy(f)),this.scene.background.copy(f),this.fog.color.copy(f),this.celestialDisc){const _=n>-.15?n*165+45:-n*145+35,x=n>-.15?Math.sin(e)*220:-Math.sin(e)*190;if(this.celestialDisc.position.set(x,Math.max(25,_),-210),this.celestialMat){const E=new Et("#fef08a").lerp(new Et("#fb923c"),s*.7),M=new Et("#e0f2fe");this.celestialMat.color.copy(n>-.15?E:M)}}const p=we.clamp(1-i*1.4,0,1);if(this.starsMat&&(this.starsMat.opacity=Math.max(0,p*.92+s*.15)),this.constellationMat&&(this.constellationMat.opacity=Math.max(0,p*.95)),this.cloudMat){this.cloudMat.opacity=we.lerp(.28,.9,i);const _=new Et("#ffffff").lerp(new Et("#fda4af"),s*.55);this.cloudMat.color.copy(_)}this.sunLight.intensity=we.lerp(.32,1.5,i);const v=new Et("#fff7e0"),g=new Et("#ff7b3b"),m=new Et("#a5b4fc");return this.sunLight.color.copy(m).lerp(v,i).lerp(g,s*.7),this.hemiLight.intensity=we.lerp(.42,.85,i),this.ambientLight.intensity=we.lerp(.36,.52,i),this.lampHeadMaterial&&(this.lampHeadMaterial.emissiveIntensity=.25+p*2.4),this.lampGlowMaterial&&(this.lampGlowMaterial.opacity=p*.34),this.windowMaterial&&(this.windowMaterial.emissiveIntensity=.08+p*1.05),this.beaconTipMaterial&&(this.beaconTipMaterial.emissiveIntensity=.35+p*2.2),{label:i>.65?"DAY":s>.3?"SUNSET":"NIGHT",nightFactor:p}}_buildGroundAndRoads(){const t=new Me(340,340),e=new ct({color:"#222733"}),n=new B(t,e);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n);const i=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});i.addShape(new zx),i.quaternion.setFromEuler(-Math.PI/2,0,0),this.physicsWorld.addBody(i);const s=new Me(.35,3.2),r=new Dt({color:"#f8fafc"}),a=[],c=new se,{roadCenters:l,blockCenters:h}=on;for(const x of l)for(const E of h)for(let M=-14;M<=14;M+=7)c.position.set(x,.02,E+M),c.rotation.set(-Math.PI/2,0,0),c.updateMatrix(),a.push(c.matrix.clone()),c.position.set(E+M,.02,x),c.rotation.set(-Math.PI/2,0,Math.PI/2),c.updateMatrix(),a.push(c.matrix.clone());const u=new ne(s,r,a.length);a.forEach((x,E)=>u.setMatrixAt(E,x)),u.instanceMatrix.needsUpdate=!0,this.scene.add(u);const d=new Me(.22,34),f=new Dt({color:"#facc15",transparent:!0,opacity:.72}),p=[];for(const x of h)for(const E of[-5.8,5.8])c.position.set(E,.022,x),c.rotation.set(-Math.PI/2,0,0),c.updateMatrix(),p.push(c.matrix.clone()),c.position.set(x,.022,E),c.rotation.set(-Math.PI/2,0,Math.PI/2),c.updateMatrix(),p.push(c.matrix.clone());const v=new ne(d,f,p.length);p.forEach((x,E)=>v.setMatrixAt(E,x)),v.instanceMatrix.needsUpdate=!0,this.scene.add(v);const g=new Me(.9,2.8),m=new Dt({color:"#e2e8f0"}),y=[];for(const x of l)for(const E of l)for(let M=-4.5;M<=4.5;M+=2.25){for(const T of[-8.2,8.2])c.position.set(x+M,.025,E+T),c.rotation.set(-Math.PI/2,0,0),c.updateMatrix(),y.push(c.matrix.clone());for(const T of[-8.2,8.2])c.position.set(x+T,.025,E+M),c.rotation.set(-Math.PI/2,0,Math.PI/2),c.updateMatrix(),y.push(c.matrix.clone())}const _=new ne(g,m,y.length);y.forEach((x,E)=>_.setMatrixAt(E,x)),_.instanceMatrix.needsUpdate=!0,this.scene.add(_)}_buildSidewalksAndWaypoints(){const{blockCenters:t,blockSize:e,sidewalkWidth:n}=on,i=new it(e,.14,e),s=new ct({color:"#94a3b8"}),r=new ne(i,s,t.length*t.length);r.receiveShadow=!0;const a=e-n*2,c=new it(a,.17,a),l=new ct({color:"#64748b"}),h=new ne(c,l,t.length*t.length);h.receiveShadow=!0;const u=new se;let d=0;const f=e/2-n*.5,p=new Map,v=(x,E)=>{const M=`${Math.round(x*10)}_${Math.round(E*10)}`;if(p.has(M))return p.get(M);const T={id:this.sidewalkNodes.length,x,z:E,neighbors:[]};return this.sidewalkNodes.push(T),p.set(M,T),T},g=(x,E)=>{x.neighbors.includes(E.id)||x.neighbors.push(E.id),E.neighbors.includes(x.id)||E.neighbors.push(x.id)},m=[];for(let x=0;x<t.length;x++){m[x]=[];for(let E=0;E<t.length;E++){const M=t[x],T=t[E];u.position.set(M,.07,T),u.rotation.set(0,0,0),u.updateMatrix(),r.setMatrixAt(d,u.matrix),u.position.set(M,.085,T),u.updateMatrix(),h.setMatrixAt(d,u.matrix),d++;const C=v(M-f,T-f),b=v(M+f,T-f),w=v(M+f,T+f),P=v(M-f,T+f);g(C,b),g(b,w),g(w,P),g(P,C),m[x][E]={nw:C,ne:b,se:w,sw:P}}}for(let x=0;x<t.length;x++)for(let E=0;E<t.length;E++){const M=m[x][E];if(x+1<t.length){const T=m[x+1][E];g(M.ne,T.nw),g(M.se,T.sw)}if(E+1<t.length){const T=m[x][E+1];g(M.sw,T.nw),g(M.se,T.ne)}}const y=new it(10,.14,232),_=new ct({color:"#94a3b8"});for(const x of[-112,112]){const E=new B(y,_);E.position.set(x,.07,0),E.receiveShadow=!0,this.scene.add(E);const M=new B(y,_);M.rotation.y=Math.PI/2,M.position.set(0,.07,x),M.receiveShadow=!0,this.scene.add(M)}r.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,this.scene.add(r),this.scene.add(h)}_buildBuildings(){const{blockCenters:t}=on;let e=42;const n=()=>(e=(e*1664525+1013904223)%4294967296,e/4294967296),i=["#f97316","#38bdf8","#34d399","#facc15","#f472b6","#a78bfa","#e2e8f0","#fb7185","#2dd4bf"],s=[],r=[-7.2,7.2];for(const C of t)for(const b of t)if(!nh(C,b))for(const w of r)for(const P of r){if(Math.abs(C)===25&&Math.abs(b)===25&&w*P>0&&n()<.35)continue;const U=10+n()*3.2,D=10+n()*3.2,F=10+n()*28,O=i[Math.floor(n()*i.length)];s.push({x:C+w,z:b+P,w:U,d:D,h:F,color:O})}const a=new it(1,1,1),c=new ct({color:"#ffffff"}),l=new ne(a,c,s.length);l.castShadow=!0,l.receiveShadow=!0;const h=new it(1,1,1),u=new ct({color:"#334155"}),d=new ne(h,u,s.length);d.castShadow=!0;const f=new it(1,1,1);this.windowMaterial=new Qt({color:"#1e293b",emissive:"#fde68a",emissiveIntensity:.1,roughness:.5});const p=s.length*6,v=new ne(f,this.windowMaterial,p);let g=0;const m=new Ut(.08,.18,3.8,6),y=new ne(m,u,s.length),_=new Ae(.28,6,6);this.beaconTipMaterial=new Qt({color:"#f472b6",emissive:"#ec4899",emissiveIntensity:.4});const x=new ne(_,this.beaconTipMaterial,s.length);let E=0;const M=new se,T=new Et;s.forEach((C,b)=>{M.position.set(C.x,C.h/2+.16,C.z),M.rotation.set(0,0,0),M.scale.set(C.w,C.h,C.d),M.updateMatrix(),l.setMatrixAt(b,M.matrix),l.setColorAt(b,T.set(C.color)),M.position.set(C.x,C.h+.45,C.z),M.scale.set(C.w*.86,.6,C.d*.86),M.updateMatrix(),d.setMatrixAt(b,M.matrix),C.h>24&&(M.position.set(C.x,C.h+2.6,C.z),M.scale.set(1,1,1),M.updateMatrix(),y.setMatrixAt(E,M.matrix),M.position.set(C.x,C.h+4.55,C.z),M.updateMatrix(),x.setMatrixAt(E,M.matrix),E++);const w=Math.min(6,Math.floor(C.h/4.8));for(let U=1;U<=w&&!(g>=p);U++){const D=U*4.2;if(D>=C.h-1.5)break;M.position.set(C.x,D,C.z),M.scale.set(C.w+.14,1.3,C.d+.14),M.updateMatrix(),v.setMatrixAt(g++,M.matrix)}const P=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});P.addShape(new Qe(new S(C.w/2,C.h/2+1,C.d/2))),P.position.set(C.x,C.h/2,C.z),this.physicsWorld.addBody(P),this.buildingColliders.push(P),this.buildingBoxes.push({minX:C.x-C.w/2-.5,maxX:C.x+C.w/2+.5,minZ:C.z-C.d/2-.5,maxZ:C.z+C.d/2+.5})}),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),d.instanceMatrix.needsUpdate=!0,v.count=g,v.instanceMatrix.needsUpdate=!0,y.count=E,y.instanceMatrix.needsUpdate=!0,x.count=E,x.instanceMatrix.needsUpdate=!0,this.scene.add(l),this.scene.add(d),this.scene.add(v),this.scene.add(y),this.scene.add(x)}_buildTrees(){const{blockCenters:t}=on,e=[];for(const p of t)for(const v of t){if(nh(p,v))continue;const g=13.9;e.push({x:p-g,z:v,s:1}),e.push({x:p+g,z:v,s:.92}),e.push({x:p,z:v-g,s:1.08}),e.push({x:p,z:v+g,s:.95})}const n=new Ut(.22,.32,2.1,6),i=new ct({color:"#78350f"}),s=new ne(n,i,e.length);s.castShadow=!0;const r=new Te(1.6,2.7,7),a=new Te(1.12,2.2,7),c=new ct({color:"#ffffff"}),l=new ne(r,c,e.length),h=new ne(a,c,e.length);l.castShadow=!0,h.castShadow=!0;const u=["#22c55e","#10b981","#34d399","#16a34a"],d=new Et,f=new se;e.forEach((p,v)=>{f.position.set(p.x,1.05*p.s+.14,p.z),f.scale.set(p.s,p.s,p.s),f.rotation.set(0,v*.7,0),f.updateMatrix(),s.setMatrixAt(v,f.matrix),d.set(u[v%u.length]),f.position.set(p.x,2.85*p.s+.14,p.z),f.updateMatrix(),l.setMatrixAt(v,f.matrix),l.setColorAt(v,d),f.position.set(p.x,4.15*p.s+.14,p.z),f.updateMatrix(),h.setMatrixAt(v,f.matrix),h.setColorAt(v,d);const g=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});g.addShape(new tr(.22,.22,3,6)),g.position.set(p.x,1.5,p.z),this.physicsWorld.addBody(g)}),s.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),h.instanceColor&&(h.instanceColor.needsUpdate=!0),this.scene.add(s),this.scene.add(l),this.scene.add(h)}_buildStreetLights(){const{blockCenters:t}=on,e=[];for(const f of t)for(const p of t){if(u_(f,p))continue;const v=16.8;e.push({x:f-v,z:p-8,rotY:0}),e.push({x:f+v,z:p+8,rotY:Math.PI}),e.push({x:f-8,z:p+v,rotY:Math.PI/2}),e.push({x:f+8,z:p-v,rotY:-Math.PI/2})}const n=new Ut(.11,.15,5.2,6),i=new ct({color:"#475569"}),s=new ne(n,i,e.length);s.castShadow=!0;const r=new it(1.1,.12,.14),a=new ne(r,i,e.length),c=new it(.55,.18,.36);this.lampHeadMaterial=new Qt({color:"#fef08a",emissive:"#fde047",emissiveIntensity:.3});const l=new ne(c,this.lampHeadMaterial,e.length),h=new Te(2.6,5,10,1,!0);this.lampGlowMaterial=new Dt({color:"#fde047",transparent:!0,opacity:0,depthWrite:!1,side:fe,blending:yn});const u=new ne(h,this.lampGlowMaterial,e.length),d=new se;e.forEach((f,p)=>{d.position.set(f.x,2.74,f.z),d.rotation.set(0,f.rotY,0),d.scale.set(1,1,1),d.updateMatrix(),s.setMatrixAt(p,d.matrix);const v=Math.cos(f.rotY),g=-Math.sin(f.rotY);d.position.set(f.x-v*.45,5.25,f.z-g*.45),d.updateMatrix(),a.setMatrixAt(p,d.matrix),d.position.set(f.x-v*.85,5.15,f.z-g*.85),d.updateMatrix(),l.setMatrixAt(p,d.matrix),d.position.set(f.x-v*.85,2.6,f.z-g*.85),d.rotation.set(0,0,0),d.updateMatrix(),u.setMatrixAt(p,d.matrix)}),s.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,this.scene.add(s),this.scene.add(a),this.scene.add(l),this.scene.add(u)}_buildRamps(){const t=[{x:-50,z:-25,rotY:0},{x:50,z:25,rotY:Math.PI},{x:25,z:-50,rotY:Math.PI/2}],e=new ct({color:"#f59e0b"}),n=new ct({color:"#1e293b"}),i=new it(6.2,.32,8.2),s=new it(5.6,.04,1.1),r=.27;for(const a of t){const c=new jt;c.position.set(a.x,1,a.z),c.rotation.y=a.rotY;const l=new B(i,e);l.rotation.x=r,l.castShadow=!0,l.receiveShadow=!0,c.add(l);for(const f of[-2.2,0,2.2]){const p=new B(s,n);p.position.set(0,Math.sin(-r)*f+.17,Math.cos(r)*f),p.rotation.x=r,c.add(p)}this.scene.add(c);const h=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});h.addShape(new Qe(new S(3.1,.16,4.1))),h.position.set(a.x,1,a.z);const u=new Se().setFromEuler(0,a.rotY,0),d=new Se().setFromEuler(r,0,0);h.quaternion.copy(u.mult(d)),this.physicsWorld.addBody(h)}}_buildBoundary(){const t=on.boundaryHalfSize,e=[{x:0,z:-t,sx:t*2,sz:4},{x:0,z:t,sx:t*2,sz:4},{x:-t,z:0,sx:4,sz:t*2},{x:t,z:0,sx:4,sz:t*2}],n=new ct({color:"#f59e0b"}),i=new ct({color:"#1e293b"});for(const s of e){const r=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL});r.addShape(new Qe(new S(s.sx/2,12,s.sz/2))),r.position.set(s.x,6,s.z),this.physicsWorld.addBody(r);const a=new B(new it(s.sx,.45,.35),n);s.sx<s.sz&&(a.geometry=new it(.35,.45,s.sz)),a.position.set(s.x,.75,s.z),this.scene.add(a);const c=new B(s.sx<s.sz?new it(.5,.55,s.sz):new it(s.sx,.55,.5),i);c.position.set(s.x,.28,s.z),this.scene.add(c)}}}class p_{constructor(t,e,n,i){this.scene=t,this.physicsWorld=e;const s=new to(n,i,{friction:.03,restitution:.05});this.physicsWorld.addContactMaterial(s),this.chassisBody=new mt({mass:460,material:n,angularDamping:.35,linearDamping:.04,collisionFilterGroup:Jt.CAR,collisionFilterMask:Jt.WORLD|Jt.RAGDOLL}),this.chassisBody.addShape(new Qe(new S(1.02,.36,2.2)),new S(0,.28,0)),this.chassisBody.position.set(0,1.1,8),this.vehicle=new px({chassisBody:this.chassisBody,indexRightAxis:0,indexUpAxis:1,indexForwardAxis:2});const r={radius:.4,directionLocal:new S(0,-1,0),suspensionStiffness:42,suspensionRestLength:.38,frictionSlip:3.8,dampingRelaxation:3.6,dampingCompression:4.8,maxSuspensionForce:1e5,rollInfluence:.04,axleLocal:new S(-1,0,0),chassisConnectionPointLocal:new S,maxSuspensionTravel:.28,customSlidingRotationalSpeed:-30,useCustomSlidingRotationalSpeed:!0},a=[new S(-.96,.14,-1.38),new S(.96,.14,-1.38),new S(-.96,.14,1.38),new S(.96,.14,1.38)];for(const c of a)r.chassisConnectionPointLocal.copy(c),this.vehicle.addWheel({...r});this.vehicle.addToWorld(this.physicsWorld),this.steering=0,this.speedMs=0,this.speedKmh=0,this.forwardSpeedMs=0,this.lateralSpeedMs=0,this.isDrifting=!1,this.isBoosting=!1,this.driftIntensity=0,this._buildVisuals()}_buildVisuals(){this.mesh=new jt;const t=new Qt({color:"#ff2e54",roughness:.28,metalness:.22}),e=new Qt({color:"#0f172a",roughness:.55,metalness:.25}),n=new Qt({color:"#38bdf8",roughness:.12,metalness:.65}),i=new Qt({color:"#fde047",roughness:.35}),s=new Qt({color:"#e2e8f0",roughness:.2,metalness:.85}),r=new B(new it(2.04,.5,4.35),t);r.position.set(0,.32,0),r.castShadow=!0,r.receiveShadow=!0,this.mesh.add(r);const a=new B(new it(2.14,.14,3.65),e);a.position.set(0,.13,0),this.mesh.add(a);const c=new B(new it(1.88,.14,1.55),t);c.position.set(0,.56,-1.35),c.rotation.x=.09,this.mesh.add(c);for(const xt of[-.18,.18]){const ut=new B(new it(.16,.03,4.32),i);ut.position.set(xt,.61,0),this.mesh.add(ut);const Ot=new B(new it(.16,.03,1.78),i);Ot.position.set(xt,1.07,.22),this.mesh.add(Ot)}const l=new B(new it(1.64,.46,1.78),t);l.position.set(0,.82,.22),l.castShadow=!0,this.mesh.add(l);const h=new B(new it(1.68,.34,1.52),n);h.position.set(0,.8,.22),this.mesh.add(h);const u=new B(new it(1.52,.48,.16),n);u.position.set(0,.78,-.74),u.rotation.x=-.62,this.mesh.add(u);const d=new B(new it(1.5,.44,.16),n);d.position.set(0,.78,1.18),d.rotation.x=.58,this.mesh.add(d);const f=new B(new it(2.12,.18,.3),e);f.position.set(0,.14,-2.14),this.mesh.add(f);const p=new B(new it(2.08,.22,.24),e);p.position.set(0,.18,2.15),this.mesh.add(p);const v=new B(new it(2.02,.08,.4),e);v.position.set(0,.9,1.98),v.rotation.x=-.1,v.castShadow=!0,this.mesh.add(v);for(const xt of[-.68,.68]){const ut=new B(new it(.1,.28,.16),e);ut.position.set(xt,.74,1.98),this.mesh.add(ut)}for(const xt of[-.94,.94]){const ut=new B(new it(.2,.12,.16),t);ut.position.set(xt,.68,-.45),this.mesh.add(ut)}const g=new Ut(.08,.08,.26,8);g.rotateX(Math.PI/2);for(const xt of[-.45,.45]){const ut=new B(g,s);ut.position.set(xt,.18,2.24),this.mesh.add(ut)}this.underglowMat=new Dt({color:"#f472b6",transparent:!0,opacity:.12,depthWrite:!1,side:fe,blending:yn});const m=new B(new Me(2.5,4.6),this.underglowMat);m.rotation.x=-Math.PI/2,m.position.set(0,.06,0),this.mesh.add(m),this.headlightMat=new Qt({color:"#fef9c3",emissive:"#fef08a",emissiveIntensity:1});const y=new Te(1.25,8,10,1,!0);y.translate(0,-4,0),y.rotateX(Math.PI/2),this.headlightBeamMat=new Dt({color:"#fef08a",transparent:!0,opacity:0,depthWrite:!1,side:fe,blending:yn});for(const xt of[-.68,.68]){const ut=new B(new it(.4,.16,.1),this.headlightMat);ut.position.set(xt,.38,-2.16),this.mesh.add(ut);const Ot=new B(y,this.headlightBeamMat);Ot.position.set(xt,.38,-2.2),this.mesh.add(Ot)}this.taillightMat=new Qt({color:"#ef4444",emissive:"#ff1f5a",emissiveIntensity:.75});for(const xt of[-.66,.66]){const ut=new B(new it(.48,.14,.1),this.taillightMat);ut.position.set(xt,.42,2.16),this.mesh.add(ut)}const _=document.createElement("canvas");_.width=256,_.height=64;const x=_.getContext("2d");x&&(x.fillStyle="#0f172a",x.fillRect(0,0,256,64),x.strokeStyle="#fde047",x.lineWidth=6,x.strokeRect(4,4,248,56),x.font='900 36px "Trebuchet MS", system-ui, sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillStyle="#fbcfe8",x.fillText("PRACHI ✨",128,34));const E=new Js(_);E.colorSpace=Be;const M=new B(new Me(.68,.17),new Dt({map:E}));M.position.set(0,.34,2.28),this.mesh.add(M),this.crownGroup=new jt;const T=new Qt({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.42,roughness:.25,metalness:.6}),C=new Qt({color:"#ec4899",emissive:"#f472b6",emissiveIntensity:.65}),b=new B(new Ut(.36,.32,.16,12),T);this.crownGroup.add(b);const w=new Te(.08,.24,5),P=new Ae(.055,6,6);for(let xt=0;xt<5;xt++){const ut=xt/5*Math.PI*2,Ot=Math.cos(ut)*.26,Ft=Math.sin(ut)*.26,ae=new B(w,T);ae.position.set(Ot,.18,Ft),this.crownGroup.add(ae);const k=new B(P,C);k.position.set(Ot*1.12,.04,Ft*1.12),this.crownGroup.add(k)}this.crownGroup.position.set(0,1.16,.22),this.crownGroup.visible=!1,this.mesh.add(this.crownGroup),this.bowGroup=new jt;const U=new Qt({color:"#f472b6",emissive:"#ec4899",emissiveIntensity:.25,roughness:.3}),D=new B(new Ae(.11,8,8),U),F=new B(new Te(.16,.34,8),U);F.rotation.z=Math.PI/2,F.position.x=-.18;const O=new B(new Te(.16,.34,8),U);O.rotation.z=-Math.PI/2,O.position.x=.18,this.bowGroup.add(D,F,O),this.bowGroup.position.set(0,.68,-1.52),this.bowGroup.visible=!1,this.mesh.add(this.bowGroup),this.flowerGroup=new jt,this.flowerPetalMat=new Qt({color:"#facc15",emissive:"#f59e0b",emissiveIntensity:.22,roughness:.35});const N=new B(new Ae(.09,8,8),new Dt({color:"#78350f"}));N.position.y=.18,this.flowerGroup.add(N);const j=new Ae(.09,7,6);for(let xt=0;xt<6;xt++){const ut=xt/6*Math.PI*2,Ot=new B(j,this.flowerPetalMat);Ot.position.set(Math.cos(ut)*.14,.18,Math.sin(ut)*.14),this.flowerGroup.add(Ot)}const W=new B(new Ut(.03,.03,.22,6),new ct({color:"#16a34a"}));W.position.y=.08,this.flowerGroup.add(W),this.flowerGroup.position.set(.62,1.04,-.35),this.flowerGroup.visible=!1,this.mesh.add(this.flowerGroup),this.pennantGroup=new jt;const K=new B(new Ut(.025,.03,.85,6),s);K.position.y=.42;const lt=new B(new Te(.18,.56,3),T);lt.rotation.x=Math.PI/2,lt.position.set(0,.72,.26),this.pennantGroup.add(K,lt),this.pennantGroup.position.set(-.78,.74,1.85),this.pennantGroup.visible=!1,this.mesh.add(this.pennantGroup);const ft=new Te(.18,.95,8);ft.rotateX(Math.PI/2);const at=new Te(.09,.62,6);at.rotateX(Math.PI/2);const Ht=new Dt({color:"#ff9f1c"}),$=new Dt({color:"#fef08a"});this.boostFlames=[];for(const xt of[-.45,.45]){const ut=new jt,Ot=new B(ft,Ht),Ft=new B(at,$);Ft.position.z=-.1,ut.add(Ot),ut.add(Ft),ut.position.set(xt,.18,2.65),ut.visible=!1,this.mesh.add(ut),this.boostFlames.push(ut)}this.scene.add(this.mesh);const st=new Ut(.4,.4,.34,14);st.rotateZ(Math.PI/2);const St=new Qt({color:"#0f172a",roughness:.8}),dt=new Ut(.24,.24,.36,10);dt.rotateZ(Math.PI/2);const Bt=new Ut(.09,.09,.38,8);Bt.rotateZ(Math.PI/2),this.wheelMeshes=[];for(let xt=0;xt<4;xt++){const ut=new jt,Ot=new B(st,St);Ot.castShadow=!0;const Ft=new B(dt,s),ae=new B(Bt,i);ut.add(Ot),ut.add(Ft),ut.add(ae),this.scene.add(ut),this.wheelMeshes.push(ut)}}reset(t=0,e=1.1,n=8){this.chassisBody.position.set(t,e,n),this.chassisBody.quaternion.set(0,0,0,1),this.chassisBody.velocity.set(0,0,0),this.chassisBody.angularVelocity.set(0,0,0),this.steering=0;for(let i=0;i<4;i++)this.vehicle.applyEngineForce(0,i),this.vehicle.setBrake(0,i),this.vehicle.setSteeringValue(0,i)}resetUpright(){const t=this.chassisBody.position,e=new I(0,0,-1).applyQuaternion(this.mesh.quaternion),n=Math.atan2(-e.x,-e.z);this.chassisBody.position.set(t.x,Math.max(1.2,t.y+.5),t.z),this.chassisBody.quaternion.setFromEuler(0,n,0),this.chassisBody.angularVelocity.set(0,0,0)}bringToStop(){this.chassisBody.velocity.set(0,0,0),this.chassisBody.angularVelocity.set(0,0,0),this.steering=0,this.isBoosting=!1,this.isDrifting=!1;for(let t=0;t<4;t++)this.vehicle.applyEngineForce(0,t),this.vehicle.setBrake(28,t),this.vehicle.setSteeringValue(0,t);for(const t of this.boostFlames)t.visible=!1}updateControls(t,e){const n=typeof t.throttleAxis=="number"&&Math.abs(t.throttleAxis)>.05,i=n?we.clamp(t.throttleAxis,-1,1):(t.forward?1:0)-(t.backward?1:0),r=typeof t.steerAxis=="number"&&Math.abs(t.steerAxis)>.01?we.clamp(t.steerAxis,-1,1):(t.left?1:0)-(t.right?1:0),a=t.handbrake,c=t.boost,l=new Ci(this.chassisBody.quaternion.x,this.chassisBody.quaternion.y,this.chassisBody.quaternion.z,this.chassisBody.quaternion.w),h=new I(0,0,-1).applyQuaternion(l),u=new I(1,0,0).applyQuaternion(l),d=new I(this.chassisBody.velocity.x,this.chassisBody.velocity.y,this.chassisBody.velocity.z);this.forwardSpeedMs=d.dot(h),this.lateralSpeedMs=d.dot(u),this.speedMs=Math.hypot(d.x,d.z),this.speedKmh=this.speedMs*3.6;const f=we.lerp(.66,.42,Math.min(1,this.speedMs/25)),p=r*f;this.steering=we.lerp(this.steering,p,Math.min(1,e*14)),this.vehicle.setSteeringValue(this.steering,0),this.vehicle.setSteeringValue(this.steering,1);const v=i>.05,g=i<-.05;this.isBoosting=c&&(v||this.forwardSpeedMs>2.5);const m=this.isBoosting?34:23,y=this.isBoosting?2750:1850;let _=0,x=0,E=0;if(v){if(this.forwardSpeedMs<-1.5)x=68,E=68;else if(this.forwardSpeedMs<m){const b=n?Math.max(.45,Math.abs(i)):1;_=y*b}}else g?this.forwardSpeedMs>1.5?(x=72,E=72):this.forwardSpeedMs>-14&&(_=-1350*(n?Math.max(.45,Math.abs(i)):1)):(x=4.2,E=4.2);if(this.isBoosting&&this.forwardSpeedMs<m&&!g){_=Math.max(_,2750);const b=14*this.chassisBody.mass;this.chassisBody.applyForce(new S(h.x*b,0,h.z*b),this.chassisBody.position)}if(a)E=36,this.vehicle.wheelInfos[2].frictionSlip=1.15,this.vehicle.wheelInfos[3].frictionSlip=1.15,this.vehicle.wheelInfos[0].frictionSlip=5.6,this.vehicle.wheelInfos[1].frictionSlip=5.6,Math.abs(r)>.05&&this.speedMs>5&&(this.chassisBody.angularVelocity.y+=r*2*e);else if(this.vehicle.wheelInfos[0].frictionSlip=5.8,this.vehicle.wheelInfos[1].frictionSlip=5.8,this.vehicle.wheelInfos[2].frictionSlip=5.4,this.vehicle.wheelInfos[3].frictionSlip=5.4,Math.abs(r)>.1&&this.speedMs>4&&this.vehicle.numWheelsOnGround>=2){const b=this.forwardSpeedMs>=-.5?1:-1;this.chassisBody.angularVelocity.y+=r*b*.95*e}else Math.abs(r)<.05&&(this.chassisBody.angularVelocity.y*=Math.pow(.18,e));this.vehicle.applyEngineForce(_*.45,0),this.vehicle.applyEngineForce(_*.45,1),this.vehicle.applyEngineForce(_*.85,2),this.vehicle.applyEngineForce(_*.85,3),this.vehicle.setBrake(x,0),this.vehicle.setBrake(x,1),this.vehicle.setBrake(E,2),this.vehicle.setBrake(E,3),new I(0,1,0).applyQuaternion(l).y<.35?this.resetUpright():(this.chassisBody.angularVelocity.x*=.92,this.chassisBody.angularVelocity.z*=.92);const T=Math.abs(this.lateralSpeedMs);this.isDrifting=this.vehicle.numWheelsOnGround>=2&&this.speedMs>6.5&&(T>3.6||a&&this.speedMs>8),this.driftIntensity=this.isDrifting?we.clamp((T-2.5)/10+(a?.35:0),.15,1):0;const C=g&&this.forwardSpeedMs>1||a;this.taillightMat.emissiveIntensity=C?2.4:.6;for(const b of this.boostFlames)if(b.visible=this.isBoosting,this.isBoosting){const w=.8+Math.random()*.55;b.scale.set(1,1,w)}}syncVisuals(){this.mesh.position.set(this.chassisBody.position.x,this.chassisBody.position.y,this.chassisBody.position.z),this.mesh.quaternion.set(this.chassisBody.quaternion.x,this.chassisBody.quaternion.y,this.chassisBody.quaternion.z,this.chassisBody.quaternion.w);for(let t=0;t<this.vehicle.wheelInfos.length;t++){this.vehicle.updateWheelTransform(t);const e=this.vehicle.wheelInfos[t].worldTransform,n=this.wheelMeshes[t];n.position.set(e.position.x,e.position.y,e.position.z),n.quaternion.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w)}}setBirthdayCrown(t){this.crownGroup&&(this.crownGroup.visible=!!t)}setStoryAccessories({bow:t=!1,flower:e=!1,flowerColor:n="#f472b6",pennant:i=!1,crown:s=!1}={}){this.bowGroup&&(this.bowGroup.visible=!!t),this.flowerGroup&&(this.flowerGroup.visible=!!e,this.flowerPetalMat&&n&&(this.flowerPetalMat.color.set(n),this.flowerPetalMat.emissive.set(n))),this.pennantGroup&&(this.pennantGroup.visible=!!i),this.crownGroup&&(this.crownGroup.visible=!!s)}setNightIntensity(t){this.headlightBeamMat&&(this.headlightBeamMat.opacity=t*.18),this.headlightMat&&(this.headlightMat.emissiveIntensity=.8+t*2),this.underglowMat&&(this.underglowMat.opacity=.08+t*.28)}getRearWheelWorldPositions(){const t=[];for(const e of[2,3]){const n=this.wheelMeshes[e];t.push(new I(n.position.x,Math.max(.15,n.position.y-.28),n.position.z))}return t}}const m_=["#ef4444","#3b82f6","#10b981","#f59e0b","#a855f7","#ec4899","#06b6d4"],g_=["#1e293b","#334155","#475569","#1d4ed8","#78350f"],v_=["#fbd3b6","#f3c19d","#d99b6c","#9c6644"],x_=["#1f2937","#78350f","#d97706","#9ca3af"],gi={torso:new it(.46,.62,.26),head:new it(.32,.32,.32),hair:new it(.34,.12,.34),arm:new it(.15,.54,.15),leg:new it(.18,.62,.18)},y_={torso:new I(0,1.02,0),head:new I(0,1.54,0),leftArm:new I(-.33,1.02,0),rightArm:new I(.33,1.02,0),leftLeg:new I(-.13,.36,0),rightLeg:new I(.13,.36,0)};function rd({width:o,height:t,bgColor:e,borderColor:n,font:i,text:s}){const r=document.createElement("canvas");r.width=o,r.height=t;const a=r.getContext("2d");if(a){const u=o-24,d=t-20;a.fillStyle=e,a.beginPath(),a.roundRect(12,10,u,d,d/2),a.fill(),a.lineWidth=4,a.strokeStyle=n,a.stroke(),a.font=i,a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fef08a",a.fillText(s,o/2,t/2+1)}const c=new Js(r);return c.colorSpace=Be,new sr({map:c,transparent:!0,depthWrite:!1})}let $r=null;function __(){return $r||($r=rd({width:256,height:80,bgColor:"rgba(15, 23, 42, 0.82)",borderColor:"#facc15",font:'900 34px "Trebuchet MS", system-ui, sans-serif',text:"Deepak"})),$r}let Kr=null;function w_(){return Kr||(Kr=rd({width:320,height:88,bgColor:"rgba(88, 28, 135, 0.9)",borderColor:"#fde047",font:'900 32px "Trebuchet MS", system-ui, sans-serif',text:"🥳 Party Deepak"})),Kr}class ih{constructor(t,e,n,i,s,r={}){this.scene=t,this.physicsWorld=e,this.worldMaterial=n,this.sidewalkNodes=i,this.buildingBoxes=s||[],this.isParty=!!r.isParty,this.partyIndex=r.partyIndex??-1,this.partyHome=r.homePos?r.homePos.clone():null,this.cheerTarget=null,this.cheerCenter=null,this.inactive=!1,this.state="walk",this.walkSpeed=1.55+Math.random()*.65,this.fleeSpeed=2.55+Math.random()*.65,this.animTime=Math.random()*10,this.currentNode=null,this.prevNodeId=-1,this.targetPos=new I,this.laneOffset=new I((Math.random()-.5)*1.5,0,(Math.random()-.5)*1.5),this.ragdollTimer=0,this.ragdollDuration=4.2,this.ragdollBodies=[],this.ragdollConstraints=[],this._buildVisuals(),this.isParty&&this.partyHome?this.spawnAtPartyHome():this.respawn(null)}_buildVisuals(){const t=n=>n[Math.floor(Math.random()*n.length)];this.materials={shirt:new ct({color:t(m_)}),pants:new ct({color:t(g_)}),skin:new ct({color:t(v_)}),hair:new ct({color:t(x_)})},this.rig=new jt,this.parts={torso:new B(gi.torso,this.materials.shirt),head:new B(gi.head,this.materials.skin),leftArm:new B(gi.arm,this.materials.shirt),rightArm:new B(gi.arm,this.materials.shirt),leftLeg:new B(gi.leg,this.materials.pants),rightLeg:new B(gi.leg,this.materials.pants)};const e=new B(gi.hair,this.materials.hair);if(e.position.set(0,.14,0),this.parts.head.add(e),this.isParty){const n=new ct({color:"#ec4899"}),i=new B(new Te(.19,.42,8),n);i.position.set(0,.36,0),this.parts.head.add(i);const s=new Dt({color:"#fde047"}),r=new B(new Ae(.07,6,6),s);r.position.set(0,.58,0),this.parts.head.add(r);const a=new Dt({color:"#fde047",transparent:!0,opacity:.78,side:fe,depthWrite:!1});this.partyRing=new B(new Ai(1.4,1.85,24),a),this.partyRing.rotation.x=-Math.PI/2,this.partyRing.position.y=-.08,this.rig.add(this.partyRing);const c=new Dt({color:"#f472b6",transparent:!0,opacity:.24,side:fe,depthWrite:!1,blending:yn});this.partyBeam=new B(new Ut(.65,1.15,26,12,1,!0),c),this.partyBeam.position.y=13,this.rig.add(this.partyBeam)}Object.values(this.parts).forEach(n=>{n.castShadow=!0,this.rig.add(n)}),this.nameSprite=new oc(this.isParty?w_():__()),this.nameSprite.position.set(0,this.isParty?2.45:2.15,0),this.nameSprite.scale.set(this.isParty?1.95:1.45,this.isParty?.54:.45,1),this.rig.add(this.nameSprite),this._resetRigLocalTransforms(),this.scene.add(this.rig),this.ragdollGroup=new jt,this.ragdollGroup.visible=!1,this.scene.add(this.ragdollGroup)}_resetRigLocalTransforms(){for(const[t,e]of Object.entries(this.parts))e.parent!==this.rig&&this.rig.add(e),e.position.copy(y_[t]),e.rotation.set(0,0,0),e.quaternion.identity()}_setOpacity(t){const e=t<.999;for(const n of Object.values(this.materials))n.transparent=e,n.opacity=t}spawnAtPartyHome(){this.partyHome&&(this._cleanupRagdollPhysics(),this._resetRigLocalTransforms(),this._setOpacity(1),this.inactive=!1,this.cheerTarget=null,this.cheerCenter=null,this.ragdollGroup.visible=!1,this.rig.visible=!0,this.state="walk",this.ragdollTimer=0,this.rig.position.set(this.partyHome.x,.14,this.partyHome.z))}respawn(t){this._cleanupRagdollPhysics(),this._resetRigLocalTransforms(),this._setOpacity(1),this.inactive=!1,this.cheerTarget=null,this.cheerCenter=null,this.ragdollGroup.visible=!1,this.rig.visible=!0,this.state="walk",this.ragdollTimer=0;let e=this.sidewalkNodes[Math.floor(Math.random()*this.sidewalkNodes.length)];if(t)for(let n=0;n<15;n++){const i=this.sidewalkNodes[Math.floor(Math.random()*this.sidewalkNodes.length)],s=i.x-t.x,r=i.z-t.z;if(s*s+r*r>196){e=i;break}}this.currentNode=e,this.prevNodeId=-1,this.rig.position.set(e.x+this.laneOffset.x,.14,e.z+this.laneOffset.z),this._pickNextTarget()}_pickNextTarget(){if(!this.currentNode||this.currentNode.neighbors.length===0)return;const t=this.currentNode.neighbors,e=t.length>1?t.filter(i=>i!==this.prevNodeId):t,n=e[Math.floor(Math.random()*e.length)];this.prevNodeId=this.currentNode.id,this.currentNode=this.sidewalkNodes[n],this.targetPos.set(this.currentNode.x+this.laneOffset.x,.14,this.currentNode.z+this.laneOffset.z)}getWorldPosition(t=new I){if(this.state==="ragdoll"&&this.ragdollBodies.length>0){const e=this.ragdollBodies[0].position;return t.set(e.x,e.y,e.z)}return t.copy(this.rig.position).add(new I(0,1,0))}triggerHit(t,e){if(this.state==="ragdoll")return!1;this.state="ragdoll",this.ragdollTimer=0,this.rig.updateMatrixWorld(!0);const n={};for(const[x,E]of Object.entries(this.parts)){const M=new I,T=new Ci;E.getWorldPosition(M),E.getWorldQuaternion(T),n[x]={pos:M,quat:T}}this.rig.visible=!1,this.ragdollGroup.visible=!0;for(const x of Object.values(this.parts))this.ragdollGroup.add(x);const i=this.worldMaterial,s=(x,E,M)=>{const{pos:T,quat:C}=n[x],b=new mt({mass:M,material:i,linearDamping:.08,angularDamping:.15,collisionFilterGroup:Jt.RAGDOLL,collisionFilterMask:Jt.WORLD|Jt.CAR|Jt.RAGDOLL});return b.addShape(E),b.position.set(T.x,T.y,T.z),b.quaternion.set(C.x,C.y,C.z,C.w),this.physicsWorld.addBody(b),this.ragdollBodies.push(b),{body:b,mesh:this.parts[x]}},r=s("torso",new Qe(new S(.22,.3,.13)),32),a=s("head",new Fx(.17),7),c=s("leftArm",new Qe(new S(.075,.26,.075)),5),l=s("rightArm",new Qe(new S(.075,.26,.075)),5),h=s("leftLeg",new Qe(new S(.09,.3,.09)),9),u=s("rightLeg",new Qe(new S(.09,.3,.09)),9);this.ragdollPartMap=[r,a,c,l,h,u];const d=(x,E,M,T)=>{const C=new hx(x,E,M,T,1e6);this.physicsWorld.addConstraint(C),this.ragdollConstraints.push(C)};d(r.body,new S(0,.34,0),a.body,new S(0,-.18,0)),d(r.body,new S(-.31,.24,0),c.body,new S(0,.24,0)),d(r.body,new S(.31,.24,0),l.body,new S(0,.24,0)),d(r.body,new S(-.13,-.32,0),h.body,new S(0,.28,0)),d(r.body,new S(.13,-.32,0),u.body,new S(0,.28,0));const f=new I(e.x,0,e.z),p=f.length(),v=n.torso.pos,g=new I(v.x-t.x,0,v.z-t.z);g.lengthSq()>.001&&g.normalize();const m=p>.5?f.clone().normalize().lerp(g,.35).normalize():g,y=p*1.2+5,_=Math.min(18,4.2+p*.42);for(const{body:x}of this.ragdollPartMap){const E=.85+Math.random()*.35;x.velocity.set(m.x*y*E,_*(.9+Math.random()*.25),m.z*y*E),x.angularVelocity.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14)}return!0}_cleanupRagdollPhysics(){for(const t of this.ragdollConstraints)this.physicsWorld.removeConstraint(t);this.ragdollConstraints=[];for(const t of this.ragdollBodies)this.physicsWorld.removeBody(t);this.ragdollBodies=[],this.ragdollPartMap=null}update(t,e,n){if(this.inactive)return;if(this.state==="ragdoll"){if(this.ragdollTimer+=t,this.ragdollPartMap)for(const{body:p,mesh:v}of this.ragdollPartMap)v.position.set(p.position.x,p.position.y,p.position.z),v.quaternion.set(p.quaternion.x,p.quaternion.y,p.quaternion.z,p.quaternion.w);if(this.ragdollTimer>=this.ragdollDuration-.85){const p=Math.max(0,(this.ragdollDuration-this.ragdollTimer)/.85);this._setOpacity(p)}this.ragdollTimer>=this.ragdollDuration&&(this.isParty?(this._cleanupRagdollPhysics(),this.ragdollGroup.visible=!1,this.rig.visible=!1,this.inactive=!0):this.respawn(e));return}if(this.isParty&&this.partyHome){this.animTime+=t*7.5;const p=this.animTime*.25+this.partyIndex*2;this.rig.position.set(this.partyHome.x+Math.cos(p)*1.6,.14+Math.abs(Math.sin(this.animTime*.9))*.28,this.partyHome.z+Math.sin(p)*1.6),this.rig.rotation.y=Math.atan2(e.x-this.rig.position.x,e.z-this.rig.position.z);const v=Math.sin(this.animTime);this.parts.leftArm.rotation.x=-2.4+v*.55,this.parts.rightArm.rotation.x=-2.4-v*.55,this.parts.leftLeg.rotation.x=v*.4,this.parts.rightLeg.rotation.x=-v*.4;return}if(this.state==="cheer"&&this.cheerTarget){const p=this.rig.position,v=this.cheerTarget.x-p.x,g=this.cheerTarget.z-p.z,m=Math.hypot(v,g);if(m>.45){p.x+=v/m*4.2*t,p.z+=g/m*4.2*t,p.y=.14,this.rig.rotation.y=Math.atan2(v,g),this.animTime+=t*11;const _=Math.sin(this.animTime);this.parts.leftArm.rotation.x=-2.1+_*.4,this.parts.rightArm.rotation.x=-2.1-_*.4,this.parts.leftLeg.rotation.x=_*.65,this.parts.rightLeg.rotation.x=-_*.65}else{this.animTime+=t*8.5,p.y=.14+Math.abs(Math.sin(this.animTime*.9))*.34,this.cheerCenter&&(this.rig.rotation.y=Math.atan2(this.cheerCenter.x-p.x,this.cheerCenter.z-p.z));const y=Math.sin(this.animTime);this.parts.leftArm.rotation.x=-2.65+y*.42,this.parts.rightArm.rotation.x=-2.65-y*.42,this.parts.leftLeg.rotation.x=y*.28,this.parts.rightLeg.rotation.x=-y*.28}return}const i=this.rig.position,s=i.x-e.x,r=i.z-e.z,a=s*s+r*r,c=n>4?9.5:5.5;if(a<c*c)this.state="flee";else if(this.state==="flee"&&a>225){this.state="walk";let p=this.sidewalkNodes[0],v=1/0;for(const g of this.sidewalkNodes){const m=(g.x-i.x)**2+(g.z-i.z)**2;m<v&&(v=m,p=g)}this.currentNode=p,this.targetPos.set(p.x+this.laneOffset.x,.14,p.z+this.laneOffset.z)}let l=0,h=0,u=this.walkSpeed;if(this.state==="flee"){const p=Math.max(.01,Math.sqrt(a));l=s/p,h=r/p,u=this.fleeSpeed}else{const p=this.targetPos.x-i.x,v=this.targetPos.z-i.z,g=Math.hypot(p,v);g<.65?this._pickNextTarget():(l=p/g,h=v/g)}const d=on.boundaryHalfSize-4;i.x=we.clamp(i.x+l*u*t,-d,d),i.z=we.clamp(i.z+h*u*t,-d,d);for(const p of this.buildingBoxes)if(i.x>p.minX&&i.x<p.maxX&&i.z>p.minZ&&i.z<p.maxZ){const v=i.x-p.minX,g=p.maxX-i.x,m=i.z-p.minZ,y=p.maxZ-i.z,_=Math.min(v,g,m,y);_===v?i.x=p.minX:_===g?i.x=p.maxX:_===m?i.z=p.minZ:i.z=p.maxZ}if(l!==0||h!==0){const p=Math.atan2(l,h);this.rig.rotation.y=p}this.animTime+=t*(this.state==="flee"?14:6.5);const f=Math.sin(this.animTime);this.state==="flee"?(this.parts.leftArm.rotation.x=-2.45+f*.45,this.parts.rightArm.rotation.x=-2.45-f*.45,this.parts.leftLeg.rotation.x=f*.85,this.parts.rightLeg.rotation.x=-f*.85):(this.parts.leftArm.rotation.x=-f*.48,this.parts.rightArm.rotation.x=f*.48,this.parts.leftLeg.rotation.x=f*.55,this.parts.rightLeg.rotation.x=-f*.55)}dispose(){this._cleanupRagdollPhysics(),this.scene.remove(this.rig),this.scene.remove(this.ragdollGroup),Object.values(this.materials).forEach(t=>t.dispose())}}class M_{constructor(t,e,n,i,s,r=42){this.scene=t,this.physicsWorld=e,this.worldMaterial=n,this.sidewalkNodes=i,this.buildingBoxes=s,this.pedestrians=[];for(let a=0;a<r;a++)this.pedestrians.push(new ih(t,e,n,i,s));this.partyPedestrians=[]}spawnPartyDeepaks(t){this.clearPartyDeepaks(),t.forEach((e,n)=>{const i=new ih(this.scene,this.physicsWorld,this.worldMaterial,this.sidewalkNodes,this.buildingBoxes,{isParty:!0,partyIndex:n,homePos:new I(e.x,.14,e.z)});this.partyPedestrians.push(i)})}clearPartyDeepaks(){for(const t of this.partyPedestrians)t.dispose();this.partyPedestrians=[]}_getNearestFrom(t,e){let n=null,i=1/0;for(const s of t){if(s.inactive||s.state==="ragdoll")continue;const r=s.rig.position.x-e.x,a=s.rig.position.z-e.z,c=r*r+a*a;c<i&&(i=c,n=s.rig.position)}return n}getNearestActivePos(t){return this._getNearestFrom(this.pedestrians,t)}getNearestPartyPos(t){return this._getNearestFrom(this.partyPedestrians,t)}update(t,e,n,i,s,r){const a=Math.hypot(n.x,n.z),c=i.clone().invert(),l=new I,h=new I,u=new I().lerpVectors(s,e,.5),d=this.partyPedestrians.length>0?[...this.pedestrians,...this.partyPedestrians]:this.pedestrians;for(const f of d)if(f.update(t,e,a),!f.inactive&&f.state!=="ragdoll"&&a>=1.1){f.getWorldPosition(h);const p=this._isInsideCarBox(h,e,c,l),v=!p&&this._isInsideCarBox(h,u,c,l);(p||v)&&f.triggerHit(e,n)&&r(h.clone(),a,f)}}_isInsideCarBox(t,e,n,i){return i.copy(t).sub(e).applyQuaternion(n),Math.abs(i.x)<1.75&&Math.abs(i.y)<1.85&&Math.abs(i.z)<2.85}celebrateAroundStage(t,e=10){let n=0;for(const i of this.pedestrians){if(n>=e)break;if(i.inactive||i.state==="ragdoll")continue;const s=n/e*Math.PI*2+.25,r=8.4,a=t.x+Math.cos(s)*r,c=t.z+Math.sin(s)*r;Math.hypot(i.rig.position.x-a,i.rig.position.z-c)>26&&i.rig.position.set(t.x+Math.cos(s)*16,.14,t.z+Math.sin(s)*16),i.state="cheer",i.cheerTarget=new I(a,.14,c),i.cheerCenter=t.clone(),n++}}resetAll(t){this.clearPartyDeepaks();for(const e of this.pedestrians)e.respawn(t)}}const Jr=[{id:"bakery",icon:"🧁",label:"Bakery"},{id:"flower_shop",icon:"💐",label:"Flowers"},{id:"railway_station",icon:"🚂",label:"Station"},{id:"apology_chase",icon:"😅",label:"Chase"},{id:"starlight_cafe",icon:"☕",label:"Cafe"},{id:"finale_stage",icon:"🎂",label:"Finale"}],fn=[{id:"bakery",number:1,total:6,type:"visit_landmark",landmarkId:"bakery",goal:1,targetCycle:.06,hudTitle:"STOP 1 OF 6 · BAKERY",hudObjective:"Drive to Sweet Spot Bakery",compassLabel:"Sweet Spot Bakery",promptText:"Collect Pastry Box",stampIcon:"🧁",stampLabel:"Bakery Note",introBadge:"CHAPTER 1 · MORNING SURPRISE",introSpeaker:"🧁 Baker Deepak",introTitle:"Good Morning, Prachi!",introText:"Happy Birthday, Prachi! 🎂 Deepak hid little birthday notes all over this city inside special keepsakes. Your very first clue is warm and freshly baked at Sweet Spot Bakery just ahead!",introTip:"Follow the glowing road arrows & 🧭 compass into the glowing bay outside the Bakery — park gently to collect your pastry!",introBtn:"DRIVE TO BAKERY →",reveal:{kind:"pastry",speaker:"🧁 Baker Deepak",header:"SWEET SPOT BAKERY",choicePrompt:"Pick your birthday pastry first!",choices:[{id:"choco",label:"Chocolate Truffle",icon:"🍫",reply:"Classic choice! Extra glossy chocolate & a secret note tucked under the ribbon."},{id:"berry",label:"Strawberry Cream",icon:"🍓",reply:"Sweet & bright — just like today! A folded note is tucked right inside."}],actionLabel:"TAP TO UNWRAP PASTRY 🎁",itemTitle:"Hidden Note in the Pastry",message:"Congratulations! Tum officially certified ho: 40% attitude, 30% gussa, 20% stubbornness aur 10% unexplained sweetness. 😂 Percentage scientifically verified nahi hai, objections entertain nahi kiye jayenge.",nextHint:"Next clue → Follow the arrows to Blossom Flower Shop! 💐",continueBtn:"TO FLOWER SHOP →"},reward:{bow:!0}},{id:"flower_shop",number:2,total:6,type:"visit_landmark",landmarkId:"flower_shop",goal:1,targetCycle:.16,hudTitle:"STOP 2 OF 6 · FLOWERS",hudObjective:"Visit Blossom Flower Shop",compassLabel:"Flower Shop",promptText:"Pick Up Bouquet",stampIcon:"💐",stampLabel:"Flower Tag",reveal:{kind:"bouquet",speaker:"💐 Florist Deepak",header:"BLOSSOM FLOWER SHOP",choicePrompt:"Choose a bouquet to tie on your car!",choices:[{id:"roses",label:"Pink Roses",icon:"🌹",color:"#f472b6",reply:"Tied with a silky ribbon — matching your birthday glow!"},{id:"sunflowers",label:"Sunflowers",icon:"🌻",color:"#facc15",reply:"Bright and unstoppable energy — pinned right onto your ride!"}],actionLabel:"TAP TO UNTIE RIBBON 🎀",itemTitle:"Secret Tag on the Bouquet",message:"Tumhari thodi si zid, thoda sa gussa, random reactions aur apna alag attitude... ye sab tumhari personality ka part hain. 😂 Bas apni happiness aur peace compromise kiye bina apne unique self ko enjoy karti rehna.",nextHint:"Next clue → Head North to Central Railway Station! 🚂",continueBtn:"TO THE STATION →"},reward:{flower:!0}},{id:"railway_station",number:3,total:6,type:"visit_landmark",landmarkId:"railway_station",goal:1,targetCycle:.28,hudTitle:"STOP 3 OF 6 · STATION",hudObjective:"Get Ticket at Railway Station",compassLabel:"Railway Station",promptText:"Collect Train Ticket",stampIcon:"🚂",stampLabel:"Train Ticket",reveal:{kind:"ticket",speaker:"🚂 Station Master Deepak",header:"CENTRAL RAILWAY STATION",choicePrompt:"Which seat on the Birthday Express?",choices:[{id:"window",label:"Window Seat",icon:"🌤️",seatLabel:"COACH P1 · SEAT 01 (WINDOW)",reply:"Best views reserved just for the Birthday Queen!"},{id:"chai",label:"Chai + Side Lower",icon:"☕",seatLabel:"COACH P1 · SIDE LOWER",reply:"Cozy corner seat + unlimited masala chai vibes!"}],actionLabel:"TAP TO STAMP TICKET 🎫",itemTitle:"PRACHI EXPRESS · TICKET #01",ticketRoute:"TODAY → 2027 & BEYOND",message:"I hope 2027 tumhare liye opportunities se bhara ho. Tum jo bhi professionally karna chahti ho, usmein tumhe achhi growth mile. Tumhari mehnat ka result mile aur tumhe apni capabilities prove karne ke liye baar-baar kisi ke validation ki zaroorat na pade.",nextHint:"Wait… Deepak ran into the streets! Bump 3 runaway Deepaks to continue! 😅",continueBtn:"CATCH DEEPAKS →"},reward:{pennant:!0}},{id:"apology_chase",number:4,total:6,type:"catch_deepaks",goal:3,targetCycle:.44,hudTitle:"STOP 4 OF 6 · CHASE",hudObjective:"Bump 3 Runaway Deepaks",compassLabel:"Nearest Deepak",stampIcon:"😅",stampLabel:"Apology Chase",completeBadge:"ALL 3 CAUGHT! 😂",completeSpeaker:"😅 Deepak",completeTitle:"Okay Okay — Maafi! 😂",completeText:"Dekho to kitne Deepak kuchal diye tumne! All playful sorries officially collected. Dusk is rolling in and fairy lights just turned on at Starlight Cafe — go grab your evening cup & note!",completeTip:"Follow the glowing road arrows to Starlight Cafe! ☕",completeBtn:"TO STARLIGHT CAFE →"},{id:"starlight_cafe",number:5,total:6,type:"visit_landmark",landmarkId:"starlight_cafe",goal:1,targetCycle:.54,hudTitle:"STOP 5 OF 6 · CAFE",hudObjective:"Cruise to Starlight Cafe",compassLabel:"Starlight Cafe",promptText:"Read Cup Sleeve",stampIcon:"☕",stampLabel:"Cafe Note",reveal:{kind:"coffee",speaker:"☕ Barista Deepak",header:"STARLIGHT CAFE",choicePrompt:"One cozy evening drink before the finale?",choices:[{id:"coldcoffee",label:"Iced Caramel Coffee",icon:"🧋",reply:"Chilled, sweet, and zero bitterness — poured fresh!"},{id:"hotchoco",label:"Hot Chocolate",icon:"☕",reply:"Extra marshmallows on top for this starry night!"}],actionLabel:"TAP TO PEEK UNDER SLEEVE ✨",itemTitle:"Message on the Cup Sleeve",message:"Tumne ek baar kaha tha ki tum blessings se zyada mehnat par believe karti ho. I really hope tumhari ye mentality hamesha bani rahe. Bas mehnat karte waqt apne aap ko credit dena bhi seekhna. Har achievement ko chhota samajhkar ignore mat kar dena.",nextHint:"Final Stop → Follow the pink-gold sky beacon straight to Birthday Plaza! 🎂",continueBtn:"TO THE FINALE →"},reward:{sparkle:!0}},{id:"finale_stage",number:6,total:6,type:"reach_stage",goal:1,targetCycle:.76,hudTitle:"FINALE · STOP 6 OF 6",hudObjective:"Reach Birthday Plaza",compassLabel:"Birthday Cake Stage",stampIcon:"🎂",stampLabel:"Birthday Plaza",stagePrimaryPos:{x:0,z:0},stageFallbackPos:{x:0,z:-50}}],Ji={apologies:["SORRY PRACHI!","FORGIVE ME! 😅","OKAY MY BAD!","MERCY PRACHI!"],celebration:["HAPPY BDAY PRACHI! 🎂","PARTY TIME! 🥳","FOR PRACHI! 💖","BIRTHDAY CHEER! ✨"],gift:["CLUE UNLOCKED! 🎁","STAMP EARNED! 💖","SWEET NOTE! ✨"],party:["PARTY BUMP! 🥳","HAPPY BIRTHDAY! 🎈","WOOHOO PRACHI! 🌟"]},Qr={badge:"🌻 HAPPY NEW YEAR & 13 JAN BIRTHDAY 🦋",title:"Happy New Year, Prachi! 💛",paragraphs:["Well, finally game complete! 😂💛","Toh janaab, itne saare messages padh hi liye hain,<br>kuch tareefein thi, kuch wishes, kuch lafz dil se nikle hain...","Tum mein bahut si khoobiyan hain, shayad tumne khud bhi na jaani hon,<br>kuch tumhari baaton mein chhupi hain, kuch tumhari aadaton mein,<br>kuch tumhare dreams mein dikhti hain,<br>aur kuch us mehnat mein, jiska shor tum kabhi machati nahi ho.","Bas ek chhoti si wish hai,<br>ki aane wala saal sirf calendar ke panne na badle,<br>balki tumhari zindagi mein kuch khoobsurat kahaaniyan bhi jod de.","Tumhare career ko nayi udaan mile,<br>tumhare sapnon ko ek nayi pehchaan mile,<br>apne dum par itna kuch achieve karo,<br>ki tumhe khud par aur apni mehnat par naaz ho.","Family ke chehron par tumhari wajah se muskaan aaye,<br>tumhari har chhoti-badi koshish apni manzil tak jaaye,<br>aur bheed mein bhi tum apni ek alag pehchaan bana paaye.","Kabhi khud ke liye bhi thoda waqt nikaal lena,<br>har chhoti baat ko dil par na lena,<br>health ka khayaal rakhna, stress ko thoda kam karna,<br>aur bina kisi wajah ke bhi kabhi khulkar hans lena.","Zindagi mein har sawaal ka jawaab turant milna zaroori nahi,<br>har raaste ka manzil tak pahunchna bhi zaroori nahi,<br>kabhi rukna, kabhi seekhna, kabhi galtiyan bhi karna,<br>bas khud par yakeen rakhna aur aage badhte rehna.","Aur haan, ek baat hamesha yaad rakhna...","<strong>Tumhari kahaani abhi baaki hai,<br>tumhari udaan abhi baaki hai,<br>jo khwaab aankhon mein saja rakhe hain,<br>un khwaabon ki haqeeqat banna abhi baaki hai.</strong>","I genuinely hope ki tumhe woh sab mile<br>jiske liye tum mehnat karti ho,<br>woh saari khushiyan milein jinki tum haqdaar ho,<br>aur woh sukoon mile jo kabhi-kabhi duniya ki bhaag-daud mein peeche chhoot jaata hai.","So keep smiling, keep growing, keep surprising yourself...","<strong>May you always find a reason to smile,<br>a dream worth chasing,<br>and the courage to become everything you wish to be.</strong>","Here's wishing you a beautiful year ahead!","<strong>Happy New Year, Prachi! 🌻💛 and happy birthday butterfly i know it's 13 jan... yet for you an entrance of a new year</strong>"],signature:"— With lots of love & infinite sorries, Deepak 💖"},S_=[{id:"birthday_plaza",icon:"🎂",name:"Birthday Plaza",subtitle:"Heart of the Celebration",color:"#fde047",circle:{x:0,z:0,r:15}},{id:"station_road",icon:"🚂",name:"Central Station Road",subtitle:"Platform 1 · Prachi Express",color:"#38bdf8",bounds:{minX:-20,maxX:70,minZ:-116,maxZ:-58}},{id:"bakery_lane",icon:"🧁",name:"Sweet Spot Bakery Lane",subtitle:"Fresh Pastries & Morning Vibes",color:"#f472b6",bounds:{minX:-50,maxX:0,minZ:-50,maxZ:0}},{id:"blossom_corner",icon:"💐",name:"Blossom Corner",subtitle:"Bouquets & Garden Breeze",color:"#34d399",bounds:{minX:0,maxX:50,minZ:-50,maxZ:0}},{id:"starlight_district",icon:"☕",name:"Starlight District",subtitle:"Fairy Lights & Evening Notes",color:"#c084fc",bounds:{minX:-50,maxX:0,minZ:0,maxZ:50}},{id:"sunset_waterfront",icon:"🏖️",name:"Sunset Waterfront",subtitle:"Beach Drive & Mini Pier",color:"#2dd4bf",bounds:{minX:-95,maxX:95,minZ:92,maxZ:116}},{id:"carnival_corner",icon:"🎡",name:"Carnival Corner",subtitle:"Ferris Wheel & Night Lights",color:"#f472b6",bounds:{minX:54,maxX:102,minZ:4,maxZ:46}},{id:"fountain_park",icon:"⛲",name:"Fountain Park",subtitle:"Quiet Courtyard & Gardens",color:"#38bdf8",bounds:{minX:54,maxX:102,minZ:-46,maxZ:-4}},{id:"sunset_boulevard",icon:"🌅",name:"Sunset Boulevard",subtitle:"Eastside Birthday Cruise",color:"#fb923c",bounds:{minX:0,maxX:116,minZ:0,maxZ:116}},{id:"skyline_avenue",icon:"✨",name:"Skyline Avenue",subtitle:"North-East Overlook",color:"#60a5fa",bounds:{minX:50,maxX:116,minZ:-116,maxZ:0}},{id:"blossom_forest",icon:"🌲",name:"Blossom Forest",subtitle:"Hidden Grove, Pond & Fireflies",color:"#4ade80",bounds:{minX:-104,maxX:-50,minZ:4,maxZ:102}},{id:"westwood_heights",icon:"🌳",name:"Westwood Heights",subtitle:"Shady Sidewalks & Shortcuts",color:"#4ade80",bounds:{minX:-116,maxX:116,minZ:-116,maxZ:116}}],sh=[{id:"gift_forest",area:"Blossom Forest · Pond",x:-74.5,z:22,title:"🎁 Gift Box · Blossom Forest",note:"Kabhi apne aap ko itna seriously mat lena ki hasna hi bhool jao. Thodi masti, thodi bakwaas aur thodi si pagalpan wali energy maintain rakhna. Life already complicated hai, usse aur complicated banane ki zaroorat nahi."},{id:"gift_fountain",area:"Fountain Park",x:75,z:-15,title:"🎁 Gift Box · Fountain Park",note:"Mohalle ki aunties ho ya koi random person, har kisi ki apni opinion hoti hai. Lekin har opinion ko seriously lena zaroori nahi. Tum apni life mein kya kar rahi ho aur kahan jaana chahti ho, ye tumhare liye zyada important hona chahiye. Keep growing!"},{id:"gift_pier",area:"Sunset Waterfront",x:0,z:102,title:"🎁 Gift Box · Sunset Pier",note:"May your students always complete their homework, never trouble you unnecessarily aur fees bhi time par dein. 😂 Ye wish especially important hai because madam businesswoman bhi banne wali hain!"}],oh="turbo_whack_city_best_score",rh=["#f472b6","#fde047","#38bdf8","#c084fc","#fb7185","#34d399"];class b_{constructor({onStartStory:t,onStartArcade:e,onRestartArcade:n,onStoryContinue:i,onInteractPrompt:s,onRevealChoice:r,onRevealOpen:a,onRevealContinue:c,onOpenScrapbook:l,onCloseScrapbook:h,onFinaleCruise:u,onFinaleReplay:d,onOpenCard:f,onToggleMute:p}){this.mainMenuEl=document.getElementById("main-menu"),this.gameOverEl=document.getElementById("game-over"),this.storyModalEl=document.getElementById("story-modal"),this.finaleEl=document.getElementById("birthday-finale"),this.confettiLayerEl=document.getElementById("confetti-layer"),this.hudEl=document.getElementById("hud"),this.popupLayerEl=document.getElementById("popup-layer"),this.streakBannerEl=document.getElementById("streak-banner"),this.storyToastEl=document.getElementById("story-toast"),this.districtBannerEl=document.getElementById("district-banner"),this.districtIconEl=document.getElementById("district-icon"),this.districtNameEl=document.getElementById("district-name"),this.districtSubtitleEl=document.getElementById("district-subtitle"),this.districtTimerId=null,this.scoreEl=document.getElementById("hud-score"),this.hitsEl=document.getElementById("hud-hits"),this.comboWrapEl=document.getElementById("hud-combo-wrap"),this.comboEl=document.getElementById("hud-combo"),this.comboBarEl=document.getElementById("hud-combo-bar"),this.timerCardEl=document.getElementById("timer-card"),this.timerEl=document.getElementById("hud-timer"),this.todEl=document.getElementById("hud-tod"),this.questCardEl=document.getElementById("story-quest-card"),this.chapterLabelEl=document.getElementById("story-chapter-label"),this.progressCountEl=document.getElementById("story-progress-count"),this.objectiveTextEl=document.getElementById("story-objective-text"),this.progressBarEl=document.getElementById("story-progress-bar"),this.compassPillEl=document.getElementById("compass-pill"),this.compassArrowEl=document.getElementById("compass-arrow"),this.compassLabelEl=document.getElementById("compass-label"),this.compassDistEl=document.getElementById("compass-dist"),this.modalBadgeEl=document.getElementById("story-modal-badge"),this.modalSpeakerEl=document.getElementById("story-modal-speaker"),this.modalTitleEl=document.getElementById("story-modal-title"),this.modalTextEl=document.getElementById("story-modal-text"),this.modalTipEl=document.getElementById("story-modal-tip"),this.modalContinueBtn=document.getElementById("btn-story-continue"),this.finaleBadgeEl=document.getElementById("finale-badge"),this.finaleTitleEl=document.getElementById("finale-title"),this.finaleBodyEl=document.getElementById("finale-body"),this.finaleSigEl=document.getElementById("finale-signature"),this.finHitsEl=document.getElementById("fin-hits"),this.finScoreEl=document.getElementById("fin-score"),this.finStampsEl=document.getElementById("fin-stamps"),this.openCardBtn=document.getElementById("btn-open-card"),this.stampBarEl=document.getElementById("stamp-bar"),this.scrapbookBtn=document.getElementById("btn-scrapbook"),this.interactPromptEl=document.getElementById("interact-prompt"),this.interactTextEl=document.getElementById("interact-text"),this.revealModalEl=document.getElementById("reveal-modal"),this.revealHeaderEl=document.getElementById("reveal-header"),this.revealSpeakerEl=document.getElementById("reveal-speaker"),this.revealStepChoiceEl=document.getElementById("reveal-step-choice"),this.revealChoicePromptEl=document.getElementById("reveal-choice-prompt"),this.revealChoicesEl=document.getElementById("reveal-choices"),this.revealStepActionEl=document.getElementById("reveal-step-action"),this.revealReplyEl=document.getElementById("reveal-reply"),this.revealObjectBtn=document.getElementById("reveal-object-btn"),this.revealObjectArtEl=document.getElementById("reveal-object-art"),this.revealActionLabelEl=document.getElementById("reveal-action-label"),this.revealStepNoteEl=document.getElementById("reveal-step-note"),this.revealRevealedArtEl=document.getElementById("reveal-revealed-art"),this.revealItemTitleEl=document.getElementById("reveal-item-title"),this.revealMessageEl=document.getElementById("reveal-message"),this.revealNextHintEl=document.getElementById("reveal-next-hint"),this.revealContinueBtn=document.getElementById("btn-reveal-continue"),this.scrapbookModalEl=document.getElementById("scrapbook-modal"),this.scrapbookListEl=document.getElementById("scrapbook-list"),this._onRevealChoice=r,this._onRevealOpen=a,this._activeReveal=null,this._selectedChoice=null,this.speedEl=document.getElementById("hud-speed"),this.speedArcEl=document.getElementById("hud-speed-arc"),this.boostBadgeEl=document.getElementById("hud-boost-badge"),this.camBadgeEl=document.getElementById("hud-cam-badge"),this.menuBestWrapEl=document.getElementById("menu-best-wrap"),this.menuBestScoreEl=document.getElementById("menu-best-score"),this.goRecordBadgeEl=document.getElementById("go-record-badge"),this.goScoreEl=document.getElementById("go-score"),this.goHitsEl=document.getElementById("go-hits"),this.goComboEl=document.getElementById("go-combo"),this.goTopSpeedEl=document.getElementById("go-top-speed"),this.minimapCanvas=document.getElementById("minimap"),this.minimapCtx=this.minimapCanvas?this.minimapCanvas.getContext("2d"):null,this.streakTimerId=null,this.toastTimerId=null,this.muteBtn=document.getElementById("btn-mute"),document.getElementById("btn-start").addEventListener("click",t),document.getElementById("btn-start-arcade").addEventListener("click",e),document.getElementById("btn-restart").addEventListener("click",n),document.getElementById("btn-go-story").addEventListener("click",t),this.modalContinueBtn.addEventListener("click",i),this.interactPromptEl.addEventListener("click",()=>s==null?void 0:s()),this.revealObjectBtn.addEventListener("click",()=>this._handleRevealObjectTap()),this.revealContinueBtn.addEventListener("click",()=>c==null?void 0:c()),this.scrapbookBtn.addEventListener("click",()=>l==null?void 0:l()),document.getElementById("btn-scrapbook-close").addEventListener("click",()=>h==null?void 0:h()),document.getElementById("btn-finale-scrapbook").addEventListener("click",()=>l==null?void 0:l()),document.getElementById("btn-finale-cruise").addEventListener("click",u),document.getElementById("btn-finale-replay").addEventListener("click",d),this.openCardBtn.addEventListener("click",f),this.muteBtn.addEventListener("click",p),this.bestScore=this._loadBestScore(),this._refreshMenuBest(),this.updateStampBar(new Set)}_loadBestScore(){try{const t=Number(window.localStorage.getItem(oh)||0);return Number.isFinite(t)&&t>0?t:0}catch{return 0}}_saveBestScore(t){try{window.localStorage.setItem(oh,String(t))}catch{}}_refreshMenuBest(){!this.menuBestWrapEl||!this.menuBestScoreEl||(this.bestScore>0?(this.menuBestWrapEl.classList.remove("hidden"),this.menuBestScoreEl.textContent=this.bestScore.toLocaleString()):this.menuBestWrapEl.classList.add("hidden"))}showMainMenu(){this._refreshMenuBest(),this.mainMenuEl.classList.remove("hidden"),this.gameOverEl.classList.add("hidden"),this.storyModalEl.classList.add("hidden"),this.revealModalEl.classList.add("hidden"),this.scrapbookModalEl.classList.add("hidden"),this.interactPromptEl.classList.add("hidden"),this.finaleEl.classList.add("hidden"),this.hudEl.classList.add("hidden"),this.clearPopups()}showHUD(t="story"){this.mainMenuEl.classList.add("hidden"),this.gameOverEl.classList.add("hidden"),this.finaleEl.classList.add("hidden"),this.hudEl.classList.remove("hidden");const e=t==="arcade",n=t==="story",i=t==="free_birthday";this.timerCardEl.classList.toggle("hidden",!e),this.questCardEl.classList.toggle("hidden",!n),this.compassPillEl.classList.toggle("hidden",!n),this.stampBarEl.classList.toggle("hidden",!(n||i)),this.scrapbookBtn.classList.toggle("hidden",!(n||i)),this.openCardBtn.classList.toggle("hidden",!i),n||this.interactPromptEl.classList.add("hidden")}showStoryModal({badge:t,speaker:e,title:n,text:i,tip:s,buttonText:r}){this.modalBadgeEl.textContent=t,this.modalSpeakerEl.textContent=e,this.modalTitleEl.textContent=n,this.modalTextEl.textContent=i,this.modalTipEl.textContent=s,this.modalContinueBtn.textContent=r||"LET'S DRIVE! →",this.storyModalEl.classList.remove("hidden")}hideStoryModal(){this.storyModalEl.classList.add("hidden")}showStoryToast(t,e=4500){this.storyToastEl&&(this.storyToastEl.textContent=t,this.storyToastEl.classList.remove("hidden"),this.storyToastEl.style.animation="none",this.storyToastEl.offsetWidth,this.storyToastEl.style.animation="",this.storyToastEl.style.animationDuration=`${e}ms`,this.toastTimerId&&window.clearTimeout(this.toastTimerId),this.toastTimerId=window.setTimeout(()=>{this.storyToastEl.classList.add("hidden")},e))}setInteractPrompt(t,e=""){this.interactPromptEl&&(this.interactPromptEl.classList.toggle("hidden",!t),t&&(this.districtBannerEl&&this.districtBannerEl.classList.add("hidden"),e&&this.interactTextEl&&(this.interactTextEl.textContent=e)))}updateStampBar(t=new Set){this.stampBarEl&&(this.stampBarEl.innerHTML=Jr.map(e=>`<span class="stamp-dot${t.has(e.id)?" earned":""}" title="${e.label}">${e.icon}</span>`).join(""))}_buildRevealArt(t,e,n){if(t.kind==="pastry")return`<div class="art-pastry">${n?"💌":(e==null?void 0:e.id)==="berry"?"🍰":"🧁"}</div>`;if(t.kind==="bouquet")return`<div class="art-pastry">${n?"🎀":(e==null?void 0:e.id)==="sunflowers"?"🌻":"💐"}</div>`;if(t.kind==="ticket"){const s=(e==null?void 0:e.seatLabel)||"COACH P1 · SEAT 01";return`
        <div class="art-ticket">
          <div class="art-ticket-top">PRACHI EXPRESS · PLATFORM 1</div>
          <div class="art-ticket-route">${t.ticketRoute||"TODAY → BEST YEAR YET"}</div>
          <div class="art-ticket-seat">${s}</div>
          ${n?'<span class="art-ticket-stamp">✓ CONFIRMED</span>':""}
        </div>
      `}const i=(e==null?void 0:e.id)==="hotchoco"?"☕":"🧋";return`
      <div class="art-cup">
        <span style="font-size:2.4rem">${n?"✨":i}</span>
        <span>${n?"FOR PRACHI · WITH LOVE 💖":(e==null?void 0:e.label)||"COZY CUP"}</span>
      </div>
    `}showRevealModal(t){const e=t.reveal;this._activeReveal=e,this._selectedChoice=null,this.interactPromptEl.classList.add("hidden"),this.revealHeaderEl.textContent=e.header,this.revealSpeakerEl.textContent=e.speaker,this.revealChoicePromptEl.textContent=e.choicePrompt,this.revealChoicesEl.innerHTML="",e.choices.forEach(n=>{const i=document.createElement("button");i.type="button",i.className="choice-card",i.innerHTML=`<span class="choice-icon">${n.icon}</span><span>${n.label}</span>`,i.addEventListener("click",()=>{var s;this._selectedChoice=n,(s=this._onRevealChoice)==null||s.call(this,t,n),this.revealStepChoiceEl.classList.add("hidden"),this.revealReplyEl.textContent=n.reply,this.revealObjectBtn.classList.remove("is-opening"),this.revealObjectArtEl.innerHTML=this._buildRevealArt(e,n,!1),this.revealActionLabelEl.textContent=e.actionLabel,this.revealStepActionEl.classList.remove("hidden")}),this.revealChoicesEl.appendChild(i)}),this.revealStepChoiceEl.classList.remove("hidden"),this.revealStepActionEl.classList.add("hidden"),this.revealStepNoteEl.classList.add("hidden"),this.revealModalEl.classList.remove("hidden")}_handleRevealObjectTap(){var t;!this._activeReveal||this.revealStepActionEl.classList.contains("hidden")||this.revealObjectBtn.classList.contains("is-opening")||(this.revealObjectBtn.classList.add("is-opening"),(t=this._onRevealOpen)==null||t.call(this,this._activeReveal),window.setTimeout(()=>{this.revealStepActionEl.classList.add("hidden"),this.revealRevealedArtEl.innerHTML=this._buildRevealArt(this._activeReveal,this._selectedChoice,!0),this.revealItemTitleEl.textContent=this._activeReveal.itemTitle,this.revealMessageEl.textContent=this._activeReveal.message,this.revealNextHintEl.textContent=this._activeReveal.nextHint,this.revealContinueBtn.textContent=this._activeReveal.continueBtn||"CONTINUE →",this.revealStepNoteEl.classList.remove("hidden")},380))}hideRevealModal(){this.revealModalEl.classList.add("hidden"),this._activeReveal=null}showScrapbookModal(t=[],e=[],n=3){const i=new Map(t.map(a=>[a.id,a])),s=Jr.map(a=>{const c=i.get(a.id);if(!c)return`
          <div class="scrapbook-item locked">
            <div class="scrapbook-item-head"><span>🔒 ${a.icon} ${a.label}</span></div>
            <div class="scrapbook-item-body">Keep driving to unlock this birthday stamp!</div>
          </div>
        `;const l=c.choiceLabel?`<span class="scrapbook-choice-tag">${c.choiceLabel}</span>`:"";return`
        <div class="scrapbook-item">
          <div class="scrapbook-item-head">
            <span>${a.icon} ${c.title||a.label}</span>
            ${l}
          </div>
          <div class="scrapbook-item-body">${c.note}</div>
        </div>
      `}).join("");let r="";e.length>0?r=`
        <div class="scrapbook-item-head" style="margin-top:8px;">
          <span>🎁 Hidden Gift Boxes (${e.length} / ${n})</span>
        </div>
        ${e.map(a=>`
          <div class="scrapbook-item">
            <div class="scrapbook-item-head">
              <span>${a.title}</span>
              ${a.area?`<span class="scrapbook-choice-tag">${a.area}</span>`:""}
            </div>
            <div class="scrapbook-item-body">${a.note}</div>
          </div>
        `).join("")}
      `:r=`
        <div class="scrapbook-item locked" style="margin-top:6px;">
          <div class="scrapbook-item-head"><span>🎁 Hidden Gift Boxes (0 / ${n})</span></div>
          <div class="scrapbook-item-body">Explore Blossom Forest, Fountain Park, Carnival &amp; Sunset Pier to find glowing gift boxes!</div>
        </div>
      `,this.scrapbookListEl.innerHTML=s+r,this.scrapbookModalEl.classList.remove("hidden")}hideScrapbookModal(){this.scrapbookModalEl.classList.add("hidden")}showBirthdayFinale({badge:t,title:e,paragraphs:n,signature:i,hits:s,score:r,stampCount:a=6}){this.hudEl.classList.add("hidden"),this.storyModalEl.classList.add("hidden"),this.revealModalEl.classList.add("hidden"),this.scrapbookModalEl.classList.add("hidden"),this.interactPromptEl.classList.add("hidden"),this.finaleBadgeEl.textContent=t,this.finaleTitleEl.textContent=e,this.finaleBodyEl.innerHTML=n.map(c=>`<p>${c}</p>`).join(""),this.finaleSigEl.textContent=i,this.finHitsEl.textContent=String(s),this.finScoreEl.textContent=r.toLocaleString(),this.finStampsEl&&(this.finStampsEl.textContent=`${a} / ${Jr.length} ✨`),this._spawnConfetti(),this.finaleEl.classList.remove("hidden")}hideBirthdayFinale(){this.finaleEl.classList.add("hidden")}_spawnConfetti(){if(this.confettiLayerEl){this.confettiLayerEl.innerHTML="";for(let t=0;t<48;t++){const e=document.createElement("span");e.className="confetti-piece",e.style.left=`${Math.random()*100}%`,e.style.background=rh[t%rh.length],e.style.animationDelay=`${(Math.random()*2.4).toFixed(2)}s`,e.style.animationDuration=`${(2.8+Math.random()*2).toFixed(2)}s`,this.confettiLayerEl.appendChild(e)}}}showGameOver({score:t,hits:e,bestCombo:n,topSpeedKmh:i}){this.hudEl.classList.add("hidden"),this.gameOverEl.classList.remove("hidden"),this.goScoreEl.textContent=t.toLocaleString(),this.goHitsEl.textContent=String(e),this.goComboEl.textContent=`x${n}`,this.goTopSpeedEl.textContent=`${Math.round(i)} km/h`;const s=t>0&&t>this.bestScore;s&&(this.bestScore=t,this._saveBestScore(t)),this.goRecordBadgeEl&&this.goRecordBadgeEl.classList.toggle("hidden",!s)}setMuted(t){this.muteBtn.textContent=t?"🔇":"🔊"}updateStoryHUD({chapterLabel:t,objectiveText:e,progress:n,goal:i,compassAngleDeg:s,compassDist:r,compassLabel:a,showCompass:c}){t&&(this.chapterLabelEl.textContent=t),e&&(this.objectiveTextEl.textContent=e),typeof n=="number"&&typeof i=="number"&&i>0&&(this.progressCountEl.textContent=`${Math.min(n,i)} / ${i}`,this.progressBarEl.style.width=`${Math.min(100,n/i*100)}%`),this.compassPillEl&&(this.compassPillEl.classList.toggle("hidden",!c),c&&(this.compassArrowEl.style.transform=`rotate(${s.toFixed(1)}deg)`,this.compassLabelEl.textContent=a||"Target",this.compassDistEl.textContent=`${Math.max(0,Math.round(r))}m`))}updateHUD({score:t,hits:e,combo:n,comboRatio:i,timeLeft:s,speedKmh:r,boosting:a,cameraMode:c,timeOfDayLabel:l}){if(this.scoreEl.textContent=t.toLocaleString(),this.hitsEl.textContent=String(e),n>1&&i>0?(this.comboWrapEl.classList.remove("hidden"),this.comboEl.textContent=`x${n}`,this.comboBarEl.style.width=`${Math.max(0,Math.min(100,i*100))}%`):this.comboWrapEl.classList.add("hidden"),typeof s=="number"){const d=Math.max(0,Math.ceil(s)),f=Math.floor(d/60),p=d%60;this.timerEl.textContent=`${String(f).padStart(2,"0")}:${String(p).padStart(2,"0")}`,this.timerCardEl.classList.toggle("urgent",d<=10&&d>0)}l&&(this.todEl.textContent=l);const h=Math.round(r);this.speedEl.textContent=String(h);const u=Math.min(1,h/125);this.speedArcEl&&(this.speedArcEl.style.strokeDashoffset=`${(170*(1-u)).toFixed(1)}`),this.boostBadgeEl.classList.toggle("active",!!a),this.camBadgeEl.textContent=c==="hood"?"📷 HOOD":"📷 CHASE",document.body.classList.toggle("is-boosting",!!a)}updateMinimap(t,e,n,i={}){const s=this.minimapCtx;if(!s)return;const r=this.minimapCanvas.width,a=this.minimapCanvas.height,c=on.boundaryHalfSize,l=r/(c*2),h=v=>r/2+v*l,u=v=>a/2+v*l;s.clearRect(0,0,r,a),s.fillStyle="#090e1d",s.fillRect(0,0,r,a),s.strokeStyle="rgba(148, 163, 184, 0.12)",s.lineWidth=1;for(const v of on.roadCenters){const g=h(v),m=u(v);s.beginPath(),s.moveTo(g,0),s.lineTo(g,a),s.moveTo(0,m),s.lineTo(r,m),s.stroke()}s.fillStyle="#0891b2",s.fillRect(0,a-4,r,4),s.lineWidth=.8;const d=on.blockSize*l;for(const v of on.blockCenters)for(const g of on.blockCenters){const m=Ke.some(M=>M.x===v&&M.z===g),y=v===75&&g===25,_=v===75&&g===-25,x=h(v)-d/2,E=u(g)-d/2;m?(s.fillStyle="#166534",s.strokeStyle="rgba(74, 222, 128, 0.55)"):y?(s.fillStyle="#701a75",s.strokeStyle="rgba(244, 114, 182, 0.65)"):_?(s.fillStyle="#115e59",s.strokeStyle="rgba(45, 212, 191, 0.55)"):(s.fillStyle="#1e293b",s.strokeStyle="rgba(255, 255, 255, 0.08)"),s.fillRect(x,E,d,d),s.strokeRect(x,E,d,d)}for(const v of n)v.inactive||v.state==="ragdoll"||(s.fillStyle=v.state==="flee"?"#fb7185":"#facc15",s.beginPath(),s.arc(h(v.rig.position.x),u(v.rig.position.z),2.1,0,Math.PI*2),s.fill());if(i.exploreGifts)for(const v of i.exploreGifts)s.fillStyle="#f472b6",s.strokeStyle="#fef08a",s.lineWidth=1.5,s.beginPath(),s.arc(h(v.x),u(v.z),3.4,0,Math.PI*2),s.fill(),s.stroke();if(i.gifts)for(const v of i.gifts)s.fillStyle="#fde047",s.strokeStyle="#ec4899",s.lineWidth=1.8,s.beginPath(),s.arc(h(v.x),u(v.z),4.2,0,Math.PI*2),s.fill(),s.stroke();if(i.partyPeds)for(const v of i.partyPeds)v.inactive||v.state==="ragdoll"||(s.fillStyle="#f472b6",s.strokeStyle="#fde047",s.lineWidth=1.8,s.beginPath(),s.arc(h(v.rig.position.x),u(v.rig.position.z),4.4,0,Math.PI*2),s.fill(),s.stroke());if(i.activeLandmark){const v=i.activeLandmark,g=h(v.bayPos.x),m=u(v.bayPos.z);s.fillStyle=v.mapColor||"#f472b6",s.strokeStyle="#fde047",s.lineWidth=2.2,s.beginPath(),s.arc(g,m,5.5,0,Math.PI*2),s.fill(),s.stroke()}if(i.stagePos){const v=h(i.stagePos.x),g=u(i.stagePos.z);s.fillStyle="#ec4899",s.strokeStyle="#fde047",s.lineWidth=2,s.beginPath(),s.arc(v,g,5.5,0,Math.PI*2),s.fill(),s.stroke()}const f=h(t.x),p=u(t.z);s.save(),s.translate(f,p),s.rotate(-e),s.fillStyle="#38bdf8",s.strokeStyle="#ffffff",s.lineWidth=1.5,s.beginPath(),s.moveTo(0,-6.5),s.lineTo(4.8,5.2),s.lineTo(0,2.8),s.lineTo(-4.8,5.2),s.closePath(),s.fill(),s.stroke(),s.restore()}showStreakBanner(t){if(!this.streakBannerEl)return;let e="";if(t===3)e="🔥 TRIPLE APOLOGY! x3";else if(t===5)e="⚡ UNSTOPPABLE PRACHI! x5";else if(t===8)e="💥 DEEPAK CHAOS! x8";else if(t>=10&&t%5===0)e=`👑 BIRTHDAY QUEEN!! x${t}`;else return;this.streakBannerEl.textContent=e,this.streakBannerEl.classList.remove("hidden"),this.streakBannerEl.style.animation="none",this.streakBannerEl.offsetWidth,this.streakBannerEl.style.animation="",this.streakTimerId&&window.clearTimeout(this.streakTimerId),this.streakTimerId=window.setTimeout(()=>{this.streakBannerEl.classList.add("hidden")},1500)}spawnWhackPopup(t,e,n,i,s,r=Ji.apologies){if(t<-60||t>window.innerWidth+60||e<-60||e>window.innerHeight+60)return;const a=document.createElement("div");a.className=s?"whack-popup high-speed":"whack-popup",a.style.left=`${t}px`,a.style.top=`${e}px`;const c=r[Math.floor(Math.random()*r.length)],l=i>1?` (x${i})`:"",h=n>0?`<span class="whack-points">+${n}${l}</span>`:"";a.innerHTML=`${c}${h}`,this.popupLayerEl.appendChild(a),window.setTimeout(()=>{a.remove()},950)}showDistrictBanner(t,e=2800){!this.districtBannerEl||!t||(this.districtIconEl.textContent=t.icon||"📍",this.districtNameEl.textContent=t.name||"",this.districtSubtitleEl.textContent=t.subtitle||"",this.districtBannerEl.style.setProperty("--district-accent",t.color||"#f472b6"),this.districtBannerEl.classList.remove("hidden"),this.districtBannerEl.style.animation="none",this.districtBannerEl.offsetWidth,this.districtBannerEl.style.animation="",this.districtTimerId&&window.clearTimeout(this.districtTimerId),this.districtTimerId=window.setTimeout(()=>{this.districtBannerEl.classList.add("hidden")},e))}clearPopups(){this.popupLayerEl.innerHTML="",this.streakBannerEl&&this.streakBannerEl.classList.add("hidden"),this.storyToastEl&&this.storyToastEl.classList.add("hidden"),this.districtBannerEl&&this.districtBannerEl.classList.add("hidden"),this.districtTimerId&&(window.clearTimeout(this.districtTimerId),this.districtTimerId=null)}}const ko=["#ec4899","#38bdf8","#a855f7"],ah=["#f472b6","#facc15","#38bdf8","#c084fc","#fb7185","#34d399"],Go=["#f472b6","#fde047","#38bdf8","#a855f7","#fb7185","#4ade80"],ch=["#f9a8d4","#fde047","#c4b5fd","#7dd3fc"];class E_{constructor(t,e=null,n=null){this.scene=t,this.physicsWorld=e,this.worldMaterial=n,this.elapsed=0,this.gifts=[],this.giftGroup=new jt,this.scene.add(this.giftGroup),this.exploreGifts=[],this.exploreGiftGroup=new jt,this.scene.add(this.exploreGiftGroup),this.stageGroup=new jt,this.stageGroup.visible=!1,this.stagePos=new I(0,0,0),this.stageActive=!1,this.stageReached=!1,this.cakeCollider=null,this.beatBoost=0,this.candleFlames=[],this.balloons=[],this.stageBeacon=null,this._buildBirthdayStage(),this.scene.add(this.stageGroup),this.fireworksActive=!1,this.fireworkCooldown=0,this._initFireworks(),this.petalsActive=!1,this._initPetals()}_buildGiftMesh(t,e=28,n=.22){const i=new jt,s=new ct({color:t}),r=new Qt({color:"#fde047",emissive:"#facc15",emissiveIntensity:.35}),a=new B(new it(1.45,1.25,1.45),s);a.position.y=1.15,a.castShadow=!0,i.add(a);const c=new B(new it(1.54,1.32,.28),r);c.position.y=1.15,i.add(c);const l=new B(new it(.28,1.32,1.54),r);l.position.y=1.15,i.add(l);for(const p of[-1,1]){const v=new B(new Zs(.26,.08,6,12),r);v.position.set(p*.24,1.9,0),v.rotation.y=p*.35,i.add(v)}const h=new Dt({color:"#fde047",transparent:!0,opacity:.78,side:fe,depthWrite:!1}),u=new B(new Ai(2.1,2.75,28),h);u.rotation.x=-Math.PI/2,u.position.y=.06,i.add(u);const d=new Dt({color:"#fde047",transparent:!0,opacity:n,side:fe,depthWrite:!1,blending:yn}),f=new B(new Ut(.75,1.25,e,12,1,!0),d);return f.position.y=e/2,i.add(f),{group:i,box:a,ribbonA:c,ribbonB:l,ring:u}}spawnGifts(t,e){this.clearGifts(),t.forEach((n,i)=>{const s=this._buildGiftMesh(ko[i%ko.length]);s.group.position.set(n.x,0,n.z),this.giftGroup.add(s.group),this.gifts.push({id:i,pos:new I(n.x,0,n.z),collected:!1,note:e[i]||"Birthday Clue Unlocked!",...s})})}clearGifts(){for(const t of this.gifts)this.giftGroup.remove(t.group);this.gifts=[]}checkGiftCollection(t,e=3.9){const n=e*e;for(const i of this.gifts){if(i.collected)continue;const s=t.x-i.pos.x,r=t.z-i.pos.z;if(s*s+r*r<=n)return i.collected=!0,i.group.visible=!1,i}return null}getNearestUncollectedGiftPos(t){let e=null,n=1/0;for(const i of this.gifts){if(i.collected)continue;const s=i.pos.x-t.x,r=i.pos.z-t.z,a=s*s+r*r;a<n&&(n=a,e=i.pos)}return e}getActiveGiftPositions(){return this.gifts.filter(t=>!t.collected).map(t=>t.pos)}spawnExploreGifts(t=[]){this.clearExploreGifts(),t.forEach((e,n)=>{const i=this._buildGiftMesh(ko[n%ko.length],14,.14);i.group.position.set(e.x,.16,e.z),this.exploreGiftGroup.add(i.group),this.exploreGifts.push({id:e.id,title:e.title||"🎁 Secret Gift",area:e.area||"",note:e.note||"",pos:new I(e.x,0,e.z),collected:!1,animIdx:n,...i})})}clearExploreGifts(){for(const t of this.exploreGifts)this.exploreGiftGroup.remove(t.group);this.exploreGifts=[]}checkExploreGiftCollection(t,e=4.2){const n=e*e;for(const i of this.exploreGifts){if(i.collected)continue;const s=t.x-i.pos.x,r=t.z-i.pos.z;if(s*s+r*r<=n)return i.collected=!0,i.group.visible=!1,i}return null}getActiveExploreGiftPositions(){return this.exploreGifts.filter(t=>!t.collected).map(t=>t.pos)}_createCakeBannerSprite(){const t=document.createElement("canvas");t.width=768,t.height=160;const e=t.getContext("2d");if(e){const r=e.createLinearGradient(0,0,768,160);r.addColorStop(0,"rgba(219, 39, 119, 0.92)"),r.addColorStop(.5,"rgba(147, 51, 234, 0.92)"),r.addColorStop(1,"rgba(245, 158, 11, 0.92)"),e.fillStyle=r,e.beginPath(),e.roundRect(16,18,736,124,62),e.fill(),e.lineWidth=6,e.strokeStyle="#fde047",e.stroke(),e.font='900 48px "Trebuchet MS", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffffff",e.fillText("🎂 HAPPY BIRTHDAY PRACHI! 🎉",384,82)}const n=new Js(t);n.colorSpace=Be;const i=new sr({map:n,transparent:!0,depthWrite:!1}),s=new oc(i);return s.position.set(0,6.8,0),s.scale.set(9.2,1.92,1),s}_buildBirthdayStage(){const t=new Qt({color:"#db2777",emissive:"#ec4899",emissiveIntensity:.55,roughness:.35}),e=new B(new Ut(5.8,6.2,.16,36),t);e.position.y=.08,e.receiveShadow=!0,this.stageGroup.add(e);const n=new Dt({color:"#fde047",transparent:!0,opacity:.92,side:fe,depthWrite:!1});this.stageOuterRing=new B(new Ai(6.35,7.2,40),n),this.stageOuterRing.rotation.x=-Math.PI/2,this.stageOuterRing.position.y=.09,this.stageGroup.add(this.stageOuterRing);const i=new Dt({color:"#f472b6",transparent:!0,opacity:.25,side:fe,depthWrite:!1,blending:yn});this.stageBeacon=new B(new Ut(1.5,3,38,16,1,!0),i),this.stageBeacon.position.y=19,this.stageGroup.add(this.stageBeacon);const s=new jt,r=[{r:2.15,h:1.15,y:.72,color:"#f472b6",emissive:"#db2777"},{r:1.58,h:.95,y:1.77,color:"#fffbeb",emissive:"#fde68a"},{r:1.08,h:.82,y:2.66,color:"#c084fc",emissive:"#9333ea"}],a=new Qt({color:"#ffffff",emissive:"#fff7ed",emissiveIntensity:.26,roughness:.25}),c=new Ae(.14,8,6),l=new it(.14,.06,.06),h=["#f43f5e","#38bdf8","#facc15","#4ade80"];for(const m of r){const y=new Qt({color:m.color,emissive:m.emissive,emissiveIntensity:.22,roughness:.35}),_=new B(new Ut(m.r,m.r,m.h,24),y);_.position.y=m.y,_.castShadow=!0,s.add(_);const x=new B(new Ut(m.r+.08,m.r+.08,.16,24),a);x.position.y=m.y+m.h*.46,s.add(x);const E=Math.round(m.r*9);for(let M=0;M<E;M++){const T=M/E*Math.PI*2,C=new B(c,a);C.position.set(Math.cos(T)*(m.r+.02),m.y+m.h*.54,Math.sin(T)*(m.r+.02)),s.add(C);const b=new Dt({color:h[M%h.length]}),w=new B(l,b);w.position.set(Math.cos(T+.12)*(m.r+.03),m.y+.08,Math.sin(T+.12)*(m.r+.03)),w.rotation.set(M*.6,T,M*.4),s.add(w)}}const u=["#38bdf8","#f472b6","#facc15","#4ade80","#c084fc"],d=new Te(.12,.38,8),f=new Dt({color:"#fde047"});for(let m=0;m<5;m++){const y=m/5*Math.PI*2,_=m===0?0:.58,x=m===0?0:Math.cos(y)*_,E=m===0?0:Math.sin(y)*_,M=new Qt({color:u[m],emissive:u[m],emissiveIntensity:.2}),T=new B(new Ut(.065,.065,.56,8),M);T.position.set(x,3.36,E),s.add(T);const C=new B(d,f);C.position.set(x,3.78,E),s.add(C),this.candleFlames.push(C)}this.cakeBanner=this._createCakeBannerSprite(),s.add(this.cakeBanner),this.stageLight=new lv("#ffd166",4.2,34),this.stageLight.position.set(0,5.4,0),s.add(this.stageLight),this.stageGroup.add(s);const p=new Dt({color:"#e2e8f0",transparent:!0,opacity:.42}),v=new Ae(.62,14,12),g=new Ut(.012,.012,2.3,4);for(let m=0;m<8;m++){const y=m/8*Math.PI*2+.38,_=5.45,x=new jt,E=4.2+m%3*.72;x.position.set(Math.cos(y)*_,E,Math.sin(y)*_);const M=ah[m%ah.length],T=new Qt({color:M,emissive:M,emissiveIntensity:.18,roughness:.22,metalness:.1}),C=new B(v,T);C.scale.set(.92,1.16,.92),x.add(C);const b=new B(g,p);b.position.y=-1.75,x.add(b),this.stageGroup.add(x),this.balloons.push({group:x,baseY:E,phase:m*.85})}}_removeCakeCollider(){this.cakeCollider&&this.physicsWorld&&(this.physicsWorld.removeBody(this.cakeCollider),this.cakeCollider=null)}activateBirthdayStage(t,e){this._removeCakeCollider(),this.stagePos.set(t,0,e),this.stageGroup.position.set(t,0,e),this.stageGroup.visible=!0,this.stageActive=!0,this.stageReached=!1,this.beatBoost=0,this.stageBeacon&&(this.stageBeacon.visible=!0),this.physicsWorld&&this.worldMaterial&&(this.cakeCollider=new mt({mass:0,material:this.worldMaterial,collisionFilterGroup:Jt.WORLD,collisionFilterMask:Jt.CAR|Jt.RAGDOLL}),this.cakeCollider.addShape(new tr(2.05,2.05,3.4,10)),this.cakeCollider.position.set(t,1.7,e),this.physicsWorld.addBody(this.cakeCollider))}markStageReached(){this.stageReached=!0,this.stageBeacon&&(this.stageBeacon.visible=!1),this.fireworksActive=!0,this.petalsActive=!0,this.fireworkCooldown=0}hideStage(){this._removeCakeCollider(),this.stageGroup.visible=!1,this.stageActive=!1,this.stageReached=!1,this.fireworksActive=!1,this.petalsActive=!1,this.beatBoost=0,this.petalInstanced&&(this.petalInstanced.visible=!1)}isInsideStage(t,e=7.4){if(!this.stageActive||this.stageReached)return!1;const n=t.x-this.stagePos.x,i=t.z-this.stagePos.z;return n*n+i*i<=e*e}_initFireworks(){this.fwMaxCount=360,this.fwParticles=[];for(let i=0;i<this.fwMaxCount;i++)this.fwParticles.push({active:!1,life:0,maxLife:1,pos:new I,vel:new I,scale:1,color:new Et("#ffffff")});const t=new js(.38,0),e=new Dt({color:"#ffffff"});this.fwInstanced=new ne(t,e,this.fwMaxCount),this.fwInstanced.instanceMatrix.setUsage(Hs),this.fwInstanced.frustumCulled=!1,this.fwDummy=new se,this.fwDummy.scale.set(0,0,0),this.fwDummy.updateMatrix();const n=new Et("#ffffff");for(let i=0;i<this.fwMaxCount;i++)this.fwInstanced.setMatrixAt(i,this.fwDummy.matrix),this.fwInstanced.setColorAt(i,n);this.scene.add(this.fwInstanced),this.fwCursor=0}_initPetals(){this.petalCount=110,this.petals=[];const t=new js(.18,0),e=new Dt({color:"#ffffff",transparent:!0,opacity:.86});this.petalInstanced=new ne(t,e,this.petalCount),this.petalInstanced.instanceMatrix.setUsage(Hs),this.petalInstanced.frustumCulled=!1,this.petalInstanced.visible=!1,this.petalDummy=new se;const n=new Et;for(let i=0;i<this.petalCount;i++){const s={x:(Math.random()-.5)*70,y:2+Math.random()*22,z:(Math.random()-.5)*70,vy:1.3+Math.random()*1.4,swayPhase:Math.random()*Math.PI*2,spin:(Math.random()-.5)*3.5};this.petals.push(s),this.petalInstanced.setColorAt(i,n.set(ch[i%ch.length]))}this.petalInstanced.instanceColor&&(this.petalInstanced.instanceColor.needsUpdate=!0),this.scene.add(this.petalInstanced)}_updatePetals(t,e){if(!this.petalInstanced||(this.petalInstanced.visible=this.petalsActive,!this.petalsActive))return;const n=e?e.x:this.stagePos.x,i=e?e.z:this.stagePos.z;for(let s=0;s<this.petalCount;s++){const r=this.petals[s];r.y-=r.vy*t,r.y<.25&&(r.y=20+Math.random()*6,r.x=n+(Math.random()-.5)*68,r.z=i+(Math.random()-.5)*68);const a=Math.sin(this.elapsed*1.8+r.swayPhase)*.85*t,c=Math.cos(this.elapsed*1.5+r.swayPhase)*.85*t;r.x+=a,r.z+=c,this.petalDummy.position.set(r.x,r.y,r.z),this.petalDummy.rotation.set(this.elapsed*r.spin,this.elapsed*1.8,r.swayPhase),this.petalDummy.scale.set(1.2,.45,1),this.petalDummy.updateMatrix(),this.petalInstanced.setMatrixAt(s,this.petalDummy.matrix)}this.petalInstanced.instanceMatrix.needsUpdate=!0}launchFireworkBurst(t){this.beatBoost=1;const e=Go[Math.floor(Math.random()*Go.length)],n=Go[Math.floor(Math.random()*Go.length)],i=40;for(let s=0;s<i;s++){const r=this.fwParticles[this.fwCursor];this.fwCursor=(this.fwCursor+1)%this.fwMaxCount;const a=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1),l=7.5+Math.random()*9.5;r.active=!0,r.life=0,r.maxLife=1.15+Math.random()*.6,r.pos.copy(t),r.vel.set(Math.sin(c)*Math.cos(a)*l,Math.cos(c)*l+3.8,Math.sin(c)*Math.sin(a)*l),r.scale=1.1+Math.random()*.65,r.color.set(s%2===0?e:n)}}clearFireworks(){this.fireworksActive=!1,this.fwDummy.scale.set(0,0,0),this.fwDummy.updateMatrix();for(let t=0;t<this.fwMaxCount;t++)this.fwParticles[t].active=!1,this.fwInstanced.setMatrixAt(t,this.fwDummy.matrix);this.fwInstanced.instanceMatrix.needsUpdate=!0}update(t,e,n=null){this.elapsed+=t,this.beatBoost=Math.max(0,this.beatBoost-t*2.2);for(const s of this.gifts){if(s.collected)continue;const r=Math.sin(this.elapsed*2.8+s.id*1.4)*.25,a=this.elapsed*1.6+s.id;s.box.position.y=1.15+r,s.ribbonA.position.y=1.15+r,s.ribbonB.position.y=1.15+r,s.box.rotation.y=a,s.ribbonA.rotation.y=a,s.ribbonB.rotation.y=a;const c=1+Math.sin(this.elapsed*4.5+s.id)*.08;s.ring.scale.set(c,c,1)}for(const s of this.exploreGifts){if(s.collected)continue;const r=s.animIdx*1.3,a=Math.sin(this.elapsed*2.6+r)*.24,c=this.elapsed*1.4+r;s.box.position.y=1.15+a,s.ribbonA.position.y=1.15+a,s.ribbonB.position.y=1.15+a,s.box.rotation.y=c,s.ribbonA.rotation.y=c,s.ribbonB.rotation.y=c;const l=1+Math.sin(this.elapsed*4.2+r)*.09;s.ring.scale.set(l,l,1)}if(this.stageActive){const s=1+Math.sin(this.elapsed*3.5)*.045+this.beatBoost*.075;this.stageOuterRing.scale.set(s,s,1),this.stageLight&&(this.stageLight.intensity=4.2+this.beatBoost*3.6),this.candleFlames.forEach((r,a)=>{const c=.85+Math.sin(this.elapsed*14+a*2.1)*.22;r.scale.set(c,.9+Math.cos(this.elapsed*18+a)*.2,c)});for(const r of this.balloons)r.group.position.y=r.baseY+Math.sin(this.elapsed*2+r.phase)*.4}if(this._updatePetals(t,n),this.fireworksActive&&(this.fireworkCooldown-=t,this.fireworkCooldown<=0)){this.fireworkCooldown=.72+Math.random()*.45;const s=new I(this.stagePos.x+(Math.random()-.5)*26,12+Math.random()*9,this.stagePos.z+(Math.random()-.5)*26);this.launchFireworkBurst(s),e==null||e()}let i=!1;for(let s=0;s<this.fwMaxCount;s++){const r=this.fwParticles[s];if(!r.active)continue;if(r.life+=t,r.life>=r.maxLife){r.active=!1,this.fwDummy.scale.set(0,0,0),this.fwDummy.updateMatrix(),this.fwInstanced.setMatrixAt(s,this.fwDummy.matrix),i=!0;continue}const a=r.life/r.maxLife;r.vel.y-=9.5*t,r.vel.multiplyScalar(1-t*1.4),r.pos.addScaledVector(r.vel,t);const c=r.scale*(1-a*.9);this.fwDummy.position.copy(r.pos),this.fwDummy.scale.set(c,c,c),this.fwDummy.rotation.set(r.life*4,r.life*3,0),this.fwDummy.updateMatrix(),this.fwInstanced.setMatrixAt(s,this.fwDummy.matrix),this.fwInstanced.setColorAt(s,r.color),i=!0}i&&(this.fwInstanced.instanceMatrix.needsUpdate=!0,this.fwInstanced.instanceColor&&(this.fwInstanced.instanceColor.needsUpdate=!0))}}const T_="prachi_birthday_scrapbook_v1",A_=1.05,C_=.95,Ho=120,lh=9,R_=2.4;class P_{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.engineOsc=null,this.engineSub=null,this.engineGain=null,this.screechGain=null,this.activeBirthdayNodes=[]}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.45,this.masterGain.connect(this.ctx.destination);const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=320,this.engineFilter=e,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55,this.engineSub=this.ctx.createOscillator(),this.engineSub.type="triangle",this.engineSub.frequency.value=27.5,this.engineOsc.connect(e),this.engineSub.connect(e),e.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc.start(),this.engineSub.start();const n=this.ctx.sampleRate*1.5,i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),s=i.getChannelData(0);for(let c=0;c<n;c++)s[c]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=i,r.loop=!0;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1450,a.Q.value=4.5,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,r.connect(a),a.connect(this.screechGain),this.screechGain.connect(this.masterGain),r.start(),this.noiseBuffer=i,this.initialized=!0}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.45,this.ctx.currentTime,.04)}updateContinuous(t,e,n,i){if(!this.initialized||!this.ctx)return;const s=this.ctx.currentTime;if(!t){this.engineGain.gain.setTargetAtTime(0,s,.08),this.screechGain.gain.setTargetAtTime(0,s,.06);return}const r=Math.min(1,e/120),a=48+r*125+(n?30:0);this.engineOsc.frequency.setTargetAtTime(a,s,.05),this.engineSub.frequency.setTargetAtTime(a*.5,s,.05),this.engineFilter.frequency.setTargetAtTime(240+r*750+(n?260:0),s,.05),this.engineGain.gain.setTargetAtTime(.06+r*.09,s,.06);const c=i>0?Math.min(.22,i*.2):0;this.screechGain.gain.setTargetAtTime(c,s,.04)}_playTone(t,e,n,i="sine",s=.22){if(!this.initialized||!this.ctx||this.muted)return null;const r=this.ctx.createOscillator(),a=this.ctx.createGain();return r.type=i,r.frequency.setValueAtTime(t,e),a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(s,e+.02),a.gain.exponentialRampToValueAtTime(.001,e+n),r.connect(a),a.connect(this.masterGain),r.start(e),r.stop(e+n+.02),r}playImpact(t,e){if(!this.initialized||!this.ctx||this.muted)return;const n=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain();i.type="triangle";const r=210+Math.min(240,t*8)+Math.min(160,e*22);i.frequency.setValueAtTime(r,n),i.frequency.exponentialRampToValueAtTime(65,n+.19),s.gain.setValueAtTime(.42,n),s.gain.exponentialRampToValueAtTime(.001,n+.22),i.connect(s),s.connect(this.masterGain),i.start(n),i.stop(n+.23);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=900;const l=this.ctx.createGain();if(l.gain.setValueAtTime(.24,n),l.gain.exponentialRampToValueAtTime(.001,n+.1),a.connect(c),c.connect(l),l.connect(this.masterGain),a.start(n),a.stop(n+.11),e>=2){const h=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51],u=h[Math.min(h.length-1,e-2)];this._playTone(u,n+.03,.24,"triangle",.2)}}playGiftChime(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{this._playTone(n,t+i*.065,.28,"triangle",.22)})}playChapterFanfare(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,i)=>{this._playTone(n,t+i*.09,.4,"sine",.24)})}playShopBell(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;this._playTone(987.77,t,.35,"sine",.18),this._playTone(1318.51,t+.11,.48,"sine",.16)}playTrainWhistle(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;this._playTone(440,t,.5,"triangle",.16),this._playTone(554.37,t,.5,"triangle",.12),this._playTone(440,t+.58,.65,"triangle",.16),this._playTone(554.37,t+.58,.65,"triangle",.12)}playStampThud(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(190,t),e.frequency.exponentialRampToValueAtTime(52,t+.12),n.gain.setValueAtTime(.36,t),n.gain.exponentialRampToValueAtTime(.001,t+.15),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.16),this._playTone(784,t+.05,.22,"sine",.14)}playBoostGate(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((e,n)=>{this._playTone(e,t+n*.04,.18,"sine",.14)})}playFireworkPop(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1100+Math.random()*900;const i=this.ctx.createGain();i.gain.setValueAtTime(.14,t),i.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.25)}stopBirthdayMelody(){for(const t of this.activeBirthdayNodes)try{t.stop()}catch{}this.activeBirthdayNodes=[]}playHappyBirthdayMelody(){if(!this.initialized||!this.ctx||this.muted)return;this.stopBirthdayMelody();const t=this.ctx.currentTime+.1,e=[[392,.28],[392,.2],[440,.45],[392,.45],[523.25,.45],[493.88,.8],[392,.28],[392,.2],[440,.45],[392,.45],[587.33,.45],[523.25,.8],[392,.28],[392,.2],[783.99,.45],[659.25,.45],[523.25,.42],[493.88,.42],[440,.72],[698.46,.28],[698.46,.2],[659.25,.45],[523.25,.45],[587.33,.45],[523.25,1.05]];let n=t;for(const[i,s]of e){const r=this._playTone(i,n,s*.92,"triangle",.22),a=this._playTone(i*2,n,s*.7,"sine",.06);r&&this.activeBirthdayNodes.push(r),a&&this.activeBirthdayNodes.push(a),n+=s}}}class I_{constructor(t,e=220){this.maxCount=e,this.particles=[];for(let a=0;a<e;a++)this.particles.push({active:!1,life:0,maxLife:1,pos:new I,vel:new I,scale:1,grow:1,color:new Et("#ffffff")});const n=new mn(.35,0),i=new Dt({color:"#ffffff",transparent:!0,opacity:.78});this.instanced=new ne(n,i,e),this.instanced.instanceMatrix.setUsage(Hs),this.instanced.frustumCulled=!1;const s=new se;s.scale.set(0,0,0),s.updateMatrix();const r=new Et("#ffffff");for(let a=0;a<e;a++)this.instanced.setMatrixAt(a,s.matrix),this.instanced.setColorAt(a,r);t.add(this.instanced),this.cursor=0,this.dummy=s}emit(t,e,n,i=.6,s=.65,r=2.2){const a=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxCount,a.active=!0,a.life=0,a.maxLife=s,a.pos.copy(t),a.vel.copy(e),a.scale=i,a.grow=r,a.color.set(n)}emitTireSmoke(t,e=1){const n=new I((Math.random()-.5)*1.8,.8+Math.random()*1.2,(Math.random()-.5)*1.8);this.emit(t,n,"#e2e8f0",.45+e*.35,.55,2.4)}emitImpactBurst(t,e=["#fde047","#f472b6","#38bdf8","#d6d3d1"]){for(let n=0;n<18;n++){const i=Math.random()*Math.PI*2,s=2.5+Math.random()*7.5,r=new I(Math.cos(i)*s,2.5+Math.random()*6.5,Math.sin(i)*s),a=e[n%e.length];this.emit(t,r,a,.55,.58,1.4)}}update(t){let e=!1;for(let n=0;n<this.maxCount;n++){const i=this.particles[n];if(!i.active)continue;if(i.life+=t,i.life>=i.maxLife){i.active=!1,this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.instanced.setMatrixAt(n,this.dummy.matrix),e=!0;continue}const s=i.life/i.maxLife;i.pos.addScaledVector(i.vel,t),i.vel.multiplyScalar(1-t*2.2);const r=i.scale*(1+s*i.grow)*(1-s*.85);this.dummy.position.copy(i.pos),this.dummy.scale.set(r,r,r),this.dummy.rotation.set(i.life*2,i.life*1.5,0),this.dummy.updateMatrix(),this.instanced.setMatrixAt(n,this.dummy.matrix),this.instanced.setColorAt(n,i.color),e=!0}e&&(this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0))}}class L_{constructor(t,e=180){this.maxMarks=e,this.cursor=0;const n=new Me(.36,.9);n.rotateX(-Math.PI/2);const i=new Dt({color:"#0b0f17",transparent:!0,opacity:.45,depthWrite:!1});this.instanced=new ne(n,i,e),this.instanced.instanceMatrix.setUsage(Hs),this.instanced.frustumCulled=!1,this.dummy=new se,this.dummy.scale.set(0,0,0),this.dummy.updateMatrix();for(let s=0;s<e;s++)this.instanced.setMatrixAt(s,this.dummy.matrix);t.add(this.instanced)}stamp(t,e){this.dummy.position.set(t.x,.035,t.z),this.dummy.rotation.set(0,e,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.instanced.setMatrixAt(this.cursor,this.dummy.matrix),this.cursor=(this.cursor+1)%this.maxMarks,this.instanced.instanceMatrix.needsUpdate=!0}clear(){this.dummy.scale.set(0,0,0),this.dummy.updateMatrix();for(let t=0;t<this.maxMarks;t++)this.instanced.setMatrixAt(t,this.dummy.matrix);this.instanced.instanceMatrix.needsUpdate=!0,this.cursor=0}}class D_{constructor(t){this.canvas=t,this.mode="story",this.state="menu",this.score=0,this.hits=0,this.combo=0,this.bestCombo=1,this.comboTimer=0,this.timeLeft=Ho,this.topSpeedKmh=0,this.cameraMode="chase",this.chapterIndex=0,this.chapterProgress=0,this.storyCycleProgress=.06,this.dialogueOpenedAt=0,this.finaleTimer=0,this.finaleOrbitAngle=0,this.parkedTimer=0,this.cutsceneTimer=0,this.cutsceneSpec=null,this.activeRevealChapter=null,this.selectedRevealChoice=null,this.stateBeforeScrapbook=null,this.currentDistrictId=null,this.districtCooldown=0,this.districtLastShown=new Map,this.earnedStamps=new Set,this.scrapbookEntries=[],this.bonusGiftsFound=[],this.accessories={bow:!1,flower:!1,flowerColor:"#f472b6",pennant:!1,crown:!1},this.slowMoTimer=0,this.shakeIntensity=0,this.menuOrbitAngle=0,this.smokeCooldown=0,this.input={forward:!1,backward:!1,left:!1,right:!1,handbrake:!1,boost:!1,steerAxis:0,throttleAxis:0},this._initRendererAndScene(),this._initPhysics(),this.world=new f_(this.scene,this.physicsWorld,this.worldMaterial),this.landmarks=new d_(this.scene,this.physicsWorld,this.worldMaterial,this.world.buildingBoxes),this.car=new p_(this.scene,this.physicsWorld,this.carMaterial,this.worldMaterial),this.pedestrians=new M_(this.scene,this.physicsWorld,this.worldMaterial,this.world.sidewalkNodes,this.world.buildingBoxes,44),this.storyProps=new E_(this.scene,this.physicsWorld,this.worldMaterial),this.particles=new I_(this.scene),this.skidMarks=new L_(this.scene),this.sound=new P_,this.slowFrameCount=0,this.lowQualityApplied=!1,this.ui=new b_({onStartStory:()=>this.startStory(),onStartArcade:()=>this.startArcade(),onRestartArcade:()=>this.startArcade(),onStoryContinue:()=>this._continueFromDialogue(),onInteractPrompt:()=>this._triggerLandmarkVisit(),onRevealChoice:(e,n)=>this._handleRevealChoice(e,n),onRevealOpen:e=>this._handleRevealOpen(e),onRevealContinue:()=>this._completeRevealChapter(),onOpenScrapbook:()=>this._openScrapbook(),onCloseScrapbook:()=>this._closeScrapbook(),onFinaleCruise:()=>this.enterFreeBirthdayCruise(),onFinaleReplay:()=>this.startStory(),onOpenCard:()=>this._reopenBirthdayCard(),onToggleMute:()=>this.toggleMute()}),this._isMobile=navigator.maxTouchPoints>0,this.camPos=new I(0,6,18),this.camLook=new I(0,1,0),this.prevCarPos=new I(0,1.1,8),this._bindEvents(),this.ui.showMainMenu(),this.world.updateDayNight(.06),this.lastTime=performance.now(),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_initRendererAndScene(){this.scene=new Tg,this.camera=new Je(64,window.innerWidth/window.innerHeight,.15,450),this.renderer=new Eg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight);const t=navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xa,this.renderer.toneMapping=hh,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Be}_initPhysics(){this.physicsWorld=new n_,this.physicsWorld.gravity.set(0,-22,0),this.physicsWorld.broadphase=new es(this.physicsWorld),this.physicsWorld.defaultContactMaterial.friction=.25,this.physicsWorld.defaultContactMaterial.restitution=.2,this.worldMaterial=new us("world"),this.carMaterial=new us("car")}_clearInputs(){this.input.forward=!1,this.input.backward=!1,this.input.left=!1,this.input.right=!1,this.input.handbrake=!1,this.input.boost=!1,this.input.steerAxis=0,this.input.throttleAxis=0}_bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)});const t=(e,n)=>{switch(e){case"KeyW":case"ArrowUp":this.input.forward=n;break;case"KeyS":case"ArrowDown":this.input.backward=n;break;case"KeyA":case"ArrowLeft":this.input.left=n;break;case"KeyD":case"ArrowRight":this.input.right=n;break;case"Space":this.input.handbrake=n;break;case"ShiftLeft":case"ShiftRight":this.input.boost=n;break}};window.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),t(e.code,!0),!e.repeat&&this.state==="dialogue"){(e.code==="Space"||e.code==="Enter")&&performance.now()-this.dialogueOpenedAt>350&&this._continueFromDialogue();return}!e.repeat&&this.state==="playing"?e.code==="KeyE"?this._triggerLandmarkVisit():e.code==="KeyJ"?this._openScrapbook():e.code==="KeyC"?this.cameraMode=this.cameraMode==="chase"?"hood":"chase":e.code==="KeyR"?this.car.resetUpright():e.code==="KeyM"&&this.toggleMute():!e.repeat&&this.state==="scrapbook"&&(e.code==="Escape"||e.code==="KeyJ")&&this._closeScrapbook()}),window.addEventListener("keyup",e=>{t(e.code,!1)}),window.addEventListener("blur",()=>{this._clearInputs()}),this._bindTouchControls()}_bindTouchControls(){const t=()=>window.matchMedia("(hover: none) and (pointer: coarse)").matches,e=document.getElementById("touch-controls"),n=document.getElementById("joystick-base"),i=document.getElementById("joystick-knob"),s=document.getElementById("btn-boost-touch"),r=document.getElementById("btn-brake-touch"),a=document.getElementById("btn-cam-touch"),c=document.getElementById("btn-reset-touch"),l=()=>{e.classList.remove("hidden"),document.body.classList.add("touch-ui-active")},h=()=>{e.classList.add("hidden"),document.body.classList.remove("touch-ui-active")};let u=t();this._onGameStateChange=x=>{x==="playing"&&(t()||u)?l():h()},window.addEventListener("touchstart",()=>{u=!0,this.state==="playing"&&l()},{once:!0,passive:!0});const d=10,f=52;let p=null,v=0,g=0;const m=(x,E)=>{const M=Math.hypot(x,E),T=Math.min(M,f),C=Math.atan2(E,x),b=Math.cos(C)*T,w=Math.sin(C)*T;i.style.transform=`translate(calc(-50% + ${b}px), calc(-50% + ${w}px))`;const P=M>d?Math.min(1,(M-d)/(f-d)):0,U=P>0?Math.cos(C)*P:0,D=P>0?Math.sin(C)*P:0;this.input.steerAxis=we.clamp(-U,-1,1),this.input.throttleAxis=we.clamp(-D,-1,1),this.input.forward=D<-.22,this.input.backward=D>.22,this.input.left=U<-.22,this.input.right=U>.22},y=()=>{i.style.transform="translate(-50%, -50%)",this.input.forward=!1,this.input.backward=!1,this.input.left=!1,this.input.right=!1,this.input.steerAxis=0,this.input.throttleAxis=0,p=null};n.addEventListener("touchstart",x=>{if(x.preventDefault(),p!==null)return;const E=x.changedTouches[0];p=E.identifier;const M=n.getBoundingClientRect();v=M.left+M.width/2,g=M.top+M.height/2,m(E.clientX-v,E.clientY-g)},{passive:!1}),n.addEventListener("touchmove",x=>{x.preventDefault();for(const E of x.changedTouches)E.identifier===p&&m(E.clientX-v,E.clientY-g)},{passive:!1}),n.addEventListener("touchend",x=>{for(const E of x.changedTouches)E.identifier===p&&y()}),n.addEventListener("touchcancel",y);const _=(x,E)=>{x.addEventListener("touchstart",M=>{M.preventDefault(),this.input[E]=!0,x.classList.add("pressed"),this.sound.init()},{passive:!1}),x.addEventListener("touchend",M=>{M.preventDefault(),this.input[E]=!1,x.classList.remove("pressed")},{passive:!1}),x.addEventListener("touchcancel",()=>{this.input[E]=!1,x.classList.remove("pressed")})};_(s,"boost"),_(r,"handbrake"),a.addEventListener("touchstart",x=>{x.preventDefault(),this.state==="playing"&&(this.cameraMode=this.cameraMode==="chase"?"hood":"chase"),a.classList.add("pressed")},{passive:!1}),a.addEventListener("touchend",()=>a.classList.remove("pressed")),c.addEventListener("touchstart",x=>{x.preventDefault(),this.state==="playing"&&this.car.resetUpright(),c.classList.add("pressed")},{passive:!1}),c.addEventListener("touchend",()=>c.classList.remove("pressed")),document.addEventListener("touchstart",()=>{this.sound.init()},{once:!0,passive:!0}),this.canvas.addEventListener("touchmove",x=>x.preventDefault(),{passive:!1}),this.canvas.addEventListener("touchstart",x=>x.preventDefault(),{passive:!1})}toggleMute(){this.sound.setMuted(!this.sound.muted),this.ui.setMuted(this.sound.muted)}_resetWorldAndCar(){this.score=0,this.hits=0,this.combo=0,this.bestCombo=1,this.comboTimer=0,this.timeLeft=Ho,this.topSpeedKmh=0,this.slowMoTimer=0,this.shakeIntensity=0,this.cameraMode="chase",this._clearInputs(),this.sound.stopBirthdayMelody(),this.car.reset(0,1.1,8),this.accessories={bow:!1,flower:!1,flowerColor:"#f472b6",pennant:!1,crown:!1},this.car.setStoryAccessories(this.accessories),this.car.syncVisuals(),this.prevCarPos.copy(this.car.mesh.position),this.pedestrians.resetAll(this.car.mesh.position),this.storyProps.clearGifts(),this.storyProps.clearExploreGifts(),this.storyProps.hideStage(),this.storyProps.clearFireworks(),this.landmarks.setActiveLandmark(null),this.landmarks.updateGpsTrail(this.car.mesh.position,null,!1),this.parkedTimer=0,this.cutsceneTimer=0,this.cutsceneSpec=null,this.activeRevealChapter=null,this.selectedRevealChoice=null,this.currentDistrictId=null,this.districtCooldown=0,this.districtLastShown.clear(),this.ui.setInteractPrompt(!1),this.camPos.set(0,5.2,17),this.camLook.copy(this.car.mesh.position),this.ui.clearPopups(),this.skidMarks.clear()}startStory(){this.sound.init(),this.mode="story",this._resetWorldAndCar(),this.earnedStamps=new Set,this.scrapbookEntries=[],this.bonusGiftsFound=[],this.ui.updateStampBar(this.earnedStamps),this.storyProps.spawnExploreGifts(sh),this.chapterIndex=0,this.chapterProgress=0,this.storyCycleProgress=fn[0].targetCycle,this._setupChapter(0),this.ui.showHUD("story"),this._syncStoryHUD();const t=fn[0];this._openDialogue({badge:t.introBadge,speaker:t.introSpeaker,title:t.introTitle,text:t.introText,tip:t.introTip,buttonText:t.introBtn})}startArcade(){var t;this.sound.init(),this.mode="arcade",this._resetWorldAndCar(),this.ui.showHUD("arcade"),this.state="playing",(t=this._onGameStateChange)==null||t.call(this,"playing")}_setupChapter(t){this.chapterIndex=t,this.chapterProgress=0,this.parkedTimer=0,this.ui.setInteractPrompt(!1);const e=fn[t];if(e){if(this.storyProps.clearGifts(),this.pedestrians.clearPartyDeepaks(),this.storyProps.hideStage(),this.landmarks.setActiveLandmark(null),e.type==="visit_landmark")this.landmarks.setActiveLandmark(e.landmarkId);else if(e.type==="collect_gifts")this.storyProps.spawnGifts(e.giftPositions,e.giftNotes);else if(e.type==="catch_party_deepaks")this.pedestrians.spawnPartyDeepaks(e.partyPositions);else if(e.type==="reach_stage"){const n=this.car.mesh.position,s=Math.hypot(n.x-e.stagePrimaryPos.x,n.z-e.stagePrimaryPos.z)<22?e.stageFallbackPos:e.stagePrimaryPos;this.storyProps.activateBirthdayStage(s.x,s.z)}this._syncStoryHUD()}}_recordStamp({id:t,title:e,note:n,choiceLabel:i=""}){this.earnedStamps.add(t);const s=this.scrapbookEntries.findIndex(a=>a.id===t),r={id:t,title:e,note:n,choiceLabel:i};s>=0?this.scrapbookEntries[s]=r:this.scrapbookEntries.push(r),this.ui.updateStampBar(this.earnedStamps);try{window.localStorage.setItem(T_,JSON.stringify(this.scrapbookEntries))}catch{}}_triggerLandmarkVisit(){var e;if(this.mode!=="story"||this.state!=="playing")return;const t=fn[this.chapterIndex];!t||t.type!=="visit_landmark"||this.landmarks.isInsideActiveBay(this.car.mesh.position)&&(this.sound.init(),t.landmarkId==="railway_station"?this.sound.playTrainWhistle():this.sound.playShopBell(),this._clearInputs(),this.car.bringToStop(),this.parkedTimer=0,this.ui.setInteractPrompt(!1),this.activeRevealChapter=t,this.selectedRevealChoice=null,this.cutsceneSpec=this.landmarks.getLandmarkSpec(t.landmarkId),this.cutsceneTimer=A_,this.state="landmark_cutscene",(e=this._onGameStateChange)==null||e.call(this,"landmark_cutscene"),this.sound.updateContinuous(!1,0,!1,0))}_handleRevealChoice(t,e){this.selectedRevealChoice=e,this.sound.playGiftChime(),(t==null?void 0:t.landmarkId)==="flower_shop"&&(e!=null&&e.color)&&(this.accessories.flower=!0,this.accessories.flowerColor=e.color,this.car.setStoryAccessories(this.accessories))}_handleRevealOpen(t){(t==null?void 0:t.kind)==="ticket"?this.sound.playStampThud():this.sound.playChapterFanfare();const e=this.cutsceneSpec;e&&this.particles.emitImpactBurst(new I(e.bayPos.x,1.8,e.bayPos.z))}_completeRevealChapter(){var n,i,s,r,a,c,l;const t=this.activeRevealChapter;if(this.ui.hideRevealModal(),!t){this.state="playing",(n=this._onGameStateChange)==null||n.call(this,"playing");return}this.score+=750,this._recordStamp({id:t.id,title:t.reveal.itemTitle,note:t.reveal.message,choiceLabel:this.selectedRevealChoice?`${this.selectedRevealChoice.icon} ${this.selectedRevealChoice.label}`:""}),(i=t.reward)!=null&&i.bow&&(this.accessories.bow=!0),(s=t.reward)!=null&&s.flower&&(this.accessories.flower=!0,(r=this.selectedRevealChoice)!=null&&r.color&&(this.accessories.flowerColor=this.selectedRevealChoice.color)),(a=t.reward)!=null&&a.pennant&&(this.accessories.pennant=!0),this.car.setStoryAccessories(this.accessories),this.activeRevealChapter=null,this.selectedRevealChoice=null,this.cutsceneSpec=null;const e=this.chapterIndex+1;this._setupChapter(e),this.state="playing",(c=this._onGameStateChange)==null||c.call(this,"playing"),(l=t.reveal)!=null&&l.nextHint&&this.ui.showStoryToast(t.reveal.nextHint,4200)}_openScrapbook(){var t;this.state==="scrapbook"||this.state==="menu"||this.state==="gameover"||(this.stateBeforeScrapbook=this.state,this._clearInputs(),this.car.bringToStop(),this.ui.setInteractPrompt(!1),this.sound.updateContinuous(!1,0,!1,0),this.state="scrapbook",(t=this._onGameStateChange)==null||t.call(this,"scrapbook"),this.ui.showScrapbookModal(this.scrapbookEntries,this.bonusGiftsFound,sh.length))}_closeScrapbook(){var e;if(this.state!=="scrapbook")return;this.ui.hideScrapbookModal();const t=this.stateBeforeScrapbook||"playing";this.stateBeforeScrapbook=null,this.state=t,(e=this._onGameStateChange)==null||e.call(this,t)}_openDialogue(t){var e;this.state="dialogue",this.dialogueOpenedAt=performance.now(),this._clearInputs(),this.car.bringToStop(),this.sound.updateContinuous(!1,0,!1,0),(e=this._onGameStateChange)==null||e.call(this,"dialogue"),this.ui.showStoryModal(t)}_continueFromDialogue(){var t;this.state==="dialogue"&&(this.sound.init(),this.slowMoTimer=0,this.ui.hideStoryModal(),this.state="playing",(t=this._onGameStateChange)==null||t.call(this,"playing"))}_advanceFromChapter(t){const e=fn[t],n=t+1;n>=fn.length||((e==null?void 0:e.type)==="catch_deepaks"&&this._recordStamp({id:e.id,title:"Runaway Deepak Chase",note:"Caught 3 runaway Deepaks and collected every playful sorry! 😂"}),this.sound.playChapterFanfare(),this._setupChapter(n),this._openDialogue({badge:e.completeBadge,speaker:e.completeSpeaker,title:e.completeTitle,text:e.completeText,tip:e.completeTip,buttonText:e.completeBtn}))}_triggerBirthdayFinale(){var s;this.state="finale_cinematic",this.finaleTimer=R_,this.finaleOrbitAngle=0,this._clearInputs();const t=this.storyProps.stagePos.x,e=this.storyProps.stagePos.z,n=this.car.mesh.position.x-t,i=this.car.mesh.position.z-e;Math.hypot(n,i)<4.5?(this.car.reset(t,1.05,e+4.8),this.car.syncVisuals()):this.car.bringToStop(),document.body.classList.remove("is-boosting"),(s=this._onGameStateChange)==null||s.call(this,"finale_cinematic"),this.sound.updateContinuous(!1,0,!1,0),this.storyProps.markStageReached(),this.accessories.crown=!0,this.car.setStoryAccessories(this.accessories),this._recordStamp({id:"finale_stage",title:"Birthday Plaza Finale",note:Qr.paragraphs.join(" ")}),this.pedestrians.celebrateAroundStage(this.storyProps.stagePos,10),this.particles.emitImpactBurst(this.storyProps.stagePos.clone().add(new I(0,2,0))),this.sound.playHappyBirthdayMelody(),this.ui.showStoryToast("🎂 Happy Birthday, Prachi!! Enjoy the fireworks! 🎆",3200)}enterFreeBirthdayCruise(){var t;this.ui.hideBirthdayFinale(),this.mode="free_birthday",this.state="playing",this.ui.showHUD("free_birthday"),(t=this._onGameStateChange)==null||t.call(this,"playing")}_reopenBirthdayCard(){var t;this._clearInputs(),this.car.bringToStop(),this.state="finale",(t=this._onGameStateChange)==null||t.call(this,"finale"),this.sound.updateContinuous(!1,0,!1,0),this.ui.showBirthdayFinale({...Qr,hits:this.hits,score:this.score,stampCount:this.earnedStamps.size})}_endRound(){var t;this.state="gameover",document.body.classList.remove("is-boosting"),(t=this._onGameStateChange)==null||t.call(this,"gameover"),this.sound.updateContinuous(!1,0,!1,0),this.ui.showGameOver({score:this.score,hits:this.hits,bestCombo:this.bestCombo,topSpeedKmh:this.topSpeedKmh})}_getStoryTargetInfo(t){const e=fn[this.chapterIndex];if(!e)return{pos:null,label:""};if(e.type==="visit_landmark"){const n=this.landmarks.getLandmarkSpec(e.landmarkId);return{pos:n?new I(n.bayPos.x,0,n.bayPos.z):null,label:e.compassLabel}}return e.type==="catch_deepaks"?{pos:this.pedestrians.getNearestActivePos(t),label:e.compassLabel}:e.type==="collect_gifts"?{pos:this.storyProps.getNearestUncollectedGiftPos(t),label:e.compassLabel}:e.type==="catch_party_deepaks"?{pos:this.pedestrians.getNearestPartyPos(t),label:e.compassLabel}:e.type==="reach_stage"&&this.storyProps.stageActive?{pos:this.storyProps.stagePos,label:e.compassLabel}:{pos:null,label:""}}_syncStoryHUD(){if(this.mode!=="story")return;const t=fn[this.chapterIndex];if(!t)return;const e=this.car.mesh.position,n=this.car.mesh.quaternion,i=this._getStoryTargetInfo(e);let s=0,r=0,a=!1;if(i.pos){const c=i.pos.x-e.x,l=i.pos.z-e.z;if(r=Math.hypot(c,l),a=!0,r>.1){const h=new I(0,0,-1).applyQuaternion(n);h.y=0,h.lengthSq()>.001&&h.normalize();const u=new I(1,0,0).applyQuaternion(n);u.y=0,u.lengthSq()>.001&&u.normalize();const d=new I(c/r,0,l/r),f=d.dot(h),p=d.dot(u);s=Math.atan2(p,f)*180/Math.PI}}this.ui.updateStoryHUD({chapterLabel:t.hudTitle,objectiveText:t.hudObjective,progress:this.chapterProgress,goal:t.goal,compassAngleDeg:s,compassDist:r,compassLabel:i.label,showCompass:a})}_spawnWorldPopup(t,e,n,i,s){const r=t.clone().add(new I(0,1.6,0)).project(this.camera);if(r.z<1){const a=(r.x*.5+.5)*window.innerWidth,c=(-r.y*.5+.5)*window.innerHeight;this.ui.spawnWhackPopup(a,c,e,n,i,s)}}_handlePedestrianHit(t,e,n){this.hits+=1,this.comboTimer>0?this.combo+=1:this.combo=1,this.comboTimer=lh,this.combo>this.bestCombo&&(this.bestCombo=this.combo);const i=e*3.6,r=Math.max(50,Math.round(i*6))*this.combo;this.score+=r;const a=i>=48;this.shakeIntensity=Math.min(1.1,.3+i/110),a&&(this.slowMoTimer=.32),this.sound.playImpact(e,this.combo),this.particles.emitImpactBurst(t),this.ui.showStreakBanner(this.combo);const c=fn[this.chapterIndex];let l=Ji.apologies;if(n!=null&&n.isParty?l=Ji.party:(this.mode!=="story"||this.chapterIndex>=1)&&(l=Ji.celebration),this._spawnWorldPopup(t,r,this.combo,a,l),this.mode==="story"&&c){if(c.type==="catch_deepaks"&&!(n!=null&&n.isParty))this.chapterProgress+=1,this._syncStoryHUD(),this.chapterProgress>=c.goal&&this._advanceFromChapter(this.chapterIndex);else if(c.type==="catch_party_deepaks"&&(n!=null&&n.isParty)){this.chapterProgress+=1;const h=c.partyNotes[this.chapterProgress-1];h&&this.ui.showStoryToast(h),this._syncStoryHUD(),this.chapterProgress>=c.goal&&this._advanceFromChapter(this.chapterIndex)}}}_findDistrict(t,e){for(const n of S_)if(n.circle){const i=t-n.circle.x,s=e-n.circle.z;if(i*i+s*s<=n.circle.r*n.circle.r)return n}else if(n.bounds){const i=n.bounds;if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return n}return null}_updateDistrictBanner(t,e){this.districtCooldown>0&&(this.districtCooldown=Math.max(0,this.districtCooldown-e));const n=this._findDistrict(t.x,t.z);if(n){if(this.currentDistrictId===null){this.currentDistrictId=n.id;return}if(n.id!==this.currentDistrictId){this.currentDistrictId=n.id;const i=performance.now(),s=this.districtLastShown.get(n.id)||0;this.districtCooldown<=0&&i-s>8500&&(this.districtCooldown=2,this.districtLastShown.set(n.id,i),this.ui.showDistrictBanner(n))}}}_updateStoryObjectives(t){if(this.mode!=="story"||this.state!=="playing"){this.ui.setInteractPrompt(!1);return}const e=fn[this.chapterIndex];if(!e)return;const n=this.car.mesh.position;if(e.type==="visit_landmark"){const i=this.landmarks.isInsideActiveBay(n);this.ui.setInteractPrompt(i,e.promptText||"Collect Note"),i&&this.car.speedKmh<4.5?(this.parkedTimer+=t,this.parkedTimer>=C_&&this._triggerLandmarkVisit()):this.parkedTimer=Math.max(0,this.parkedTimer-t*2);return}if(this.ui.setInteractPrompt(!1),e.type==="collect_gifts"){const i=this.storyProps.checkGiftCollection(n);i&&(this.chapterProgress+=1,this.score+=500,this.sound.playGiftChime(),this.particles.emitImpactBurst(i.pos.clone().add(new I(0,1.5,0))),this._spawnWorldPopup(i.pos.clone().add(new I(0,1.5,0)),500,1,!0,Ji.gift),this.ui.showStoryToast(i.note),this._syncStoryHUD(),this.chapterProgress>=e.goal&&this._advanceFromChapter(this.chapterIndex))}else e.type==="reach_stage"&&this.storyProps.isInsideStage(n)&&(this.score+=1500,this._triggerBirthdayFinale())}_updateCamera(t){if(this.state==="menu"){this.menuOrbitAngle+=t*.22;const i=15,s=this.car.mesh.position;this.camera.position.set(s.x+Math.sin(this.menuOrbitAngle)*i,6.5,s.z+Math.cos(this.menuOrbitAngle)*i),this.camera.lookAt(s.x,s.y+1.2,s.z);return}if(this.state==="landmark_cutscene"||this.state==="reveal"){const i=this.cutsceneSpec;if(i){const s=new I(i.camPos.x,i.camPos.y,i.camPos.z),r=new I(i.camLook.x,i.camLook.y,i.camLook.z),a=1-Math.exp(-3.6*t);this.camPos.lerp(s,a),this.camLook.lerp(r,a),this.camera.position.copy(this.camPos),this.camera.fov=we.lerp(this.camera.fov,58,t*3.5),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook);return}}if(this.state==="finale_cinematic"||this.state==="finale"){this.finaleOrbitAngle+=t*.42;const i=this.storyProps.stagePos,s=14.5,r=new I(i.x+Math.sin(this.finaleOrbitAngle)*s,7.8,i.z+Math.cos(this.finaleOrbitAngle)*s),a=new I(i.x,3,i.z),c=1-Math.exp(-3.5*t);this.camPos.lerp(r,c),this.camLook.lerp(a,c),this.camera.position.copy(this.camPos),this.camera.fov=we.lerp(this.camera.fov,64,t*4),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook);return}const e=this.car.mesh.position,n=this.car.mesh.quaternion;if(this.cameraMode==="hood"){const i=new I(0,1.04,-.95).applyQuaternion(n),s=new I(0,.9,-24).applyQuaternion(n);this.camera.position.copy(e).add(i),this.camLook.copy(e).add(s),this.camera.fov=we.lerp(this.camera.fov,this.car.isBoosting?76:70,t*8)}else{const i=new I(0,0,-1).applyQuaternion(n);i.y=0,i.lengthSq()>.001&&i.normalize();const s=e.clone().addScaledVector(i,-8.8).add(new I(0,4.4,0)),r=e.clone().addScaledVector(i,6.5).add(new I(0,1.1,0)),a=1-Math.exp(-9*t),c=1-Math.exp(-12*t);this.camPos.lerp(s,a),this.camLook.lerp(r,c),this.camera.position.copy(this.camPos);const l=62+Math.min(12,this.car.speedKmh/120*10)+(this.car.isBoosting?5:0);this.camera.fov=we.lerp(this.camera.fov,l,t*6)}this.shakeIntensity>.01&&(this.camera.position.x+=(Math.random()-.5)*this.shakeIntensity,this.camera.position.y+=(Math.random()-.5)*this.shakeIntensity*.7,this.camera.position.z+=(Math.random()-.5)*this.shakeIntensity,this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.8)),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook)}_trackPerformance(t){this.lowQualityApplied||this.state!=="playing"||(t>.048&&t<.25?(this.slowFrameCount++,this.slowFrameCount>=65&&(this.lowQualityApplied=!0,this.renderer.shadowMap.enabled=!1,this.renderer.setPixelRatio(1))):t<=.04&&(this.slowFrameCount=Math.max(0,this.slowFrameCount-1)))}_loop(t){var u;requestAnimationFrame(this._loop);const e=(t-this.lastTime)/1e3,n=Math.min(.05,e);this.lastTime=t,this._trackPerformance(e);let i=1;this.slowMoTimer>0&&(this.slowMoTimer=Math.max(0,this.slowMoTimer-n),i=.42);const s=n*i;this.state==="playing"?(this.mode==="arcade"&&(this.timeLeft=Math.max(0,this.timeLeft-n),this.timeLeft<=0&&this._endRound()),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-n),this.comboTimer===0&&(this.combo=0)),this.car.updateControls(this.input,s)):this.car.updateControls({forward:!1,backward:!1,left:!1,right:!1,handbrake:!0,boost:!1,steerAxis:0,throttleAxis:0},s),this.state==="landmark_cutscene"&&(this.cutsceneTimer-=n,this.cutsceneTimer<=0&&this.activeRevealChapter&&(this.state="reveal",this.ui.showRevealModal(this.activeRevealChapter))),this.state==="finale_cinematic"&&(this.finaleTimer-=n,this.finaleTimer<=0&&(this.state="finale",this.ui.showBirthdayFinale({...Qr,hits:this.hits,score:this.score,stampCount:this.earnedStamps.size}))),this.physicsWorld.step(1/60,s,4),this.car.syncVisuals();const r=this.car.mesh.position,a=this.car.chassisBody.velocity,c=this.car.mesh.quaternion;if(this.pedestrians.update(s,r,a,c,this.prevCarPos,(d,f,p)=>{this.state==="playing"&&this._handlePedestrianHit(d,f,p)}),this.prevCarPos.copy(r),this.landmarks.update(n,r),this.state==="playing"){const d=this.landmarks.checkBoostGates(r);if(d){this.sound.playBoostGate(),this.particles.emitImpactBurst(d.clone().add(new I(0,1.4,0)));const f=new I(0,0,-1).applyQuaternion(c);this.car.chassisBody.velocity.x+=f.x*7.5,this.car.chassisBody.velocity.z+=f.z*7.5}}if(this.storyProps.update(n,()=>{(this.state==="finale_cinematic"||this.state==="finale"||this.mode==="free_birthday")&&this.sound.playFireworkPop()},r),this._updateStoryObjectives(n),this.state==="playing"&&(this._updateDistrictBanner(r,n),this.mode!=="arcade")){const d=this.storyProps.checkExploreGiftCollection(r);d&&(this.score+=300,this.bonusGiftsFound.push({id:d.id,title:d.title,area:d.area,note:d.note}),this.sound.playGiftChime(),this.particles.emitImpactBurst(d.pos.clone().add(new I(0,1.5,0))),this._spawnWorldPopup(d.pos.clone().add(new I(0,1.5,0)),300,1,!0,Ji.gift),this.ui.showStoryToast(`${d.title}: ${d.note} (Saved in 📖 Notes)`,8500))}if(this.smokeCooldown-=n,this.state==="playing"&&this.smokeCooldown<=0&&(this.car.isDrifting||this.car.isBoosting&&this.car.speedKmh<65)){this.smokeCooldown=.04;const d=new I(0,0,-1).applyQuaternion(c),f=Math.atan2(-d.x,-d.z);for(const p of this.car.getRearWheelWorldPositions())this.particles.emitTireSmoke(p,this.car.driftIntensity||.6),this.car.isDrifting&&p.y<.6&&this.skidMarks.stamp(p,f)}this.particles.update(s);let l=.06;if(this.mode==="arcade"&&this.state==="playing")l=.08+(Ho-this.timeLeft)/Ho*.58;else if(this.mode==="free_birthday"||this.state==="finale_cinematic"||this.state==="finale")this.storyCycleProgress=we.lerp(this.storyCycleProgress,.76,n*1.4),l=this.storyCycleProgress;else if(this.mode==="story"&&this.state!=="menu"){const d=((u=fn[this.chapterIndex])==null?void 0:u.targetCycle)??.06;this.storyCycleProgress=we.lerp(this.storyCycleProgress,d,n*.9),l=this.storyCycleProgress}const h=this.world.updateDayNight(l);if(this.world.updateEnvironment(n),this.car.setNightIntensity(h.nightFactor),this.landmarks.setNightIntensity(h.nightFactor),this.state==="playing"){this.car.speedKmh>this.topSpeedKmh&&(this.topSpeedKmh=this.car.speedKmh),this.sound.updateContinuous(!0,this.car.speedKmh,this.car.isBoosting,this.car.driftIntensity),this.ui.updateHUD({score:this.score,hits:this.hits,combo:this.combo,comboRatio:this.comboTimer/lh,timeLeft:this.mode==="arcade"?this.timeLeft:null,speedKmh:this.car.speedKmh,boosting:this.car.isBoosting,cameraMode:this.cameraMode,timeOfDayLabel:h.label}),this._syncStoryHUD();const d=this.mode==="story"?this._getStoryTargetInfo(r):{pos:null};this.landmarks.updateGpsTrail(r,d.pos,this.mode==="story");const f=new I(0,0,-1).applyQuaternion(c),p=Math.atan2(-f.x,-f.z),v=this.mode==="story"&&this.landmarks.activeLandmarkId?this.landmarks.getLandmarkSpec(this.landmarks.activeLandmarkId):null;this.ui.updateMinimap(r,p,this.pedestrians.pedestrians,{gifts:this.storyProps.getActiveGiftPositions(),exploreGifts:this.mode!=="arcade"?this.storyProps.getActiveExploreGiftPositions():null,partyPeds:this.pedestrians.partyPedestrians,activeLandmark:v,stagePos:this.storyProps.stageActive?this.storyProps.stagePos:null})}else this.landmarks.updateGpsTrail(r,null,!1);this._updateCamera(n),this.renderer.render(this.scene,this.camera)}}const N_=document.getElementById("game-canvas"),B_=new D_(N_);window.__TURBO_WHACK_GAME__=B_;
