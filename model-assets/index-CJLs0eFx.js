(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tl="174",cd=0,ac=1,hd=2,bl=1,Ph=2,kn=3,Yn=0,zt=1,At=2,Lt=0,ds=1,wa=2,lc=3,cc=4,Ih=5,vn=100,ud=101,dd=102,fd=103,pd=104,Ks=200,md=201,gd=202,vd=203,Ea=204,Ta=205,ba=206,xd=207,Aa=208,_d=209,Md=210,Sd=211,yd=212,wd=213,Ed=214,Ca=0,Ra=1,Pa=2,_s=3,Ia=4,Da=5,La=6,Ua=7,Dh=0,Td=1,bd=2,li=0,Lh=1,Uh=2,Nh=3,Al=4,Fh=5,Oh=6,Bh=7,zh=300,Ms=301,Ss=302,Na=303,Fa=304,yo=306,Zn=1e3,Li=1001,Oa=1002,Wt=1003,Ad=1004,Ar=1005,nn=1006,ko=1007,Ui=1008,Rn=1009,kh=1010,Vh=1011,cr=1012,Cl=1013,Ni=1014,An=1015,_n=1016,Rl=1017,Pl=1018,Fi=1020,Gh=35902,Hh=1021,Wh=1022,cn=1023,Xh=1024,qh=1025,fs=1026,Oi=1027,wo=1028,Il=1029,Yh=1030,Dl=1031,Ll=1033,oo=33776,ao=33777,lo=33778,co=33779,Ba=35840,za=35841,ka=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,ja=37812,Ka=37813,Ja=37814,$a=37815,Qa=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,ho=36492,rl=36494,ol=36495,Zh=36283,al=36284,ll=36285,cl=36286,Cd=3200,Rd=3201,Ul=0,Pd=1,oi="",Kt="srgb",ys="srgb-linear",go="linear",ht="srgb",qi=7680,hc=519,Id=512,Dd=513,Ld=514,jh=515,Ud=516,Nd=517,Fd=518,Od=519,uc=35044,dc="300 es",Gn=2e3,vo=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const nr=Math.PI/180,ws=180/Math.PI;function zi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Nl(i,e){return(i%e+e)%e}function Bd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zd(i,e,t){return i!==e?(t-i)/(e-i):0}function ir(i,e,t){return(1-t)*i+t*e}function kd(i,e,t,n){return ir(i,e,1-Math.exp(-t*n))}function Vd(i,e=1){return e-Math.abs(Nl(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xd(i,e){return i+Math.random()*(e-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(fc=i);let e=fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zd(i){return i*nr}function jd(i){return i*ws}function Kd(i){return(i&i-1)===0&&i!==0}function Jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pn={DEG2RAD:nr,RAD2DEG:ws,generateUUID:zi,clamp:$e,euclideanModulo:Nl,mapLinear:Bd,inverseLerp:zd,lerp:ir,damp:kd,pingpong:Vd,smoothstep:Gd,smootherstep:Hd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:Zd,radToDeg:jd,isPowerOfTwo:Kd,ceilPowerOfTwo:Jd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Qd,normalize:Gt,denormalize:ls};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,n,s,r,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],M=s[0],m=s[3],h=s[6],y=s[1],S=s[4],v=s[7],b=s[2],R=s[5],E=s[8];return r[0]=o*M+a*y+l*b,r[3]=o*m+a*S+l*R,r[6]=o*h+a*v+l*E,r[1]=c*M+u*y+d*b,r[4]=c*m+u*S+d*R,r[7]=c*h+u*v+d*E,r[2]=f*M+p*y+g*b,r[5]=f*m+p*S+g*R,r[8]=f*h+p*v+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,p=c*r-o*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(s*c-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new Ke;function Kh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){const i=xo("canvas");return i.style.display="block",i}const pc={};function Ri(i){i in pc||(pc[i]=!0,console.warn(i))}function tf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function nf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const mc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){const i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?go:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:go,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const it=rf();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class of{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yi===void 0&&(Yi=xo("canvas")),Yi.width=e.width,Yi.height=e.height;const n=Yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Yi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let af=0;class Fl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Go(s[o].image)):r.push(Go(s[o]))}else r=Go(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lf=0;class kt extends Rs{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Li,s=Li,r=nn,o=Ui,a=cn,l=Rn,c=kt.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=zi(),this.name="",this.source=new Fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=zh;kt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,s=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],M=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,v=(p+1)/2,b=(h+1)/2,R=(u+f)/4,E=(d+M)/4,w=(g+m)/4;return S>v&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=R/n,r=E/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-M)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cf extends Rs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends cf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jh extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=r[o+0],p=r[o+1],g=r[o+2],M=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=M;return}if(d!==M||l!==f||c!==p||u!==g){let m=1-a;const h=l*f+c*p+u*g+d*M,y=h>=0?1:-1,S=1-h*h;if(S>Number.EPSILON){const b=Math.sqrt(S),R=Math.atan2(b,h*y);m=Math.sin(m*R)/b,a=Math.sin(a*R)/b}const v=a*y;if(l=l*m+f*v,c=c*m+p*v,u=u*m+g*v,d=d*m+M*v,m===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-a*p,e[t+2]=c*g+u*p+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new D,vc=new xr;class vi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Rr.subVectors(this.max,zs),Zi.subVectors(e.a,zs),ji.subVectors(e.b,zs),Ki.subVectors(e.c,zs),Qn.subVectors(ji,Zi),ei.subVectors(Ki,ji),yi.subVectors(Zi,Ki);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-yi.z,yi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,yi.z,0,-yi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-yi.y,yi.x,0];return!Wo(t,Zi,ji,Ki,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,Zi,ji,Ki,Rr))?!1:(Pr.crossVectors(Qn,ei),t=[Pr.x,Pr.y,Pr.z],Wo(t,Zi,ji,Ki,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Un=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,Cr=new vi,Zi=new D,ji=new D,Ki=new D,Qn=new D,ei=new D,yi=new D,zs=new D,Rr=new D,Pr=new D,wi=new D;function Wo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);const a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),c=t.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const uf=new vi,ks=new D,Xo=new D;class Ps{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);const t=ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Xo)),this.expandByPoint(ks.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new D,qo=new D,Ir=new D,ti=new D,Yo=new D,Dr=new D,Zo=new D;class df{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qo.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(qo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ir),a=ti.dot(this.direction),l=-ti.dot(Ir),c=ti.lengthSq(),u=Math.abs(1-o*o);let d,f,p,g;if(u>0)if(d=o*l-a,f=o*a-l,g=r*u,d>=0)if(f>=-g)if(f<=g){const M=1/u;d*=M,f*=M,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qo).addScaledVector(Ir,f),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){Yo.subVectors(t,e),Dr.subVectors(n,e),Zo.crossVectors(Yo,Dr);let o=this.direction.dot(Zo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,e);const l=a*this.direction.dot(Dr.crossVectors(ti,Dr));if(l<0)return null;const c=a*this.direction.dot(Yo.cross(ti));if(c<0||l+c>o)return null;const u=-a*ti.dot(Zo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,s,r,o,a,l,c,u,d,f,p,g,M,m){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,f,p,g,M,m)}set(e,t,n,s,r,o,a,l,c,u,d,f,p,g,M,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=M,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,p=o*d,g=a*u,M=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,M=c*d;t[0]=f+M*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,M=c*d;t[0]=f-M*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*d,g=a*u,M=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+M,t[1]=l*d,t[5]=M*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=M-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-M*d}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+M,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ni.crossVectors(n,Qt),ni.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ni.crossVectors(n,Qt)),ni.normalize(),Lr.crossVectors(Qt,ni),s[0]=ni.x,s[4]=Lr.x,s[8]=Qt.x,s[1]=ni.y,s[5]=Lr.y,s[9]=Qt.y,s[2]=ni.z,s[6]=Lr.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],M=n[6],m=n[10],h=n[14],y=n[3],S=n[7],v=n[11],b=n[15],R=s[0],E=s[4],w=s[8],_=s[12],x=s[1],A=s[5],N=s[9],O=s[13],H=s[2],Y=s[6],z=s[10],F=s[14],L=s[3],G=s[7],J=s[11],$=s[15];return r[0]=o*R+a*x+l*H+c*L,r[4]=o*E+a*A+l*Y+c*G,r[8]=o*w+a*N+l*z+c*J,r[12]=o*_+a*O+l*F+c*$,r[1]=u*R+d*x+f*H+p*L,r[5]=u*E+d*A+f*Y+p*G,r[9]=u*w+d*N+f*z+p*J,r[13]=u*_+d*O+f*F+p*$,r[2]=g*R+M*x+m*H+h*L,r[6]=g*E+M*A+m*Y+h*G,r[10]=g*w+M*N+m*z+h*J,r[14]=g*_+M*O+m*F+h*$,r[3]=y*R+S*x+v*H+b*L,r[7]=y*E+S*A+v*Y+b*G,r[11]=y*w+S*N+v*z+b*J,r[15]=y*_+S*O+v*F+b*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],M=e[7],m=e[11],h=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*p-n*l*p)+M*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+m*(+t*c*d-t*a*p-r*o*d+n*o*p+r*a*u-n*c*u)+h*(-s*a*u-t*l*d+t*a*f+s*o*d-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],M=e[13],m=e[14],h=e[15],y=d*m*c-M*f*c+M*l*p-a*m*p-d*l*h+a*f*h,S=g*f*c-u*m*c-g*l*p+o*m*p+u*l*h-o*f*h,v=u*M*c-g*d*c+g*a*p-o*M*p-u*a*h+o*d*h,b=g*d*l-u*M*l-g*a*f+o*M*f+u*a*m-o*d*m,R=t*y+n*S+s*v+r*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return e[0]=y*E,e[1]=(M*f*r-d*m*r-M*s*p+n*m*p+d*s*h-n*f*h)*E,e[2]=(a*m*r-M*l*r+M*s*c-n*m*c-a*s*h+n*l*h)*E,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*p-n*l*p)*E,e[4]=S*E,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*h+t*f*h)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*h-t*l*h)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*p+t*l*p)*E,e[8]=v*E,e[9]=(g*d*r-u*M*r-g*n*p+t*M*p+u*n*h-t*d*h)*E,e[10]=(o*M*r-g*a*r+g*n*c-t*M*c-o*n*h+t*a*h)*E,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*p-t*a*p)*E,e[12]=b*E,e[13]=(u*M*s-g*d*s+g*n*f-t*M*f-u*n*m+t*d*m)*E,e[14]=(g*a*s-o*M*s-g*n*l+t*M*l+o*n*m-t*a*m)*E,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,p=r*u,g=r*d,M=o*u,m=o*d,h=a*d,y=l*c,S=l*u,v=l*d,b=n.x,R=n.y,E=n.z;return s[0]=(1-(M+h))*b,s[1]=(p+v)*b,s[2]=(g-S)*b,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(f+h))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+S)*E,s[9]=(m-y)*E,s[10]=(1-(f+M))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);const c=1/r,u=1/o,d=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,t.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,g;if(a===Gn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn){const l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(o-r),f=(t+e)*c,p=(n+s)*u;let g,M;if(a===Gn)g=(o+r)*d,M=-2*d;else if(a===vo)g=r*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ji=new D,pn=new Qe,ff=new D(0,0,0),pf=new D(1,1,1),ni=new D,Lr=new D,Qt=new D,xc=new Qe,_c=new xr;class Mn{constructor(e=0,t=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class $h{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const Mc=new D,$i=new xr,Fn=new Qe,Ur=new D,Vs=new D,gf=new D,vf=new xr,Sc=new D(1,0,0),yc=new D(0,1,0),wc=new D(0,0,1),Ec={type:"added"},xf={type:"removed"},Qi={type:"childadded",child:null},jo={type:"childremoved",child:null};class Mt extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new D,t=new Mn,n=new xr,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ke}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Vs,Ur,this.up):Fn.lookAt(Ur,Vs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Fn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Mt.DEFAULT_UP=new D(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new D,On=new D,Ko=new D,Bn=new D,es=new D,ts=new D,Tc=new D,Jo=new D,$o=new D,Qo=new D,ea=new ut,ta=new ut,na=new ut;class xn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),On.subVectors(n,t),Ko.subVectors(e,t);const o=mn.dot(mn),a=mn.dot(On),l=mn.dot(Ko),c=On.dot(On),u=On.dot(Ko),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ea,r.x),o.addScaledVector(ta,r.y),o.addScaledVector(na,r.z),o}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),On.subVectors(e,t),mn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),mn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;es.subVectors(s,n),ts.subVectors(r,n),Jo.subVectors(e,n);const l=es.dot(Jo),c=ts.dot(Jo);if(l<=0&&c<=0)return t.copy(n);$o.subVectors(e,s);const u=es.dot($o),d=ts.dot($o);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(es,o);Qo.subVectors(e,r);const p=es.dot(Qo),g=ts.dot(Qo);if(g>=0&&p<=g)return t.copy(r);const M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ts,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Tc.subVectors(r,s),a=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(Tc,a);const h=1/(m+M+f);return o=M*h,a=f*h,t.copy(n).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Nl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ia(o,r,e+1/3),this.g=ia(o,r,e),this.b=ia(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=Qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return it.fromWorkingColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Bt.copy(this),t);const n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Kt){it.fromWorkingColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,s=Bt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Nr);const n=ir(ii.h,Nr.h,t),s=ir(ii.s,Nr.s,t),r=ir(ii.l,Nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new He;He.NAMES=Qh;let _f=0;class Is extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=ds,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ta,this.blendEquation=vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _r extends Is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new D,Fr=new me;let Mf=0;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}}class eu extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tu extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sf=0;const an=new Qe,sa=new Mt,ns=new D,en=new vi,Gs=new vi,Pt=new D;class Nt extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kh(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return sa.lookAt(e),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(en.min,Gs.min),en.expandByPoint(Pt),Pt.addVectors(en.max,Gs.max),en.expandByPoint(Pt)):(en.expandByPoint(Gs.min),en.expandByPoint(Gs.max))}en.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Pt.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Pt.add(ns)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new D,l[w]=new D;const c=new D,u=new D,d=new D,f=new me,p=new me,g=new me,M=new D,m=new D;function h(w,_,x){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),u.sub(c),d.sub(c),p.sub(f),g.sub(f);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(A),a[w].add(M),a[_].add(M),a[x].add(M),l[w].add(m),l[_].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,_=y.length;w<_;++w){const x=y[w],A=x.start,N=x.count;for(let O=A,H=A+N;O<H;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new D,v=new D,b=new D,R=new D;function E(w){b.fromBufferAttribute(s,w),R.copy(b);const _=a[w];S.copy(_),S.sub(b.multiplyScalar(b.dot(_))).normalize(),v.crossVectors(R,_);const A=v.dot(l[w])<0?-1:1;o.setXYZW(w,S.x,S.y,S.z,A)}for(let w=0,_=y.length;w<_;++w){const x=y[w],A=x.start,N=x.count;for(let O=A,H=A+N;O<H;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new hn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new Qe,Ei=new df,Or=new Ps,Ac=new D,Br=new D,zr=new D,kr=new D,ra=new D,Vr=new D,Cc=new D,Gr=new D;class k extends Mt{constructor(e=new Nt,t=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(ra.fromBufferAttribute(d,e),o?Vr.addScaledVector(ra,u):Vr.addScaledVector(ra.sub(t),u))}t.add(Vr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Or.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Or,Ac)===null||Ei.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(bc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const m=f[g],h=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=S;v<b;v+=3){const R=a.getX(v),E=a.getX(v+1),w=a.getX(v+2);s=Hr(this,h,e,n,c,u,d,R,E,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=g,h=M;m<h;m+=3){const y=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Hr(this,o,e,n,c,u,d,y,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const m=f[g],h=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=S;v<b;v+=3){const R=v,E=v+1,w=v+2;s=Hr(this,h,e,n,c,u,d,R,E,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=g,h=M;m<h;m+=3){const y=m,S=m+1,v=m+2;s=Hr(this,o,e,n,c,u,d,y,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function yf(i,e,t,n,s,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yn,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function Hr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Br),i.getVertexPosition(l,zr),i.getVertexPosition(c,kr);const u=yf(i,e,t,n,Br,zr,kr,Cc);if(u){const d=new D;xn.getBarycoord(Cc,Br,zr,kr,d),s&&(u.uv=xn.getInterpolatedAttribute(s,a,l,c,d,new me)),r&&(u.uv1=xn.getInterpolatedAttribute(r,a,l,c,d,new me)),o&&(u.normal=xn.getInterpolatedAttribute(o,a,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};xn.getNormal(Br,zr,kr,f.normal),u.face=f,u.barycoord=d}return u}class Te extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function g(M,m,h,y,S,v,b,R,E,w,_){const x=v/E,A=b/w,N=v/2,O=b/2,H=R/2,Y=E+1,z=w+1;let F=0,L=0;const G=new D;for(let J=0;J<z;J++){const $=J*A-O;for(let de=0;de<Y;de++){const ve=de*x-N;G[M]=ve*y,G[m]=$*S,G[h]=H,c.push(G.x,G.y,G.z),G[M]=0,G[m]=0,G[h]=R>0?1:-1,u.push(G.x,G.y,G.z),d.push(de/E),d.push(1-J/w),F+=1}}for(let J=0;J<w;J++)for(let $=0;$<E;$++){const de=f+$+Y*J,ve=f+$+Y*(J+1),q=f+($+1)+Y*(J+1),B=f+($+1)+Y*J;l.push(de,ve,B),l.push(ve,q,B),L+=6}a.addGroup(p,L,_),p+=L,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Te(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Es(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=Es(i[t]);for(const s in n)e[s]=n[s]}return e}function wf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const bn={clone:Es,merge:Ht};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tt extends Is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class iu extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new D,Rc=new me,Pc=new me;class Jt extends iu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Pc),t.subVectors(Pc,Rc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const is=-90,ss=1;class bf extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(is,ss,e,t);s.layers=this.layers,this.add(s);const r=new Jt(is,ss,e,t);r.layers=this.layers,this.add(r);const o=new Jt(is,ss,e,t);o.layers=this.layers,this.add(o);const a=new Jt(is,ss,e,t);a.layers=this.layers,this.add(a);const l=new Jt(is,ss,e,t);l.layers=this.layers,this.add(l);const c=new Jt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends kt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ms,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Af extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new su(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Lt});r.uniforms.tEquirect.value=t;const o=new k(s,r),a=t.minFilter;return t.minFilter===Ui&&(t.minFilter=nn),new bf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ve extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cf={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),h=this._getHandJoint(c,M);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ol{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new Ol(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Mr extends kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Wt,u=Wt,d,f){super(null,o,a,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rs=new Qe,Dc=new Qe,Wr=[],Lc=new vi,Rf=new Qe,Hs=new k,Ws=new Ps;class hl extends k{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Lc.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(Lc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Ws.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Dc.multiplyMatrices(n,rs),Hs.matrixWorld=Dc,Hs.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){const l=Wr[o];l.instanceId=r,l.object=this,t.push(l)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,wo,An));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const aa=new D,Pf=new D,If=new Ke;class Pi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=aa.subVectors(n,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||If.getNormalMatrix(e),s=this.coplanarPoint(aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Ps,Xr=new D;class Eo{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],p=s[8],g=s[9],M=s[10],m=s[11],h=s[12],y=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-p,v-h).normalize(),n[1].setComponents(l+r,f+c,m+p,v+h).normalize(),n[2].setComponents(l+o,f+u,m+g,v+y).normalize(),n[3].setComponents(l-o,f-u,m-g,v-y).normalize(),n[4].setComponents(l-a,f-d,m-M,v-S).normalize(),t===Gn)n[5].setComponents(l+a,f+d,m+M,v+S).normalize();else if(t===vo)n[5].setComponents(a,d,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ou extends kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bl extends kt{constructor(e,t,n,s,r,o,a,l,c,u=fs){if(u!==fs&&u!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fs&&(n=Ni),n===void 0&&u===Oi&&(n=Fi),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new Qe;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos($e(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class zl extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Df extends zl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,p*=u,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const qr=new D,la=new kl,ca=new kl,ha=new kl;class Hn extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(qr.subVectors(s[0],s[1]).add(s[0]),c=qr);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),la.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,M,m),ca.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,M,m),ha.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,M,m)}else this.curveType==="catmullrom"&&(la.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),ca.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),ha.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(la.calc(l),ca.calc(l),ha.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Lf(i,e){const t=1-i;return t*t*e}function Uf(i,e){return 2*(1-i)*i*e}function Nf(i,e){return i*i*e}function sr(i,e,t,n){return Lf(i,e)+Uf(i,t)+Nf(i,n)}function Ff(i,e){const t=1-i;return t*t*t*e}function Of(i,e){const t=1-i;return 3*t*t*i*e}function Bf(i,e){return 3*(1-i)*i*i*e}function zf(i,e){return i*i*i*e}function rr(i,e,t,n,s){return Ff(i,e)+Of(i,t)+Bf(i,n)+zf(i,s)}class au extends Dn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(e,s.x,r.x,o.x,a.x),rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kf extends Dn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(e,s.x,r.x,o.x,a.x),rr(e,s.y,r.y,o.y,a.y),rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lu extends Dn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vf extends Dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Dn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,s.x,r.x,o.x),sr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,s.x,r.x,o.x),sr(e,s.y,r.y,o.y),sr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uu extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Uc(a,l.x,c.x,u.x,d.x),Uc(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:Df,CatmullRomCurve3:Hn,CubicBezierCurve:au,CubicBezierCurve3:kf,EllipseCurve:zl,LineCurve:lu,LineCurve3:Vf,QuadraticBezierCurve:cu,QuadraticBezierCurve3:hu,SplineCurve:uu});class Gf extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new _o[s.type]().fromJSON(s))}return this}}class hr extends Gf{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new lu(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new cu(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new au(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new uu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new zl(e,t,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class To extends Nt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,d=new D,f=new me,p=new D,g=new D,M=new D;let m=0,h=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-m,p.z=h*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[y+1].x-e[y].x,h=e[y+1].y-e[y].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let y=0;y<=t;y++){const S=n+y*u*s,v=Math.sin(S),b=Math.cos(S);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*v,d.y=e[R].y,d.z=e[R].x*b,o.push(d.x,d.y,d.z),f.x=y/t,f.y=R/(e.length-1),a.push(f.x,f.y);const E=l[3*R+0]*v,w=l[3*R+1],_=l[3*R+0]*b;c.push(E,w,_)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){const v=S+y*e.length,b=v,R=v+e.length,E=v+e.length+1,w=v+1;r.push(b,R,w),r.push(E,w,R)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.points,e.segments,e.phiStart,e.phiLength)}}class Ts extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new D,u=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Oe extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],p=[];let g=0;const M=[],m=n/2;let h=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function y(){const v=new D,b=new D;let R=0;const E=(t-e)/n;for(let w=0;w<=r;w++){const _=[],x=w/r,A=x*(t-e)+e;for(let N=0;N<=s;N++){const O=N/s,H=O*l+a,Y=Math.sin(H),z=Math.cos(H);b.x=A*Y,b.y=-x*n+m,b.z=A*z,d.push(b.x,b.y,b.z),v.set(Y,E,z).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-x),_.push(g++)}M.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){const x=M[_][w],A=M[_+1][w],N=M[_+1][w+1],O=M[_][w+1];(e>0||_!==0)&&(u.push(x,A,O),R+=3),(t>0||_!==r-1)&&(u.push(A,N,O),R+=3)}c.addGroup(h,R,0),h+=R}function S(v){const b=g,R=new me,E=new D;let w=0;const _=v===!0?e:t,x=v===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const A=g;for(let N=0;N<=s;N++){const H=N/s*l+a,Y=Math.cos(H),z=Math.sin(H);E.x=_*z,E.y=m*x,E.z=_*Y,d.push(E.x,E.y,E.z),f.push(0,x,0),R.x=Y*.5+.5,R.y=z*.5*x+.5,p.push(R.x,R.y),g++}for(let N=0;N<s;N++){const O=b+N,H=A+N;v===!0?u.push(H,H+1,O):u.push(H+1,H,O),w+=3}c.addGroup(h,w,v===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vl extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new D,v=new D,b=new D;for(let R=0;R<t.length;R+=3)p(t[R+0],S),p(t[R+1],v),p(t[R+2],b),l(S,v,b,y)}function l(y,S,v,b){const R=b+1,E=[];for(let w=0;w<=R;w++){E[w]=[];const _=y.clone().lerp(v,w/R),x=S.clone().lerp(v,w/R),A=R-w;for(let N=0;N<=A;N++)N===0&&w===R?E[w][N]=_:E[w][N]=_.clone().lerp(x,N/A)}for(let w=0;w<R;w++)for(let _=0;_<2*(R-w)-1;_++){const x=Math.floor(_/2);_%2===0?(f(E[w][x+1]),f(E[w+1][x]),f(E[w][x])):(f(E[w][x+1]),f(E[w+1][x+1]),f(E[w+1][x]))}}function c(y){const S=new D;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){const y=new D;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const v=m(y)/2/Math.PI+.5,b=h(y)/Math.PI+.5;o.push(v,1-b)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const S=o[y+0],v=o[y+2],b=o[y+4],R=Math.max(S,v,b),E=Math.min(S,v,b);R>.9&&E<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,S){const v=y*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){const y=new D,S=new D,v=new D,b=new D,R=new me,E=new me,w=new me;for(let _=0,x=0;_<r.length;_+=9,x+=6){y.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),R.set(o[x+0],o[x+1]),E.set(o[x+2],o[x+3]),w.set(o[x+4],o[x+5]),b.copy(y).add(S).add(v).divideScalar(3);const A=m(b);M(R,x+0,y,A),M(E,x+2,S,A),M(w,x+4,v,A)}}function M(y,S,v,b){b<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.vertices,e.indices,e.radius,e.details)}}class bo extends Vl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bo(e.radius,e.detail)}}class Wn extends hr{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new hr().fromJSON(s))}return this}}class Hf{static triangulate(e,t,n=2){const s=t&&t.length,r=s?t[0]*n:e.length;let o=du(e,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,u,d,f,p,g;if(s&&(o=Zf(e,t,o,n)),e.length>80*n){l=u=e[0],c=d=e[1];for(let M=n;M<r;M+=n)f=e[M],p=e[M+1],f<l&&(l=f),p<c&&(c=p),f>u&&(u=f),p>d&&(d=p);g=Math.max(u-l,d-c),g=g!==0?32767/g:0}return ur(o,a,n,l,c,g,0),a}}function du(i,e,t,n,s){let r,o;if(s===r0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Nc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Nc(r,i[r],i[r+1],o);return o&&Ao(o,o.next)&&(fr(o),o=o.next),o}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ao(t,t.next)||mt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qf(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Xf(i,n,s,r):Wf(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),fr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qf(Bi(i),e,t),ur(i,e,t,n,s,r,2)):o===2&&Yf(i,e,t,n,s,r):ur(Bi(i),e,t,n,s,r,1);break}}}function Wf(i){const e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=p&&hs(s,a,r,l,o,c,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xf(i,e,t,n){const s=i.prev,r=i,o=i.next;if(mt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=u<d?u<f?u:f:d<f?d:f,M=a>l?a>c?a:c:l>c?l:c,m=u>d?u>f?u:f:d>f?d:f,h=ul(p,g,e,t,n),y=ul(M,m,e,t,n);let S=i.prevZ,v=i.nextZ;for(;S&&S.z>=h&&v&&v.z<=y;){if(S.x>=p&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&hs(a,u,l,d,c,f,S.x,S.y)&&mt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hs(a,u,l,d,c,f,v.x,v.y)&&mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=h;){if(S.x>=p&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&hs(a,u,l,d,c,f,S.x,S.y)&&mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&hs(a,u,l,d,c,f,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qf(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Ao(s,r)&&fu(s,n,n.next,r)&&dr(s,r)&&dr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),fr(n),fr(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function Yf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n0(o,a)){let l=pu(o,a);o=Bi(o,o.next),l=Bi(l,l.next),ur(o,e,t,n,s,r,0),ur(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zf(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=du(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(t0(c));for(s.sort(jf),r=0;r<s.length;r++)t=Kf(s[r],t);return t}function jf(i,e){return i.x-e.x}function Kf(i,e){const t=Jf(i,e);if(!t)return e;const n=pu(t,i);return Bi(n,n.next),Bi(t,t.next)}function Jf(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&hs(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),dr(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&$f(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function $f(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function Qf(i,e,t,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,e0(s)}function e0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ul(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function t0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function n0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!i0(i,e)&&(dr(i,e)&&dr(e,i)&&s0(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||Ao(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ao(i,e){return i.x===e.x&&i.y===e.y}function fu(i,e,t,n){const s=Zr(mt(i,e,t)),r=Zr(mt(i,e,n)),o=Zr(mt(t,n,i)),a=Zr(mt(t,n,e));return!!(s!==r&&o!==a||s===0&&Yr(i,t,e)||r===0&&Yr(i,n,e)||o===0&&Yr(t,i,n)||a===0&&Yr(t,e,n))}function Yr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zr(i){return i>0?1:i<0?-1:0}function i0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function dr(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function s0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pu(i,e){const t=new dl(i.i,i.x,i.y),n=new dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nc(i,e,t,n){const s=new dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class or{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return or.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Fc(e),Oc(n,e);let o=e.length;t.forEach(Fc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Oc(n,t[l]);const a=Hf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Fc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Oc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Cn extends Nt{constructor(e=new Wn([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:o0;let S,v=!1,b,R,E,w;h&&(S=h.getSpacedPoints(u),v=!0,f=!1,b=h.computeFrenetFrames(u,!1),R=new D,E=new D,w=new D),f||(m=0,p=0,g=0,M=0);const _=a.extractPoints(c);let x=_.shape;const A=_.holes;if(!or.isClockWise(x)){x=x.reverse();for(let ie=0,re=A.length;ie<re;ie++){const P=A[ie];or.isClockWise(P)&&(A[ie]=P.reverse())}}const O=or.triangulateShape(x,A),H=x;for(let ie=0,re=A.length;ie<re;ie++){const P=A[ie];x=x.concat(P)}function Y(ie,re,P){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(re,P)}const z=x.length,F=O.length;function L(ie,re,P){let Se,ee,_e;const le=ie.x-re.x,we=ie.y-re.y,Me=P.x-ie.x,I=P.y-ie.y,T=le*le+we*we,Z=le*I-we*Me;if(Math.abs(Z)>Number.EPSILON){const se=Math.sqrt(T),ce=Math.sqrt(Me*Me+I*I),oe=re.x-we/se,Ue=re.y+le/se,ye=P.x-I/ce,be=P.y+Me/ce,We=((ye-oe)*I-(be-Ue)*Me)/(le*I-we*Me);Se=oe+le*We-ie.x,ee=Ue+we*We-ie.y;const fe=Se*Se+ee*ee;if(fe<=2)return new me(Se,ee);_e=Math.sqrt(fe/2)}else{let se=!1;le>Number.EPSILON?Me>Number.EPSILON&&(se=!0):le<-Number.EPSILON?Me<-Number.EPSILON&&(se=!0):Math.sign(we)===Math.sign(I)&&(se=!0),se?(Se=-we,ee=le,_e=Math.sqrt(T)):(Se=le,ee=we,_e=Math.sqrt(T/2))}return new me(Se/_e,ee/_e)}const G=[];for(let ie=0,re=H.length,P=re-1,Se=ie+1;ie<re;ie++,P++,Se++)P===re&&(P=0),Se===re&&(Se=0),G[ie]=L(H[ie],H[P],H[Se]);const J=[];let $,de=G.concat();for(let ie=0,re=A.length;ie<re;ie++){const P=A[ie];$=[];for(let Se=0,ee=P.length,_e=ee-1,le=Se+1;Se<ee;Se++,_e++,le++)_e===ee&&(_e=0),le===ee&&(le=0),$[Se]=L(P[Se],P[_e],P[le]);J.push($),de=de.concat($)}for(let ie=0;ie<m;ie++){const re=ie/m,P=p*Math.cos(re*Math.PI/2),Se=g*Math.sin(re*Math.PI/2)+M;for(let ee=0,_e=H.length;ee<_e;ee++){const le=Y(H[ee],G[ee],Se);ne(le.x,le.y,-P)}for(let ee=0,_e=A.length;ee<_e;ee++){const le=A[ee];$=J[ee];for(let we=0,Me=le.length;we<Me;we++){const I=Y(le[we],$[we],Se);ne(I.x,I.y,-P)}}}const ve=g+M;for(let ie=0;ie<z;ie++){const re=f?Y(x[ie],de[ie],ve):x[ie];v?(E.copy(b.normals[0]).multiplyScalar(re.x),R.copy(b.binormals[0]).multiplyScalar(re.y),w.copy(S[0]).add(E).add(R),ne(w.x,w.y,w.z)):ne(re.x,re.y,0)}for(let ie=1;ie<=u;ie++)for(let re=0;re<z;re++){const P=f?Y(x[re],de[re],ve):x[re];v?(E.copy(b.normals[ie]).multiplyScalar(P.x),R.copy(b.binormals[ie]).multiplyScalar(P.y),w.copy(S[ie]).add(E).add(R),ne(w.x,w.y,w.z)):ne(P.x,P.y,d/u*ie)}for(let ie=m-1;ie>=0;ie--){const re=ie/m,P=p*Math.cos(re*Math.PI/2),Se=g*Math.sin(re*Math.PI/2)+M;for(let ee=0,_e=H.length;ee<_e;ee++){const le=Y(H[ee],G[ee],Se);ne(le.x,le.y,d+P)}for(let ee=0,_e=A.length;ee<_e;ee++){const le=A[ee];$=J[ee];for(let we=0,Me=le.length;we<Me;we++){const I=Y(le[we],$[we],Se);v?ne(I.x,I.y+S[u-1].y,S[u-1].x+P):ne(I.x,I.y,d+P)}}}q(),B();function q(){const ie=s.length/3;if(f){let re=0,P=z*re;for(let Se=0;Se<F;Se++){const ee=O[Se];ge(ee[2]+P,ee[1]+P,ee[0]+P)}re=u+m*2,P=z*re;for(let Se=0;Se<F;Se++){const ee=O[Se];ge(ee[0]+P,ee[1]+P,ee[2]+P)}}else{for(let re=0;re<F;re++){const P=O[re];ge(P[2],P[1],P[0])}for(let re=0;re<F;re++){const P=O[re];ge(P[0]+z*u,P[1]+z*u,P[2]+z*u)}}n.addGroup(ie,s.length/3-ie,0)}function B(){const ie=s.length/3;let re=0;ae(H,re),re+=H.length;for(let P=0,Se=A.length;P<Se;P++){const ee=A[P];ae(ee,re),re+=ee.length}n.addGroup(ie,s.length/3-ie,1)}function ae(ie,re){let P=ie.length;for(;--P>=0;){const Se=P;let ee=P-1;ee<0&&(ee=ie.length-1);for(let _e=0,le=u+m*2;_e<le;_e++){const we=z*_e,Me=z*(_e+1),I=re+Se+we,T=re+ee+we,Z=re+ee+Me,se=re+Se+Me;ue(I,T,Z,se)}}}function ne(ie,re,P){l.push(ie),l.push(re),l.push(P)}function ge(ie,re,P){Q(ie),Q(re),Q(P);const Se=s.length/3,ee=y.generateTopUV(n,s,Se-3,Se-2,Se-1);xe(ee[0]),xe(ee[1]),xe(ee[2])}function ue(ie,re,P,Se){Q(ie),Q(re),Q(Se),Q(re),Q(P),Q(Se);const ee=s.length/3,_e=y.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);xe(_e[0]),xe(_e[1]),xe(_e[3]),xe(_e[1]),xe(_e[2]),xe(_e[3])}function Q(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function xe(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return a0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _o[s.type]().fromJSON(s)),new Cn(n,e.options)}}const o0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new me(r,o),new me(a,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],M=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-d),new me(f,1-g),new me(M,1-h)]:[new me(a,1-l),new me(u,1-d),new me(p,1-g),new me(m,1-h)]}};function a0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class bt extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,f=t/l,p=[],g=[],M=[],m=[];for(let h=0;h<u;h++){const y=h*f-o;for(let S=0;S<c;S++){const v=S*d-r;g.push(v,-y,0),M.push(0,0,1),m.push(S/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<a;y++){const S=y+c*h,v=y+c*(h+1),b=y+1+c*(h+1),R=y+1+c*h;p.push(S,v,R),p.push(v,b,R)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(M,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.widthSegments,e.heightSegments)}}class ki extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new D,f=new D,p=[],g=[],M=[],m=[];for(let h=0;h<=n;h++){const y=[],S=h/n;let v=0;h===0&&o===0?v=.5/t:h===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const R=b/t;d.x=-e*Math.cos(s+R*r)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(s+R*r)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),m.push(R+v,1-S),y.push(c++)}u.push(y)}for(let h=0;h<n;h++)for(let y=0;y<t;y++){const S=u[h][y+1],v=u[h][y],b=u[h+1][y],R=u[h+1][y+1];(h!==0||o>0)&&p.push(S,v,R),(h!==n-1||l<Math.PI)&&p.push(v,b,R)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(M,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _t extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new D,d=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const M=g/s*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const M=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,h=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(M,m,y),o.push(m,h,y)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ci extends Nt{constructor(e=new hu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new me;let u=new D;const d=[],f=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function M(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),y(),h()}function m(S){u=e.getPointAt(S/t,u);const v=o.normals[S],b=o.binormals[S];for(let R=0;R<=s;R++){const E=R/s*Math.PI*2,w=Math.sin(E),_=-Math.cos(E);l.x=_*v.x+w*b.x,l.y=_*v.y+w*b.y,l.z=_*v.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){const b=(s+1)*(S-1)+(v-1),R=(s+1)*S+(v-1),E=(s+1)*S+v,w=(s+1)*(S-1)+v;g.push(b,R,w),g.push(R,E,w)}}function y(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)c.x=S/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ci(new _o[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class l0 extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class V extends Is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sn extends V{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class c0 extends Is{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class h0 extends Is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class u0 extends Is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Co extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class d0 extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ua=new Qe,Bc=new D,zc=new D;class Gl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class f0 extends Gl{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Vi extends Co{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new f0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const kc=new Qe,Xs=new D,da=new D;class p0 extends Gl{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xs),da.copy(n.position),da.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(da),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc)}}class Ft extends Co{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new p0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Hl extends iu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class m0 extends Gl{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class g0 extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new m0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class v0 extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class x0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Vc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Vc(){return performance.now()}function Gc(i,e,t,n){const s=_0(n);switch(t){case Hh:return i*e;case Xh:return i*e;case qh:return i*e*2;case wo:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case Yh:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Wh:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Ll:return i*e*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zh:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(i){switch(i){case Rn:case kh:return{byteLength:1,components:1};case cr:case Vh:case _n:return{byteLength:2,components:1};case Rl:case Pl:return{byteLength:2,components:4};case Ni:case Cl:case An:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function M0(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],M=d[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const M=d[p];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,_p=`struct PhysicalMaterial {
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:S0,alphahash_pars_fragment:y0,alphamap_fragment:w0,alphamap_pars_fragment:E0,alphatest_fragment:T0,alphatest_pars_fragment:b0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:R0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:D0,bsdfs:L0,iridescence_fragment:U0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:H0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:J0,colorspace_pars_fragment:$0,envmap_fragment:Q0,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:vp,lights_physical_fragment:xp,lights_physical_pars_fragment:_p,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:yp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:bp,map_fragment:Ap,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Lp,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Vp,normal_vertex:Gp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:jp,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Qp,roughnessmap_fragment:em,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:vm,uv_vertex:xm,worldpos_vertex:_m,background_vert:Mm,background_frag:Sm,backgroundCube_vert:ym,backgroundCube_frag:wm,cube_vert:Em,cube_frag:Tm,depth_vert:bm,depth_frag:Am,distanceRGBA_vert:Cm,distanceRGBA_frag:Rm,equirect_vert:Pm,equirect_frag:Im,linedashed_vert:Dm,linedashed_frag:Lm,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Vm,meshphong_vert:Gm,meshphong_frag:Hm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:jm,shadow_vert:Km,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Qm},Re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},En={basic:{uniforms:Ht([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Ht([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Ht([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Ht([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Ht([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Ht([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Ht([Re.points,Re.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Ht([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Ht([Re.common,Re.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Ht([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Ht([Re.sprite,Re.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Ht([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Ht([Re.lights,Re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};En.physical={uniforms:Ht([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const jr={r:0,b:0,g:0},bi=new Mn,eg=new Qe;function tg(i,e,t,n,s,r,o){const a=new He(0);let l=r===!0?0:1,c,u,d=null,f=0,p=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function M(S){let v=!1;const b=g(S);b===null?h(a,l):b&&b.isColor&&(h(b,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===yo)?(u===void 0&&(u=new k(new Te(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Es(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bi.copy(v.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(bi)),u.material.toneMapped=it.getTransfer(b.colorSpace)!==ht,(d!==b||f!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new k(new bt(2,2),new Tt({name:"BackgroundMaterial",uniforms:Es(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function h(S,v){S.getRGB(jr,nu(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,h(a,l)},render:M,addToRenderList:m,dispose:y}}function ng(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,A,N,O,H){let Y=!1;const z=d(O,N,A);r!==z&&(r=z,c(r.object)),Y=p(x,O,N,H),Y&&g(x,O,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(x,A,N,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,A,N){const O=N.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let Y=H[A.id];Y===void 0&&(Y={},H[A.id]=Y);let z=Y[O];return z===void 0&&(z=f(l()),Y[O]=z),z}function f(x){const A=[],N=[],O=[];for(let H=0;H<t;H++)A[H]=0,N[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:O,object:x,attributes:{},index:null}}function p(x,A,N,O){const H=r.attributes,Y=A.attributes;let z=0;const F=N.getAttributes();for(const L in F)if(F[L].location>=0){const J=H[L];let $=Y[L];if($===void 0&&(L==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),L==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(x,A,N,O){const H={},Y=A.attributes;let z=0;const F=N.getAttributes();for(const L in F)if(F[L].location>=0){let J=Y[L];J===void 0&&(L==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),L==="instanceColor"&&x.instanceColor&&(J=x.instanceColor));const $={};$.attribute=J,J&&J.data&&($.data=J.data),H[L]=$,z++}r.attributes=H,r.attributesNum=z,r.index=O}function M(){const x=r.newAttributes;for(let A=0,N=x.length;A<N;A++)x[A]=0}function m(x){h(x,0)}function h(x,A){const N=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;N[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),H[x]!==A&&(i.vertexAttribDivisor(x,A),H[x]=A)}function y(){const x=r.newAttributes,A=r.enabledAttributes;for(let N=0,O=A.length;N<O;N++)A[N]!==x[N]&&(i.disableVertexAttribArray(N),A[N]=0)}function S(x,A,N,O,H,Y,z){z===!0?i.vertexAttribIPointer(x,A,N,H,Y):i.vertexAttribPointer(x,A,N,O,H,Y)}function v(x,A,N,O){M();const H=O.attributes,Y=N.getAttributes(),z=A.defaultAttributeValues;for(const F in Y){const L=Y[F];if(L.location>=0){let G=H[F];if(G===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(G=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(G=x.instanceColor)),G!==void 0){const J=G.normalized,$=G.itemSize,de=e.get(G);if(de===void 0)continue;const ve=de.buffer,q=de.type,B=de.bytesPerElement,ae=q===i.INT||q===i.UNSIGNED_INT||G.gpuType===Cl;if(G.isInterleavedBufferAttribute){const ne=G.data,ge=ne.stride,ue=G.offset;if(ne.isInstancedInterleavedBuffer){for(let Q=0;Q<L.locationSize;Q++)h(L.location+Q,ne.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Q=0;Q<L.locationSize;Q++)m(L.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let Q=0;Q<L.locationSize;Q++)S(L.location+Q,$/L.locationSize,q,J,ge*B,(ue+$/L.locationSize*Q)*B,ae)}else{if(G.isInstancedBufferAttribute){for(let ne=0;ne<L.locationSize;ne++)h(L.location+ne,G.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ne=0;ne<L.locationSize;ne++)m(L.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let ne=0;ne<L.locationSize;ne++)S(L.location+ne,$/L.locationSize,q,J,$*B,$/L.locationSize*ne*B,ae)}}else if(z!==void 0){const J=z[F];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(L.location,J);break;case 3:i.vertexAttrib3fv(L.location,J);break;case 4:i.vertexAttrib4fv(L.location,J);break;default:i.vertexAttrib1fv(L.location,J)}}}}y()}function b(){w();for(const x in n){const A=n[x];for(const N in A){const O=A[N];for(const H in O)u(O[H].object),delete O[H];delete A[N]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const A=n[x.id];for(const N in A){const O=A[N];for(const H in O)u(O[H].object),delete O[H];delete A[N]}delete n[x.id]}function E(x){for(const A in n){const N=n[A];if(N[x.id]===void 0)continue;const O=N[x.id];for(const H in O)u(O[H].object),delete O[H];delete N[x.id]}}function w(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function ig(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let M=0;M<d;M++)g+=u[M]*f[M];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const w=E===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Rn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==An&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:b,maxSamples:R}}function rg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Pi,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,S=y*4;let v=h.clippingState||null;l.value=v,v=u(g,f,S,p);for(let b=0;b!==S;++b)v[b]=t[b];h.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const h=p+M*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,v=p;S!==M;++S,v+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function og(i){let e=new WeakMap;function t(o,a){return a===Na?o.mapping=Ms:a===Fa&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Na||a===Fa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Af(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const us=4,Hc=[.125,.215,.35,.446,.526,.582],Di=20,fa=new Hl,Wc=new He;let pa=null,ma=0,ga=0,va=!1;const Ii=(1+Math.sqrt(5))/2,os=1/Ii,Xc=[new D(-Ii,os,0),new D(Ii,os,0),new D(-os,0,Ii),new D(os,0,Ii),new D(0,Ii,-os),new D(0,Ii,os),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ag=new D;class fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=ag}=r;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=va,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:_n,format:cn,colorSpace:ys,depthBuffer:!1},s=qc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=cg(r,e,t)}return s}_compileMaterial(e){const t=new k(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,n,s,r){const l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Wc),d.toneMapping=li,d.autoClear=!1;const g=new _r({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),M=new k(new Te,g);let m=!1;const h=e.background;h?h.isColor&&(g.color.copy(h),e.background=null,m=!0):(g.color.copy(Wc),m=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):S===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const v=this._cubeSize;Kr(s,S*v,y>2?v:0,v,v),d.setRenderTarget(s),m&&d.render(M,l),d.render(e,l)}M.geometry.dispose(),M.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=h}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ms||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new k(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Kr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xc[(s-r-1)%Xc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new k(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Di-1),M=r/g,m=isFinite(r)?1+Math.floor(u*M):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);const h=[];let y=0;for(let E=0;E<Di;++E){const w=E/M,_=Math.exp(-w*w/2);h.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<h.length;E++)h[E]=h[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const v=this._sizeLods[s],b=3*v*(s>S-us?s-S+us:0),R=4*(this._cubeSize-v);Kr(t,b,R,3*v,2*v),l.setRenderTarget(t),l.render(d,fa)}}function lg(i){const e=[],t=[],n=[];let s=i;const r=i-us+1+Hc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-us?l=Hc[o-i+us-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,M=3,m=2,h=1,y=new Float32Array(M*g*p),S=new Float32Array(m*g*p),v=new Float32Array(h*g*p);for(let R=0;R<p;R++){const E=R%3*2/3-1,w=R>2?0:-1,_=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];y.set(_,M*g*R),S.set(f,m*g*R);const x=[R,R,R,R,R,R];v.set(x,h*g*R)}const b=new Nt;b.setAttribute("position",new hn(y,M)),b.setAttribute("uv",new hn(S,m)),b.setAttribute("faceIndex",new hn(v,h)),e.push(b),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qc(i,e,t){const n=new sn(i,e,t);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cg(i,e,t){const n=new Float32Array(Di),s=new D(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Lt,depthTest:!1,depthWrite:!1})}function Yc(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Lt,depthTest:!1,depthWrite:!1})}function Zc(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lt,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function hg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Na||l===Fa,u=l===Ms||l===Ss;if(c||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fl(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new fl(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ug(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ri("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dg(i,e,t,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,g=d.attributes.position;let M=0;if(p!==null){const y=p.array;M=p.version;for(let S=0,v=y.length;S<v;S+=3){const b=y[S+0],R=y[S+1],E=y[S+2];f.push(b,R,R,E,E,b)}}else if(g!==void 0){const y=g.array;M=g.version;for(let S=0,v=y.length/3-1;S<v;S+=3){const b=S+0,R=S+1,E=S+2;f.push(b,R,R,E,E,b)}}else return;const m=new(Kh(f)?tu:eu)(f,1);m.version=M;const h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function fg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,M){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/o,p[h],M[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,M,0,g);let h=0;for(let y=0;y<g;y++)h+=p[y]*M[y];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function pg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,e,t){const n=new WeakMap,s=new ut;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let x=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),M===!0&&(v=2),m===!0&&(v=3);let b=a.attributes.position.count*v,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*R*4*d),w=new Jh(E,b,R,d);w.type=An,w.needsUpdate=!0;const _=v*4;for(let A=0;A<d;A++){const N=h[A],O=y[A],H=S[A],Y=b*R*4*A;for(let z=0;z<N.count;z++){const F=z*_;g===!0&&(s.fromBufferAttribute(N,z),E[Y+F+0]=s.x,E[Y+F+1]=s.y,E[Y+F+2]=s.z,E[Y+F+3]=0),M===!0&&(s.fromBufferAttribute(O,z),E[Y+F+4]=s.x,E[Y+F+5]=s.y,E[Y+F+6]=s.z,E[Y+F+7]=0),m===!0&&(s.fromBufferAttribute(H,z),E[Y+F+8]=s.x,E[Y+F+9]=s.y,E[Y+F+10]=s.z,E[Y+F+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new me(b,R)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gg(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const gu=new kt,jc=new Bl(1,1),vu=new Jh,xu=new hf,_u=new su,Kc=[],Jc=[],$c=new Float32Array(16),Qc=new Float32Array(9),eh=new Float32Array(4);function Ds(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ro(i,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function Sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Rt(t,n)}}function yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Qc.set(n),i.uniformMatrix3fv(this.addr,!1,Qc),Rt(t,n)}}function wg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),Rt(t,n)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Cg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Dg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jc.compareFunction=jh,r=jc):r=gu,t.setTexture2D(e||r,s)}function Lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xu,s)}function Ug(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_u,s)}function Ng(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vu,s)}function Fg(i){switch(i){case 5126:return vg;case 35664:return xg;case 35665:return _g;case 35666:return Mg;case 35674:return Sg;case 35675:return yg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return bg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,e){i.uniform1fv(this.addr,e)}function Bg(i,e){const t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function zg(i,e){const t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function kg(i,e){const t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Vg(i,e){const t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gg(i,e){const t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hg(i,e){const t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wg(i,e){i.uniform1iv(this.addr,e)}function Xg(i,e){i.uniform2iv(this.addr,e)}function qg(i,e){i.uniform3iv(this.addr,e)}function Yg(i,e){i.uniform4iv(this.addr,e)}function Zg(i,e){i.uniform1uiv(this.addr,e)}function jg(i,e){i.uniform2uiv(this.addr,e)}function Kg(i,e){i.uniform3uiv(this.addr,e)}function Jg(i,e){i.uniform4uiv(this.addr,e)}function $g(i,e,t){const n=this.cache,s=e.length,r=Ro(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gu,r[o])}function Qg(i,e,t){const n=this.cache,s=e.length,r=Ro(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xu,r[o])}function e1(i,e,t){const n=this.cache,s=e.length,r=Ro(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_u,r[o])}function t1(i,e,t){const n=this.cache,s=e.length,r=Ro(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||vu,r[o])}function n1(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Vg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return jg;case 36295:return Kg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}class i1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fg(t.type)}}class s1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}}class r1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function o1(i,e,t){const n=i.name,s=n.length;for(xa.lastIndex=0;;){const r=xa.exec(n),o=xa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){th(t,c===void 0?new i1(a,i,e):new s1(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new r1(a),th(t,d)),t=d}}}class uo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);o1(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const a1=37297;let l1=0;function c1(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ih=new Ke;function h1(i){it._getMatrix(ih,it.workingColorSpace,i);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+c1(i.getShaderSource(e),o)}else return s}function u1(i,e){const t=h1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d1(i,e){let t;switch(e){case Lh:t="Linear";break;case Uh:t="Reinhard";break;case Nh:t="Cineon";break;case Al:t="ACESFilmic";break;case Oh:t="AgX";break;case Bh:t="Neutral";break;case Fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jr=new D;function f1(){it.getLuminanceCoefficients(Jr);const i=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function m1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Js(i){return i!==""}function rh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(v1,_1)}const x1=new Map;function _1(i,e){let t=Je[e];if(t===void 0){const n=x1.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pl(t)}const M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(i){return i.replace(M1,S1)}function S1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function y1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function w1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:e="ENVMAP_TYPE_CUBE";break;case yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:e="ENVMAP_MODE_REFRACTION";break}return e}function T1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Td:e="ENVMAP_BLENDING_MIX";break;case bd:e="ENVMAP_BLENDING_ADD";break}return e}function b1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A1(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=y1(t),c=w1(t),u=E1(t),d=T1(t),f=b1(t),p=p1(t),g=m1(r),M=s.createProgram();let m,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),h.length>0&&(h+=`
`)):(m=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),h=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Je.tonemapping_pars_fragment:"",t.toneMapping!==li?d1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,u1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),o=pl(o),o=rh(o,t),o=oh(o,t),a=pl(a),a=rh(a,t),a=oh(a,t),o=ah(o),a=ah(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const S=y+m+o,v=y+h+a,b=nh(s,s.VERTEX_SHADER,S),R=nh(s,s.FRAGMENT_SHADER,v);s.attachShader(M,b),s.attachShader(M,R),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(A){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(M).trim(),O=s.getShaderInfoLog(b).trim(),H=s.getShaderInfoLog(R).trim();let Y=!0,z=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,b,R);else{const F=sh(s,b,"vertex"),L=sh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+F+`
`+L)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||H==="")&&(z=!1);z&&(A.diagnostics={runnable:Y,programLog:N,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:h}})}s.deleteShader(b),s.deleteShader(R),w=new uo(s,M),_=g1(s,M)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(M,a1)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=R,this}let C1=0;class R1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new P1(e),t.set(e,n)),n}}class P1{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}}function I1(i,e,t,n,s,r,o){const a=new $h,l=new R1,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,A,N,O){const H=N.fog,Y=O.geometry,z=_.isMeshStandardMaterial?N.environment:null,F=(_.isMeshStandardMaterial?t:e).get(_.envMap||z),L=F&&F.mapping===yo?F.image.height:null,G=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const J=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,$=J!==void 0?J.length:0;let de=0;Y.morphAttributes.position!==void 0&&(de=1),Y.morphAttributes.normal!==void 0&&(de=2),Y.morphAttributes.color!==void 0&&(de=3);let ve,q,B,ae;if(G){const tt=En[G];ve=tt.vertexShader,q=tt.fragmentShader}else ve=_.vertexShader,q=_.fragmentShader,l.update(_),B=l.getVertexShaderID(_),ae=l.getFragmentShaderID(_);const ne=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),ue=O.isInstancedMesh===!0,Q=O.isBatchedMesh===!0,xe=!!_.map,ie=!!_.matcap,re=!!F,P=!!_.aoMap,Se=!!_.lightMap,ee=!!_.bumpMap,_e=!!_.normalMap,le=!!_.displacementMap,we=!!_.emissiveMap,Me=!!_.metalnessMap,I=!!_.roughnessMap,T=_.anisotropy>0,Z=_.clearcoat>0,se=_.dispersion>0,ce=_.iridescence>0,oe=_.sheen>0,Ue=_.transmission>0,ye=T&&!!_.anisotropyMap,be=Z&&!!_.clearcoatMap,We=Z&&!!_.clearcoatNormalMap,fe=Z&&!!_.clearcoatRoughnessMap,De=ce&&!!_.iridescenceMap,Be=ce&&!!_.iridescenceThicknessMap,ze=oe&&!!_.sheenColorMap,Pe=oe&&!!_.sheenRoughnessMap,je=!!_.specularMap,Ge=!!_.specularColorMap,et=!!_.specularIntensityMap,W=Ue&&!!_.transmissionMap,Ee=Ue&&!!_.thicknessMap,te=!!_.gradientMap,he=!!_.alphaMap,Ae=_.alphaTest>0,Ie=!!_.alphaHash,Ye=!!_.extensions;let dt=li;_.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(dt=i.toneMapping);const St={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:ve,fragmentShader:q,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Q,batchingColor:Q&&O._colorsTexture!==null,instancing:ue,instancingColor:ue&&O.instanceColor!==null,instancingMorph:ue&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ys,alphaToCoverage:!!_.alphaToCoverage,map:xe,matcap:ie,envMap:re,envMapMode:re&&F.mapping,envMapCubeUVHeight:L,aoMap:P,lightMap:Se,bumpMap:ee,normalMap:_e,displacementMap:f&&le,emissiveMap:we,normalMapObjectSpace:_e&&_.normalMapType===Pd,normalMapTangentSpace:_e&&_.normalMapType===Ul,metalnessMap:Me,roughnessMap:I,anisotropy:T,anisotropyMap:ye,clearcoat:Z,clearcoatMap:be,clearcoatNormalMap:We,clearcoatRoughnessMap:fe,dispersion:se,iridescence:ce,iridescenceMap:De,iridescenceThicknessMap:Be,sheen:oe,sheenColorMap:ze,sheenRoughnessMap:Pe,specularMap:je,specularColorMap:Ge,specularIntensityMap:et,transmission:Ue,transmissionMap:W,thicknessMap:Ee,gradientMap:te,opaque:_.transparent===!1&&_.blending===ds&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Ae,alphaHash:Ie,combine:_.combine,mapUv:xe&&M(_.map.channel),aoMapUv:P&&M(_.aoMap.channel),lightMapUv:Se&&M(_.lightMap.channel),bumpMapUv:ee&&M(_.bumpMap.channel),normalMapUv:_e&&M(_.normalMap.channel),displacementMapUv:le&&M(_.displacementMap.channel),emissiveMapUv:we&&M(_.emissiveMap.channel),metalnessMapUv:Me&&M(_.metalnessMap.channel),roughnessMapUv:I&&M(_.roughnessMap.channel),anisotropyMapUv:ye&&M(_.anisotropyMap.channel),clearcoatMapUv:be&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:We&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&M(_.sheenRoughnessMap.channel),specularMapUv:je&&M(_.specularMap.channel),specularColorMapUv:Ge&&M(_.specularColorMap.channel),specularIntensityMapUv:et&&M(_.specularIntensityMap.channel),transmissionMapUv:W&&M(_.transmissionMap.channel),thicknessMapUv:Ee&&M(_.thicknessMap.channel),alphaMapUv:he&&M(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(_e||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(xe||he),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ge,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:de,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:xe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===At,flipSided:_.side===zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ye&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&_.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function h(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)x.push(A),x.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(y(x,_),S(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function y(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function S(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){const x=g[_.type];let A;if(x){const N=En[x];A=bn.clone(N.uniforms)}else A=_.uniforms;return A}function b(_,x){let A;for(let N=0,O=u.length;N<O;N++){const H=u[N];if(H.cacheKey===x){A=H,++A.usedTimes;break}}return A===void 0&&(A=new A1(i,x,_,r),u.push(A)),A}function R(_){if(--_.usedTimes===0){const x=u.indexOf(_);u[x]=u[u.length-1],u.pop(),_.destroy()}}function E(_){l.remove(_)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:b,releaseProgram:R,releaseShaderCache:E,programs:u,dispose:w}}function D1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,p,g,M,m){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:M,group:m},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=M,h.group=m),e++,h}function a(d,f,p,g,M,m){const h=o(d,f,p,g,M,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):t.push(h)}function l(d,f,p,g,M,m){const h=o(d,f,p,g,M,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||L1),n.length>1&&n.sort(f||ch),s.length>1&&s.sort(f||ch)}function u(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function U1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new hh,i.set(n,[o])):s>=r.length?(o=new hh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function N1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function F1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let O1=0;function B1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z1(i){const e=new N1,t=F1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Qe,o=new Qe;function a(c){let u=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,M=0,m=0,h=0,y=0,S=0,v=0,b=0,R=0,E=0;c.sort(B1);for(let _=0,x=c.length;_<x;_++){const A=c[_],N=A.color,O=A.intensity,H=A.distance,Y=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=N.r*O,d+=N.g*O,f+=N.b*O;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],O);E++}else if(A.isDirectionalLight){const z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const F=A.shadow,L=t.get(A);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.directionalShadow[p]=L,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=A.shadow.matrix,y++}n.directional[p]=z,p++}else if(A.isSpotLight){const z=e.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(N).multiplyScalar(O),z.distance=H,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[M]=z;const F=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,F.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[M]=F.matrix,A.castShadow){const L=t.get(A);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.spotShadow[M]=L,n.spotShadowMap[M]=Y,v++}M++}else if(A.isRectAreaLight){const z=e.get(A);z.color.copy(N).multiplyScalar(O),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=z,m++}else if(A.isPointLight){const z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const F=A.shadow,L=t.get(A);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,L.shadowCameraNear=F.camera.near,L.shadowCameraFar=F.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=z,g++}else if(A.isHemisphereLight){const z=e.get(A);z.skyColor.copy(A.color).multiplyScalar(O),z.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[h]=z,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==M||w.rectAreaLength!==m||w.hemiLength!==h||w.numDirectionalShadows!==y||w.numPointShadows!==S||w.numSpotShadows!==v||w.numSpotMaps!==b||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,w.directionalLength=p,w.pointLength=g,w.spotLength=M,w.rectAreaLength=m,w.hemiLength=h,w.numDirectionalShadows=y,w.numPointShadows=S,w.numSpotShadows=v,w.numSpotMaps=b,w.numLightProbes=E,n.version=O1++)}function l(c,u){let d=0,f=0,p=0,g=0,M=0;const m=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const S=c[h];if(S.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(S.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:n}}function uh(i){const e=new z1(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k1(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new uh(i),e.set(s,[a])):r>=o.length?(a=new uh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`;function H1(i,e,t){let n=new Eo;const s=new me,r=new me,o=new ut,a=new h0({depthPacking:Rd}),l=new u0,c={},u=t.maxTextureSize,d={[Yn]:zt,[zt]:Yn,[At]:At},f=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new k(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let h=this.type;this.render=function(R,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const _=i.getRenderTarget(),x=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Lt),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=h!==kn&&this.type===kn,H=h===kn&&this.type!==kn;for(let Y=0,z=R.length;Y<z;Y++){const F=R[Y],L=F.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const G=L.getFrameExtents();if(s.multiply(G),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,L.mapSize.y=r.y)),L.map===null||O===!0||H===!0){const $=this.type!==kn?{minFilter:Wt,magFilter:Wt}:{};L.map!==null&&L.map.dispose(),L.map=new sn(s.x,s.y,$),L.map.texture.name=F.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();const J=L.getViewportCount();for(let $=0;$<J;$++){const de=L.getViewport($);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),N.viewport(o),L.updateMatrices(F,$),n=L.getFrustum(),v(E,w,L.camera,F,this.type)}L.isPointLightShadow!==!0&&this.type===kn&&y(L,w),L.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(_,x,A)};function y(R,E){const w=e.update(M);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new sn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,w,f,M,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,w,p,M,null)}function S(R,E,w,_){let x=null;const A=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)x=A;else if(x=w.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=x.uuid,O=E.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let Y=H[O];Y===void 0&&(Y=x.clone(),H[O]=Y,E.addEventListener("dispose",b)),x=Y}if(x.visible=E.visible,x.wireframe=E.wireframe,_===kn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:d[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=w}return x}function v(R,E,w,_,x){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const O=e.update(R),H=R.material;if(Array.isArray(H)){const Y=O.groups;for(let z=0,F=Y.length;z<F;z++){const L=Y[z],G=H[L.materialIndex];if(G&&G.visible){const J=S(R,G,_,x);R.onBeforeShadow(i,R,E,w,O,J,L),i.renderBufferDirect(w,null,O,J,R,L),R.onAfterShadow(i,R,E,w,O,J,L)}}}else if(H.visible){const Y=S(R,H,_,x);R.onBeforeShadow(i,R,E,w,O,Y,null),i.renderBufferDirect(w,null,O,Y,R,null),R.onAfterShadow(i,R,E,w,O,Y,null)}}const N=R.children;for(let O=0,H=N.length;O<H;O++)v(N[O],E,w,_,x)}function b(R){R.target.removeEventListener("dispose",b);for(const w in c){const _=c[w],x=R.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const W1={[Ca]:Ra,[Pa]:La,[Ia]:Ua,[_s]:Da,[Ra]:Ca,[La]:Pa,[Ua]:Ia,[Da]:_s};function X1(i,e){function t(){let W=!1;const Ee=new ut;let te=null;const he=new ut(0,0,0,0);return{setMask:function(Ae){te!==Ae&&!W&&(i.colorMask(Ae,Ae,Ae,Ae),te=Ae)},setLocked:function(Ae){W=Ae},setClear:function(Ae,Ie,Ye,dt,St){St===!0&&(Ae*=dt,Ie*=dt,Ye*=dt),Ee.set(Ae,Ie,Ye,dt),he.equals(Ee)===!1&&(i.clearColor(Ae,Ie,Ye,dt),he.copy(Ee))},reset:function(){W=!1,te=null,he.set(-1,0,0,0)}}}function n(){let W=!1,Ee=!1,te=null,he=null,Ae=null;return{setReversed:function(Ie){if(Ee!==Ie){const Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const dt=Ae;Ae=null,this.setClear(dt)}Ee=Ie},getReversed:function(){return Ee},setTest:function(Ie){Ie?ne(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Ie){te!==Ie&&!W&&(i.depthMask(Ie),te=Ie)},setFunc:function(Ie){if(Ee&&(Ie=W1[Ie]),he!==Ie){switch(Ie){case Ca:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ie}},setLocked:function(Ie){W=Ie},setClear:function(Ie){Ae!==Ie&&(Ee&&(Ie=1-Ie),i.clearDepth(Ie),Ae=Ie)},reset:function(){W=!1,te=null,he=null,Ae=null,Ee=!1}}}function s(){let W=!1,Ee=null,te=null,he=null,Ae=null,Ie=null,Ye=null,dt=null,St=null;return{setTest:function(tt){W||(tt?ne(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(tt){Ee!==tt&&!W&&(i.stencilMask(tt),Ee=tt)},setFunc:function(tt,Zt,un){(te!==tt||he!==Zt||Ae!==un)&&(i.stencilFunc(tt,Zt,un),te=tt,he=Zt,Ae=un)},setOp:function(tt,Zt,un){(Ie!==tt||Ye!==Zt||dt!==un)&&(i.stencilOp(tt,Zt,un),Ie=tt,Ye=Zt,dt=un)},setLocked:function(tt){W=tt},setClear:function(tt){St!==tt&&(i.clearStencil(tt),St=tt)},reset:function(){W=!1,Ee=null,te=null,he=null,Ae=null,Ie=null,Ye=null,dt=null,St=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],g=null,M=!1,m=null,h=null,y=null,S=null,v=null,b=null,R=null,E=new He(0,0,0),w=0,_=!1,x=null,A=null,N=null,O=null,H=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,F=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),z=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),z=F>=2);let G=null,J={};const $=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),ve=new ut().fromArray($),q=new ut().fromArray(de);function B(W,Ee,te,he){const Ae=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(W,Ie),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<te;Ye++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Ee+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ie}const ae={};ae[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(_s),ee(!1),_e(ac),ne(i.CULL_FACE),P(Lt);function ne(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function ge(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function ue(W,Ee){return d[W]!==Ee?(i.bindFramebuffer(W,Ee),d[W]=Ee,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ee),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Q(W,Ee){let te=p,he=!1;if(W){te=f.get(Ee),te===void 0&&(te=[],f.set(Ee,te));const Ae=W.textures;if(te.length!==Ae.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ye=Ae.length;Ie<Ye;Ie++)te[Ie]=i.COLOR_ATTACHMENT0+Ie;te.length=Ae.length,he=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,he=!0);he&&i.drawBuffers(te)}function xe(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const ie={[vn]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};ie[fd]=i.MIN,ie[pd]=i.MAX;const re={[Ks]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[Aa]:i.DST_COLOR,[ba]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function P(W,Ee,te,he,Ae,Ie,Ye,dt,St,tt){if(W===Lt){M===!0&&(ge(i.BLEND),M=!1);return}if(M===!1&&(ne(i.BLEND),M=!0),W!==Ih){if(W!==m||tt!==_){if((h!==vn||v!==vn)&&(i.blendEquation(i.FUNC_ADD),h=vn,v=vn),tt)switch(W){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,S=null,b=null,R=null,E.set(0,0,0),w=0,m=W,_=tt}return}Ae=Ae||Ee,Ie=Ie||te,Ye=Ye||he,(Ee!==h||Ae!==v)&&(i.blendEquationSeparate(ie[Ee],ie[Ae]),h=Ee,v=Ae),(te!==y||he!==S||Ie!==b||Ye!==R)&&(i.blendFuncSeparate(re[te],re[he],re[Ie],re[Ye]),y=te,S=he,b=Ie,R=Ye),(dt.equals(E)===!1||St!==w)&&(i.blendColor(dt.r,dt.g,dt.b,St),E.copy(dt),w=St),m=W,_=!1}function Se(W,Ee){W.side===At?ge(i.CULL_FACE):ne(i.CULL_FACE);let te=W.side===zt;Ee&&(te=!te),ee(te),W.blending===ds&&W.transparent===!1?P(Lt):P(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const he=W.stencilWrite;a.setTest(he),he&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),we(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(W){x!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),x=W)}function _e(W){W!==cd?(ne(i.CULL_FACE),W!==A&&(W===ac?i.cullFace(i.BACK):W===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),A=W}function le(W){W!==N&&(z&&i.lineWidth(W),N=W)}function we(W,Ee,te){W?(ne(i.POLYGON_OFFSET_FILL),(O!==Ee||H!==te)&&(i.polygonOffset(Ee,te),O=Ee,H=te)):ge(i.POLYGON_OFFSET_FILL)}function Me(W){W?ne(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function I(W){W===void 0&&(W=i.TEXTURE0+Y-1),G!==W&&(i.activeTexture(W),G=W)}function T(W,Ee,te){te===void 0&&(G===null?te=i.TEXTURE0+Y-1:te=G);let he=J[te];he===void 0&&(he={type:void 0,texture:void 0},J[te]=he),(he.type!==W||he.texture!==Ee)&&(G!==te&&(i.activeTexture(te),G=te),i.bindTexture(W,Ee||ae[W]),he.type=W,he.texture=Ee)}function Z(){const W=J[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function We(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(W){ve.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ve.copy(W))}function Pe(W){q.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),q.copy(W))}function je(W,Ee){let te=c.get(Ee);te===void 0&&(te=new WeakMap,c.set(Ee,te));let he=te.get(W);he===void 0&&(he=i.getUniformBlockIndex(Ee,W.name),te.set(W,he))}function Ge(W,Ee){const he=c.get(Ee).get(W);l.get(Ee)!==he&&(i.uniformBlockBinding(Ee,he,W.__bindingPointIndex),l.set(Ee,he))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,J={},d={},f=new WeakMap,p=[],g=null,M=!1,m=null,h=null,y=null,S=null,v=null,b=null,R=null,E=new He(0,0,0),w=0,_=!1,x=null,A=null,N=null,O=null,H=null,ve.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ge,bindFramebuffer:ue,drawBuffers:Q,useProgram:xe,setBlending:P,setMaterial:Se,setFlipSided:ee,setCullFace:_e,setLineWidth:le,setPolygonOffset:we,setScissorTest:Me,activeTexture:I,bindTexture:T,unbindTexture:Z,compressedTexImage2D:se,compressedTexImage3D:ce,texImage2D:De,texImage3D:Be,updateUBOMapping:je,uniformBlockBinding:Ge,texStorage2D:We,texStorage3D:fe,texSubImage2D:oe,texSubImage3D:Ue,compressedTexSubImage2D:ye,compressedTexSubImage3D:be,scissor:ze,viewport:Pe,reset:et}}function q1(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):xo("canvas")}function M(I,T,Z){let se=1;const ce=Me(I);if((ce.width>Z||ce.height>Z)&&(se=Z/Math.max(ce.width,ce.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const oe=Math.floor(se*ce.width),Ue=Math.floor(se*ce.height);d===void 0&&(d=g(oe,Ue));const ye=T?g(oe,Ue):d;return ye.width=oe,ye.height=Ue,ye.getContext("2d").drawImage(I,0,0,oe,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+oe+"x"+Ue+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function m(I){return I.generateMipmaps}function h(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,Z,se,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=T;if(T===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),T===i.RGBA){const Ue=ce?go:it.getTransfer(se);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=Ue===ht?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(I,T){let Z;return I?T===null||T===Ni||T===Fi?Z=i.DEPTH24_STENCIL8:T===An?Z=i.DEPTH32F_STENCIL8:T===cr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ni||T===Fi?Z=i.DEPTH_COMPONENT24:T===An?Z=i.DEPTH_COMPONENT32F:T===cr&&(Z=i.DEPTH_COMPONENT16),Z}function b(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wt&&I.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){const T=I.target;T.removeEventListener("dispose",R),w(T),T.isVideoTexture&&u.delete(T)}function E(I){const T=I.target;T.removeEventListener("dispose",E),x(T)}function w(I){const T=n.get(I);if(T.__webglInit===void 0)return;const Z=I.source,se=f.get(Z);if(se){const ce=se[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&_(I),Object.keys(se).length===0&&f.delete(Z)}n.remove(I)}function _(I){const T=n.get(I);i.deleteTexture(T.__webglTexture);const Z=I.source,se=f.get(Z);delete se[T.__cacheKey],o.memory.textures--}function x(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ce=0;ce<T.__webglFramebuffer[se].length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[se][ce]);else i.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)i.deleteFramebuffer(T.__webglFramebuffer[se]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=I.textures;for(let se=0,ce=Z.length;se<ce;se++){const oe=n.get(Z[se]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(Z[se])}n.remove(I)}let A=0;function N(){A=0}function O(){const I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function H(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Y(I,T){const Z=n.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){const se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,I,T);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function z(I,T){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){q(Z,I,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function F(I,T){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){q(Z,I,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function L(I,T){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){B(Z,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const G={[Zn]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},J={[Wt]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},$={[Id]:i.NEVER,[Od]:i.ALWAYS,[Dd]:i.LESS,[jh]:i.LEQUAL,[Ld]:i.EQUAL,[Fd]:i.GEQUAL,[Ud]:i.GREATER,[Nd]:i.NOTEQUAL};function de(I,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===nn||T.magFilter===ko||T.magFilter===Ar||T.magFilter===Ui||T.minFilter===nn||T.minFilter===ko||T.minFilter===Ar||T.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,G[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,G[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,G[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Wt||T.minFilter!==Ar&&T.minFilter!==Ui||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));const se=T.source;let ce=f.get(se);ce===void 0&&(ce={},f.set(se,ce));const oe=H(T);if(oe!==I.__cacheKey){ce[oe]===void 0&&(ce[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[oe].usedTimes++;const Ue=ce[I.__cacheKey];Ue!==void 0&&(ce[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(T)),I.__cacheKey=oe,I.__webglTexture=ce[oe].texture}return Z}function q(I,T,Z){let se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=i.TEXTURE_3D);const ce=ve(I,T),oe=T.source;t.bindTexture(se,I.__webglTexture,i.TEXTURE0+Z);const Ue=n.get(oe);if(oe.version!==Ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+Z);const ye=it.getPrimaries(it.workingColorSpace),be=T.colorSpace===oi?null:it.getPrimaries(T.colorSpace),We=T.colorSpace===oi||ye===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let fe=M(T.image,!1,s.maxTextureSize);fe=we(T,fe);const De=r.convert(T.format,T.colorSpace),Be=r.convert(T.type);let ze=S(T.internalFormat,De,Be,T.colorSpace,T.isVideoTexture);de(se,T);let Pe;const je=T.mipmaps,Ge=T.isVideoTexture!==!0,et=Ue.__version===void 0||ce===!0,W=oe.dataReady,Ee=b(T,fe);if(T.isDepthTexture)ze=v(T.format===Oi,T.type),et&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,ze,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ze,fe.width,fe.height,0,De,Be,null));else if(T.isDataTexture)if(je.length>0){Ge&&et&&t.texStorage2D(i.TEXTURE_2D,Ee,ze,je[0].width,je[0].height);for(let te=0,he=je.length;te<he;te++)Pe=je[te],Ge?W&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Pe.width,Pe.height,De,Be,Pe.data):t.texImage2D(i.TEXTURE_2D,te,ze,Pe.width,Pe.height,0,De,Be,Pe.data);T.generateMipmaps=!1}else Ge?(et&&t.texStorage2D(i.TEXTURE_2D,Ee,ze,fe.width,fe.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,De,Be,fe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,fe.width,fe.height,0,De,Be,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ge&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,ze,je[0].width,je[0].height,fe.depth);for(let te=0,he=je.length;te<he;te++)if(Pe=je[te],T.format!==cn)if(De!==null)if(Ge){if(W)if(T.layerUpdates.size>0){const Ae=Gc(Pe.width,Pe.height,T.format,T.type);for(const Ie of T.layerUpdates){const Ye=Pe.data.subarray(Ie*Ae/Pe.data.BYTES_PER_ELEMENT,(Ie+1)*Ae/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ie,Pe.width,Pe.height,1,De,Ye)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Pe.width,Pe.height,fe.depth,De,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ze,Pe.width,Pe.height,fe.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Pe.width,Pe.height,fe.depth,De,Be,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ze,Pe.width,Pe.height,fe.depth,0,De,Be,Pe.data)}else{Ge&&et&&t.texStorage2D(i.TEXTURE_2D,Ee,ze,je[0].width,je[0].height);for(let te=0,he=je.length;te<he;te++)Pe=je[te],T.format!==cn?De!==null?Ge?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Pe.width,Pe.height,De,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?W&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Pe.width,Pe.height,De,Be,Pe.data):t.texImage2D(i.TEXTURE_2D,te,ze,Pe.width,Pe.height,0,De,Be,Pe.data)}else if(T.isDataArrayTexture)if(Ge){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,ze,fe.width,fe.height,fe.depth),W)if(T.layerUpdates.size>0){const te=Gc(fe.width,fe.height,T.format,T.type);for(const he of T.layerUpdates){const Ae=fe.data.subarray(he*te/fe.data.BYTES_PER_ELEMENT,(he+1)*te/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,De,Be,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,De,Be,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,fe.width,fe.height,fe.depth,0,De,Be,fe.data);else if(T.isData3DTexture)Ge?(et&&t.texStorage3D(i.TEXTURE_3D,Ee,ze,fe.width,fe.height,fe.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,De,Be,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,fe.width,fe.height,fe.depth,0,De,Be,fe.data);else if(T.isFramebufferTexture){if(et)if(Ge)t.texStorage2D(i.TEXTURE_2D,Ee,ze,fe.width,fe.height);else{let te=fe.width,he=fe.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,ze,te,he,0,De,Be,null),te>>=1,he>>=1}}else if(je.length>0){if(Ge&&et){const te=Me(je[0]);t.texStorage2D(i.TEXTURE_2D,Ee,ze,te.width,te.height)}for(let te=0,he=je.length;te<he;te++)Pe=je[te],Ge?W&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,De,Be,Pe):t.texImage2D(i.TEXTURE_2D,te,ze,De,Be,Pe);T.generateMipmaps=!1}else if(Ge){if(et){const te=Me(fe);t.texStorage2D(i.TEXTURE_2D,Ee,ze,te.width,te.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Be,fe)}else t.texImage2D(i.TEXTURE_2D,0,ze,De,Be,fe);m(T)&&h(se),Ue.__version=oe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function B(I,T,Z){if(T.image.length!==6)return;const se=ve(I,T),ce=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);const oe=n.get(ce);if(ce.version!==oe.__version||se===!0){t.activeTexture(i.TEXTURE0+Z);const Ue=it.getPrimaries(it.workingColorSpace),ye=T.colorSpace===oi?null:it.getPrimaries(T.colorSpace),be=T.colorSpace===oi||Ue===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const We=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,De=[];for(let he=0;he<6;he++)!We&&!fe?De[he]=M(T.image[he],!0,s.maxCubemapSize):De[he]=fe?T.image[he].image:T.image[he],De[he]=we(T,De[he]);const Be=De[0],ze=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),je=S(T.internalFormat,ze,Pe,T.colorSpace),Ge=T.isVideoTexture!==!0,et=oe.__version===void 0||se===!0,W=ce.dataReady;let Ee=b(T,Be);de(i.TEXTURE_CUBE_MAP,T);let te;if(We){Ge&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,je,Be.width,Be.height);for(let he=0;he<6;he++){te=De[he].mipmaps;for(let Ae=0;Ae<te.length;Ae++){const Ie=te[Ae];T.format!==cn?ze!==null?Ge?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae,0,0,Ie.width,Ie.height,ze,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae,je,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae,0,0,Ie.width,Ie.height,ze,Pe,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae,je,Ie.width,Ie.height,0,ze,Pe,Ie.data)}}}else{if(te=T.mipmaps,Ge&&et){te.length>0&&Ee++;const he=Me(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,je,he.width,he.height)}for(let he=0;he<6;he++)if(fe){Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,De[he].width,De[he].height,ze,Pe,De[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,je,De[he].width,De[he].height,0,ze,Pe,De[he].data);for(let Ae=0;Ae<te.length;Ae++){const Ye=te[Ae].image[he].image;Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae+1,0,0,Ye.width,Ye.height,ze,Pe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae+1,je,Ye.width,Ye.height,0,ze,Pe,Ye.data)}}else{Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Pe,De[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,je,ze,Pe,De[he]);for(let Ae=0;Ae<te.length;Ae++){const Ie=te[Ae];Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae+1,0,0,ze,Pe,Ie.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae+1,je,ze,Pe,Ie.image[he])}}}m(T)&&h(i.TEXTURE_CUBE_MAP),oe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ae(I,T,Z,se,ce,oe){const Ue=r.convert(Z.format,Z.colorSpace),ye=r.convert(Z.type),be=S(Z.internalFormat,Ue,ye,Z.colorSpace),We=n.get(T),fe=n.get(Z);if(fe.__renderTarget=T,!We.__hasExternalTextures){const De=Math.max(1,T.width>>oe),Be=Math.max(1,T.height>>oe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,oe,be,De,Be,T.depth,0,Ue,ye,null):t.texImage2D(ce,oe,be,De,Be,0,Ue,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ce,fe.__webglTexture,0,ee(T)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ce,fe.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(I,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){const se=T.depthTexture,ce=se&&se.isDepthTexture?se.type:null,oe=v(T.stencilBuffer,ce),Ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ee(T);_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,oe,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,I)}else{const se=T.textures;for(let ce=0;ce<se.length;ce++){const oe=se[ce],Ue=r.convert(oe.format,oe.colorSpace),ye=r.convert(oe.type),be=S(oe.internalFormat,Ue,ye,oe.colorSpace),We=ee(T);Z&&_e(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,be,T.width,T.height):_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=n.get(T.depthTexture);se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Y(T.depthTexture,0);const ce=se.__webglTexture,oe=ee(T);if(T.depthTexture.format===fs)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(T.depthTexture.format===Oi)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ue(I){const T=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const se=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ce)};se.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=se}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ge(T.__webglFramebuffer,I)}else if(Z){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=i.createRenderbuffer(),ne(T.__webglDepthbuffer[se],I,!1);else{const ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ne(T.__webglDepthbuffer,I,!1);else{const se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(I,T,Z){const se=n.get(I);T!==void 0&&ae(se.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ue(I)}function xe(I){const T=I.texture,Z=n.get(I),se=n.get(T);I.addEventListener("dispose",E);const ce=I.textures,oe=I.isWebGLCubeRenderTarget===!0,Ue=ce.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=T.version,o.memory.textures++),oe){Z.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[ye]=[];for(let be=0;be<T.mipmaps.length;be++)Z.__webglFramebuffer[ye][be]=i.createFramebuffer()}else Z.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ye=0;ye<T.mipmaps.length;ye++)Z.__webglFramebuffer[ye]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ye=0,be=ce.length;ye<be;ye++){const We=n.get(ce[ye]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){const be=ce[ye];Z.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ye]);const We=r.convert(be.format,be.colorSpace),fe=r.convert(be.type),De=S(be.internalFormat,We,fe,be.colorSpace,I.isXRRenderTarget===!0),Be=ee(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,De,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),de(i.TEXTURE_CUBE_MAP,T);for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)ae(Z.__webglFramebuffer[ye][be],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,be);else ae(Z.__webglFramebuffer[ye],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(T)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ye=0,be=ce.length;ye<be;ye++){const We=ce[ye],fe=n.get(We);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),de(i.TEXTURE_2D,We),ae(Z.__webglFramebuffer,I,We,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),m(We)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,se.__webglTexture),de(ye,T),T.mipmaps&&T.mipmaps.length>0)for(let be=0;be<T.mipmaps.length;be++)ae(Z.__webglFramebuffer[be],I,T,i.COLOR_ATTACHMENT0,ye,be);else ae(Z.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ye,0);m(T)&&h(ye),t.unbindTexture()}I.depthBuffer&&ue(I)}function ie(I){const T=I.textures;for(let Z=0,se=T.length;Z<se;Z++){const ce=T[Z];if(m(ce)){const oe=y(I),Ue=n.get(ce).__webglTexture;t.bindTexture(oe,Ue),h(oe),t.unbindTexture()}}}const re=[],P=[];function Se(I){if(I.samples>0){if(_e(I)===!1){const T=I.textures,Z=I.width,se=I.height;let ce=i.COLOR_BUFFER_BIT;const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(I),ye=T.length>1;if(ye)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let be=0;be<T.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[be]);const We=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,Z,se,0,0,Z,se,ce,i.NEAREST),l===!0&&(re.length=0,P.length=0,re.push(i.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(re.push(oe),P.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[be]);const We=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ee(I){return Math.min(s.maxSamples,I.samples)}function _e(I){const T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function we(I,T){const Z=I.colorSpace,se=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==ys&&Z!==oi&&(it.getTransfer(Z)===ht?(se!==cn||ce!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function Me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=F,this.setTextureCube=L,this.rebindTextures=Q,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=_e}function Y1(i,e){function t(n,s=oi){let r;const o=it.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===cn)return i.RGBA;if(n===Xh)return i.LUMINANCE;if(n===qh)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Ha||n===Wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Ha)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===ja||n===Ka||n===Ja||n===$a||n===Qa||n===el||n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`;class K1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Tt({vertexShader:Z1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new k(new bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J1 extends Rs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const M=new K1,m=t.getContextAttributes();let h=null,y=null;const S=[],v=[],b=new me;let R=null;const E=new Jt;E.viewport=new ut;const w=new Jt;w.viewport=new ut;const _=[E,w],x=new v0;let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let B=S[q];return B===void 0&&(B=new oa,S[q]=B),B.getTargetRaySpace()},this.getControllerGrip=function(q){let B=S[q];return B===void 0&&(B=new oa,S[q]=B),B.getGripSpace()},this.getHand=function(q){let B=S[q];return B===void 0&&(B=new oa,S[q]=B),B.getHandSpace()};function O(q){const B=v.indexOf(q.inputSource);if(B===-1)return;const ae=S[B];ae!==void 0&&(ae.update(q.inputSource,q.frame,c||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<S.length;q++){const B=v[q];B!==null&&(v[q]=null,S[q].disconnect(B))}A=null,N=null,M.reset(),e.setRenderTarget(h),p=null,f=null,d=null,s=null,y=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ne=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Oi:fs,ne=m.stencil?Fi:Ni);const ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new sn(f.textureWidth,f.textureHeight,{format:cn,type:Rn,depthTexture:new Bl(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new sn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Y(q){for(let B=0;B<q.removed.length;B++){const ae=q.removed[B],ne=v.indexOf(ae);ne>=0&&(v[ne]=null,S[ne].disconnect(ae))}for(let B=0;B<q.added.length;B++){const ae=q.added[B];let ne=v.indexOf(ae);if(ne===-1){for(let ue=0;ue<S.length;ue++)if(ue>=v.length){v.push(ae),ne=ue;break}else if(v[ue]===null){v[ue]=ae,ne=ue;break}if(ne===-1)break}const ge=S[ne];ge&&ge.connect(ae)}}const z=new D,F=new D;function L(q,B,ae){z.setFromMatrixPosition(B.matrixWorld),F.setFromMatrixPosition(ae.matrixWorld);const ne=z.distanceTo(F),ge=B.projectionMatrix.elements,ue=ae.projectionMatrix.elements,Q=ge[14]/(ge[10]-1),xe=ge[14]/(ge[10]+1),ie=(ge[9]+1)/ge[5],re=(ge[9]-1)/ge[5],P=(ge[8]-1)/ge[0],Se=(ue[8]+1)/ue[0],ee=Q*P,_e=Q*Se,le=ne/(-P+Se),we=le*-P;if(B.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(we),q.translateZ(le),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ge[10]===-1)q.projectionMatrix.copy(B.projectionMatrix),q.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const Me=Q+le,I=xe+le,T=ee-we,Z=_e+(ne-we),se=ie*xe/I*Me,ce=re*xe/I*Me;q.projectionMatrix.makePerspective(T,Z,se,ce,Me,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function G(q,B){B===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(B.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let B=q.near,ae=q.far;M.texture!==null&&(M.depthNear>0&&(B=M.depthNear),M.depthFar>0&&(ae=M.depthFar)),x.near=w.near=E.near=B,x.far=w.far=E.far=ae,(A!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,N=x.far),E.layers.mask=q.layers.mask|2,w.layers.mask=q.layers.mask|4,x.layers.mask=E.layers.mask|w.layers.mask;const ne=q.parent,ge=x.cameras;G(x,ne);for(let ue=0;ue<ge.length;ue++)G(ge[ue],ne);ge.length===2?L(x,E,w):x.projectionMatrix.copy(E.projectionMatrix),J(q,x,ne)};function J(q,B,ae){ae===null?q.matrix.copy(B.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(B.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(B.projectionMatrix),q.projectionMatrixInverse.copy(B.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(x)};let $=null;function de(q,B){if(u=B.getViewerPose(c||o),g=B,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ne=!1;ae.length!==x.cameras.length&&(x.cameras.length=0,ne=!0);for(let Q=0;Q<ae.length;Q++){const xe=ae[Q];let ie=null;if(p!==null)ie=p.getViewport(xe);else{const P=d.getViewSubImage(f,xe);ie=P.viewport,Q===0&&(e.setRenderTargetTextures(y,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(y))}let re=_[Q];re===void 0&&(re=new Jt,re.layers.enable(Q),re.viewport=new ut,_[Q]=re),re.matrix.fromArray(xe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(xe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ie.x,ie.y,ie.width,ie.height),Q===0&&(x.matrix.copy(re.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ne===!0&&x.cameras.push(re)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Q=d.getDepthInformation(ae[0]);Q&&Q.isValid&&Q.texture&&M.init(e,Q,s.renderState)}}for(let ae=0;ae<S.length;ae++){const ne=v[ae],ge=S[ae];ne!==null&&ge!==void 0&&ge.update(ne,B,c||o)}$&&$(q,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}const ve=new mu;ve.setAnimationLoop(de),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}}const Ai=new Mn,$1=new Qe;function Q1(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,nu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,S,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),M(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,y,S):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===zt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===zt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=e.get(h),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(Ai)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=S*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===zt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function M(m,h){const y=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e2(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const v=S.program;n.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(g(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",m));const b=S.program;n.updateUBOMapping(y,b);const R=e.render.frame;r[y.id]!==R&&(f(y),r[y.id]=R)}function u(y){const S=d();y.__bindingPointIndex=S;const v=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const S=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let R=0,E=v.length;R<E;R++){const w=Array.isArray(v[R])?v[R]:[v[R]];for(let _=0,x=w.length;_<x;_++){const A=w[_];if(p(A,R,_,b)===!0){const N=A.__offset,O=Array.isArray(A.value)?A.value:[A.value];let H=0;for(let Y=0;Y<O.length;Y++){const z=O[Y],F=M(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+H,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,H),H+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,S,v,b){const R=y.value,E=S+"_"+v;if(b[E]===void 0)return typeof R=="number"||typeof R=="boolean"?b[E]=R:b[E]=R.clone(),!0;{const w=b[E];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return b[E]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function g(y){const S=y.uniforms;let v=0;const b=16;for(let E=0,w=S.length;E<w;E++){const _=Array.isArray(S[E])?S[E]:[S[E]];for(let x=0,A=_.length;x<A;x++){const N=_[x],O=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Y=O.length;H<Y;H++){const z=O[H],F=M(z),L=v%b,G=L%F.boundary,J=L+G;v+=G,J!==0&&b-J<F.storage&&(v+=b-J),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=F.storage}}}const R=v%b;return R>0&&(v+=b-R),y.__size=v,y.__cache={},this}function M(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class t2{constructor(e={}){const{canvas:t=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,h=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=li,this.toneMappingExposure=1;const v=this;let b=!1,R=0,E=0,w=null,_=-1,x=null;const A=new ut,N=new ut;let O=null;const H=new He(0);let Y=0,z=t.width,F=t.height,L=1,G=null,J=null;const $=new ut(0,0,z,F),de=new ut(0,0,z,F);let ve=!1;const q=new Eo;let B=!1,ae=!1;this.transmissionResolutionScale=1;const ne=new Qe,ge=new Qe,ue=new D,Q=new ut,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function re(){return w===null?L:1}let P=n;function Se(C,U){return t.getContext(C,U)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),P===null){const U="webgl2";if(P=Se(U,C),P===null)throw Se(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ee,_e,le,we,Me,I,T,Z,se,ce,oe,Ue,ye,be,We,fe,De,Be,ze,Pe,je,Ge,et,W;function Ee(){ee=new ug(P),ee.init(),Ge=new Y1(P,ee),_e=new sg(P,ee,e,Ge),le=new X1(P,ee),_e.reverseDepthBuffer&&f&&le.buffers.depth.setReversed(!0),we=new pg(P),Me=new D1,I=new q1(P,ee,le,Me,_e,Ge,we),T=new og(v),Z=new hg(v),se=new M0(P),et=new ng(P,se),ce=new dg(P,se,we,et),oe=new gg(P,ce,se,we),ze=new mg(P,_e,I),fe=new rg(Me),Ue=new I1(v,T,Z,ee,_e,et,fe),ye=new Q1(v,Me),be=new U1,We=new k1(ee),Be=new tg(v,T,Z,le,oe,p,l),De=new H1(v,oe,_e),W=new e2(P,we,_e,le),Pe=new ig(P,ee,we),je=new fg(P,ee,we),we.programs=Ue.programs,v.capabilities=_e,v.extensions=ee,v.properties=Me,v.renderLists=be,v.shadowMap=De,v.state=le,v.info=we}Ee();const te=new J1(v,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(z,F,!1))},this.getSize=function(C){return C.set(z,F)},this.setSize=function(C,U,j=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,F=U,t.width=Math.floor(C*L),t.height=Math.floor(U*L),j===!0&&(t.style.width=C+"px",t.style.height=U+"px"),this.setViewport(0,0,C,U)},this.getDrawingBufferSize=function(C){return C.set(z*L,F*L).floor()},this.setDrawingBufferSize=function(C,U,j){z=C,F=U,L=j,t.width=Math.floor(C*j),t.height=Math.floor(U*j),this.setViewport(0,0,C,U)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,U,j,K){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,U,j,K),le.viewport(A.copy($).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(de)},this.setScissor=function(C,U,j,K){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,U,j,K),le.scissor(N.copy(de).multiplyScalar(L).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(C){le.setScissorTest(ve=C)},this.setOpaqueSort=function(C){G=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(C=!0,U=!0,j=!0){let K=0;if(C){let X=!1;if(w!==null){const pe=w.texture.format;X=pe===Ll||pe===Dl||pe===Il}if(X){const pe=w.texture.type,Ce=pe===Rn||pe===Ni||pe===cr||pe===Fi||pe===Rl||pe===Pl,Le=Be.getClearColor(),Ne=Be.getClearAlpha(),Xe=Le.r,qe=Le.g,Fe=Le.b;Ce?(g[0]=Xe,g[1]=qe,g[2]=Fe,g[3]=Ne,P.clearBufferuiv(P.COLOR,0,g)):(M[0]=Xe,M[1]=qe,M[2]=Fe,M[3]=Ne,P.clearBufferiv(P.COLOR,0,M))}else K|=P.COLOR_BUFFER_BIT}U&&(K|=P.DEPTH_BUFFER_BIT),j&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Be.dispose(),be.dispose(),We.dispose(),Me.dispose(),T.dispose(),Z.dispose(),oe.dispose(),et.dispose(),W.dispose(),Ue.dispose(),te.dispose(),te.removeEventListener("sessionstart",Jn),te.removeEventListener("sessionend",_i),wn.stop()};function he(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=we.autoReset,U=De.enabled,j=De.autoUpdate,K=De.needsUpdate,X=De.type;Ee(),we.autoReset=C,De.enabled=U,De.autoUpdate=j,De.needsUpdate=K,De.type=X}function Ie(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ye(C){const U=C.target;U.removeEventListener("dispose",Ye),dt(U)}function dt(C){St(C),Me.remove(C)}function St(C){const U=Me.get(C).programs;U!==void 0&&(U.forEach(function(j){Ue.releaseProgram(j)}),C.isShaderMaterial&&Ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,U,j,K,X,pe){U===null&&(U=xe);const Ce=X.isMesh&&X.matrixWorld.determinant()<0,Le=wr(C,U,j,K,X);le.setMaterial(K,Ce);let Ne=j.index,Xe=1;if(K.wireframe===!0){if(Ne=ce.getWireframeAttribute(j),Ne===void 0)return;Xe=2}const qe=j.drawRange,Fe=j.attributes.position;let nt=qe.start*Xe,at=(qe.start+qe.count)*Xe;pe!==null&&(nt=Math.max(nt,pe.start*Xe),at=Math.min(at,(pe.start+pe.count)*Xe)),Ne!==null?(nt=Math.max(nt,0),at=Math.min(at,Ne.count)):Fe!=null&&(nt=Math.max(nt,0),at=Math.min(at,Fe.count));const yt=at-nt;if(yt<0||yt===1/0)return;et.setup(X,K,Le,j,Ne);let gt,rt=Pe;if(Ne!==null&&(gt=se.get(Ne),rt=je,rt.setIndex(gt)),X.isMesh)K.wireframe===!0?(le.setLineWidth(K.wireframeLinewidth*re()),rt.setMode(P.LINES)):rt.setMode(P.TRIANGLES);else if(X.isLine){let ke=K.linewidth;ke===void 0&&(ke=1),le.setLineWidth(ke*re()),X.isLineSegments?rt.setMode(P.LINES):X.isLineLoop?rt.setMode(P.LINE_LOOP):rt.setMode(P.LINE_STRIP)}else X.isPoints?rt.setMode(P.POINTS):X.isSprite&&rt.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ri("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ke=X._multiDrawStarts,It=X._multiDrawCounts,lt=X._multiDrawCount,dn=Ne?se.get(Ne).bytesPerElement:1,Xi=Me.get(K).currentProgram.getUniforms();for(let $t=0;$t<lt;$t++)Xi.setValue(P,"_gl_DrawID",$t),rt.render(ke[$t]/dn,It[$t])}else if(X.isInstancedMesh)rt.renderInstances(nt,yt,X.count);else if(j.isInstancedBufferGeometry){const ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,It=Math.min(j.instanceCount,ke);rt.renderInstances(nt,yt,It)}else rt.render(nt,yt)};function tt(C,U,j){C.transparent===!0&&C.side===At&&C.forceSinglePass===!1?(C.side=zt,C.needsUpdate=!0,Ln(C,U,j),C.side=Yn,C.needsUpdate=!0,Ln(C,U,j),C.side=At):Ln(C,U,j)}this.compile=function(C,U,j=null){j===null&&(j=C),h=We.get(j),h.init(U),S.push(h),j.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),C!==j&&C.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const K=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pe=X.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){const Le=pe[Ce];tt(Le,j,X),K.add(Le)}else tt(pe,j,X),K.add(pe)}),h=S.pop(),K},this.compileAsync=function(C,U,j=null){const K=this.compile(C,U,j);return new Promise(X=>{function pe(){if(K.forEach(function(Ce){Me.get(Ce).currentProgram.isReady()&&K.delete(Ce)}),K.size===0){X(C);return}setTimeout(pe,10)}ee.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Zt=null;function un(C){Zt&&Zt(C)}function Jn(){wn.stop()}function _i(){wn.start()}const wn=new mu;wn.setAnimationLoop(un),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(C){Zt=C,te.setAnimationLoop(C),C===null?wn.stop():wn.start()},te.addEventListener("sessionstart",Jn),te.addEventListener("sessionend",_i),this.render=function(C,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,U,w),h=We.get(C,S.length),h.init(U),S.push(h),ge.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(ge),ae=this.localClippingEnabled,B=fe.init(this.clippingPlanes,ae),m=be.get(C,y.length),m.init(),y.push(m),te.enabled===!0&&te.isPresenting===!0){const pe=v.xr.getDepthSensingMesh();pe!==null&&Wi(pe,U,-1/0,v.sortObjects)}Wi(C,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(G,J),ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ie&&Be.addToRenderList(m,C),this.info.render.frame++,B===!0&&fe.beginShadows();const j=h.state.shadowsArray;De.render(j,C,U),B===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,X=m.transmissive;if(h.setupLights(),U.isArrayCamera){const pe=U.cameras;if(X.length>0)for(let Ce=0,Le=pe.length;Ce<Le;Ce++){const Ne=pe[Ce];Ns(K,X,C,Ne)}ie&&Be.render(C);for(let Ce=0,Le=pe.length;Ce<Le;Ce++){const Ne=pe[Ce];Us(m,C,Ne,Ne.viewport)}}else X.length>0&&Ns(K,X,C,U),ie&&Be.render(C),Us(m,C,U);w!==null&&E===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(v,C,U),et.resetDefaultState(),_=-1,x=null,S.pop(),S.length>0?(h=S[S.length-1],B===!0&&fe.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Wi(C,U,j,K){if(C.visible===!1)return;if(C.layers.test(U.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(U);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){K&&Q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ge);const Ce=oe.update(C),Le=C.material;Le.visible&&m.push(C,Ce,Le,j,Q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){const Ce=oe.update(C),Le=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Q.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Q.copy(Ce.boundingSphere.center)),Q.applyMatrix4(C.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){const Ne=Ce.groups;for(let Xe=0,qe=Ne.length;Xe<qe;Xe++){const Fe=Ne[Xe],nt=Le[Fe.materialIndex];nt&&nt.visible&&m.push(C,Ce,nt,j,Q.z,Fe)}}else Le.visible&&m.push(C,Ce,Le,j,Q.z,null)}}const pe=C.children;for(let Ce=0,Le=pe.length;Ce<Le;Ce++)Wi(pe[Ce],U,j,K)}function Us(C,U,j,K){const X=C.opaque,pe=C.transmissive,Ce=C.transparent;h.setupLightsView(j),B===!0&&fe.setGlobalState(v.clippingPlanes,j),K&&le.viewport(A.copy(K)),X.length>0&&Mi(X,U,j),pe.length>0&&Mi(pe,U,j),Ce.length>0&&Mi(Ce,U,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Ns(C,U,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[K.id]===void 0&&(h.state.transmissionRenderTarget[K.id]=new sn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?_n:Rn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const pe=h.state.transmissionRenderTarget[K.id],Ce=K.viewport||A;pe.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const Le=v.getRenderTarget();v.setRenderTarget(pe),v.getClearColor(H),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),ie&&Be.render(j);const Ne=v.toneMapping;v.toneMapping=li;const Xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),h.setupLightsView(K),B===!0&&fe.setGlobalState(v.clippingPlanes,K),Mi(C,j,K),I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe),ee.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Fe=0,nt=U.length;Fe<nt;Fe++){const at=U[Fe],yt=at.object,gt=at.geometry,rt=at.material,ke=at.group;if(rt.side===At&&yt.layers.test(K.layers)){const It=rt.side;rt.side=zt,rt.needsUpdate=!0,$n(yt,j,K,gt,rt,ke),rt.side=It,rt.needsUpdate=!0,qe=!0}}qe===!0&&(I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe))}v.setRenderTarget(Le),v.setClearColor(H,Y),Xe!==void 0&&(K.viewport=Xe),v.toneMapping=Ne}function Mi(C,U,j){const K=U.isScene===!0?U.overrideMaterial:null;for(let X=0,pe=C.length;X<pe;X++){const Ce=C[X],Le=Ce.object,Ne=Ce.geometry,Xe=K===null?Ce.material:K,qe=Ce.group;Le.layers.test(j.layers)&&$n(Le,U,j,Ne,Xe,qe)}}function $n(C,U,j,K,X,pe){C.onBeforeRender(v,U,j,K,X,pe),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(v,U,j,K,C,pe),X.transparent===!0&&X.side===At&&X.forceSinglePass===!1?(X.side=zt,X.needsUpdate=!0,v.renderBufferDirect(j,U,K,X,C,pe),X.side=Yn,X.needsUpdate=!0,v.renderBufferDirect(j,U,K,X,C,pe),X.side=At):v.renderBufferDirect(j,U,K,X,C,pe),C.onAfterRender(v,U,j,K,X,pe)}function Ln(C,U,j){U.isScene!==!0&&(U=xe);const K=Me.get(C),X=h.state.lights,pe=h.state.shadowsArray,Ce=X.state.version,Le=Ue.getParameters(C,X.state,pe,U,j),Ne=Ue.getProgramCacheKey(Le);let Xe=K.programs;K.environment=C.isMeshStandardMaterial?U.environment:null,K.fog=U.fog,K.envMap=(C.isMeshStandardMaterial?Z:T).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?U.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",Ye),Xe=new Map,K.programs=Xe);let qe=Xe.get(Ne);if(qe!==void 0){if(K.currentProgram===qe&&K.lightsStateVersion===Ce)return Os(C,Le),qe}else Le.uniforms=Ue.getUniforms(C),C.onBeforeCompile(Le,v),qe=Ue.acquireProgram(Le,Ne),Xe.set(Ne,qe),K.uniforms=Le.uniforms;const Fe=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=fe.uniform),Os(C,Le),K.needsLights=Tr(C),K.lightsStateVersion=Ce,K.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.lightProbe.value=X.state.probe,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.directionalShadowMap.value=X.state.directionalShadowMap,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotShadowMap.value=X.state.spotShadowMap,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMap.value=X.state.pointShadowMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=qe,K.uniformsList=null,qe}function Fs(C){if(C.uniformsList===null){const U=C.currentProgram.getUniforms();C.uniformsList=uo.seqWithValue(U.seq,C.uniforms)}return C.uniformsList}function Os(C,U){const j=Me.get(C);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function wr(C,U,j,K,X){U.isScene!==!0&&(U=xe),I.resetTextureUnits();const pe=U.fog,Ce=K.isMeshStandardMaterial?U.environment:null,Le=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ys,Ne=(K.isMeshStandardMaterial?Z:T).get(K.envMap||Ce),Xe=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qe=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!j.morphAttributes.position,nt=!!j.morphAttributes.normal,at=!!j.morphAttributes.color;let yt=li;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(yt=v.toneMapping);const gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rt=gt!==void 0?gt.length:0,ke=Me.get(K),It=h.state.lights;if(B===!0&&(ae===!0||C!==x)){const Vt=C===x&&K.id===_;fe.setState(K,C,Vt)}let lt=!1;K.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==It.state.version||ke.outputColorSpace!==Le||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==Ne||K.fog===!0&&ke.fog!==pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==fe.numPlanes||ke.numIntersection!==fe.numIntersection)||ke.vertexAlphas!==Xe||ke.vertexTangents!==qe||ke.morphTargets!==Fe||ke.morphNormals!==nt||ke.morphColors!==at||ke.toneMapping!==yt||ke.morphTargetsCount!==rt)&&(lt=!0):(lt=!0,ke.__version=K.version);let dn=ke.currentProgram;lt===!0&&(dn=Ln(K,U,X));let Xi=!1,$t=!1,Bs=!1;const ft=dn.getUniforms(),rn=ke.uniforms;if(le.useProgram(dn.program)&&(Xi=!0,$t=!0,Bs=!0),K.id!==_&&(_=K.id,$t=!0),Xi||x!==C){le.buffers.depth.getReversed()?(ne.copy(C.projectionMatrix),nf(ne),sf(ne),ft.setValue(P,"projectionMatrix",ne)):ft.setValue(P,"projectionMatrix",C.projectionMatrix),ft.setValue(P,"viewMatrix",C.matrixWorldInverse);const jt=ft.map.cameraPosition;jt!==void 0&&jt.setValue(P,ue.setFromMatrixPosition(C.matrixWorld)),_e.logarithmicDepthBuffer&&ft.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ft.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,$t=!0,Bs=!0)}if(X.isSkinnedMesh){ft.setOptional(P,X,"bindMatrix"),ft.setOptional(P,X,"bindMatrixInverse");const Vt=X.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ft.setValue(P,"boneTexture",Vt.boneTexture,I))}X.isBatchedMesh&&(ft.setOptional(P,X,"batchingTexture"),ft.setValue(P,"batchingTexture",X._matricesTexture,I),ft.setOptional(P,X,"batchingIdTexture"),ft.setValue(P,"batchingIdTexture",X._indirectTexture,I),ft.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(P,"batchingColorTexture",X._colorsTexture,I));const on=j.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ze.update(X,j,dn),($t||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,ft.setValue(P,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(rn.envMap.value=Ne,rn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),$t&&(ft.setValue(P,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&Er(rn,Bs),pe&&K.fog===!0&&ye.refreshFogUniforms(rn,pe),ye.refreshMaterialUniforms(rn,K,L,F,h.state.transmissionRenderTarget[C.id]),uo.upload(P,Fs(ke),rn,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(uo.upload(P,Fs(ke),rn,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ft.setValue(P,"center",X.center),ft.setValue(P,"modelViewMatrix",X.modelViewMatrix),ft.setValue(P,"normalMatrix",X.normalMatrix),ft.setValue(P,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Vt=K.uniformsGroups;for(let jt=0,zo=Vt.length;jt<zo;jt++){const Si=Vt[jt];W.update(Si,dn),W.bind(Si,dn)}}return dn}function Er(C,U){C.ambientLightColor.needsUpdate=U,C.lightProbe.needsUpdate=U,C.directionalLights.needsUpdate=U,C.directionalLightShadows.needsUpdate=U,C.pointLights.needsUpdate=U,C.pointLightShadows.needsUpdate=U,C.spotLights.needsUpdate=U,C.spotLightShadows.needsUpdate=U,C.rectAreaLights.needsUpdate=U,C.hemisphereLights.needsUpdate=U}function Tr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,U,j){Me.get(C.texture).__webglTexture=U,Me.get(C.depthTexture).__webglTexture=j;const K=Me.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,U){const j=Me.get(C);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0};const Oo=P.createFramebuffer();this.setRenderTarget=function(C,U=0,j=0){w=C,R=U,E=j;let K=!0,X=null,pe=!1,Ce=!1;if(C){const Ne=Me.get(C);if(Ne.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Ne.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ne.__hasExternalTextures)I.rebindTextures(C,Me.get(C.texture).__webglTexture,Me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Fe=C.depthTexture;if(Ne.__boundDepthTexture!==Fe){if(Fe!==null&&Me.has(Fe)&&(C.width!==Fe.image.width||C.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ce=!0);const qe=Me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?X=qe[U][j]:X=qe[U],pe=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?X=Me.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[j]:X=qe,A.copy(C.viewport),N.copy(C.scissor),O=C.scissorTest}else A.copy($).multiplyScalar(L).floor(),N.copy(de).multiplyScalar(L).floor(),O=ve;if(j!==0&&(X=Oo),le.bindFramebuffer(P.FRAMEBUFFER,X)&&K&&le.drawBuffers(C,X),le.viewport(A),le.scissor(N),le.setScissorTest(O),pe){const Ne=Me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ne.__webglTexture,j)}else if(Ce){const Ne=Me.get(C.texture),Xe=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.__webglTexture,j,Xe)}else if(C!==null&&j!==0){const Ne=Me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ne.__webglTexture,j)}_=-1},this.readRenderTargetPixels=function(C,U,j,K,X,pe,Ce){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){le.bindFramebuffer(P.FRAMEBUFFER,Le);try{const Ne=C.texture,Xe=Ne.format,qe=Ne.type;if(!_e.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=C.width-K&&j>=0&&j<=C.height-X&&P.readPixels(U,j,K,X,Ge.convert(Xe),Ge.convert(qe),pe)}finally{const Ne=w!==null?Me.get(w).__webglFramebuffer:null;le.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(C,U,j,K,X,pe,Ce){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){const Ne=C.texture,Xe=Ne.format,qe=Ne.type;if(!_e.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=C.width-K&&j>=0&&j<=C.height-X){le.bindFramebuffer(P.FRAMEBUFFER,Le);const Fe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.bufferData(P.PIXEL_PACK_BUFFER,pe.byteLength,P.STREAM_READ),P.readPixels(U,j,K,X,Ge.convert(Xe),Ge.convert(qe),0);const nt=w!==null?Me.get(w).__webglFramebuffer:null;le.bindFramebuffer(P.FRAMEBUFFER,nt);const at=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tf(P,at,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pe),P.deleteBuffer(Fe),P.deleteSync(at),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,U=null,j=0){C.isTexture!==!0&&(Ri("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,C=arguments[1]);const K=Math.pow(2,-j),X=Math.floor(C.image.width*K),pe=Math.floor(C.image.height*K),Ce=U!==null?U.x:0,Le=U!==null?U.y:0;I.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,Ce,Le,X,pe),le.unbindTexture()};const br=P.createFramebuffer(),Bo=P.createFramebuffer();this.copyTextureToTexture=function(C,U,j=null,K=null,X=0,pe=null){C.isTexture!==!0&&(Ri("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],U=arguments[2],pe=arguments[3]||0,j=null),pe===null&&(X!==0?(Ri("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=X,X=0):pe=0);let Ce,Le,Ne,Xe,qe,Fe,nt,at,yt;const gt=C.isCompressedTexture?C.mipmaps[pe]:C.image;if(j!==null)Ce=j.max.x-j.min.x,Le=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,qe=j.min.y,Fe=j.isBox3?j.min.z:0;else{const on=Math.pow(2,-X);Ce=Math.floor(gt.width*on),Le=Math.floor(gt.height*on),C.isDataArrayTexture?Ne=gt.depth:C.isData3DTexture?Ne=Math.floor(gt.depth*on):Ne=1,Xe=0,qe=0,Fe=0}K!==null?(nt=K.x,at=K.y,yt=K.z):(nt=0,at=0,yt=0);const rt=Ge.convert(U.format),ke=Ge.convert(U.type);let It;U.isData3DTexture?(I.setTexture3D(U,0),It=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),It=P.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const lt=P.getParameter(P.UNPACK_ROW_LENGTH),dn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xi=P.getParameter(P.UNPACK_SKIP_PIXELS),$t=P.getParameter(P.UNPACK_SKIP_ROWS),Bs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);const ft=C.isDataArrayTexture||C.isData3DTexture,rn=U.isDataArrayTexture||U.isData3DTexture;if(C.isDepthTexture){const on=Me.get(C),Vt=Me.get(U),jt=Me.get(on.__renderTarget),zo=Me.get(Vt.__renderTarget);le.bindFramebuffer(P.READ_FRAMEBUFFER,jt.__webglFramebuffer),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Si=0;Si<Ne;Si++)ft&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(C).__webglTexture,X,Fe+Si),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,pe,yt+Si)),P.blitFramebuffer(Xe,qe,Ce,Le,nt,at,Ce,Le,P.DEPTH_BUFFER_BIT,P.NEAREST);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Me.has(C)){const on=Me.get(C),Vt=Me.get(U);le.bindFramebuffer(P.READ_FRAMEBUFFER,br),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,Bo);for(let jt=0;jt<Ne;jt++)ft?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,X,Fe+jt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,X),rn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,pe,yt+jt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,pe),X!==0?P.blitFramebuffer(Xe,qe,Ce,Le,nt,at,Ce,Le,P.COLOR_BUFFER_BIT,P.NEAREST):rn?P.copyTexSubImage3D(It,pe,nt,at,yt+jt,Xe,qe,Ce,Le):P.copyTexSubImage2D(It,pe,nt,at,Xe,qe,Ce,Le);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else rn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(It,pe,nt,at,yt,Ce,Le,Ne,rt,ke,gt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(It,pe,nt,at,yt,Ce,Le,Ne,rt,gt.data):P.texSubImage3D(It,pe,nt,at,yt,Ce,Le,Ne,rt,ke,gt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,pe,nt,at,Ce,Le,rt,ke,gt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,pe,nt,at,gt.width,gt.height,rt,gt.data):P.texSubImage2D(P.TEXTURE_2D,pe,nt,at,Ce,Le,rt,ke,gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xi),P.pixelStorei(P.UNPACK_SKIP_ROWS,$t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bs),pe===0&&U.generateMipmaps&&P.generateMipmap(It),le.unbindTexture()},this.copyTextureToTexture3D=function(C,U,j=null,K=null,X=0){return C.isTexture!==!0&&(Ri("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,C=arguments[2],U=arguments[3],X=arguments[4]||0),Ri('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,U,j,K,X)},this.initRenderTarget=function(C){Me.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){R=0,E=0,w=null,le.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class n2 extends ru{constructor(){super();const e=new Te;e.deleteAttribute("uv");const t=new V({side:zt}),n=new V,s=new Ft(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new k(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new k(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new k(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new k(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new k(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new k(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const d=new k(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const f=new k(e,as(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new k(e,as(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new k(e,as(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const M=new k(e,as(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);const m=new k(e,as(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const h=new k(e,as(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function as(i){const e=new _r;return e.color.setScalar(i),e}const ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Gi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const i2=new Hl(-1,1,1,-1,0,1);class s2 extends Nt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const r2=new s2;class Po{constructor(e){this._mesh=new k(r2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,i2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class o2 extends Gi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bn.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Po(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dh extends Gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class a2 extends Gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class l2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new o2(ar),this.copyPass.material.blending=Lt,this.clock=new x0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}dh!==void 0&&(o instanceof dh?n=!0:o instanceof a2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class c2 extends Gi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const $r={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new me},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Qe},cameraProjectionMatrixInverse:{value:new Qe},cameraWorldMatrix:{value:new Qe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Qr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},_a={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function h2(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=u2(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],l=2*Math.PI*a/n,c=new D(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Mr(s,e,e);return r.wrapS=Zn,r.wrapT=Zn,r.needsUpdate=!0,r}function u2(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}const eo={defines:{SAMPLES:16,SAMPLE_VECTORS:Mu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new me},cameraProjectionMatrixInverse:{value:new Qe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Mu(i,e,t){const n=d2(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function d2(i,e,t){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new D(Math.cos(r),Math.sin(r),o))}return n}class f2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),u=(3-Math.sqrt(3))/6,d=(l+c)*u,f=l-d,p=c-d,g=e-f,M=t-p;let m,h;g>M?(m=1,h=0):(m=0,h=1);const y=g-m+u,S=M-h+u,v=g-1+2*u,b=M-1+2*u,R=l&255,E=c&255,w=this.perm[R+this.perm[E]]%12,_=this.perm[R+m+this.perm[E+h]]%12,x=this.perm[R+1+this.perm[E+1]]%12;let A=.5-g*g-M*M;A<0?n=0:(A*=A,n=A*A*this.dot(this.grad3[w],g,M));let N=.5-y*y-S*S;N<0?s=0:(N*=N,s=N*N*this.dot(this.grad3[_],y,S));let O=.5-v*v-b*b;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[x],v,b)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a;const c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),d=Math.floor(t+c),f=Math.floor(n+c),p=1/6,g=(u+d+f)*p,M=u-g,m=d-g,h=f-g,y=e-M,S=t-m,v=n-h;let b,R,E,w,_,x;y>=S?S>=v?(b=1,R=0,E=0,w=1,_=1,x=0):y>=v?(b=1,R=0,E=0,w=1,_=0,x=1):(b=0,R=0,E=1,w=1,_=0,x=1):S<v?(b=0,R=0,E=1,w=0,_=1,x=1):y<v?(b=0,R=1,E=0,w=0,_=1,x=1):(b=0,R=1,E=0,w=1,_=1,x=0);const A=y-b+p,N=S-R+p,O=v-E+p,H=y-w+2*p,Y=S-_+2*p,z=v-x+2*p,F=y-1+3*p,L=S-1+3*p,G=v-1+3*p,J=u&255,$=d&255,de=f&255,ve=this.perm[J+this.perm[$+this.perm[de]]]%12,q=this.perm[J+b+this.perm[$+R+this.perm[de+E]]]%12,B=this.perm[J+w+this.perm[$+_+this.perm[de+x]]]%12,ae=this.perm[J+1+this.perm[$+1+this.perm[de+1]]]%12;let ne=.6-y*y-S*S-v*v;ne<0?s=0:(ne*=ne,s=ne*ne*this.dot3(this.grad3[ve],y,S,v));let ge=.6-A*A-N*N-O*O;ge<0?r=0:(ge*=ge,r=ge*ge*this.dot3(this.grad3[q],A,N,O));let ue=.6-H*H-Y*Y-z*z;ue<0?o=0:(ue*=ue,o=ue*ue*this.dot3(this.grad3[B],H,Y,z));let Q=.6-F*F-L*L-G*G;return Q<0?a=0:(Q*=Q,a=Q*Q*this.dot3(this.grad3[ae],F,L,G)),32*(s+r+o+a)}noise4d(e,t,n,s){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,d,f,p,g;const M=(e+t+n+s)*l,m=Math.floor(e+M),h=Math.floor(t+M),y=Math.floor(n+M),S=Math.floor(s+M),v=(m+h+y+S)*c,b=m-v,R=h-v,E=y-v,w=S-v,_=e-b,x=t-R,A=n-E,N=s-w,O=_>x?32:0,H=_>A?16:0,Y=x>A?8:0,z=_>N?4:0,F=x>N?2:0,L=A>N?1:0,G=O+H+Y+z+F+L,J=o[G][0]>=3?1:0,$=o[G][1]>=3?1:0,de=o[G][2]>=3?1:0,ve=o[G][3]>=3?1:0,q=o[G][0]>=2?1:0,B=o[G][1]>=2?1:0,ae=o[G][2]>=2?1:0,ne=o[G][3]>=2?1:0,ge=o[G][0]>=1?1:0,ue=o[G][1]>=1?1:0,Q=o[G][2]>=1?1:0,xe=o[G][3]>=1?1:0,ie=_-J+c,re=x-$+c,P=A-de+c,Se=N-ve+c,ee=_-q+2*c,_e=x-B+2*c,le=A-ae+2*c,we=N-ne+2*c,Me=_-ge+3*c,I=x-ue+3*c,T=A-Q+3*c,Z=N-xe+3*c,se=_-1+4*c,ce=x-1+4*c,oe=A-1+4*c,Ue=N-1+4*c,ye=m&255,be=h&255,We=y&255,fe=S&255,De=a[ye+a[be+a[We+a[fe]]]]%32,Be=a[ye+J+a[be+$+a[We+de+a[fe+ve]]]]%32,ze=a[ye+q+a[be+B+a[We+ae+a[fe+ne]]]]%32,Pe=a[ye+ge+a[be+ue+a[We+Q+a[fe+xe]]]]%32,je=a[ye+1+a[be+1+a[We+1+a[fe+1]]]]%32;let Ge=.6-_*_-x*x-A*A-N*N;Ge<0?u=0:(Ge*=Ge,u=Ge*Ge*this.dot4(r[De],_,x,A,N));let et=.6-ie*ie-re*re-P*P-Se*Se;et<0?d=0:(et*=et,d=et*et*this.dot4(r[Be],ie,re,P,Se));let W=.6-ee*ee-_e*_e-le*le-we*we;W<0?f=0:(W*=W,f=W*W*this.dot4(r[ze],ee,_e,le,we));let Ee=.6-Me*Me-I*I-T*T-Z*Z;Ee<0?p=0:(Ee*=Ee,p=Ee*Ee*this.dot4(r[Pe],Me,I,T,Z));let te=.6-se*se-ce*ce-oe*oe-Ue*Ue;return te<0?g=0:(te*=te,g=te*te*this.dot4(r[je],se,ce,oe,Ue)),27*(u+d+f+p+g)}}class gn extends Gi{constructor(e,t,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=h2(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new sn(this.width,this.height,{type:_n}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Tt({defines:Object.assign({},$r.defines),uniforms:bn.clone($r.uniforms),vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,blending:Lt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new c0,this.normalMaterial.blending=Lt,this.pdMaterial=new Tt({defines:Object.assign({},eo.defines),uniforms:bn.clone(eo.uniforms),vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Tt({defines:Object.assign({},Qr.defines),uniforms:bn.clone(Qr.uniforms),vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,blending:Lt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Tt({uniforms:bn.clone(ar.uniforms),vertexShader:ar.vertexShader,fragmentShader:ar.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Aa,blendDst:Ks,blendEquation:vn,blendSrcAlpha:ba,blendDstAlpha:Ks,blendEquationAlpha:vn}),this.blendMaterial=new Tt({uniforms:bn.clone(_a.uniforms),vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ih,blendSrc:Aa,blendDst:Ks,blendEquation:vn,blendSrcAlpha:ba,blendDstAlpha:Ks,blendEquationAlpha:vn}),this.fsQuad=new Po(null),this.originalClearColor=new He,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Bl,this.depthTexture.format=Oi,this.depthTexture.type=Fi,this.normalRenderTarget=new sn(this.width,this.height,{minFilter:Wt,magFilter:Wt,type:_n,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Mu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case gn.OUTPUT.Off:break;case gn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Lt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case gn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Lt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case gn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Lt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case gn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case gn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Lt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case gn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Lt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){const t=new f2,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Mr(s,e,e,cn,Rn);return r.wrapS=Zn,r.wrapT=Zn,r.needsUpdate=!0,r}}gn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const p2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class bs extends Gi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new sn(r,o,{type:_n});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new sn(r,o,{type:_n});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=p2;this.highPassUniforms=bn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=ar;this.copyUniforms=bn.clone(u.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:wa,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new _r,this.fsQuad=new Po(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}bs.BlurDirectionX=new me(1,0);bs.BlurDirectionY=new me(0,1);const m2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class g2 extends Gi{constructor(){super();const e=m2;this.uniforms=bn.clone(e.uniforms),this.material=new l0({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Po(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function xi(i){const e=new Map;return(...t)=>{const n=JSON.stringify(t);return e.has(n)||e.set(n,i(...t)),e.get(n)}}function vt(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,{canvas:t,ctx:t.getContext("2d")}}function xt(i,{repeatX:e=1,repeatY:t=1,srgb:n=!0}={}){const s=new ou(i);return s.wrapS=Zn,s.wrapT=Zn,s.repeat.set(e,t),n&&(s.colorSpace=Kt),s.anisotropy=8,s}const Kn=xi((i=2,e=2)=>{const{canvas:t,ctx:n}=vt(512,512);n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let s=0;s<6500;s++){const r=96+Math.floor(Math.random()*64);n.fillStyle=`rgb(${r},${r},${r})`,n.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2.5,1+Math.random()*2.5)}return xt(t,{repeatX:i,repeatY:e,srgb:!1})}),Ut=xi((i=4,e=4,t=2)=>{const{canvas:n,ctx:s}=vt(512,512);s.fillStyle="#dadada",s.fillRect(0,0,512,512);const r=512/t;s.strokeStyle="#383838",s.lineWidth=6;for(let o=0;o<=512;o+=r)s.beginPath(),s.moveTo(o,0),s.lineTo(o,512),s.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(512,o),s.stroke();return Yt(s,512,512,.025,1200),xt(n,{repeatX:i,repeatY:e,srgb:!1})});function Xl(i=6,e=6){const{canvas:t,ctx:n}=vt(512,512);n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let s=0;s<8e3;s++){const r=70+Math.floor(Math.random()*115);n.fillStyle=`rgb(${r},${r},${r})`,n.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3.5,1.5+Math.random()*3.5)}return n.strokeStyle="rgba(40,40,40,0.45)",n.lineWidth=2,n.beginPath(),n.moveTo(60,80),n.lineTo(140,190),n.lineTo(120,290),n.moveTo(340,210),n.lineTo(410,330),n.lineTo(460,440),n.stroke(),xt(t,{repeatX:i,repeatY:e,srgb:!1})}function Yt(i,e,t,n=.05,s=3500){for(let r=0;r<s;r++){const o=Math.random()*e,a=Math.random()*t,l=.5+Math.random()*2.2,c=Math.random()>.45;i.fillStyle=c?`rgba(25,18,12,${n})`:`rgba(255,248,235,${n*.7})`,i.fillRect(o,a,l,l)}}function ql(i,e){for(const t of e){i.save(),i.translate(t.x,t.y),i.scale(t.sx||1,t.sy||1);const n=i.createRadialGradient(0,0,t.r*.06,0,0,t.r);n.addColorStop(0,t.color),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(-t.r,-t.r,2*t.r,2*t.r),i.restore()}}function Ls(i){const{canvas:e,ctx:t}=vt(512,512);return t.fillStyle=i,t.fillRect(0,0,512,512),Yt(t,512,512,.014,2200),xt(e)}function Sr(i,e,t,n="#a6a09a"){const{canvas:s,ctx:r}=vt(512,512),o=new He(i);for(let a=0;a<2;a++)for(let l=0;l<2;l++){const c=o.clone().multiplyScalar([.99,1.015,1.005,.985][a*2+l]);r.fillStyle="#"+c.getHexString(),r.fillRect(a*256,l*256,256,256),r.strokeStyle="rgba(130,122,109,0.075)",r.lineWidth=1.2,r.beginPath(),r.moveTo(a*256+20,l*256+22),r.bezierCurveTo(a*256+75,l*256+100,a*256+160,l*256+135,a*256+230,l*256+242),r.stroke()}r.strokeStyle=n,r.lineWidth=2.2;for(let a=0;a<=512;a+=256)r.beginPath(),r.moveTo(a,0),r.lineTo(a,512),r.stroke(),r.beginPath(),r.moveTo(0,a),r.lineTo(512,a),r.stroke();return Yt(r,512,512,.012,1100),xt(s,{repeatX:e,repeatY:t})}const jn=xi((i="plain")=>Ls("#ddd0b8")),fh=xi((i="plain")=>Ls("#b77d2d")),qn=xi((i="main",e=6,t=6)=>Sr(i==="corridor"?"#9a9e98":"#e5dfd2",i==="corridor"?e:e/2,i==="corridor"?t:t/2,i==="corridor"?"#727972":"#b4aea4")),Io=xi(()=>{const{canvas:i,ctx:e}=vt(512,128);return e.fillStyle="#d8d3c7",e.fillRect(0,0,512,128),Yt(e,512,128,.025,3200),xt(i,{repeatX:3,repeatY:1})});function Su(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function v2(){return Ls("#737979")}function pr(){const{canvas:t,ctx:n}=vt(768,768),s=Su(928),r=["#b75d51","#ce875a","#dbaa71","#92778f","#487988","#99635d","#b2754a","#d7b49c"],o=19,a=21,l=Array.from({length:a+1},(c,u)=>Array.from({length:o+1},(d,f)=>[(f+(f&&f<o?(s()-.5)*.58:0))*768/o,(u+(u&&u<a?(s()-.5)*.65:0))*768/a]));n.fillStyle="#221719",n.fillRect(0,0,768,768),n.strokeStyle="#2c2221",n.lineWidth=4,n.lineJoin="round";for(let c=0;c<a;c++)for(let u=0;u<o;u++){const d=l[c][u],f=l[c][u+1],p=l[c+1][u],g=l[c+1][u+1],M=(c+u)%3?[[d,f,g,p]]:[[d,f,p],[f,g,p]];for(const m of M){const h=r[Math.floor(s()*r.length)],y=n.createLinearGradient(d[0],d[1],g[0],g[1]);y.addColorStop(0,h),y.addColorStop(1,r[Math.floor(s()*r.length)]),n.fillStyle=y,n.beginPath(),n.moveTo(...m[0]),m.slice(1).forEach(S=>n.lineTo(...S)),n.closePath(),n.fill(),n.stroke()}}for(const[c,u,d]of[[151,320,43],[343,112,41],[644,275,48],[458,337,39]])for(const[f,p]of[[1,"#c78a56"],[.73,"#824f68"],[.42,"#628e92"]])n.fillStyle=p,n.beginPath(),n.ellipse(c,u,d*f,d*f*.83,-.35,0,Math.PI*2),n.fill(),n.stroke();return Yt(n,768,768,.055,6800),xt(t)}function x2(){const{canvas:i,ctx:e}=vt(192,256),t=e.createLinearGradient(0,0,0,256);return t.addColorStop(0,"#eef0eb"),t.addColorStop(.5,"#ccd5d8"),t.addColorStop(1,"#a6b4ba"),e.fillStyle=t,e.fillRect(0,0,192,256),ql(e,[{x:42,y:192,r:50,sx:.68,sy:.98,color:"rgba(117,120,109,.13)"},{x:145,y:230,r:45,sx:.91,sy:.74,color:"rgba(103,128,133,.21)"}]),Yt(e,192,256,.033,1800),xt(i)}function yu(){const{canvas:i,ctx:e}=vt(512,1024);e.fillStyle="#e3dfd3",e.fillRect(0,0,512,1024);for(let t=0;t<512;t+=3)e.fillStyle="rgba(89,83,70,.06)",e.fillRect(t,0,1,1024);for(let t=0;t<1024;t+=3)e.fillStyle="rgba(120,111,97,.045)",e.fillRect(0,t,512,1);return Yt(e,512,1024,.025,3800),xt(i)}function wu(){const{canvas:i,ctx:e}=vt(512,720);e.fillStyle="#efe9dc",e.fillRect(0,0,512,720);const t=e.createLinearGradient(0,20,0,415);t.addColorStop(0,"#20192a"),t.addColorStop(1,"#3a2c44"),e.fillStyle=t,e.fillRect(18,14,476,410),e.strokeStyle="#675033",e.lineWidth=3,e.strokeRect(28,24,456,391);const n=e.createLinearGradient(78,20,434,385);n.addColorStop(0,"#84603c"),n.addColorStop(.38,"#b78d50"),n.addColorStop(.68,"#dac18b"),n.addColorStop(1,"#785435"),e.strokeStyle=n,e.lineWidth=27,e.beginPath(),e.moveTo(94,370),e.lineTo(94,179),e.bezierCurveTo(97,111,186,124,256,55),e.bezierCurveTo(326,124,415,111,418,179),e.lineTo(418,370),e.stroke(),e.fillStyle="#120e13",e.beginPath(),e.ellipse(256,212,47,61,0,0,Math.PI*2),e.ellipse(256,318,96,97,0,0,Math.PI*2),e.fill(),e.strokeStyle="#af895c",e.lineWidth=5;for(const[r,o,a]of[[73,37,253],[92,55,266],[103,62,282]]){e.beginPath(),e.ellipse(256,a,r,o,0,.12,Math.PI-.12),e.stroke();for(let l=1;l<20;l++){const c=Math.PI*l/20;e.fillStyle=["#b75f4d","#d1bd90","#ae9653","#d6b38a"][l%4],e.beginPath(),e.ellipse(256+Math.cos(c)*r,a+Math.sin(c)*o,5,6.5,c,0,2*Math.PI),e.fill()}}e.fillStyle="#cebc9b",e.fillRect(252,195,8,29),e.fillRect(242,194,5,18),e.fillRect(265,194,5,18),e.fillStyle="#b28a50",e.beginPath(),e.moveTo(228,181),e.lineTo(238,147),e.lineTo(256,127),e.lineTo(274,147),e.lineTo(284,181),e.closePath(),e.fill(),e.fillStyle="#c0a369",e.fillRect(147,369,218,17),e.fillStyle="#d3bd9e",e.fillRect(16,425,480,34),e.fillStyle="#7d2e2c",e.font="bold 24px sans-serif",e.textAlign="center",e.fillText("శ్రీ కాళహస్తీశ్వర దేవస్థానం",256,450),e.fillStyle="#d9c9af",e.fillRect(16,462,480,242),e.strokeStyle="#c5bdb0",e.lineWidth=2;for(let r=0;r<=7;r++)e.beginPath(),e.moveTo(24+r*66,480),e.lineTo(24+r*66,688),e.stroke();for(let r=0;r<=5;r++)e.beginPath(),e.moveTo(24,480+r*41),e.lineTo(486,480+r*41),e.stroke();e.font="14px sans-serif";let s=1;for(let r=0;r<5;r++)for(let o=0;o<7;o++)s<=31&&(e.fillStyle=o===0?"#a82222":"#33302c",e.fillText(String(s),57+o*66,506+r*41),s++);return Yt(e,512,720,.1,4500),xt(i)}function _2(){const{canvas:i,ctx:e}=vt(512,640);e.fillStyle="#b48753",e.fillRect(0,0,512,640),e.fillStyle="#2d2319",e.fillRect(24,24,464,34),e.fillStyle="#473828";for(let t=0;t<3;t++){const n=24+t*158;for(let s=78;s<600;s+=14)t===1&&s>160&&s<310||e.fillRect(n,s,138,6)}return e.fillStyle="#33281d",e.fillRect(182,165,144,135),Yt(e,512,640,.08,2500),xt(i)}function ml(i=4,e=6){return Sr("#e7e1d7",i/2,e/2,"#b8b1a5")}const gl=xi((i=0)=>{const{canvas:e,ctx:t}=vt(256,256);t.fillStyle="#d4cbb8",t.fillRect(0,0,256,256),t.strokeStyle="#625648",t.lineWidth=6,t.strokeRect(3,3,250,250);const n=["#8c2b22","#263a6b","#944a1c","#6e2349"];return t.fillStyle=n[i%4],t.fillRect(24,24,208,208),t.strokeStyle="#e6b84c",t.lineWidth=10,t.strokeRect(32,32,192,192),t.fillStyle="#f5cb5c",t.beginPath(),t.arc(128,102,36,0,Math.PI*2),t.fill(),t.fillStyle=i===1?"#1e161a":"#d96b38",t.beginPath(),t.arc(128,106,22,0,Math.PI*2),t.fill(),t.fillStyle="#e89d3c",t.fillRect(92,130,72,82),t.fillStyle="#c42b2b",t.fillRect(102,146,52,58),xt(e)}),Xt=xi((i="#523121",e=!0)=>{const{canvas:t,ctx:n}=vt(512,1024),s=new He(i);n.fillStyle=i,n.fillRect(0,0,512,1024);for(let r=0;r<512;r+=2){const o=.9+Math.sin(r*.45)*.026+Math.sin(r*.091)*.033+Math.sin(r*.028)*.055+Math.random()*.025;n.fillStyle="#"+s.clone().multiplyScalar(o).getHexString(),n.fillRect(r,0,1.6+Math.random()*2,1024)}for(let r=0;r<65;r++){const o=Math.random()*512;n.strokeStyle="rgba(56,35,24,.07)",n.lineWidth=.6+Math.random(),n.beginPath(),n.moveTo(o,0),n.bezierCurveTo(o-10,320,o+7,680,o+2,1024),n.stroke()}return Yt(n,512,1024,.012,4200),xt(t)});function M2(){const{canvas:i,ctx:e}=vt(512,256);return e.fillStyle="#291c13",e.fillRect(0,0,512,256),e.strokeStyle="#c2984b",e.lineWidth=10,e.strokeRect(12,12,488,232),e.fillStyle="#dfc07c",e.textAlign="center",e.font="bold 42px Georgia, serif",e.fillText("MAHARSHI",256,102),e.font="bold 74px Georgia, serif",e.fillText("106",256,198),Yt(e,512,256,.06,900),xt(i)}function Eu(){const{canvas:i}=vt(16,16);return xt(i)}function ph(i=0){const{canvas:e,ctx:t}=vt(256,256);return t.fillStyle="#ddd7cc",t.fillRect(0,0,256,256),t.strokeStyle="#8b8275",t.lineWidth=4,t.strokeRect(2,2,252,252),i===0?(t.fillStyle="#d96b1f",t.beginPath(),t.arc(118,142,46,0,Math.PI*2),t.fill(),t.fillStyle="#e8a825",t.beginPath(),t.arc(154,134,34,0,Math.PI*2),t.fill(),t.fillStyle="#3c7a32",t.beginPath(),t.ellipse(128,86,28,12,-.4,0,Math.PI*2),t.fill()):i===1?(t.fillStyle="#7a4b24",t.beginPath(),t.arc(128,135,62,0,Math.PI),t.fill(),t.fillStyle="#c9322c",t.beginPath(),t.arc(105,118,22,0,Math.PI*2),t.fill(),t.fillStyle="#6da832",t.beginPath(),t.arc(142,116,24,0,Math.PI*2),t.fill(),t.fillStyle="#e8b62c",t.beginPath(),t.arc(124,102,20,0,Math.PI*2),t.fill()):(t.fillStyle="#b57b38",t.beginPath(),t.ellipse(122,140,48,34,.2,0,Math.PI*2),t.fill(),t.fillStyle="#c42923",t.beginPath(),t.ellipse(152,118,14,38,-.5,0,Math.PI*2),t.fill(),t.fillStyle="#477a34",t.fillRect(102,88,34,14)),Yt(t,256,256,.04,500),xt(e)}function mh(i="AMARSAL"){const{canvas:e,ctx:t}=vt(256,384);return t.fillStyle="#e5cf9c",t.fillRect(0,0,256,384),t.strokeStyle="#9e2622",t.lineWidth=10,t.strokeRect(10,10,236,364),t.fillStyle="#a82222",t.fillRect(18,20,220,56),t.fillStyle="#fff5d6",t.font="bold 28px sans-serif",t.textAlign="center",t.fillText(i,128,56),t.fillStyle="#f2e8d2",t.beginPath(),t.ellipse(128,220,74,110,0,0,Math.PI*2),t.fill(),t.fillStyle="#2d4b78",t.beginPath(),t.ellipse(128,265,48,56,0,0,Math.PI*2),t.fill(),t.fillStyle="#c98e68",t.beginPath(),t.arc(128,178,24,0,Math.PI*2),t.fill(),t.fillStyle="#1f1614",t.beginPath(),t.arc(128,168,26,Math.PI,0),t.fill(),Yt(t,256,384,.06,900),xt(e)}function qs(i="#8a9299",e=4,t=5){return Sr(i,e/2,t/2,"#96928a")}function Tu(){return Ls("#f4f0e7")}function bu(){return Ls("#b4a6b3")}function S2(){return yu()}function Au(){return Xt("#a38a6b",!1)}function y2(){return Ls("#afa2af")}function Ma(i=4,e=2){return Sr("#786f65",i/2,e/2,"#a49a8e")}function gh(i=5,e=4){return Sr("#dfdbd1",i/2,e/2,"#b5ada2")}function w2(){const{canvas:i,ctx:e}=vt(256,320);return e.fillStyle="#3da3e0",e.fillRect(0,0,256,320),e.strokeStyle="#f2c249",e.lineWidth=14,e.strokeRect(7,7,242,306),e.fillStyle="#e8682c",e.beginPath(),e.arc(128,108,62,0,Math.PI*2),e.fill(),e.fillStyle="#f7d860",e.beginPath(),e.arc(128,108,44,0,Math.PI*2),e.fill(),e.fillStyle="#d98a5c",e.beginPath(),e.arc(128,118,28,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(98,118,12,20,.2,0,Math.PI*2),e.ellipse(158,118,12,20,-.2,0,Math.PI*2),e.fill(),e.fillStyle="#e8b62c",e.beginPath(),e.moveTo(106,94),e.lineTo(128,56),e.lineTo(150,94),e.closePath(),e.fill(),e.fillStyle="#d98a5c",e.fillRect(122,126,12,34),e.fillStyle="#d93c2c",e.fillRect(92,152,72,92),e.fillStyle="#f5c742",e.fillRect(98,204,60,40),e.fillStyle="#9e1c20",e.fillRect(16,276,224,28),xt(i)}function E2(i=6,e=8){const{canvas:t,ctx:n}=vt(256,256);n.clearRect(0,0,256,256),n.strokeStyle="#1f7087",n.lineWidth=10;for(let r=0;r<=256;r+=32)n.beginPath(),n.moveTo(r,0),n.lineTo(r,256),n.stroke(),n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke();return xt(t,{repeatX:i,repeatY:e})}function T2(){const{canvas:i,ctx:e}=vt(256,256);return e.fillStyle="#dad4c8",e.fillRect(0,0,256,256),e.fillStyle="#a82226",e.fillRect(24,90,208,18),e.fillStyle="#22201e",e.font="bold 24px sans-serif",e.textAlign="center",e.fillText("Zuari Cement",128,146),Yt(e,256,256,.08,1400),xt(i)}function b2(){const{canvas:i,ctx:e}=vt(256,256),t=Su(381);e.fillStyle="#a6a295",e.fillRect(0,0,256,256),ql(e,[{x:52,y:58,r:80,sx:1.1,sy:.53,color:"rgba(77,72,61,.20)"},{x:166,y:188,r:86,sx:1.14,sy:.6,color:"rgba(65,66,58,.12)"}]);for(let n=0;n<1800;n++){e.fillStyle=n%5?"rgba(60,54,48,.20)":"rgba(231,223,204,.27)";const s=.45+t()*1.65;e.fillRect(t()*256,t()*256,s,s*.68)}return e.strokeStyle="rgba(71,68,63,.17)",e.lineWidth=.7,e.beginPath(),e.moveTo(0,106),e.lineTo(47,117),e.lineTo(90,108),e.lineTo(130,128),e.lineTo(191,137),e.lineTo(256,125),e.stroke(),xt(i)}function A2(){const{canvas:i,ctx:e}=vt(768,512);e.fillStyle="#81796d",e.fillRect(0,0,768,512),ql(e,[{x:570,y:342,r:130,sx:1.6,sy:.36,color:"rgba(41,39,31,.46)"},{x:358,y:256,r:206,sx:1.1,sy:.55,color:"rgba(51,45,37,.35)"},{x:245,y:118,r:160,sx:1.2,sy:.51,color:"rgba(192,172,145,.23)"},{x:616,y:95,r:63,sx:.5,sy:1.4,color:"rgba(37,33,27,.40)"},{x:91,y:358,r:93,sx:1.6,sy:.57,color:"rgba(42,36,29,.38)"}]);for(const t of[172,385,600])e.fillStyle="rgba(63,57,49,.51)",e.fillRect(t,0,1,512),e.fillStyle="rgba(192,181,161,.24)",e.fillRect(t+1,0,1,512);return e.strokeStyle="rgba(61,51,44,.38)",e.lineWidth=1,e.beginPath(),e.moveTo(384,140),e.lineTo(427,151),e.lineTo(456,145),e.lineTo(491,154),e.lineTo(509,175),e.lineTo(556,171),e.stroke(),Yt(e,768,512,.12,9700),xt(i)}function C2(i,e){const t=new Ve,n=Kn(2,2),s=Ut(6,3,2),r=Ut(5,3,2),o=new V({map:jn("plain"),bumpMap:n,bumpScale:.0015,roughness:.9,envMapIntensity:.28}),a=new V({color:16052455,bumpMap:n,bumpScale:.004,roughness:.92,envMapIntensity:.22}),l=new V({map:qn("main",3,2),bumpMap:Ut(3,2,1),bumpScale:.004,roughness:.28,envMapIntensity:.52}),c=new V({map:Io(),roughness:.36,envMapIntensity:.72}),u=new V({map:ml(6,3),bumpMap:s,bumpScale:.007,roughness:.22,envMapIntensity:.95}),d=new V({map:ml(5,3),bumpMap:r,bumpScale:.007,roughness:.22,envMapIntensity:.95}),f=new V({color:7634544,roughness:.43}),p=new V({color:15064784,roughness:.38}),g=new V({color:15986921,roughness:.32}),M=new V({map:Xt("#4c3626",!0),roughness:.75}),m=new V({color:5723472,roughness:.22}),h=new V({color:9409172,roughness:.36,metalness:.72}),y=new V({color:1973532,roughness:.5,metalness:.7}),S=new V({color:15987177,roughness:.35,metalness:.25}),v=new Sn({color:2104860,transparent:!0,opacity:.62,roughness:.22}),b=new Sn({color:14476520,emissive:4542292,emissiveIntensity:.45,roughness:.35,transparent:!0,opacity:.72}),R=new V({color:12722727,roughness:.45}),E=new V({color:13222838,roughness:.65});function w(ue,Q,xe,ie,re,P,Se,{cast:ee=!0,receive:_e=!0,collide:le=!1}={}){const we=new k(new Te(ue,Q,xe),Se);return we.position.set(ie,re,P),we.castShadow=ee,we.receiveShadow=_e,t.add(we),le&&e(ie-ue/2,ie+ue/2,P-xe/2,P+xe/2),we}w(2.75,.08,2,3.575,-.04,2.95,l,{cast:!1}),w(2.75,.1,2,3.575,2.98,2.95,a,{cast:!1}),w(.55,2.95,.16,4.675,1.475,2.04,o,{collide:!0}),w(.16,1.22,2,2.12,.61,2.95,o,{collide:!0}),w(.16,.88,2,2.12,2.54,2.95,o),w(.16,.88,.5,2.12,1.66,2.2,o,{collide:!0}),w(.16,.88,.6,2.12,1.66,3.65,o,{collide:!0}),w(.02,.1,2,2.21,.05,2.95,c,{cast:!1}),w(2.75,2.95,.18,3.575,1.475,4.04,o,{collide:!0}),w(.18,1.15,2,5.04,.575,2.95,o,{collide:!0}),w(.18,.95,2,5.04,2.525,2.95,o),w(.18,.9,.25,5.04,1.6,2.075,o,{collide:!0}),w(.18,.9,.5,5.04,1.6,3.7,o,{collide:!0}),w(.08,.9,.05,4.96,1.6,2.22,g),w(.08,.9,.05,4.96,1.6,2.82,g),w(.08,.9,.05,4.96,1.6,3.43,g),w(.08,.05,1.25,4.96,1.17,2.825,g),w(.08,.05,1.25,4.96,2.03,2.825,g),w(.02,.84,1.2,5,1.6,2.825,b,{cast:!1});for(let ue=2.34;ue<=3.32;ue+=.16)Math.abs(ue-2.82)<.05||w(.014,.84,.014,4.94,1.6,ue,S);for(let ue=1.32;ue<=1.88;ue+=.18)w(.014,.014,1.2,4.94,ue,2.825,S);for(const ue of[2.52,3.12]){const Q=new k(new _t(.18,.008,6,12,Math.PI),S);Q.rotation.y=Math.PI/2,Q.position.set(4.94,1.76,ue),t.add(Q)}w(.08,.88,.05,2.19,1.66,2.47,M),w(.08,.88,.05,2.19,1.66,3.33,M),w(.08,.05,.9,2.19,1.24,2.9,M),w(.08,.05,.9,2.19,2.08,2.9,M),w(.02,.82,.84,2.15,1.66,2.9,v,{cast:!1});for(let ue=2.58;ue<=3.22;ue+=.16)w(.014,.82,.014,2.21,1.66,ue,y);for(let ue=1.38;ue<=1.94;ue+=.22)w(.014,.014,.84,2.21,ue,2.9,y);const _=new k(new _t(.24,.009,6,14,Math.PI),y);_.rotation.y=Math.PI/2,_.position.set(2.21,1.76,2.9),t.add(_);const x=new V({map:mh("MASTER"),roughness:.78}),A=new V({map:mh("AMARSAL"),roughness:.78}),N=new k(new Te(.03,.56,.34),x);N.position.set(2.18,1.56,3.08),N.rotation.z=-.05;const O=new k(new Te(.03,.56,.34),A);O.position.set(2.18,1.54,2.72),O.rotation.z=-.04,w(2.25,.62,.02,3.82,1.17,3.94,u,{cast:!1}),w(.02,.62,1.9,4.94,1.17,2.95,d,{cast:!1});const H=[[4.45,1.24,3.925,0,1],[4.02,1.24,3.925,0,0],[3.56,1.24,3.925,0,1],[3.12,1.24,3.925,0,2]];for(const[ue,Q,xe,ie,re]of H){const P=new k(new bt(.18,.14),new V({map:ph(re),roughness:.5}));P.position.set(ue,Q,xe),P.rotation.y=Math.PI+ie}const Y=new k(new bt(.18,.14),new V({map:ph(2),roughness:.5}));Y.position.set(4.925,1.04,3.65),Y.rotation.y=-Math.PI/2,w(2.75,.04,.62,3.575,.84,3.64,m,{collide:!0}),w(.62,.04,1.18,4.64,.84,2.74,m,{collide:!0}),w(.08,.82,.6,2.24,.41,3.64,o,{collide:!0}),w(.54,.1,.56,2.52,.05,3.66,u),w(.5,.025,.42,2.58,.24,3.68,M);for(const ue of[2.56,2.66])new k(new Oe(.036,.036,.24,10),new V({color:3894866,transparent:!0,opacity:.72,roughness:.25})).position.set(ue,.37,3.68);const z=new k(new Oe(.012,.012,.09,8),h);z.rotation.z=Math.PI/2,z.position.set(2.26,.34,3.12),t.add(z),w(.92,.015,.48,3.31,.865,3.64,h),w(.38,.03,.38,3.11,.86,3.64,new V({color:3882560,roughness:.4,metalness:.6}));for(let ue=3.38;ue<=3.72;ue+=.04)w(.012,.008,.36,ue,.875,3.64,h);const F=new k(new Te(.24,.016,.02),M);F.position.set(3.52,.885,3.62),F.rotation.y=.42;for(const ue of[3.08,3.2]){const Q=new k(new Oe(.012,.014,.16,8),h);Q.position.set(ue,1,3.87),t.add(Q);const xe=new k(new Oe(.01,.01,.09,8),h);xe.rotation.x=Math.PI/2,xe.position.set(ue,1.07,3.83),t.add(xe)}new k(new Oe(.032,.042,.11,12),new V({color:15131612,roughness:.4})).position.set(2.8,.915,3.55);const G=new k(new Te(.03,.14,.02),R);G.position.set(2.82,.94,3.82),G.rotation.z=.15;const J=new k(new bo(.07,1),new V({color:14262438,roughness:.95}));J.scale.set(1.5,.4,1.2),J.position.set(4.56,.88,3.52),w(2.15,.82,.58,3.875,.41,3.66,f),w(.58,.82,1.2,4.65,.41,2.75,f);for(const ue of[3.08,3.54])w(.41,.68,.025,ue,.41,3.36,p),w(.015,.09,.025,ue+(ue<3.3?.16:-.16),.62,3.34,y);w(.38,.15,.025,4.04,.68,3.36,p),w(.08,.014,.02,4.04,.68,3.34,y),w(.38,.14,.025,4.04,.5,3.36,p),w(.08,.014,.02,4.04,.5,3.34,y);for(const ue of[.31,.14])w(.38,.14,.025,4.04,ue,3.36,p),w(.08,.014,.02,4.04,ue,3.34,y);w(.4,.68,.025,4.52,.41,3.36,p),w(.025,.68,.46,4.35,.41,3.04,p),w(.025,.68,.46,4.35,.41,2.5,p),w(.025,.09,.015,4.33,.62,2.86,y),w(.025,.09,.015,4.33,.62,2.66,y),w(2.17,.7,.34,3.865,1.83,3.78,f);function $(ue,Q){const xe=new Ve;xe.position.set(ue,1.83,3.6);const ie=(P,Se,ee,_e,le)=>{const we=new k(new Te(P,Se,.025),le);we.position.set(ee,_e,0),xe.add(we)};ie(Q-.02,.11,0,-.26,p),ie(Q-.02,.11,0,.26,p),ie(.075,.44,-Q/2+.045,0,p),ie(.075,.44,Q/2-.045,0,p),ie(Q-.025,.61,0,0,p);const re=new k(new bt(Q-.16,.42),v);re.position.z=-.005,ie(.014,.08,Q/2-.055,-.18,y),t.add(xe)}[2.99,3.41,3.83,4.25,4.68].forEach(ue=>$(ue,.39)),w(1.22,.025,.22,4.33,1.28,3.84,f),w(.03,.2,.22,3.74,1.38,3.84,f),new k(new Oe(.025,.022,.06,10),new V({color:15131612,roughness:.5})).position.set(3.84,1.325,3.82),w(2.2,.72,.54,3.85,2.6,3.68,f),w(.54,.72,1.48,4.68,2.6,2.68,f),w(.58,.06,1.96,2.49,2.24,2.97,a),w(.56,.7,1.92,2.48,2.62,2.97,f);for(const ue of[3.02,3.44,3.86,4.28])w(.39,.6,.025,ue,2.6,3.4,p),w(.014,.09,.02,ue+.14,2.42,3.38,y);w(.025,.6,.48,2.77,2.6,3.38,p),w(.014,.09,.02,2.79,2.42,3.2,y);const q=new Ve;q.position.set(2.77,2.6,3.12),q.rotation.y=0;const B=new k(new Te(.025,.6,.48),p);B.position.set(0,0,-.24);const ae=new k(new Te(.02,.09,.014),y);ae.position.set(.02,-.18,-.42),q.add(B,ae),t.add(q),w(.025,.6,.48,2.77,2.6,2.34,p),w(.014,.09,.02,2.79,2.42,2.52,y),w(.02,.02,.96,2.21,2.11,2.9,h),w(.025,.6,.44,4.4,2.6,3.05,p);const ne=new k(new Te(.025,.6,.44),p);ne.position.set(4.24,2.6,2.38),ne.rotation.y=.75,t.add(ne),w(.1,.1,.025,2.64,1.48,3.94,E),w(.025,.09,.12,2.21,1.35,2.26,E);const ge=new Hn([new D(3.07,1.98,2.02),new D(3.46,1.88,2.04),new D(3.87,2.04,2.02)]);return t.add(new k(new ci(ge,18,.004,6,!1),y)),i.add(t),{group:t}}const Ys=new D;function ln(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ys.copy(e),Ys[n]=0,Ys.normalize();const c=.5*o/(o+a),u=1-Ys.angleTo(i)/l;return Math.sign(Ys[t])===1?u*c:a/(o+a)+c+c*(1-u)}class R2 extends Te{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new D,M=.5/s;for(let m=0,h=0;m<u.length;m+=3,h+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*M,l.y-=Math.sign(l.y)*M,l.z-=Math.sign(l.z)*M,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*r,u[m+1]=c.y*Math.sign(a.y)+l.y*r,u[m+2]=c.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[h+0]=ln(g,l,"z","y",r,n),f[h+1]=1-ln(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[h+0]=1-ln(g,l,"z","y",r,n),f[h+1]=1-ln(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[h+0]=1-ln(g,l,"x","z",r,e),f[h+1]=ln(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[h+0]=1-ln(g,l,"x","z",r,e),f[h+1]=1-ln(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[h+0]=1-ln(g,l,"x","y",r,e),f[h+1]=1-ln(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[h+0]=ln(g,l,"x","y",r,e),f[h+1]=1-ln(g,l,"y","x",r,t);break}}}const Cu=new V({color:16447989,roughness:.22}),fo=new Sn({color:16250610,roughness:.18,clearcoat:.45,clearcoatRoughness:.12}),po=new V({color:13949146,roughness:.18,metalness:.88}),vh=new V({color:3421747,roughness:.35,metalness:.6}),xh=new V({color:16776437,emissive:16774111,emissiveIntensity:2.1,roughness:.25}),_h=new V({color:11450552,roughness:.09,metalness:1,envMapIntensity:1.65}),P2=new V({color:8546125,roughness:.48});function ct(i,e,t,n,s,r,o,a,l){const c=new k(new R2(i,e,t,3,n),s);return c.position.set(r,o,a),c.castShadow=!0,c.receiveShadow=!0,l.add(c),c}function hi(i,e,t,n,s,r,o){const a=new k(new Oe(i,i,e,32),t);return a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,o.add(a),a}function Ru(i,e,t,n){const s=new Ve;s.position.set(i,e,t),s.rotation.y=n;const r=[[.04,.01],[.135,.015],[.142,.08],[.115,.14],[.12,.22],[.17,.29],[.195,.355],[.185,.397],[.16,.402]],o=new k(new To(r.map(a=>new me(...a)),40),fo);return o.scale.set(.94,1,1.18),o.position.z=.03,o.castShadow=!0,o.receiveShadow=!0,s.add(o),ct(.345,.035,.465,.017,fo,0,.412,.035,s),ct(.325,.033,.44,.016,Cu,0,.441,.045,s),ct(.35,.38,.16,.047,fo,0,.635,-.18,s),ct(.12,.012,.045,.005,po,0,.831,-.18,s),s}function Pu(i,e,t,n,s=.4){const r=new Ve;r.position.set(i,e,t),r.rotation.y=n;const o=[[.035,0],[.105,.025],[.161,.065],[.185,.115],[.189,.135],[.177,.14],[.168,.12],[.14,.073],[.08,.027],[.018,.015]],a=new k(new To(o.map(c=>new me(...c)),40),fo);a.scale.set(s/.38,1,.87),a.castShadow=!0,a.receiveShadow=!0,r.add(a),ct(s*.67,.43,.29,.021,P2,0,-.2,-.015,r),hi(.014,.12,po,0,.19,-.109,r);const l=hi(.012,.105,po,0,.24,-.065,r);return l.rotation.x=Math.PI/2,hi(.025,.009,po,0,.024,.02,r),r}function I2(i){const e=new Ve;e.name="Renovated lighting & details";const t=[[-.65,2.965,-.85,.25],[-.65,2.965,1.22,.25],[2.85,2.965,.38,.23],[3.67,2.94,2.83,.2],[.32,2.845,-2.95,.15],[2.01,2.715,-1.7,.13],[2.73,2.88,-3.79,.22],[-2.15,2.88,-3.76,.22],[.31,2.67,-4.45,.125],[3.82,2.65,-1.62,.115]];for(const[u,d,f,p]of t)hi(p+.018,.024,Cu,u,d,f,e),hi(p,.014,xh,u,d-.018,f,e);ct(1.88,.019,.022,.007,xh,3.85,1.462,3.71,e);let n=ct(.42,.55,.022,.017,vh,.926,1.45,-3.95,e);n.rotation.y=-Math.PI/2,n=ct(.389,.519,.012,.012,_h,.91,1.45,-3.95,e),n.rotation.y=-Math.PI/2,n=ct(.43,.53,.022,.017,vh,3.14,1.47,-1.139,e),n=ct(.4,.5,.012,.01,_h,3.14,1.47,-1.155,e);const s=new V({color:10128247,roughness:.95});ct(.64,.015,.37,.014,s,-2.22,.014,1.57,e);const r=new V({color:13814202,roughness:.69}),o=new V({color:5796427,roughness:.54,side:At}),a=new Ve;a.position.set(3.93,0,-.79);const l=new k(new Oe(.13,.1,.27,32),r);l.position.y=.136,a.add(l);const c=new k(new Oe(.115,.115,.012,24),new V({color:5785145,roughness:1}));c.position.y=.266,a.add(c);for(let u=0;u<10;u++){const d=u*2.39,f=.15+.02*(u%3),p=.36+.08*(u%4),g=new k(new Oe(.006,.007,p,10),o);g.position.set(Math.cos(d)*f*.5,.26+p*.42,Math.sin(d)*f*.5),g.rotation.z=Math.cos(d)*.42,g.rotation.x=Math.sin(d)*.42,a.add(g);const M=new k(new ki(1,14,8),o);M.scale.set(.074,.12,.015),M.position.set(Math.cos(d)*f,.27+p,Math.sin(d)*f),M.rotation.set(.6*Math.sin(d),d,Math.cos(d)*.75),a.add(M)}return e.add(a),i.add(e),e}function D2(i,e=[]){const t=new Ve;t.name="Optional visual staging";const n=new V({color:13024170,roughness:.94}),s=new V({color:15130065,roughness:.88}),r=new V({color:7831398,roughness:.86}),o=new V({color:15855333,roughness:.92}),a=new V({color:10787982,roughness:.99}),l=new V({color:10057298,roughness:.45}),c=new V({color:3158574,roughness:.4,metalness:.3}),u=(m,h,y,S)=>{e.push({minX:m,maxX:h,minZ:y,maxZ:S,enabled:!0,staging:!0})},d=new Ve;d.position.set(-.58,0,1.89),ct(1.85,.3,.75,.09,n,0,.26,0,d),ct(1.85,.51,.19,.07,n,0,.67,.29,d);for(const m of[-.47,.47]){ct(.85,.15,.58,.065,s,m,.47,-.035,d);const h=ct(.83,.33,.15,.065,s,m,.72,.19,d);h.rotation.x=-.13}for(const m of[-.86,.86])ct(.16,.35,.68,.05,n,m,.53,-.01,d);for(const m of[-.655,.655])for(const h of[-.23,.23])ct(.06,.15,.06,.014,c,m,.075,h,d);const f=ct(.32,.32,.12,.065,r,-.62,.68,.05,d);f.rotation.z=.21;const p=ct(.32,.32,.12,.065,a,.6,.67,.06,d);p.rotation.z=-.25,t.add(d),u(-1.51,.35,1.51,2.28),ct(1.52,.012,1.11,.008,a,-.4,.009,.64,t),hi(.29,.045,l,-.45,.4,.55,t),hi(.04,.33,c,-.45,.2,.55,t),hi(.19,.025,c,-.45,.018,.55,t),u(-.74,-.16,.26,.84);const g=new Ve;g.position.set(3.52,0,.35),ct(.87,.05,.67,.04,l,0,.75,0,g);for(const m of[-.34,.34])for(const h of[-.24,.24])ct(.045,.7,.045,.009,c,m,.35,h,g);t.add(g),u(3.08,3.96,.01,.69);for(const m of[-.25,.94]){const h=new Ve;h.position.set(3.52,0,m);const y=m<.3?-1:1;ct(.4,.07,.4,.035,n,0,.45,0,h),ct(.42,.35,.05,.035,l,0,.72,y*.18,h);for(const S of[-.15,.15])for(const v of[-.14,.14])ct(.033,.42,.033,.008,c,S,.21,v,h);t.add(h),u(3.32,3.72,m-.2,m+.2)}function M(m,h,y,S,v){const b=new Ve;b.position.set(m,0,h),b.rotation.y=y,ct(S,.3,v,.07,l,0,.26,0,b),ct(S-.04,.21,v-.06,.07,o,0,.52,0,b),ct(S,.5,.11,.055,n,0,.65,-v*.5+.035,b),ct(S-.07,.07,v*.57,.03,a,0,.67,v*.18,b);for(const R of[-S*.23,S*.23]){const E=ct(S*.4,.115,.37,.055,o,R,.67,-v*.27,b);E.rotation.y=R*.07}t.add(b)}return M(2.19,-4.3,0,1.35,1.94),u(1.51,2.87,-5.27,-3.33),M(-2.55,-4.07,Math.PI/2,1.05,1.77),u(-3.44,-1.66,-4.6,-3.54),i.add(t),t}function L2(i,e){const t=new Ve,n=Kn(2,2),s=new V({map:jn("plain"),bumpMap:n,bumpScale:.0015,roughness:.9}),r=new V({map:qs("#dbd7ce",4,4),bumpMap:Ut(4,4,2),bumpScale:.008,roughness:.2,envMapIntensity:1}),o=new V({map:qs("#dbd7ce",6,4),bumpMap:Ut(6,4,2),bumpScale:.008,roughness:.2,envMapIntensity:1}),a=new V({map:qs("#737b73",4,3),bumpMap:Ut(4,3,2),bumpScale:.008,roughness:.18,envMapIntensity:1.05}),l=new V({map:qs("#737b73",6,3),bumpMap:Ut(6,3,2),bumpScale:.008,roughness:.18,envMapIntensity:1.05}),c=new V({map:qs("#8d8d83",4,5),bumpMap:Ut(4,5,2),bumpScale:.008,roughness:.42,envMapIntensity:.65}),u=new V({map:Tu(),bumpMap:n,bumpScale:.007,roughness:.94}),d=new V({color:16119280,roughness:.24,envMapIntensity:.9}),f=new V({color:10791597,roughness:.2,metalness:.88,envMapIntensity:1.25}),p=new V({color:2105118,roughness:.55,metalness:.65}),g=new V({map:Xt("#8a735b",!0),roughness:.78}),M=new Sn({color:14476520,emissive:5661030,emissiveIntensity:.55,roughness:.35,transparent:!0,opacity:.76});function m(_,x,A,N,O,H,Y,{cast:z=!0,receive:F=!0,collide:L=!1}={}){const G=new k(new Te(_,x,A),Y);return G.position.set(N,O,H),G.castShadow=z,G.receiveShadow=F,t.add(G),L&&e(N-_/2,N+_/2,H-A/2,H+A/2),G}m(1.27,.08,1.13,.315,-.04,-4.215,c,{cast:!1}),m(1.27,.11,.97,.315,.055,-5.265,c,{cast:!1}),m(1.3,.08,2.12,.315,2.74,-4.7,u,{cast:!1}),m(.14,.72,2.1,-.39,.36,-4.7,l,{collide:!0}),m(.14,1.33,2.1,-.39,1.385,-4.7,o),m(.14,.65,2.1,-.39,2.375,-4.7,s),m(.14,.72,2.1,1.02,.36,-4.7,l,{collide:!0}),m(.14,1.33,2.1,1.02,1.385,-4.7,o),m(.14,.65,2.1,1.02,2.375,-4.7,s),m(1.27,.72,.14,.315,.36,-5.82,a,{collide:!0}),m(1.27,.93,.14,.315,1.185,-5.82,r),m(.5,.53,.14,.7,1.915,-5.82,r),m(.1,.53,.14,-.27,1.915,-5.82,r),m(1.27,.52,.14,.315,2.44,-5.82,s),m(.67,.04,.12,.115,1.67,-5.78,g),m(.67,.04,.12,.115,2.16,-5.78,g),m(.04,.53,.12,-.2,1.915,-5.78,g),m(.04,.53,.12,.43,1.915,-5.78,g),m(.62,.46,.02,.115,1.915,-5.82,M,{cast:!1});for(let _=-.1;_<=.34;_+=.14)m(.012,.46,.012,_,1.915,-5.75,p);m(.6,.012,.012,.115,1.91,-5.75,p);const h=new k(new _t(.11,.007,6,14,Math.PI),p);h.position.set(.115,1.92,-5.75),t.add(h);const y=new k(new _t(.22,.007,6,16,Math.PI),p);y.position.set(.115,1.92,-5.75),t.add(y);const S=new k(new Oe(.02,.02,.03,10),f);S.rotation.x=Math.PI/2,S.position.set(.26,1.43,-5.73),t.add(S);const v=new k(new Oe(.014,.014,.11,8),f);v.position.set(.04,1,-5.72),t.add(v);const b=new Hn([new D(.04,.94,-5.72),new D(-.08,.56,-5.71),new D(.06,.42,-5.7),new D(.14,.58,-5.71),new D(.02,.65,-5.72)]);t.add(new k(new ci(b,24,.007,6,!1),d)),t.add(Ru(.68,.11,-5.35,-Math.PI/2)),e(.36,.95,-5.65,-5.05);for(const _ of[-5.22,-5.04])m(.16,.025,.025,.87,2.34,_,p);const R=new k(new Oe(.01,.01,.22,8),f);R.rotation.z=Math.PI/2+.32,R.position.set(.84,1.98,-4.65);const E=new k(new Oe(.045,.02,.05,14),f);E.rotation.z=.55,E.position.set(.73,1.92,-4.65),t.add(R,E);for(const _ of[-4.68,-4.48]){const x=new k(new Oe(.028,.032,.06,12),f);x.rotation.z=Math.PI/2,x.position.set(.91,1.06,_),t.add(x);const A=new k(new Oe(.012,.012,.11,8),f);A.rotation.z=Math.PI/2,A.position.set(.89,.66,_),t.add(A)}m(.06,.11,.16,.92,1.04,-4.18,d),t.add(Pu(.75,.74,-3.95,-Math.PI/2,.4)),e(.54,.95,-4.18,-3.72),m(.08,.02,.42,-.28,1.56,-4.25,f);for(const _ of[-4.4,-4.1])m(.08,.04,.02,-.28,1.53,_,f);const w=new k(new Oe(.06,.06,.008,16),p);return w.position.set(.55,.004,-4.35),t.add(w),i.add(t),{group:t}}function U2(i,e){const t=new Ve,n=Kn(2,2),s=new V({map:jn("plain"),bumpMap:n,bumpScale:.0015,roughness:.9,envMapIntensity:.28}),r=new V({map:bu(),bumpMap:n,bumpScale:.0015,roughness:.9,envMapIntensity:.28}),o=new V({color:16052455,bumpMap:n,bumpScale:.004,roughness:.92,envMapIntensity:.22}),a=new V({map:qn("main",4,4),bumpMap:Ut(4,4,1),bumpScale:.004,roughness:.28,envMapIntensity:.56}),l=new V({map:Io(),roughness:.36,envMapIntensity:.72}),c=new V({map:Au(),roughness:.44,envMapIntensity:.68}),u=new V({map:Xt("#331c13",!1),roughness:.68}),d=new V({map:Xt("#92775b",!1),roughness:.8}),f=new V({color:15986921,roughness:.32}),p=new V({color:15987177,roughness:.35,metalness:.25}),g=new V({color:1973532,roughness:.55,metalness:.68}),M=new V({color:10133667,roughness:.35,metalness:.75}),m=new V({color:13222838,roughness:.65}),h=new V({map:Eu(),transparent:!0,depthWrite:!1,roughness:.95}),y=new V({map:S2(),roughness:.85,side:At}),S=new Sn({color:14476520,emissive:6056048,emissiveIntensity:.55,roughness:.35,transparent:!0,opacity:.75});function v(Q,xe,ie,re,P,Se,ee,{cast:_e=!0,receive:le=!0,collide:we=!1}={}){const Me=new k(new Te(Q,xe,ie),ee);return Me.position.set(re,P,Se),Me.castShadow=_e,Me.receiveShadow=le,t.add(Me),we&&e(re-Q/2,re+Q/2,Se-ie/2,Se+ie/2),Me}v(3.33,.08,3.14,2.785,-.04,-3.83,a,{cast:!1}),v(3.35,.1,3.16,2.785,2.95,-3.83,o,{cast:!1}),v(3.33,2.9,.16,2.785,1.45,-5.48,s,{collide:!0}),v(3.33,.11,.02,2.785,.055,-5.39,l,{cast:!1}),v(1.78,2.9,.08,2.01,1.45,-2.22,s,{collide:!0}),v(.87,2.9,.08,4.015,1.45,-2.22,s,{collide:!0}),v(.68,.86,.08,3.24,2.47,-2.22,s),v(1.78,.11,.02,2.01,.055,-2.25,l,{cast:!1}),v(.87,.11,.02,4.015,.055,-2.25,l,{cast:!1}),v(.1,2.9,2.05,1.09,1.45,-4.375,s,{collide:!0}),v(.02,.11,2.05,1.15,.055,-4.375,l,{cast:!1}),v(.02,.11,.25,1.15,.055,-2.385,l,{cast:!1});const b=new Wn;b.moveTo(-5.4,0),b.lineTo(-2.26,0),b.lineTo(-2.26,2.9),b.lineTo(-5.4,2.9),b.closePath();const R=new hr;R.moveTo(-4.62,.74),R.lineTo(-4.62,2.02),R.lineTo(-2.68,2.02),R.lineTo(-2.68,.74),R.closePath(),b.holes.push(R);const E=new Cn(b,{depth:.18,bevelEnabled:!1}),w=E.attributes.position,_=E.attributes.uv;for(let Q=0;Q<w.count;Q++)_.setXY(Q,(w.getX(Q)+5.4)/3.14,w.getY(Q)/2.9);const x=new k(E,r);x.rotation.y=-Math.PI/2,x.position.set(4.63,0,0),x.castShadow=!0,x.receiveShadow=!0,t.add(x),e(4.45,4.63,-5.4,-2.26),v(.02,.11,3.14,4.44,.055,-3.83,l,{cast:!1}),v(.1,.05,1.98,4.48,.76,-3.65,m),v(.1,.05,1.98,4.48,2,-3.65,m);for(const Q of[-4.6,-3.97,-3.33,-2.7])v(.1,1.28,.05,4.48,1.38,Q,m);for(const Q of[-4.285,-3.65,-3.015])v(.06,.04,.56,4.5,.81,Q,f),v(.06,.04,.56,4.5,1.95,Q,f),v(.06,1.18,.035,4.5,1.38,Q-.27,f),v(.06,1.18,.035,4.5,1.38,Q+.27,f);v(.02,1.22,1.9,4.52,1.38,-3.65,S,{cast:!1});for(let Q=-4.5;Q<=-2.8;Q+=.16)Math.abs(Q+3.97)<.05||Math.abs(Q+3.33)<.05||v(.014,1.22,.014,4.46,1.38,Q,p);for(let Q=.92;Q<=1.84;Q+=.22)v(.014,.014,1.9,4.46,Q,-3.65,p);for(const Q of[-4.285,-3.65,-3.015]){const xe=new k(new _t(.2,.008,6,14,Math.PI),p);xe.rotation.y=Math.PI/2,xe.position.set(4.46,1.72,Q),t.add(xe)}const A=new k(new Oe(.01,.01,2.08,8),g);A.rotation.x=Math.PI/2,A.position.set(4.36,2.05,-3.65),t.add(A);function N(Q,xe,ie,re,P,Se){const ee=new bt(re,P,10,8),_e=ee.attributes.position;for(let we=0;we<_e.count;we++)_e.setZ(we,Math.sin(_e.getX(we)*28)*.022);ee.computeVertexNormals();const le=new k(ee,y);le.rotation.y=Se,le.position.set(Q,xe,ie),le.castShadow=!0,t.add(le)}N(4.35,1.36,-4.54,.34,1.4,-Math.PI/2),N(4.35,1.36,-2.74,.34,1.4,-Math.PI/2),v(.04,.04,1.18,4.42,2.38,-3.65,m),v(.1,.08,.025,4.43,.56,-5.02,m),v(.025,.08,.12,4.43,.42,-2.42,m);const O=new k(new Te(.01,.06,.06),new V({color:10692138,roughness:.7}));O.rotation.x=Math.PI/4,O.position.set(4.44,1.54,-5.02),t.add(O),v(1.02,1.94,.06,1.69,1.08,-5.38,u),v(.47,1.88,.025,1.44,1.07,-5.35,c),v(.47,1.88,.025,1.94,1.07,-5.35,c),v(.015,.1,.02,1.64,1.05,-5.33,g),v(.015,.1,.02,1.74,1.05,-5.33,g),v(1.02,.72,.06,1.69,2.5,-5.38,u),v(.47,.66,.025,1.44,2.5,-5.35,c),v(.47,.66,.025,1.94,2.5,-5.35,c),v(.015,.08,.02,1.64,2.34,-5.33,g),v(.015,.08,.02,1.74,2.34,-5.33,g),v(.1,.1,.025,2.38,1.18,-5.39,m),v(.76,2.04,.05,2.94,1.02,-5.38,u),v(.68,2,.04,2.94,1,-5.36,d),v(.14,.02,.02,3.16,.96,-5.33,g);const H=new k(new Te(.045,.055,.02),new V({color:10133667,metalness:.75,roughness:.35}));H.position.set(3.16,.9,-5.32),t.add(H),v(.56,1.38,.04,3.62,1.34,-5.38,u),v(.5,1.32,.02,3.62,1.34,-5.39,S,{cast:!1});for(let Q=3.44;Q<=3.8;Q+=.12)v(.012,1.32,.012,Q,1.34,-5.36,g);for(let Q=.85;Q<=1.85;Q+=.25)v(.5,.012,.012,3.62,Q,-5.36,g);const Y=new k(new _t(.18,.008,6,14,Math.PI),g);Y.position.set(3.62,1.72,-5.36),t.add(Y),v(.56,.32,.06,3.62,.54,-5.36,new V({color:7038040,roughness:.9})),N(3.84,1.34,-5.32,.28,1.36,0),v(1.56,.15,.12,3.24,2.11,-5.34,u);const z=new k(new Oe(.045,.045,.16,12),m);z.position.set(2.88,2.48,-5.36),t.add(z),v(.04,2.06,.1,2.9,1.03,-2.24,u),v(.04,2.06,.1,3.58,1.03,-2.24,u),v(.72,.04,.1,3.24,2.06,-2.24,u);const F=new Ve;F.position.set(2.92,0,-2.22);const L=new k(new Te(.64,2.01,.04),d);L.position.set(.32,1.005,0),L.castShadow=!0,F.add(L);const G=new k(new Te(.14,.02,.02),g);G.position.set(.52,.96,-.028);const J=new k(new Te(.045,.055,.02),new V({color:10133667,metalness:.75,roughness:.35}));J.position.set(.52,.9,-.036);const $=new k(new Te(.024,.12,.028),g);$.position.set(.56,1.12,-.032);const de=new k(new Te(.14,.02,.02),M);de.position.set(.52,.96,.028);const ve=new k(new Te(.024,.12,.028),M);ve.position.set(.56,1.12,.032),F.add(G,J,$,de,ve),t.add(F);const q={minX:2.88,maxX:3.6,minZ:-2.28,maxZ:-2.16,enabled:!0},B=new k(new Te(.08,.1,.03),new V({color:13187958,roughness:.8}));B.position.set(2.89,1.98,-2.31),B.rotation.z=-.25;const ae=new k(new Oe(.045,.045,.16,12),m);ae.position.set(3.22,2.46,-2.3),t.add(ae);const ne=new k(new bt(.32,.28),h);ne.position.set(2.44,1.18,-2.265),ne.rotation.y=Math.PI,v(.16,.09,.025,2.44,1.18,-2.28,m);const ge=new k(new _t(.1,.012,6,18),g);ge.scale.set(.48,1.5,1),ge.position.set(2.04,1.58,-2.29),v(1.02,.72,.06,1.69,2.5,-2.27,u),v(.47,.66,.025,1.44,2.5,-2.3,c),v(.47,.66,.025,1.94,2.5,-2.3,c),v(.015,.08,.02,1.64,2.42,-2.32,g),v(.015,.08,.02,1.74,2.42,-2.32,g);const ue=new V({color:3879464,roughness:.95});for(let Q=0;Q<36;Q++){const xe=new k(new bo(.012,0),ue);xe.scale.set(1.3,.35,1),xe.position.set(1.4+Math.random()*2.8,.005,-5.1+Math.random()*2.6)}return i.add(t),{group:t,attachedDoorPivot:F,attachedDoorCollider:q}}function N2(i,e){const t=new Ve,n=Kn(2,2),s=new V({map:jn("plain"),bumpMap:n,bumpScale:.0015,roughness:.9,envMapIntensity:.28}),r=new V({map:y2(),bumpMap:n,bumpScale:.0015,roughness:.92,envMapIntensity:.28}),o=new V({color:3872545,roughness:.72,envMapIntensity:.35}),a=new V({color:16052455,bumpMap:n,bumpScale:.004,roughness:.92,envMapIntensity:.22}),l=new V({map:qn("main",4,4),bumpMap:Ut(4,4,1),bumpScale:.004,roughness:.28,envMapIntensity:.55}),c=new V({map:Io(),roughness:.36,envMapIntensity:.72}),u=new V({map:Au(),roughness:.44,envMapIntensity:.68}),d=new V({map:Xt("#331c13",!1),roughness:.7}),f=new V({map:Xt("#92775b",!1),roughness:.82}),p=new V({color:15987177,roughness:.35,metalness:.25}),g=new V({color:1973532,roughness:.55,metalness:.68}),M=new V({color:13222838,roughness:.65}),m=new Sn({color:14476520,emissive:6056048,emissiveIntensity:.52,roughness:.42,transparent:!0,opacity:.76});function h(F,L,G,J,$,de,ve,{cast:q=!0,receive:B=!0,collide:ae=!1}={}){const ne=new k(new Te(F,L,G),ve);return ne.position.set(J,$,de),ne.castShadow=q,ne.receiveShadow=B,t.add(ne),ae&&e(J-F/2,J+F/2,de-G/2,de+G/2),ne}h(3.14,.08,2.9,-2.03,-.04,-3.75,l,{cast:!1}),h(3.16,.1,2.92,-2.03,2.95,-3.75,a,{cast:!1}),h(3.14,2.9,.08,-2.03,1.45,-2.26,s,{collide:!0}),h(3.14,.11,.02,-2.03,.055,-2.29,c,{cast:!1}),h(1.02,1.94,.06,-2.97,1.08,-2.3,d),h(.47,1.88,.025,-3.22,1.07,-2.33,u),h(.47,1.88,.025,-2.72,1.07,-2.33,u),h(.015,.1,.02,-3.02,1.05,-2.35,g),h(.015,.1,.02,-2.92,1.05,-2.35,g),h(1.02,.72,.06,-2.97,2.5,-2.3,d),h(.47,.66,.025,-3.22,2.5,-2.33,u),h(.47,.66,.025,-2.72,2.5,-2.33,u),h(.015,.08,.02,-3.02,2.34,-2.35,g),h(.015,.08,.02,-2.92,2.34,-2.35,g),h(.1,2.9,1.85,-.44,1.45,-4.275,s,{collide:!0}),h(.02,.11,1.85,-.5,.055,-4.275,c,{cast:!1}),h(.02,.11,.25,-.5,.055,-2.42,c,{cast:!1}),h(.16,2.9,2.9,-3.68,1.45,-3.75,r,{collide:!0}),h(.02,.11,2.9,-3.59,.055,-3.75,c,{cast:!1}),h(.08,.24,2.9,-3.56,2.78,-3.75,o);const y=new k(new Oe(.016,.016,1.15,10),M);y.rotation.x=Math.PI/2+.24,y.position.set(-3.57,2.18,-3.65),y.castShadow=!0,h(.025,.08,.12,-3.58,.72,-4.62,M);const S=new Wn;S.moveTo(-3.6,0),S.lineTo(-.46,0),S.lineTo(-.46,2.9),S.lineTo(-3.6,2.9),S.closePath();const v=new hr;v.moveTo(-3.32,.78),v.lineTo(-3.32,2.02),v.lineTo(-1.82,2.02),v.lineTo(-1.82,.78),v.closePath(),S.holes.push(v);const b=new Cn(S,{depth:.18,bevelEnabled:!1}),R=new k(b,s);R.position.set(0,0,-5.38),R.castShadow=!0,R.receiveShadow=!0,t.add(R),e(-3.6,-.46,-5.38,-5.2),h(3.14,.11,.02,-2.03,.055,-5.19,c,{cast:!1}),h(1.54,.05,.1,-2.57,.8,-5.24,M),h(1.54,.05,.1,-2.57,2,-5.24,M);for(const F of[-3.3,-2.81,-2.33,-1.84])h(.05,1.24,.1,F,1.4,-5.24,M);h(1.46,1.18,.02,-2.57,1.4,-5.28,m,{cast:!1});for(let F=-3.2;F<=-1.94;F+=.13)Math.abs(F+2.81)<.04||Math.abs(F+2.33)<.04||h(.014,1.18,.014,F,1.4,-5.22,p);for(let F=.96;F<=1.82;F+=.22)h(1.46,.014,.014,-2.57,F,-5.22,p);for(const F of[-3.055,-2.57,-2.085]){const L=new k(new _t(.16,.008,6,14,Math.PI),p);L.position.set(F,1.72,-5.22),t.add(L)}h(1.74,.14,.12,-2.57,2.11,-5.16,d),h(.09,.14,.01,-3.04,1.46,-5.25,g),h(.14,.09,.06,-3.14,.87,-5.22,d),h(.09,.09,.025,-1.72,1.24,-5.19,M),h(.74,2.04,.05,-1.27,1.02,-5.19,d),h(.66,2,.04,-1.27,1,-5.18,f),h(.14,.02,.02,-1.5,.96,-5.15,g);const E=new Ve;E.position.set(-.68,0,-4.96),E.rotation.x=.24,E.rotation.y=-.22;const w=new k(new Te(.56,1.18,.03),g);w.position.set(0,.59,0);const _=new k(new Te(.46,1.06,.035),new V({color:3881012,roughness:.88}));_.position.set(0,.59,0),E.add(w,_);const x=new Ve;x.position.set(-2.05,2.9,-3.75);const A=new k(new Oe(.014,.014,.3,8),g);A.position.y=-.15;const N=new k(new Oe(.1,.09,.07,16),g);N.position.y=-.32,x.add(A,N);for(let F=0;F<3;F++){const L=new Ve;L.position.y=-.32,L.rotation.y=F*Math.PI*2/3+.5;const G=new k(new Te(.48,.01,.11),g);G.position.x=.31,L.add(G),x.add(L)}t.add(x);const O=new Ve;O.position.set(-.46,0,-2.54),O.rotation.y=1.46;const H=new k(new Te(.045,2.02,.78),f);H.position.set(0,1.01,-.39),H.castShadow=!0,O.add(H);const Y=new k(new Te(.03,.14,.025),g);Y.position.set(.035,1.04,-.68);const z=new k(new Te(.025,.022,.16),g);return z.position.set(.032,.92,-.64),O.add(Y,z),t.add(O),i.add(t),{group:t}}function F2(i,e){const t=new Ve,n=Kn(2,2),s=new V({map:bu(),bumpMap:n,bumpScale:.0015,roughness:.92}),r=new V({map:gh(5,4),bumpMap:Ut(5,4,2),bumpScale:.008,roughness:.2,envMapIntensity:1}),o=new V({map:gh(3,4),bumpMap:Ut(3,4,2),bumpScale:.008,roughness:.2,envMapIntensity:1}),a=new V({map:Ma(5,2),bumpMap:Ut(5,2,2),bumpScale:.008,roughness:.22,envMapIntensity:1}),l=new V({map:Ma(3,2),bumpMap:Ut(3,2,2),bumpScale:.008,roughness:.22,envMapIntensity:1}),c=new V({map:Ma(4,3),bumpMap:Ut(4,3,2),bumpScale:.008,roughness:.4,envMapIntensity:.65}),u=new V({map:Tu(),bumpMap:n,bumpScale:.007,roughness:.94}),d=new V({color:16119280,roughness:.24,envMapIntensity:.9}),f=new V({color:15921385,roughness:.34,envMapIntensity:.75}),p=new V({color:10791597,roughness:.2,metalness:.88,envMapIntensity:1.25}),g=new V({color:1973532,roughness:.55,metalness:.68}),M=new V({color:12562578,roughness:.65}),m=new V({color:13222838,roughness:.65});function h(Y,z,F,L,G,J,$,{cast:de=!0,receive:ve=!0,collide:q=!1}={}){const B=new k(new Te(Y,z,F),$);return B.position.set(L,G,J),B.castShadow=de,B.receiveShadow=ve,t.add(B),q&&e(L-Y/2,L+Y/2,J-F/2,J+F/2),B}h(2,.08,1.16,3.855,-.04,-1.69,c,{cast:!1}),h(2.02,.08,1.18,3.855,2.79,-1.69,u,{cast:!1}),h(2,.72,.06,3.855,.36,-1.11,a,{collide:!0}),h(2,1.33,.06,3.855,1.385,-1.11,r),h(2,.7,.06,3.855,2.4,-1.11,s),h(.04,.72,1.14,2.88,.36,-1.69,l,{collide:!0}),h(.04,1.33,1.14,2.88,1.385,-1.69,o),h(.04,.7,1.14,2.88,2.4,-1.69,s),h(.14,.72,1.14,4.92,.36,-1.69,l,{collide:!0}),h(.14,1.33,1.14,4.92,1.385,-1.69,o),h(.14,.7,1.14,4.92,2.4,-1.69,s),h(.24,.72,.32,4.3,.36,-1.28,l,{collide:!0}),h(.24,1.33,.32,4.3,1.385,-1.28,o),h(.24,.7,.32,4.3,2.4,-1.28,s);const y=new k(new Oe(.014,.014,.04,8),p);y.rotation.z=Math.PI/2,y.position.set(4.16,1.5,-1.25),t.add(y);const S=new k(new Oe(.055,.055,.008,16),g);S.position.set(4.24,.004,-1.56),t.add(S),t.add(Ru(4.64,0,-1.42,Math.PI)),e(4.42,4.85,-1.72,-1.12);const v=new Hn([new D(4.46,.7,-1.26),new D(4.44,.48,-1.36),new D(4.52,.35,-1.3)]);t.add(new k(new ci(v,16,.008,6,!1),M));const b=new Ve;b.position.set(3.96,2.38,-1.28);const R=new k(new Oe(.17,.17,.44,20),f);R.castShadow=!0;const E=new k(new Oe(.173,.173,.028,20),g);E.position.y=-.1;const w=new k(new Oe(.15,.1,.07,18),f);w.position.y=-.24,b.add(R,E,w),t.add(b);const _=new Hn([new D(3.92,2.12,-1.28),new D(3.98,1.94,-1.24),new D(4.1,2.08,-1.15)]),x=new Hn([new D(4,2.12,-1.28),new D(4.06,1.98,-1.22),new D(4.14,2.08,-1.15)]);new Hn([new D(3.95,2.12,-1.26),new D(3.9,1.8,-1.25),new D(3.98,1.84,-1.24),new D(3.94,2.06,-1.22)]),t.add(new k(new ci(_,16,.008,6,!1),M),new k(new ci(x,16,.008,6,!1),M),new Ve),h(.09,.09,.025,3.68,2.62,-1.14,m);const A=new k(new Oe(.01,.01,.2,8),p);A.rotation.x=Math.PI/2-.3,A.position.set(3.82,1.96,-1.23);const N=new k(new Te(.11,.018,.11),p);N.rotation.x=-.38,N.position.set(3.82,1.91,-1.32),t.add(A,N),h(.16,.11,.06,3.94,1.06,-1.15,d);for(const Y of[3.55,3.74]){const z=new k(new Oe(.028,.032,.06,12),p);z.rotation.x=Math.PI/2,z.position.set(Y,1.04,-1.16),t.add(z);const F=new k(new Oe(.012,.012,.1,8),p);F.rotation.x=Math.PI/2,F.position.set(Y,.64,-1.17),t.add(F)}const O=new k(new Oe(.035,.04,.04,12),d);O.rotation.x=Math.PI/2,O.position.set(3.3,1.94,-1.15);const H=new k(new ki(.032,12,12),new V({color:15131352,emissive:16770229,emissiveIntensity:.25,roughness:.2}));H.position.set(3.3,1.92,-1.19),t.add(O,H),t.add(Pu(3.14,.75,-1.3,Math.PI,.4)),e(2.9,3.36,-1.48,-1.12),h(.07,.02,.34,2.93,1.54,-1.44,g);for(const Y of[-1.56,-1.32])h(.07,.04,.02,2.93,1.51,Y,g);return i.add(t),{group:t}}function O2(i,e){const t=new Ve,n=new V({map:jn("plain"),roughness:.92}),s=new V({color:7763054,roughness:.94}),r=new V({map:qn("corridor",2,2),roughness:.85}),o=new V({color:1842463,roughness:.45,metalness:.72}),a=new V({color:12950074,roughness:.34,metalness:.78}),l=new V({map:Xt("#452719",!0),roughness:.72}),c=new V({color:13222838,roughness:.65}),u=new V({map:pr(),emissiveMap:pr(),emissive:new He(16768184),emissiveIntensity:.6,roughness:.35});function d(_,x,A,N,O,H,Y,{cast:z=!0,receive:F=!0,collide:L=!1,parent:G=t}={}){const J=new k(new Te(_,x,A),Y);return J.position.set(N,O,H),J.castShadow=z,J.receiveShadow=F,G.add(J),L&&e(N-_/2,N+_/2,H-A/2,H+A/2),J}d(2.1,.08,2.15,-3.65,-.04,3.475,r,{cast:!1}),d(2.1,.1,2.15,-3.65,2.98,3.475,s,{cast:!1}),d(.24,2.95,.22,-2.64,1.475,2.46,n,{collide:!0}),d(2.1,2.95,.16,-3.65,1.475,4.62,n,{collide:!0}),d(.06,2.05,.06,-3.95,1.025,4.53,l),d(.06,2.05,.06,-3.02,1.025,4.53,l),d(.98,.06,.06,-3.485,2.05,4.53,l),d(.88,2.02,.04,-3.485,1.01,4.54,l),d(.025,.14,.03,-3.14,1.04,4.51,a),d(.14,.02,.025,-3.16,.94,4.51,a);const f=new k(new Oe(.12,.12,.018,16),new V({color:7216932,roughness:.45}));f.rotation.x=Math.PI/2,f.scale.set(1.4,.85,1),f.position.set(-3.485,1.56,4.51),t.add(f),u.side=At;const p=new k(new Ts(.44,20,0,Math.PI),u);p.rotation.y=Math.PI,p.position.set(-3.485,2.07,4.522),t.add(p);const g=new k(new _t(.44,.03,8,20,Math.PI),l);g.position.set(-3.485,2.07,4.52),t.add(g),d(.08,.08,.025,-2.88,1.24,4.53,c),d(.16,1,1.1,-4.7,.5,2.1,n,{collide:!0}),d(.66,1,.9,-4.39,.5,1.98,n,{collide:!0});const M=d(.05,.05,1.15,-4.55,.96,2.25,o);M.rotation.x=.32;for(let _=1.6;_<=2.38;_+=.15)d(.018,1.84,.018,-4.08,1.92,_,o);for(let _=1.15;_<=2.75;_+=.22)d(.018,.018,.85,-4.08,_,1.975,o);d(.05,2.86,.06,-4.08,1.43,2.4,o),d(.05,2.86,.06,-2.76,1.43,2.4,o),d(1.36,.04,.05,-3.42,2.08,2.4,o),d(1.36,.04,.05,-3.42,2.84,2.4,o);for(let _=-3.92;_<=-2.9;_+=.16)d(.015,.74,.015,_,2.46,2.4,o);for(const _ of[2.34,2.6])d(1.3,.015,.015,-3.42,_,2.4,o);const m=new k(new Te(.24,.3,.012),new V({map:w2(),roughness:.55}));m.position.set(-3.16,2.38,2.42),m.rotation.z=-.06,m.castShadow=!0,t.add(m);const h=new Ve;h.position.set(-4.06,0,2.4);const y=1.28,S=7,v=y/S;for(let _=0;_<=S;_++)d(.022,2.05,.028,_*v,1.03,0,o,{parent:h});const b=Math.hypot(v,.44),R=Math.atan2(.44,v);for(let _=0;_<S;_++){const x=(_+.5)*v;for(let A=0;A<4;A++){const N=.3+A*.44,O=d(b,.012,.01,x,N,.012,o,{parent:h});O.rotation.z=R;const H=d(b,.012,.01,x,N,-.012,o,{parent:h});H.rotation.z=-R;const Y=d(.016,.016,.032,x,N,0,a,{parent:h,cast:!1});Y.rotation.z=0}}d(.015,.14,.03,y-.04,1.02,.03,o,{parent:h}),d(.045,.058,.022,y-.01,1.12,.032,a,{parent:h});const E=new k(new _t(.016,.004,6,12,Math.PI),a);E.position.set(y-.01,1.15,.032),h.add(E),t.add(h);const w={minX:-4.12,maxX:-2.74,minZ:2.34,maxZ:2.48,enabled:!0};return i.add(t),{group:t,gateSlidePivot:h,gateCollider:w}}function B2(i,e){const t=new Ve,n=Kn(3,2),s=new V({map:jn("plain"),bumpMap:n,bumpScale:.005,roughness:.92,envMapIntensity:.28}),r=new V({color:8815741,bumpMap:n,bumpScale:.006,roughness:.9,envMapIntensity:.3}),o=new V({color:13947078,bumpMap:n,bumpScale:.004,roughness:.92,envMapIntensity:.25}),a=new V({map:qn("corridor",12,2),bumpMap:Xl(12,2),bumpScale:.007,roughness:.42,envMapIntensity:.75}),l=new V({color:1776670,roughness:.38,metalness:.78,envMapIntensity:.95}),c=new V({map:Xt("#3f2316",!0),roughness:.72}),u=new V({map:pr(),emissiveMap:pr(),emissive:new He(16768184),emissiveIntensity:.55,roughness:.35}),d=new V({color:1973792,roughness:.6}),f=new V({color:13079084,roughness:.68}),p=new Sn({color:14476520,emissive:7108736,emissiveIntensity:.65,roughness:.35,transparent:!0,opacity:.78});function g(_,x,A,N,O,H,Y,{cast:z=!0,receive:F=!0,collide:L=!1}={}){const G=new k(new Te(_,x,A),Y);return G.position.set(N,O,H),G.castShadow=z,G.receiveShadow=F,t.add(G),L&&e(N-_/2,N+_/2,H-A/2,H+A/2),G}g(10.1,.08,1.7,-9.75,-.04,3.5,a,{cast:!1}),g(3.4,.14,1.8,-6.4,2.86,3.5,o,{cast:!1}),g(7.2,.12,1.85,-11.4,2.94,3.5,o,{cast:!1});for(const _ of[-7.85,-10.8,-13.6])g(.24,.36,4.4,_,2.84,3.5,r);g(3.4,.08,1.05,-6.7,-.04,2.15,a,{cast:!1}),g(3.4,.08,1.05,-6.7,-.04,4.88,a,{cast:!1});function M(_,x,A){const N=Math.abs(x-_),O=(_+x)/2;g(N,.04,.045,O,.98,A,l),g(N,.025,.03,O,.12,A,l),g(N,.018,.02,O,.56,A,l);let H=0;for(let Y=Math.min(_,x);Y<=Math.max(_,x);Y+=.18){if(g(.018,.96,.018,Y,.5,A,l),H%2===1&&Y+.18<=Math.max(_,x)){const z=new k(new _t(.16,.009,6,12,Math.PI),l);z.position.set(Y+.09,.72,A),t.add(z)}H++}}M(-7.4,-4.75,2.66),M(-7.4,-4.75,4.34),g(.32,1.02,.55,-7.45,.51,2.4,s,{collide:!0}),g(.32,1.02,.55,-7.45,.51,4.6,s,{collide:!0}),M(-10.8,-7.65,4.34),M(-10.8,-7.65,2.66),e(-14.6,-4.7,2.45,2.7),e(-14.6,-4.7,4.3,4.55),g(9.8,3,.18,-9.6,1.5,5.55,r),g(9.8,3,.18,-9.6,1.5,1.45,r),g(.95,2.05,.06,-6.3,1.025,5.44,c);const m=new k(new Ts(.42,18,0,Math.PI),u);m.position.set(-6.3,2.06,5.43),t.add(m),g(.45,.28,.03,-5.55,1.25,5.44,c),g(.18,.24,.02,-5.55,1.72,5.44,new V({color:10369838,roughness:.6})),g(.95,2.05,.06,-6.3,1.025,1.56,c);const h=new k(new Ts(.42,18,0,Math.PI),u);h.position.set(-6.3,2.06,1.57),t.add(h);const y=new k(new Oe(.18,.18,.02,16),new V({color:7216932,roughness:.5}));y.rotation.x=Math.PI/2,y.scale.set(1.4,.85,1),y.position.set(-7.1,1.42,1.58),t.add(y),g(.82,.85,.06,-9.6,1.55,5.44,p,{cast:!1});const S=new k(new Te(.42,.8,.03),o);S.position.set(-9.15,1.55,5.24),S.rotation.y=.75,t.add(S);for(const[_,x,A]of[[-6.25,4.05,.15],[-6.35,3.92,-.08]]){const N=new k(new Te(.24,.015,.095),new V({color:2112104,roughness:.75}));N.position.set(_,.01,x),N.rotation.y=A;const O=new k(new Te(.08,.02,.08),new V({color:11544616,roughness:.65}));O.position.set(_+.02,.022,x),O.rotation.y=A,t.add(N,O)}g(1.18,1.15,.38,-8.55,.575,4.1,d,{collide:!0}),g(.24,.34,.24,-7.75,.17,4.08,new V({color:8027778,roughness:.6}));const v=new Ve;v.position.set(-10.55,0,3.95);for(const[_,x]of[[0,0],[.42,-.14],[.42,.14]]){const A=new k(new Oe(.12,.12,.03,12),l);A.rotation.x=Math.PI/2,A.position.set(_,.12,x),v.add(A)}const b=new k(new Oe(.018,.018,.68,8),l);b.position.set(.12,.42,0),b.rotation.z=-.35,v.add(b),t.add(v);const R=new k(new Oe(.08,.09,.05,14),o);R.position.set(-10.8,2.63,3.45);const E=new k(new ki(.065,14,10),l);E.position.set(-10.8,2.59,3.45),t.add(R,E),g(.55,.92,.5,-13.55,.46,3.6,d,{collide:!0});const w=new k(new Oe(.17,.13,.3,14),new V({color:12067366,roughness:.45}));w.position.set(-13.55,1.07,3.6),t.add(w);for(let _=2.75;_<=4.25;_+=.36)g(.16,1.05,.2,-14.15,.525,_,r,{collide:!0});g(.16,.25,1.7,-14.15,.95,3.5,r),g(.2,3.2,4.8,-15.45,1.6,3.5,s,{collide:!0});for(const _ of[2.75,4.15]){g(.08,1.05,.95,-15.32,1.68,_,f),g(.02,.98,.88,-15.35,1.68,_,p,{cast:!1});for(let x=_-.34;x<=_+.34;x+=.17)g(.015,.98,.015,-15.3,1.68,x,l)}return i.add(t),{group:t}}function z2(i,e){const t=new Ve,n=Kn(2,2),s=new V({map:jn("plain"),bumpMap:n,bumpScale:.005,roughness:.9,envMapIntensity:.28}),r=new V({color:8025453,bumpMap:n,bumpScale:.007,roughness:.92,envMapIntensity:.25}),o=new V({map:b2(),roughness:.57,envMapIntensity:.42}),a=new V({color:8749175,bumpMap:n,bumpScale:.006,roughness:.76}),l=new V({color:1711134,roughness:.38,metalness:.78,envMapIntensity:.95}),c=new V({color:9408136,roughness:.75}),u=new V({color:13079084,roughness:.68}),d=new Sn({color:14476520,emissive:16770232,emissiveIntensity:.72,roughness:.35,transparent:!0,opacity:.8});function f(E,w,_,x,A,N,O,{cast:H=!0,receive:Y=!0,collide:z=!1,layer:F="upper"}={}){const L=new k(new Te(E,w,_),O);return L.position.set(x,A,N),L.castShadow=H,L.receiveShadow=Y,t.add(L),z&&e(x-E/2,x+E/2,N-_/2,N+_/2,F),L}f(3.52,3.9,.06,-.85,1.9,2.55,s,{collide:!0,layer:"upper"}),f(3.52,6.8,.14,-.85,.5,4.62,s,{collide:!0,layer:"all"}),f(.14,4.3,2.02,.97,-.75,3.55,r,{collide:!0,layer:"all"}),f(.14,1.4,2.02,.97,3.5,3.55,r),f(.14,1.35,.55,.97,2.3,2.82,r),f(.14,1.35,.72,.97,2.3,4.19,r),f(.06,.9,.74,.92,2.1,3.46,u),f(.02,.82,.68,.94,2.1,3.46,d,{cast:!1});const p=9,g=.24,M=.18;for(let E=0;E<p;E++){const w=-2.52+E*g,_=(E+1)*M;f(g+.02,_,.92,w+g/2,_/2,3.04,a),f(g+.04,.03,.94,w+g/2,_-.01,3.04,o)}e(-2.55,.9,2.54,3.52,"upper"),f(1.28,.16,1.98,.27,1.54,3.56,o),f(.025,.03,.96,-.34,2.56,3.06,l),f(.025,.03,.96,-.34,2.14,3.06,l);for(let E=2.64;E<=3.48;E+=.14)f(.016,.96,.016,-.34,2.1,E,l);for(const E of[2.85,3.27]){const w=new k(new _t(.14,.008,6,12,Math.PI),l);w.rotation.y=Math.PI/2,w.position.set(-.34,2.34,E),t.add(w)}const m=new k(new Te(2.65,.18,1.02),s);m.position.set(-1.35,2.95,4.04),m.rotation.z=-.56,m.castShadow=!0,t.add(m),f(3.55,.12,2.04,-.85,3.85,3.55,s,{cast:!1});const h=new V({map:qn("corridor",2,1),roughness:.72});f(1.5,.08,1.02,-1.85,-.04,4.05,h,{cast:!1});for(let E=0;E<8;E++){const w=-1.1+E*.24,_=-(E+1)*.18;f(.26,.18,1,w+.12,_+.09,4.05,o)}f(1.14,.14,1.98,.34,-1.51,3.55,o,{cast:!1}),f(.28,.2,.02,.89,-.58,2.85,s);const y=new k(new Oe(.04,.04,.03,12),r);y.rotation.z=Math.PI/2,y.position.set(.88,-.62,3.2),t.add(y);for(let E=0;E<8;E++){const w=-.22-(E+1)*.24,_=-1.44-(E+1)*.18,x=_- -2.88;f(.24,Math.max(.18,x),.92,w+.12,-2.88+Math.max(.18,x)/2,3.04,a),f(.26,.03,.94,w+.12,_-.01,3.04,o)}for(const E of[2.58,3.5]){f(.035,.96,.035,-2.1,-2.4,E,l),f(.035,.96,.035,-.22,-.96,E,l);const w=Math.hypot(1.88,1.44),_=f(w,.036,.04,-1.16,-1.68,E,l);_.rotation.z=Math.atan2(1.44,1.88);for(let x=1;x<=6;x++){const A=x/7;f(.016,.96,.016,-2.1+A*1.88,-2.88+A*1.44+.48,E,l)}}e(-2.12,.95,2.5,2.62,"ground"),e(-2.55,-.38,3.44,3.6,"all"),f(.04,2.8,.04,.88,1.6,2.66,c),f(.04,.04,1.15,.88,3.1,3.2,c),f(.04,1.6,.04,.88,.1,4.42,c),f(.04,.04,1.25,.88,.92,3.8,c),f(.035,1.02,.035,-2.52,.51,3.52,l),f(.035,1.02,.035,-1.2,.51,3.52,l),f(.035,1.02,.035,-.4,2.1,3.52,l);const S=Math.hypot(2.12,1.6),v=f(S,.038,.045,-1.46,1.82,3.52,l);v.rotation.z=Math.atan2(1.6,2.12);for(let E=1;E<=7;E++){const w=E/8,_=-2.52+w*2.12,x=w*1.44;f(.016,1,.016,_,x+.5,3.52,l)}f(1.36,.038,.045,-1.86,.96,3.52,l);for(let E=-2.35;E<=-1.35;E+=.25)f(.016,.96,.016,E,.48,3.52,l);const b=Math.hypot(1.8,1.31),R=f(b,.036,.04,-.3,.3,3.52,l);return R.rotation.z=-Math.atan2(1.31,1.8),i.add(t),{group:t}}const k2=new V({color:2434083,roughness:.93}),to=new V({color:3157805,roughness:.68,metalness:.14}),V2=new V({color:10197654,roughness:.43,metalness:.6}),G2=new V({color:2239024,roughness:.16,metalness:.35,envMapIntensity:.8,side:At}),H2=new V({color:8854304,roughness:.25}),W2=new V({color:14080985,roughness:.21,metalness:.3}),X2=new V({color:11447714,roughness:.76});function q2(){const i=new Wn;i.moveTo(-2.07,.32),i.quadraticCurveTo(-2.16,.48,-2.06,.83),i.quadraticCurveTo(-1.94,.96,-1.7,.96),i.lineTo(.95,.96),i.quadraticCurveTo(1.6,.93,2.03,.82),i.quadraticCurveTo(2.13,.7,2.1,.43),i.lineTo(1.98,.32),i.lineTo(1.7,.32),i.absarc(1.3,.32,.4,0,Math.PI,!1),i.lineTo(-.9,.32),i.absarc(-1.3,.32,.4,0,Math.PI,!1),i.closePath();const e=new Cn(i,{depth:1.68,steps:1,curveSegments:10,bevelEnabled:!0,bevelSegments:2,bevelSize:.042,bevelThickness:.042});return e.translate(0,0,-.84),e}function Y2(){const i=new Wn;i.moveTo(-1.76,.9),i.quadraticCurveTo(-1.66,1.31,-1.4,1.51),i.quadraticCurveTo(-1.02,1.57,.38,1.55),i.quadraticCurveTo(.61,1.52,.82,1.29),i.lineTo(1.09,.9),i.closePath();const e=new Cn(i,{depth:1.38,steps:1,curveSegments:6,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.075});return e.translate(0,0,-.69),e}const Z2=q2(),j2=Y2(),K2=new Oe(.329,.329,.226,20),J2=new Oe(.206,.206,.02,16),$2=new Oe(.08,.08,.025,12),Q2=new bt(4.1,1.88),ms=new Mr(new Uint8Array(2048*4),64,32);for(let i=0;i<ms.image.height;i++)for(let e=0;e<ms.image.width;e++){const t=((e+.5)/64-.5)*2,n=((i+.5)/32-.5)*2,s=Math.max(Math.abs(t),Math.abs(n)),r=(i*64+e)*4;ms.image.data[r+3]=Math.round(138*(1-Pn.smoothstep(s,.5,1)))}ms.magFilter=nn;ms.needsUpdate=!0;const ev=new _r({map:ms,transparent:!0,depthWrite:!1,toneMapped:!1});function Sa(i){const e=new Nt;return e.setAttribute("position",new st(i.flat(),3)),e.setIndex([0,1,2,0,2,3]),e.computeVertexNormals(),new k(e,G2)}const tv=[[[-1.57,1.04],[-1.41,1.4],[-.74,1.44],[-.74,1.04]],[[-.69,1.04],[-.69,1.44],[-.01,1.44],[.02,1.04]],[[.08,1.04],[.05,1.44],[.43,1.43],[.78,1.04]]];function nv(i){const e=new Ve,t=new Sn({color:i,metalness:.38,roughness:.39,clearcoat:.42,clearcoatRoughness:.26,envMapIntensity:.89});for(const r of[Z2,j2]){const o=new k(r,t);o.castShadow=!0,o.receiveShadow=!0,e.add(o)}const n=new k(Q2,ev);n.rotation.x=-Math.PI/2,n.position.y=.006,e.add(n);const s=new Mt;s.rotation.x=Math.PI/2;for(const[r,o,a]of[[K2,k2,.77],[J2,V2,.89],[$2,to,.906]]){const l=new hl(r,o,4);let c=0;for(const u of[-1.3,1.3])for(const d of[-a,a])s.position.set(u,.329,d),s.updateMatrix(),l.setMatrixAt(c++,s.matrix);l.computeBoundingSphere(),e.add(l)}for(const r of[-1,1]){const o=r*.767;for(const l of tv)e.add(Sa(l.map(([c,u])=>[c,u,o])));const a=new k(new ki(.13,10,7),to);a.scale.set(.9,.56,.78),a.position.set(.8,1.05,r*.85),e.add(a),Zs(e,[.045,.11,.25],[-2.145,.805,r*.65],H2),Zs(e,[.04,.09,.29],[2.115,.783,r*.61],W2)}return e.add(Sa([[1.115,.96,-.63],[.753,1.43,-.58],[.753,1.43,.58],[1.115,.96,.63]])),e.add(Sa([[-1.815,.99,-.61],[-1.574,1.41,-.58],[-1.574,1.41,.58],[-1.815,.99,.61]])),Zs(e,[.1,.15,1.7],[-2.065,.426,0],to),Zs(e,[.05,.15,.86],[2.13,.626,0],to),Zs(e,[.022,.095,.37],[-2.109,.647,0],X2),e}function Zs(i,e,t,n){const s=new k(new Te(...e),n);s.position.set(...t),i.add(s)}function iv(){const t=document.createElement("canvas");t.width=192,t.height=256;const n=t.getContext("2d");n.fillStyle="#b4ada1",n.fillRect(0,0,192,256),n.globalCompositeOperation="destination-out",n.beginPath();for(let r=0;r<13;r++)for(let o=0;o<9;o++){const a=12+o*21+(r%2?5:0),l=10+r*19,c=(r+o)%4;n.moveTo(a+7,l),n.ellipse(a,l,7,5.3+c*.55,c*.39,0,Math.PI*2)}n.fill();const s=new ou(t);return s.colorSpace=Kt,s}function zn(i,e=.85){return new V({color:i,roughness:e,envMapIntensity:.42})}function sv(i,e){const t=new Ve;t.name="Maharshi street facade";const n=zn(13156787),s=zn(11183254),r=zn(7426630),o=zn(11904910),a=zn(12092978,.64),l=zn(5261888),c=zn(7634045,.32),u=zn(2698283,.68),d=new V({map:iv(),side:At,alphaTest:.5,roughness:.88}),f=new Map,p=[],g=new Te(1,1,1),M=new bt(1,1),m=new Mt;function h(_,x,A,N,O,H,Y){f.has(_)||f.set(_,[]),f.get(_).push([x,A,N,O,H,Y])}const y=5.45,S=.95,v=2.88,b=[-4.13,-1.62,.89,3.4,5.91];h(n,.42,.4,12.92,y,.07,S),h(r,.15,.12,12.85,y+.25,.27,S),h(s,.28,.32,12.92,y-.05,.42,S);for(const _ of[-4.95,-2.9,-.38,2.14,4.66,7.04])h(s,.41,2.73,.39,y-.16,-1.48,_),h(l,.416,.3,.398,y-.16,-2.72,_),e(y-.37,y+.05,_-.2,_+.2,"ground");for(let _=0;_<4;_++){const x=_*v;h(n,.48,.15,12.92,y,x+2.78,S),h(r,.15,.09,12.8,y+.27,x+2.68,S),b.forEach((A,N)=>{if(h(l,.16,2.54,2.49,y-.17,x+1.43,A),h(n,.36,.7,2.5,y,x+.61,A),h(n,.38,.19,2.5,y,x+2.54,A),h(n,.44,2.54,.18,y,x+1.43,A-1.19),N===1||N===3){h(r,.24,1.53,2.08,y-.02,x+1.71,A+.02),p.push([1.31,1.29,y+.111,x+1.7,A+.03]);for(const H of[-1,1])h(n,.14,1.4,.045,y+.14,x+1.7,A+.03+H*.68);for(const H of[1.02,2.38])h(n,.14,.05,1.4,y+.14,x+H,A+.03);return}h(s,.24,1.53,.42,y-.03,x+1.71,A-.84),h(s,.24,1.53,.49,y-.03,x+1.71,A+.86),h(o,.46,.09,1.91,y+.02,x+.98,A),h(c,.03,1.24,1.3,y-.07,x+1.69,A);for(const O of[-.65,-.22,.22,.65])h(a,.08,1.31,.046,y-.02,x+1.69,A+O);for(const O of[1.04,2.34])h(a,.08,.045,1.35,y-.02,x+O,A);for(const O of[-.51,-.35,0,.35,.51])h(u,.025,1.18,.019,y+.04,x+1.69,A+O);h(u,.027,.021,1.29,y+.04,x+1.38,A)})}const R=4*v;h(n,.83,.21,13.02,y-.1,R,S),h(s,.24,.61,12.86,y-.12,R+.35,S),h(n,.32,.075,12.96,y-.12,R+.69,S),h(r,.39,11.62,.29,y+.18,6.23,-5.48),h(r,.39,11.62,.29,y+.18,6.23,7.38);for(const _ of[-3.05,1.99,7.02])h(n,.36,11.35,.19,y+.21,6,_);const E=zn(7103833);h(E,.2,.035,12.54,y+.4,-2.862,S);for(const[_,x]of f){const A=new hl(g,_,x.length);x.forEach(([N,O,H,Y,z,F],L)=>{m.position.set(Y,z,F),m.scale.set(N,O,H),m.updateMatrix(),A.setMatrixAt(L,m.matrix)}),A.computeBoundingSphere(),t.add(A)}const w=new hl(M,d,p.length);m.rotation.y=Math.PI/2,p.forEach(([_,x,A,N,O],H)=>{m.position.set(A,N,O),m.scale.set(_,x,1),m.updateMatrix(),w.setMatrixAt(H,m.matrix)}),w.computeBoundingSphere(),t.add(w),i.add(t)}function rv(i,e){const t=new Ve,n=-2.88,s=Xl(14,9),r=Kn(2,2),o=new V({map:A2(),bumpMap:s,bumpScale:.012,roughness:.72,envMapIntensity:.42}),a=new V({color:12761776,bumpMap:r,bumpScale:.008,roughness:.92,envMapIntensity:.24}),l=new V({color:11051931,bumpMap:r,bumpScale:.008,roughness:.94,envMapIntensity:.2}),c=new V({color:1534341,roughness:.48,metalness:.42,envMapIntensity:.75}),u=new V({map:E2(5,7),alphaTest:.42,side:At,roughness:.45}),d=new V({color:1842463,roughness:.42,metalness:.76,envMapIntensity:.9}),f=new V({color:9079687,roughness:.62,envMapIntensity:.5}),p=new V({color:7886393,roughness:.85}),g=new V({map:T2(),bumpMap:r,bumpScale:.008,roughness:.92});function M(z,F,L,G,J,$,de,{cast:ve=!0,receive:q=!0,collide:B=!1,parent:ae=t}={}){const ne=new k(new Te(z,F,L),de);return ne.position.set(G,J,$),ne.castShadow=ve,ne.receiveShadow=q,ae.add(ne),B&&e(G-z/2,G+z/2,$-L/2,$+L/2,"ground"),ne}M(21,.1,13,-5,n-.05,1,o,{cast:!1}),M(21,.14,8.1,-5,-.1,-1.52,l,{cast:!1}),M(21,.14,3,-5,-.1,6.08,l,{cast:!1}),M(12.9,.14,2.04,-9.05,-.1,3.56,l,{cast:!1}),M(4.6,.14,2.04,3.25,-.1,3.56,l,{cast:!1});const m=[[-4.3,1.85],[-4.3,4.65],[-2.55,-.4],[-2.55,5.2],[-8.2,.8],[-8.2,4.65],[-12.2,.8],[-12.2,4.65],[1.6,-.4],[1.6,4.65],[4.8,-.4],[4.8,4.65]];for(const[z,F]of m)M(.38,2.78,.38,z,n+1.39,F,a,{collide:!0});const h=new V({color:5592914,roughness:.94});for(const[z,F]of m)M(.385,.27,.385,z,n+.135,F,h,{cast:!1});const y=new V({color:9407613,roughness:.75}),S=new V({color:14209726,emissive:15327438,emissiveIntensity:.57,roughness:.55});for(const[z,F]of[[-3.8,3.2],[-7.5,1.8],[3.6,1.5]])M(1.02,.043,.112,z,-.193,F,y,{cast:!1}),M(.91,.022,.073,z,-.222,F,S,{cast:!1});M(21,1.4,.18,-5,n+.7,-5.5,a,{collide:!0}),M(21,1.4,.18,-5,n+.7,7.5,a,{collide:!0}),M(.18,2.8,13,-15.5,n+1.4,1,a,{collide:!0}),M(5.5,.08,13,8.2,n-.04,1,new V({color:13157820,roughness:.9}),{cast:!1}),M(.2,3.6,13,10.8,n+1.8,1,new V({color:15262420,emissive:4538936,roughness:.85})),M(.24,1.4,2.4,10.7,n+1.6,1.15,new V({color:2520390,emissive:664596,roughness:.6})),sv(t,e),M(.56,.02,.78,-2.42,n+.01,3.04,d);for(let z=0;z<6;z++){const F=new k(new Te(1.45,.06,.08),p);F.position.set(-1.75+z*.06,n+.36+z*.04,2.42-z*.02),F.rotation.z=.48+z*.03,F.rotation.y=(z-2.5)*.04,F.castShadow=!0,t.add(F)}e(-2.35,-1.1,2.25,2.55,"ground");const v=new k(new Oe(.055,.055,2.2,12),f);v.rotation.z=Math.PI/2-.35,v.position.set(-1.75,-.58,2.05);const b=new k(new Oe(.055,.055,1.6,12),f);b.rotation.x=Math.PI/2,b.position.set(-2.55,-.78,1.35),t.add(v,b);const R=new V({color:5592916,roughness:.69}),E=new Oe(.069,.069,.045,12);for(const[z,F]of[[v,[-.91,.23,.93]],[b,[-.65,.62]]])for(const L of F){const G=new k(E,R);G.position.y=L,z.add(G)}M(.3,.01,.3,-2.05,n+.005,4.35,d),M(.32,.01,.32,-2.65,n+.005,4.6,d);const w=-2.05,_=1.15,x=2.68;M(.04,x,.04,w,n+x/2,3.56,c),M(.04,x,.04,w,n+x/2,4.52,c),M(.04,x,.04,w,n+x/2,4.04,c),M(.04,.04,.98,w,n+x,4.04,c),M(.04,.04,.98,w,n+1.88,4.04,c),M(.04,.04,.98,w,n+.02,4.04,c);const A=new k(new bt(.96,x-.06),u);A.rotation.y=-Math.PI/2,A.position.set(w-.01,n+x/2,4.04),t.add(A);const N=new k(new bt(_,x-.06),u);N.position.set(w+_/2,n+x/2,3.56),t.add(N),e(w-.12,w+_,3.54,4.56,"ground");for(const z of[3.85,4.18]){const F=new k(new Oe(.11,.13,.34,12),new V({color:15131612,roughness:.45}));F.position.set(w+.38,n+.17,z),t.add(F)}const O=[[n+2.15,3.74,.24,.28,0],[n+2.22,4.04,.28,.34,1],[n+2.14,4.35,.24,.22,2],[n+1.62,3.68,.22,.28,3],[n+1.54,3.92,.24,.3,0],[n+1.64,4.16,.22,.28,1],[n+1.24,3.68,.22,.26,2]];for(const[z,F,L,G,J]of O){const $=J===0?wu():gl(J),de=new k(new Te(.015,G,L),new V({map:$,roughness:.55}));de.position.set(w-.03,z,F),t.add(de)}for(const z of[3.74,4.04]){const F=new k(new _t(.11,.018,6,14),new V({color:15116338,roughness:.7}));F.scale.set(.5,2.4,1),F.rotation.y=Math.PI/2,F.position.set(w-.045,n+2.02,z),t.add(F)}for(const[z,F,L,G]of[[n+.14,w-.16,3.68,.25],[n+.38,w-.15,3.7,-.18]]){const J=new k(new Te(.28,.24,.36),g);J.position.set(F,z,L),J.rotation.y=G,J.castShadow=!0,t.add(J)}function H(z,F,L,G){const J=nv(G);J.position.set(z,n,F),J.rotation.y=L,t.add(J);const $=Math.abs(Math.sin(L))>.5,de=$?.95:2.15,ve=$?2.15:.95;e(z-de,z+de,F-ve,F+ve,"ground")}H(.65,.95,.02,13223610),H(-6.8,-1.65,Math.PI/2,8620947);function Y(z,F,L){const G=new Ve;G.position.set(z,n,F),G.rotation.y=L;for(const J of[-.52,.52]){const $=new k(new Oe(.24,.24,.08,14),d);$.rotation.x=Math.PI/2,$.position.set(J,.24,0),G.add($)}M(.95,.32,.24,0,.52,0,d,{parent:G}),M(.18,.56,.14,-.44,.68,0,d,{parent:G}),M(.08,.04,.52,-.44,.96,0,d,{parent:G}),t.add(G),e(z-.6,z+.6,F-.35,F+.35,"ground")}return Y(.55,-.75,.12),Y(-3.15,.85,.45),Y(-9.6,.9,-.3),i.add(t),{group:t}}const ai={x:-2.6,z:-3.7,width:7,depth:6.05},ov=[[-2.6,2.35,1.3,2.35],[-2.6,-2.2,-.25,-2.2],[.85,-2.2,1.3,-2.2],[-2.6,-2.2,-2.6,1.1],[-2.6,2.05,-2.6,2.35],[1.3,1.85,1.3,2.35],[1.3,-1.28,1.3,-.45],[1.3,-1.1,4.4,-1.1],[4.4,-1.1,4.4,1.95],[1.3,1.95,3.05,1.95],[3.9,1.95,4.4,1.95],[1.3,-2.14,2.74,-2.14],[2.74,-2.14,2.74,-1.28],[1.3,-1.28,2.74,-1.28],[-.42,-2.55,-.42,-2.2],[1.12,-2.55,1.12,-2.2]].map(([i,e,t,n])=>{const s=t-i,r=n-e;return{x:i,z:e,dx:s,dz:r,inverseLength:1/(s*s+r*r)}});function av(){const e=new Uint8Array(36864).fill(255);for(let n=0;n<192;n++){const s=ai.z+(n+.5)/192*ai.depth;for(let r=0;r<192;r++){const o=ai.x+(r+.5)/192*ai.width;let a=.22;for(const c of ov){const u=o-c.x,d=s-c.z,f=Pn.clamp((u*c.dx+d*c.dz)*c.inverseLength,0,1),p=u-c.dx*f,g=d-c.dz*f;a=Math.min(a,p*p+g*g)}const l=1-Pn.smoothstep(Math.sqrt(a),.035,.44);e[n*192+r]=Math.round(255-166*l)}}const t=new Mr(e,192,192,wo);return t.magFilter=nn,t.minFilter=nn,t.channel=1,t.needsUpdate=!0,t}function lv(i){const e=i.geometry.attributes.position,t=new Float32Array(e.count*2);for(let n=0;n<e.count;n++)t[n*2]=(e.getX(n)+i.position.x-ai.x)/ai.width,t[n*2+1]=(e.getZ(n)+i.position.z-ai.z)/ai.depth;i.geometry.setAttribute("uv1",new hn(t,2))}function cv(i){const e=new Ve,t=[],n=(U,j,K,X,pe="upper")=>{t.push({minX:U,maxX:j,minZ:K,maxZ:X,layer:pe})},s=jn("plain"),r=jn("livingWest"),o=fh("plain"),a=fh("livingBack"),l=qn("main",7,7),c=qn("corridor",3,2),u=qn("passage",2,2),d=Io(),f=ml(4,6),p=pr(),g=Xt("#452719",!0),M=Xt("#92775b",!1),m=M2(),h=Kn(2,2),y=Ut(7,7,1),S=Ut(4,6,2),v=Xl(3,2),b=new V({map:s,bumpMap:h,bumpScale:.0015,roughness:.9,envMapIntensity:.28}),R=new V({map:r,bumpMap:h,bumpScale:.0015,roughness:.92,envMapIntensity:.25}),E=new V({map:o,bumpMap:h,bumpScale:.0015,roughness:.88,envMapIntensity:.3}),w=new V({map:a,bumpMap:h,bumpScale:.0015,roughness:.9,envMapIntensity:.28}),_=new V({map:v2(),bumpMap:h,bumpScale:.008,roughness:.96,envMapIntensity:.24}),x=new V({color:7763054,bumpMap:h,bumpScale:.006,roughness:.94,envMapIntensity:.25}),A=new V({color:16052455,bumpMap:h,bumpScale:.004,roughness:.92,envMapIntensity:.22}),N=new V({map:d,roughness:.36,metalness:.06,envMapIntensity:.75}),O=new V({map:l,bumpMap:y,bumpScale:.004,roughness:.28,envMapIntensity:.42}),H=new V({map:c,bumpMap:v,bumpScale:.008,roughness:.62,envMapIntensity:.48}),Y=new V({map:u,bumpMap:v,bumpScale:.006,roughness:.64,envMapIntensity:.45}),z=new V({map:f,bumpMap:S,bumpScale:.007,roughness:.22,envMapIntensity:.95}),F=new V({map:g,roughness:.58,envMapIntensity:.55}),L=new V({map:M,roughness:.74,envMapIntensity:.4}),G=new V({map:Xt("#9e907e",!0),roughness:.78,envMapIntensity:.35}),J=new V({color:10194352,bumpMap:h,bumpScale:.004,roughness:.85}),$=new V({color:1973532,roughness:.46,metalness:.72,envMapIntensity:.9});new V({color:15789799,roughness:.48,metalness:.3,envMapIntensity:.65});const de=new V({color:15986921,roughness:.32,envMapIntensity:.5}),ve=new Sn({color:14476520,emissive:4542292,emissiveIntensity:.45,roughness:.35,transparent:!0,opacity:.72}),q=new V({map:p,emissiveMap:p,emissive:new He(16767936),emissiveIntensity:.38,roughness:.27});function B(U,j,K,X,pe,Ce,Le,{cast:Ne=!0,receive:Xe=!0,collide:qe=!1}={}){const Fe=new k(new Te(U,j,K),Le);return Fe.position.set(X,pe,Ce),Fe.castShadow=Ne,Fe.receiveShadow=Xe,e.add(Fe),qe&&n(X-U/2,X+U/2,Ce-K/2,Ce+K/2),Fe}function ae(U,j,K,X,pe=.11){B(U,pe,j,K,pe/2,X,N,{cast:!1,receive:!0})}const ne=av(),ge=O.clone();ge.aoMap=ne;const ue=Y.clone();ue.aoMap=ne;const Q=[[3.9,4.55,-.65,.075,ge],[3.1,3.05,2.85,.425,ge],[1.44,.9,2.02,-1.71,ue],[1.57,1.5,.335,-2.95,ue]];for(const[U,j,K,X,pe]of Q){const Ce=B(U,.08,j,K,-.04,X,pe,{cast:!1});lv(Ce)}B(2.1,.08,3.55,-3.65,-.04,.625,H,{cast:!1,receive:!0}),B(3.9,.1,4.55,-.65,3.05,.075,A,{cast:!1,receive:!0}),B(3.1,.1,3.05,2.85,3.05,.425,A,{cast:!1,receive:!0}),B(1.44,.1,.9,2.02,2.8,-1.71,A,{cast:!1,receive:!0}),B(1.57,.1,1.5,.335,2.9,-2.95,A,{cast:!1,receive:!0}),B(2.1,.1,3.55,-3.65,2.98,.625,x,{cast:!1,receive:!0}),B(3.9,.08,.08,-.65,2.96,-2.16,A,{cast:!1}),B(3.9,.08,.08,-.65,2.96,2.31,A,{cast:!1}),B(.08,.08,4.55,-2.56,2.96,.075,A,{cast:!1}),B(3.9,3,.18,-.65,1.5,2.44,b,{collide:!0}),ae(3.9,.02,-.65,2.34);const xe=new Wn;xe.moveTo(-2.6,0),xe.lineTo(-.25,0),xe.lineTo(-.25,1.82),xe.absarc(-.08,1.82,.17,Math.PI,Math.PI*.5,!0),xe.lineTo(-.04,2.06),xe.lineTo(.02,2.06),xe.lineTo(.06,2.15),xe.lineTo(.54,2.15),xe.lineTo(.58,2.06),xe.lineTo(.64,2.06),xe.absarc(.68,1.82,.17,Math.PI*.5,0,!0),xe.lineTo(.85,0),xe.lineTo(1.3,0),xe.lineTo(1.3,3),xe.lineTo(-2.6,3),xe.closePath();const ie=new Cn(xe,{depth:.18,bevelEnabled:!1}),re=ie.attributes.position,P=ie.attributes.uv;for(let U=0;U<re.count;U++){const j=re.getX(U),K=re.getY(U);P.setXY(U,(j+2.6)/3.9,K/3)}const Se=new k(ie,w);Se.position.set(0,0,-2.29),Se.castShadow=!0,Se.receiveShadow=!0,e.add(Se),n(-2.6,-.25,-2.29,-2.11),n(.85,1.3,-2.29,-2.11),B(3.9,.14,.06,-.65,2.86,-2.08,E,{cast:!0}),ae(2.35,.02,-1.425,-2.1),ae(.45,.02,1.075,-2.1);const ee=new Wn;ee.moveTo(-.25,0),ee.lineTo(-.25,1.82),ee.absarc(-.08,1.82,.17,Math.PI,Math.PI*.5,!0),ee.lineTo(-.04,2.06),ee.lineTo(.02,2.06),ee.lineTo(.06,2.15),ee.lineTo(.54,2.15),ee.lineTo(.58,2.06),ee.lineTo(.64,2.06),ee.absarc(.68,1.82,.17,Math.PI*.5,0,!0),ee.lineTo(.85,0),ee.lineTo(.81,0),ee.lineTo(.81,1.8),ee.absarc(.66,1.8,.14,0,Math.PI*.5,!1),ee.lineTo(.56,2.02),ee.lineTo(.52,2.11),ee.lineTo(.08,2.11),ee.lineTo(.04,2.02),ee.lineTo(-.06,2.02),ee.absarc(-.06,1.8,.14,Math.PI*.5,Math.PI,!1),ee.lineTo(-.21,0),ee.closePath();const _e=new k(new Cn(ee,{depth:.19,bevelEnabled:!1}),J);_e.position.set(0,0,-2.295),e.add(_e);const le=new Wn;le.moveTo(-2.2,0),le.lineTo(-2.06,0),le.lineTo(-2.06,2.15),le.lineTo(-1.28,2.15),le.lineTo(-1.28,0),le.lineTo(-.45,0),le.lineTo(-.45,1.35),le.absarc(.7,1.35,1.15,Math.PI,0,!0),le.lineTo(1.85,0),le.lineTo(2.35,0),le.lineTo(2.35,3),le.lineTo(-2.2,3),le.closePath();const we=new Cn(le,{depth:.18,bevelEnabled:!1,curveSegments:36}),Me=we.attributes.position,I=we.attributes.uv;for(let U=0;U<Me.count;U++)I.setXY(U,(Me.getX(U)+2.2)/4.55,Me.getY(U)/3);const T=new k(we,b);T.rotation.y=-Math.PI/2,T.position.set(1.39,0,0),T.castShadow=!0,T.receiveShadow=!0,e.add(T),n(1.21,1.39,-2.2,-2.06),n(1.21,1.39,-1.28,-.45),n(1.21,1.39,1.85,2.35),ae(.02,.14,1.2,-2.13),ae(.02,.83,1.2,-.865),ae(.02,.5,1.2,2.1),ae(.02,.65,1.4,-.775),ae(.02,.15,1.4,1.9);const Z=new Wn;Z.moveTo(-2.2,0),Z.lineTo(1.1,0),Z.lineTo(1.1,2.05),Z.absarc(1.575,2.05,.475,Math.PI,0,!0),Z.lineTo(2.05,0),Z.lineTo(2.35,0),Z.lineTo(2.35,3),Z.lineTo(-2.2,3),Z.closePath();const se=new hr;se.moveTo(.45,.08),se.lineTo(.45,2.05),se.lineTo(.95,2.05),se.lineTo(.95,.08),se.closePath(),Z.holes.push(se);const ce=new Cn(Z,{depth:.18,bevelEnabled:!1,curveSegments:24}),oe=ce.attributes.position,Ue=ce.attributes.uv;for(let U=0;U<oe.count;U++)Ue.setXY(U,(oe.getX(U)+2.2)/4.55,oe.getY(U)/3);const ye=ce.attributes.normal;ce.clearGroups();let be=0,We=ye.getZ(0)>.99?1:0;for(let U=3;U<ye.count;U+=3){const j=ye.getZ(U)>.99?1:0;We!==j&&(ce.addGroup(be,U-be,We),be=U,We=j)}ce.addGroup(be,ye.count-be,We);const fe=new k(ce,[R,_]);fe.rotation.y=-Math.PI/2,fe.position.set(-2.6,0,0),fe.castShadow=!0,fe.receiveShadow=!0,e.add(fe),n(-2.78,-2.6,-2.2,1.1),n(-2.78,-2.6,2.05,2.35),ae(.02,2.65,-2.59,-.875),ae(.02,.3,-2.59,2.2),B(.21,2.05,.06,-2.69,1.025,1.13,F),B(.21,2.05,.06,-2.69,1.025,2.02,F),B(.21,.06,.95,-2.69,2.05,1.575,F);const De=new Ts(.45,24,0,Math.PI),Be=new k(De,q);Be.rotation.y=-Math.PI/2,Be.position.set(-2.69,2.07,1.575),q.side=At,e.add(Be);for(const U of[Math.PI*.24,Math.PI*.5,Math.PI*.76]){const j=B(.04,.45,.035,-2.69,2.07+Math.sin(U)*.22,1.575+Math.cos(U)*.22,F);j.rotation.x=-(U-Math.PI/2)}const ze=new k(new _t(.45,.03,8,24,Math.PI),F);ze.rotation.y=-Math.PI/2,ze.position.set(-2.69,2.07,1.575),e.add(ze);const Pe=new Ve;Pe.position.set(-2.6,0,2.02),Pe.rotation.y=-1.52;const je=new k(new Te(.045,2.02,.86),F);je.position.set(0,1.01,-.43),je.castShadow=!0,je.receiveShadow=!0,Pe.add(je);const Ge=new k(new Te(.04,.16,.025),$);Ge.position.set(-.042,1.04,-.76),Pe.add(Ge);const et=new k(new Te(.025,.022,.16),$);et.position.set(-.034,.92,-.76),Pe.add(et);const W=new k(new Te(.035,.15,.022),$);W.position.set(.038,1.04,-.76),Pe.add(W);const Ee=new k(new Te(.014,.14,.28),new V({map:m,roughness:.5,metalness:.35}));Ee.position.set(-.028,1.56,-.43),Pe.add(Ee);const te=new k(new Te(.02,.14,.32),new V({map:m,roughness:.45,metalness:.4}));te.position.set(-2.79,2.18,.7),e.add(te),e.add(Pe),B(.21,1.98,.04,-2.69,1.06,.47,x),B(.21,1.98,.04,-2.69,1.06,.93,x),B(.21,.04,.5,-2.69,.08,.7,x),B(.21,.04,.5,-2.69,2.03,.7,x);for(let U=.55;U<=.85;U+=.1)B(.014,1.94,.014,-2.65,1.05,U,$);for(let U=.36;U<=1.86;U+=.3)B(.014,.014,.46,-2.65,U,.7,$);const he=new k(new _t(.15,.009,6,16,Math.PI),$);he.rotation.y=-Math.PI/2,he.position.set(-2.65,1.65,.7),e.add(he);const Ae=new Ve;Ae.position.set(-2.78,.1,.47),Ae.rotation.y=-1.1;const Ie=new k(new Te(.032,1.92,.44),G);Ie.position.set(0,.96,.22),Ie.castShadow=!0,Ae.add(Ie);const Ye=new k(new Te(.01,.03,.06),$);Ye.position.set(.022,1.12,.41),Ae.add(Ye);const dt=new k(new Te(.022,.06,.052),new V({color:12950074,metalness:.75,roughness:.32}));dt.position.set(.038,1.05,.41),Ae.add(dt);const St=new k(new _t(.018,.0045,6,12,Math.PI),new V({color:12105912,metalness:.85,roughness:.25}));St.rotation.y=-Math.PI/2,St.position.set(.038,1.08,.41),Ae.add(St);const tt=new k(new Te(.006,.06,.01),$);tt.position.set(.048,.99,.41),tt.rotation.x=.2,Ae.add(tt),e.add(Ae),B(.35,3,.16,1.475,1.5,-1.1,b,{collide:!0}),B(1.55,3,.16,3.625,1.5,-1.1,b,{collide:!0}),B(1.3,.78,.16,2.2,2.61,-1.1,b),B(1.34,2.25,.06,2.2,1.125,-1.3,b,{collide:!0}),ae(1.55,.02,3.625,-1.01),B(.18,.7,3.05,4.49,.35,.425,E,{collide:!0}),B(.18,.85,3.05,4.49,2.575,.425,E),B(.18,1.45,.6,4.49,1.425,-.8,E,{collide:!0}),B(.18,1.45,.65,4.49,1.425,1.625,E,{collide:!0}),ae(.02,3.05,4.39,.425);const Zt=x2(),un=new V({map:Zt,emissiveMap:Zt,color:10200746,emissive:15397365,emissiveIntensity:1.08,roughness:.76});B(.1,.06,1.84,4.42,.72,.4,de),B(.1,.06,1.84,4.42,2.12,.4,de);for(const U of[-.48,.4,1.28])B(.1,1.44,.06,4.42,1.42,U,de);B(.02,1.38,1.74,4.46,1.42,.4,un,{cast:!1});for(const U of[-.04,.84]){for(const K of[-.24,0,.24]){const X=K===0?1.93:1.72;B(.012,X-.75,.012,4.39,(X+.75)/2,U+K,$)}for(const K of[.86,.99,1.22,1.49,1.72,2.04])B(.012,.012,.81,4.39,K,U,$);const j=new k(new _t(.24,.006,5,12,Math.PI),$);j.rotation.y=Math.PI/2,j.position.set(4.39,1.72,U),j.castShadow=!0,e.add(j)}B(1.75,3,.18,2.175,1.5,2.04,b,{collide:!0}),B(.5,3,.18,4.15,1.5,2.04,b,{collide:!0}),B(.85,.9,.18,3.475,2.55,2.04,b),ae(1.75,.02,2.175,1.94),ae(.5,.02,4.15,1.94),B(.05,2.12,.21,3.075,1.06,2.04,G),B(.05,2.12,.21,3.875,1.06,2.04,G),B(.9,.06,.21,3.475,2.09,2.04,G),B(1.44,2.75,.14,2.02,1.375,-2.18,z,{collide:!0}),B(.14,2.75,.96,2.81,1.375,-1.71,z,{collide:!0}),B(.55,2.75,.08,1.575,1.375,-1.24,z,{collide:!0}),B(.89,2.75,.12,2.295,1.375,-1.29,z,{collide:!0}),ae(.02,.8,2.73,-1.71),B(.14,2.85,.3,-.42,1.425,-2.35,b,{collide:!0}),B(.14,2.85,.35,-.42,1.425,-3.525,b,{collide:!0}),B(.14,.8,.85,-.42,2.45,-2.925,b),B(.16,2.05,.05,-.42,1.025,-2.525,G),B(.16,2.05,.05,-.42,1.025,-3.325,G),B(.14,2.85,.3,1.12,1.425,-2.35,b,{collide:!0}),B(.14,2.85,.35,1.12,1.425,-3.525,b,{collide:!0}),B(.14,.8,.85,1.12,2.45,-2.925,b),B(.16,2.05,.05,1.12,1.025,-2.525,G),B(.16,2.05,.05,1.12,1.025,-3.325,G);const Jn=new Ve;Jn.position.set(1.12,0,-2.54);const _i=new k(new Te(.045,2.02,.78),L);_i.position.set(0,1.01,-.39),_i.castShadow=!0,_i.receiveShadow=!0,Jn.add(_i);const wn=new k(new Te(.025,.022,.16),$);wn.position.set(-.032,.98,-.64);const Wi=new k(new Te(.03,.12,.025),$);Wi.position.set(-.036,1.12,-.68);const Us=new k(new Te(.025,.022,.16),$);Us.position.set(.032,.98,-.64);const Ns=new k(new Te(.03,.12,.025),$);Ns.position.set(.036,1.12,-.68),Jn.add(wn,Wi,Us,Ns),e.add(Jn);const Mi={minX:1.06,maxX:1.18,minZ:-3.34,maxZ:-2.52,enabled:!0};t.push(Mi),B(.2,2.85,.16,-.35,1.425,-3.72,b,{collide:!0}),B(.65,2.85,.16,.825,1.425,-3.72,b,{collide:!0}),B(.75,.8,.16,.125,2.45,-3.72,b),B(.04,2.06,.18,-.26,1.03,-3.7,G),B(.04,2.06,.18,.51,1.03,-3.7,G),B(.8,.04,.18,.125,2.06,-3.7,G);const $n=new Ve;$n.position.set(-.24,0,-3.66);const Ln=new k(new Te(.74,2.03,.045),L);Ln.position.set(.37,1.015,0),Ln.castShadow=!0,Ln.receiveShadow=!0,$n.add(Ln);const Fs=new k(new Te(.16,.022,.025),$);Fs.position.set(.62,.98,.032);const Os=new k(new Te(.025,.12,.03),$);Os.position.set(.66,1.12,.036);const wr=new k(new Te(.16,.022,.025),$);wr.position.set(.62,.98,-.032);const Er=new k(new Te(.025,.12,.03),$);Er.position.set(.66,1.12,-.036),$n.add(Fs,Os,wr,Er),e.add($n);const Tr={minX:-.25,maxX:.5,minZ:-3.74,maxZ:-3.58,enabled:!0};t.push(Tr),B(1.42,.24,.08,.35,2.74,-3.6,F),B(.08,.24,1.45,-.32,2.74,-2.92,F),B(.08,.24,1.45,1.02,2.74,-2.92,F),C2(i,n),L2(i,n);const{attachedDoorPivot:Oo,attachedDoorCollider:br}=U2(i,n);t.push(br),F2(i,n),N2(i,n),B(2.05,1.45,.16,-3.74,.725,-1.15,x,{collide:!0}),B(2.05,.65,.16,-3.74,2.65,-1.15,x),B(.85,.9,.16,-3.14,1.9,-1.15,x,{collide:!0}),B(.65,.9,.16,-4.44,1.9,-1.15,x,{collide:!0}),B(.56,.85,.05,-3.84,1.9,-1.1,ve,{cast:!1}),B(.58,.03,.06,-3.84,1.9,-1.07,$),B(.16,1,2.7,-4.7,.5,.2,x,{collide:!0});for(let U=-.95;U<=1.45;U+=.25)B(.025,1.95,.025,-4.7,1.975,U,$);B(.05,.04,2.7,-4.7,2.25,.2,$);const{gateSlidePivot:Bo,gateCollider:C}=O2(i,n);return t.push(C),B2(i,n),z2(i,n),rv(i,n),i.add(e),{group:e,colliders:t,washroomDoorPivot:$n,washroomDoorCollider:Tr,bedroomDoorPivot:Jn,bedroomDoorCollider:Mi,attachedDoorPivot:Oo,attachedDoorCollider:br,gateSlidePivot:Bo,gateCollider:C}}function hv(i){const e=new Ve,t=new V({map:Xt("#765a44",!1),roughness:.74}),n=new V({map:Xt("#6b5543",!1),roughness:.65}),s=new V({color:1775896,roughness:.62,metalness:.36,envMapIntensity:.3}),r=new V({color:1907739,roughness:.55,metalness:.65}),o=new V({color:15130576,emissive:16770229,emissiveIntensity:.12,roughness:.4}),a=new V({color:13222838,roughness:.65}),l=new V({map:Eu(),transparent:!0,depthWrite:!1,roughness:.95}),c=new Sn({color:14213862,transparent:!0,opacity:.21,roughness:.32,depthWrite:!1}),u=new Ve;u.position.set(2.2,0,-1.11);const d=new V({map:Xt("#c0b5a4",!1),roughness:.9}),f=(L,G,J,$,de,ve,q)=>{const B=new k(new Te(L,G,J),q);return B.position.set($,de,ve),B.castShadow=!0,B.receiveShadow=!0,u.add(B),B};f(1.3,2.2,.03,0,1.1,-.104,d),f(.04,2.2,.36,-.63,1.1,0,n),f(.04,2.2,.36,.63,1.1,0,n),f(.1,2.2,.36,0,1.1,0,t),f(1.3,.04,.36,0,2.18,0,n),f(1.26,.04,.35,0,.72,0,n);for(const L of[1.05,1.42,1.8])f(.54,.025,.32,-.33,L,-.01,n);for(const L of[1.16,1.66])f(.54,.025,.32,.33,L,-.01,n);const p=new k(new bt(.11,.08),new V({map:gl(0),roughness:.6}));p.position.set(.32,1.38,-.087),u.add(p),[-.47,-.19,.19,.47].forEach((L,G)=>{f(.25,.66,.025,L,.35,.17,t);const J=new k(new ki(.016,10,10),r);J.position.set(L+(G%2===0?.08:-.08),.44,.195),u.add(J)});const M=new Ve;M.position.set(-.6,.74,.17),M.rotation.y=0;const m=(L,G,J,$=!1)=>{const de=new Ve,ve=(q,B,ae,ne,ge,ue,Q)=>{const xe=new k(new Te(q,B,ae),Q);xe.position.set(ne,ge,ue),xe.castShadow=!Q.transparent,de.add(xe)};if(ve(.045,J,.03,.0225,J/2,0,L),ve(.045,J,.03,G-.0225,J/2,0,L),ve(G,.045,.03,G/2,.0225,0,L),ve(G,.045,.03,G/2,J-.0225,0,L),ve(G-.08,J-.08,.008,G/2,J/2,0,c),$){const q=new V({map:_2(),roughness:.9,side:At});new k(new bt(G-.1,(J-.1)*.46),q).position.set(G/2,(J-.1)*.27,.008)}return de};M.add(m(t,.54,1.42,!1)),u.add(M);const h=new Ve;h.position.set(.6,.74,.17),h.rotation.y=0;const y=m(n,.54,1.42,!0);y.scale.x=-1,h.add(y),u.add(h),e.add(u);function S(L,G,J=1){const $=new Ve;$.position.set(L,3,G);const de=new k(new Oe(.06,.07,.06,16),s);de.position.y=-.03,$.add(de);const ve=new k(new Oe(.015,.015,.34,10),s);ve.position.y=-.2,$.add(ve);const q=new k(new Oe(.11*J,.1*J,.08,20),s);q.position.y=-.39,q.castShadow=!0,$.add(q);for(let B=0;B<3;B++){const ae=new Ve;ae.position.y=-.39,ae.rotation.y=B*Math.PI*2/3+.4;const ne=new k(new Te(.56*J,.01,.12*J),s);ne.position.x=.36*J,ne.rotation.x=.12,ne.castShadow=!0,ae.add(ne),$.add(ae)}e.add($)}S(-.6,.15,1.05),S(3.05,.4,.88);const v=[];function b(L,G,J,$=0){const de=new Ve;de.position.set(L,G,J),de.rotation.y=$;const ve=new k(new Oe(.045,.045,.025,12),r);ve.rotation.x=Math.PI/2,de.add(ve);const q=new k(new _t(.06,.01,8,12,Math.PI),r);q.position.set(0,-.02,.06),q.rotation.y=Math.PI/2,de.add(q);const B=o.clone();v.push(B);const ae=new k(new Oe(.065,.038,.11,14,1,!1),B);ae.position.set(0,.05,.12),ae.castShadow=!0,de.add(ae),e.add(de)}b(-.65,2.22,-2.1,0),b(3.78,2.24,-1.01,0),b(2.55,2.22,1.94,Math.PI),new k(new Te(.11,.16,.05),a).position.set(.4,2.48,-2.09),new k(new Te(.02,.13,.052),new V({color:12072996,roughness:.7})).position.set(.415,2.48,-2.09);function w(L,G,J,$=0){const de=new Ve;de.position.set(L,G,J),de.rotation.y=$;const ve=new k(new Te(1.18,.04,.05),a);de.add(ve);const q=new k(new Oe(.015,.015,1.14,10),new V({color:14605266,emissive:2763046,roughness:.3}));q.rotation.z=Math.PI/2,q.position.z=.025,de.add(q),e.add(de)}w(-2.57,2.66,-.75,Math.PI/2),w(4.36,2.48,.4,-Math.PI/2);const _=new k(new Te(.14,.14,2.04),n);_.position.set(4.33,2.22,.4),_.castShadow=!0,e.add(_);const x=new V({map:yu(),roughness:.88,side:At});function A(L,G){const J=new bt(G,2.05,14,8),$=J.attributes.position;for(let ve=0;ve<$.count;ve++){const q=$.getX(ve),B=$.getY(ve),ae=Math.sin(q*49+(1.025-B)*.9)*.024;$.setZ(ve,ae-(1.025-B)*.015)}J.computeVertexNormals();const de=new k(J,x);de.rotation.y=-Math.PI/2,de.position.set(4.3,1.12,L),de.castShadow=!0,e.add(de)}A(.22,.43),A(1.16,.29);const N=new V({map:wu(),roughness:.65,side:At}),O=new k(new bt(.36,.52),N);O.rotation.y=-Math.PI/2,O.position.set(4.26,1.72,.42),O.castShadow=!0;function H(L,G,J,$,de,ve=0,q=!1){const B=new Ve;if(B.position.set(L,G,J),B.rotation.y=ve,q){const ge=new k(new bt($+.16,de+.16),l);ge.position.z=.002,B.add(ge)}const ae=new k(new Te($,de,.025),a);ae.position.z=.012,B.add(ae);const ne=Math.max(1,Math.round($/.045));for(let ge=0;ge<ne;ge++){const ue=new k(new Te(.018,.032,.012),a);ue.position.set(-$/2+.025+ge*.04,0,.026),B.add(ue)}e.add(B)}H(-2.78,1.16,1.03,.1,.1,-Math.PI/2,!0),H(1.2,.85,2.02,.12,.1,-Math.PI/2,!0),H(1.2,.6,1.98,.18,.08,-Math.PI/2,!0),H(-1.95,.56,-2.1,.16,.08,0,!0),H(-.58,1.12,-2.1,.12,.08,0,!0),H(-2.59,1.12,-1.65,.14,.08,Math.PI/2,!0),H(2.45,1.18,1.94,.18,.08,Math.PI,!0),H(.68,1.18,-3.63,.08,.08,0,!0),H(.8,1.18,-3.63,.1,.08,0,!0);const Y=new Hn([new D(2.45,1.18,1.93),new D(2.74,1.72,1.93),new D(3.04,2.12,1.93),new D(3.03,1.35,1.92),new D(2.96,.45,1.91),new D(2.85,.02,1.9)]);new k(new ci(Y,32,.0035,6,!1),r),new Hn([new D(1.18,.85,2.02),new D(1.16,.48,2.08),new D(1.18,.84,1.99)]);for(let L=0;L<4;L++){const G=new k(new bt(.175,.175),new V({map:gl(L),roughness:.45}));G.rotation.y=-Math.PI/2,G.position.set(2.735,1.48,-2.01+L*.2),e.add(G)}const z=new k(new Oe(.05,.05,.04,14),a);z.rotation.z=Math.PI/2,z.position.set(2.72,2.16,-1.71),e.add(z);const F=new k(new Te(.32,.04,.78),new V({color:4933700,roughness:.7}));F.position.set(2.57,.65,-1.71),F.castShadow=!0,e.add(F);for(const L of[-2.02,-1.32]){const G=new k(new _t(.015,.004,6,10,Math.PI*1.4),r);G.position.set(1.26,2.06,L),e.add(G)}return i.add(e),{group:e,sconceGlassMats:v}}const uv=[["living","Living",-.7,.25],["dining","Dining",2.7,.15],["kitchen","Kitchen",3.65,2.9],["pooja","Pooja",2.01,-1.7],["passage","Passage",.33,-2.95],["guestBedroom","West bedroom",-2.12,-3.72],["bedroom","Master bedroom",2.7,-4.2],["washroom","Common WC",.31,-4.68],["attachedWashroom","Attached WC",3.85,-1.72],["entry","Entry",-3.62,.4],["staircase","Stairs",-1.75,3.48]];function dv(i,e,t){const n=document.getElementById("model-plan"),s=document.getElementById("plan-graphic"),r="http://www.w3.org/2000/svg";let o=null;const a=(h,y,S=s)=>{const v=document.createElementNS(r,h);for(const[b,R]of Object.entries(y))v.setAttribute(b,R);return S.appendChild(v),v},l=h=>h*100,c=h=>h*100,u={minX:-4.7,maxX:5.16,minZ:-5.95,maxZ:4.38},d=(h,y,S,v,b)=>{if(h=Math.max(h,u.minX),y=Math.min(y,u.maxX),S=Math.max(S,u.minZ),v=Math.min(v,u.maxZ),!(y<=h||v<=S))return a("rect",{x:l(h),y:c(S),width:l(y-h),height:c(v-S),...b})};i.updateMatrixWorld(!0);const f=new vi;let p=0;i.traverse(h=>{if(!h.isMesh||h.geometry.type!=="BoxGeometry")return;f.setFromObject(h);const{min:y,max:S}=f;S.y>=-.035&&S.y<=.035&&y.y>=-.35&&S.x-y.x>=.7&&S.z-y.z>=.7&&d(y.x,S.x,y.z,S.z,{fill:"#e8e1d3",stroke:"#d3c8b6","stroke-width":.7})&&p++});let g=0;for(const h of e){if(h.layer==="ground")continue;const y=t.includes(h);d(h.minX,h.maxX,h.minZ,h.maxZ,{fill:y?"#bb8d4b":"#464641",opacity:y?.55:.88,stroke:y?"#b58946":"none","stroke-width":1})&&g++}for(const[h,y,S,v]of uv){let E=function(){o&&(n.close(),o(h))};var m=E;const b=a("g",{class:"plan-point",role:"button",tabindex:"0","aria-label":"Go to "+y});a("circle",{cx:l(S),cy:c(v)-12,r:12,fill:"#c79044",stroke:"#fff8e8","stroke-width":3},b);const R=a("text",{x:l(S),y:c(v)+14,"text-anchor":"middle",fill:"#252923","font-size":15,"font-weight":650,"paint-order":"stroke",stroke:"#f5f0e6","stroke-width":4,"stroke-linejoin":"round"},b);R.textContent=y,b.addEventListener("click",E),b.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),E())})}s.dataset.floorMeshes=String(p),s.dataset.collisionRegions=String(g);function M(){document.pointerLockElement&&document.exitPointerLock(),n.open||n.showModal()}return document.querySelectorAll("[data-open-plan]").forEach(h=>h.addEventListener("click",M)),document.getElementById("close-plan").addEventListener("click",()=>n.close()),{open:M,connect(h){o=h,n.classList.add("interactive-plan")}}}class fv{constructor(){this.domElement=document.createElement("canvas"),this.ctx=this.domElement.getContext("2d",{alpha:!1}),this.shadowMap={enabled:!1,needsUpdate:!1},this.textureCache=new WeakMap,this.geoCache=new WeakMap,this.ratio=.7,this.w=1,this.h=1,this.view=new Qe,this.frustum=new Eo,this.vp=new Qe,this.matrix=new Qe,this.world=new Qe,this.instance=new Qe,this.sphere=new Ps}setPixelRatio(e){this.ratio=Math.min(e,.7)}getPixelRatio(){return this.ratio}setSize(e,t){this.w=e,this.h=t,this.domElement.style.width=e+"px",this.domElement.style.height=t+"px";const n=Math.min(.69,Math.sqrt(18e4/(e*t)));this.width=Math.max(1,Math.round(e*n)),this.height=Math.max(1,Math.round(t*n)),this.domElement.width=this.width,this.domElement.height=this.height,this.image=this.ctx.createImageData(this.width,this.height),this.z=new Float32Array(this.width*this.height)}tex(e){var n;if(!((n=e.map)!=null&&n.image))return null;const t=e.map;if(this.textureCache.has(t))return this.textureCache.get(t);try{const s=t.image,r=Math.min(192,s.width),o=Math.min(192,s.height),a=document.createElement("canvas");a.width=r,a.height=o;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(s,0,0,r,o);const c={data:l.getImageData(0,0,r,o).data,w:r,h:o,rx:t.repeat.x,ry:t.repeat.y,ox:t.offset.x,oy:t.offset.y,flip:t.flipY};return this.textureCache.set(t,c),c}catch{return null}}geom(e){var o;if(this.geoCache.has(e))return this.geoCache.get(e);if(!e.attributes.position)return null;e.boundingSphere||e.computeBoundingSphere();const t=e.attributes.position,n=e.attributes.uv,s=(o=e.index)==null?void 0:o.array,r={p:t.array,uv:(n==null?void 0:n.array)||null,idx:s,n:s?s.length:t.count,groups:e.groups,bound:e.boundingSphere};return this.geoCache.set(e,r),r}render(e,t){var v;const n=this.width,s=this.height,r=this.image.data,o=this.z;if(!n||!s)return;const l=((v=e.background)!=null&&v.isColor?e.background:new He("#e0e1dc")).getHex(),c=l>>16&255,u=l>>8&255,d=l&255,f=new Uint32Array(r.buffer);f.fill(255<<24|d<<16|u<<8|c),o.fill(0),e.updateMatrixWorld(!0),t.updateMatrixWorld(!0),this.view.copy(t.matrixWorldInverse),this.vp.multiplyMatrices(t.projectionMatrix,this.view),this.frustum.setFromProjectionMatrix(this.vp);const p=t.projectionMatrix.elements[0]*n*.5,g=t.projectionMatrix.elements[5]*s*.5,M=t.near+.001,m=b=>{const R=[];for(let E=0;E<b.length;E++){const w=b[E],_=b[(E+1)%b.length],x=w[2]>=M,A=_[2]>=M;if(x&&R.push(w),x!==A){const N=(M-w[2])/(_[2]-w[2]);R.push([w[0]+N*(_[0]-w[0]),w[1]+N*(_[1]-w[1]),M,w[3]+N*(_[3]-w[3]),w[4]+N*(_[4]-w[4])])}}return R},h=b=>{const R=1/b[2];return[n*.5+b[0]*p*R,s*.5-b[1]*g*R,R,b[3]*R,b[4]*R]},y=(b,R,E,w,_,x,A)=>{const N=(R[0]-b[0])*(E[1]-b[1])-(R[1]-b[1])*(E[0]-b[0]);if(Math.abs(N)<.045)return;const O=Math.max(0,Math.floor(Math.min(b[0],R[0],E[0]))),H=Math.min(n-1,Math.ceil(Math.max(b[0],R[0],E[0]))),Y=Math.max(0,Math.floor(Math.min(b[1],R[1],E[1]))),z=Math.min(s-1,Math.ceil(Math.max(b[1],R[1],E[1])));if(H<O||z<Y)return;const F=1/N,L=this.interiorOn===!1?.72:1,G=this.torchOn?1.16:1,J=w[0]*x*L*G,$=w[1]*x*L*G,de=w[2]*x*L*G;for(let ve=Y;ve<=z;ve++)for(let q=O;q<=H;q++){const B=q+.5,ae=ve+.5,ne=((R[0]-B)*(E[1]-ae)-(R[1]-ae)*(E[0]-B))*F,ge=((E[0]-B)*(b[1]-ae)-(E[1]-ae)*(b[0]-B))*F,ue=1-ne-ge;if(ne<-1e-5||ge<-1e-5||ue<-1e-5)continue;const Q=b[2]*ne+R[2]*ge+E[2]*ue,xe=ve*n+q;if(Q<=o[xe])continue;let ie=J,re=$,P=de;if(_){let Se=(b[3]*ne+R[3]*ge+E[3]*ue)/Q*_.rx+_.ox,ee=(b[4]*ne+R[4]*ge+E[4]*ue)/Q*_.ry+_.oy;Se=Se-Math.floor(Se),ee=ee-Math.floor(ee);const _e=Math.min(_.w-1,Math.floor(Se*_.w)),le=Math.min(_.h-1,Math.floor((_.flip?1-ee:ee)*_.h)),we=(le*_.w+_e)*4;if(_.data[we+3]<90)continue;ie*=_.data[we]/255,re*=_.data[we+1]/255,P*=_.data[we+2]/255}o[xe]=Q,f[xe]=255<<24|Math.min(255,Math.round(P))<<16|Math.min(255,Math.round(re))<<8|Math.min(255,Math.round(ie))}},S=(b,R)=>{var z;const E=this.geom(b.geometry);if(!E||(this.sphere.copy(E.bound).applyMatrix4(R),!this.frustum.intersectsSphere(this.sphere)))return;const w=this.matrix.multiplyMatrices(this.view,R).elements,_=E.p,x=E.uv,A=F=>{const L=F*3,G=_[L],J=_[L+1],$=_[L+2];return[w[0]*G+w[4]*J+w[8]*$+w[12],w[1]*G+w[5]*J+w[9]*$+w[13],-(w[2]*G+w[6]*J+w[10]*$+w[14]),x?x[F*2]:0,x?x[F*2+1]:0]},N=Array.isArray(b.material)?b.material:[b.material],O=Array.isArray(b.material)&&E.groups.length?E.groups:[{start:0,count:E.n,materialIndex:0}],H=new Array(_.length/3),Y=F=>H[F]??(H[F]=A(F));for(const F of O){const L=N[F.materialIndex]||N[0];if(!L||!L.visible||L.opacity<.3||L.transmission>.25||L.transparent&&L.opacity<.55)continue;const G=this.tex(L),J=((z=L.color)==null?void 0:z.getHex())??16777215,$=[J>>16&255,J>>8&255,J&255],de=Math.min(E.n,F.start+F.count);for(let ve=F.start;ve+2<de;ve+=3){const q=Y(E.idx?E.idx[ve]:ve),B=Y(E.idx?E.idx[ve+1]:ve+1),ae=Y(E.idx?E.idx[ve+2]:ve+2);if(q[2]<M&&B[2]<M&&ae[2]<M)continue;const ne=B[0]-q[0],ge=B[1]-q[1],ue=B[2]-q[2],Q=ae[0]-q[0],xe=ae[1]-q[1],ie=ae[2]-q[2],re=ge*ie-ue*xe,P=ue*Q-ne*ie,Se=ne*xe-ge*Q,ee=re*q[0]+P*q[1]+Se*q[2];if(L.side===Yn&&ee<0||L.side===zt&&ee>0)continue;const _e=Math.hypot(re,P,Se)||1,le=L.isMeshBasicMaterial?1:Math.max(.72,Math.min(1.19,.96+.14*(Math.abs(P)/_e)+.075*((re+.4*Se)/_e))),we=q[2]>=M&&B[2]>=M&&ae[2]>=M?[q,B,ae]:m([q,B,ae]);if(we.length<3)continue;const Me=h(we[0]);for(let I=1;I<we.length-1;I++)y(Me,h(we[I]),h(we[I+1]),$,G,le)}}};e.traverseVisible(b=>{if(b.isMesh)if(b.isInstancedMesh)for(let R=0;R<b.count;R++)b.getMatrixAt(R,this.instance),this.world.multiplyMatrices(b.matrixWorld,this.instance),S(b,this.world);else S(b,b.matrixWorld)}),this.ctx.putImageData(this.image,0,0)}}const pv=document.getElementById("app"),Ze=new ru;Ze.background=new He(14278105);Ze.fog=new Ol(14278105,.006);const pt=new Jt(64,window.innerWidth/window.innerHeight,.08,60),gs=1.58,ui=new URLSearchParams(window.location.search).get("quality")==="high",Do=matchMedia("(max-width: 740px), (pointer: coarse), (orientation: landscape) and (max-height: 520px) and (max-width: 1100px)"),mv=new He(12043467),gv=Ze.background,Iu=[1,.85,.7,.55];let mo=0;function Yl(i,e){const t=Do.matches;if(ui&&!t)return Math.min(window.devicePixelRatio,1.35);const n=t?ui?85e4:46e4:1280*720,s=t?ui?1.2:.95:1;return Math.min(window.devicePixelRatio,s,Math.sqrt(n/(i*e)))*Iu[mo]}const{colliders:Lo,washroomDoorPivot:Zl,washroomDoorCollider:jl,bedroomDoorPivot:Kl,bedroomDoorCollider:Jl,attachedDoorPivot:$l,attachedDoorCollider:Ql,gateSlidePivot:Du,gateCollider:ec}=cv(Ze),{sconceGlassMats:vv}=hv(Ze);I2(Ze);const xv=dv(Ze,Lo,[jl,Jl,Ql,ec]),no=D2(Ze,Lo),Mh=document.getElementById("staging-toggle");Mh.addEventListener("click",()=>{no.visible=!no.visible;for(const i of Lo)i.staging&&(i.enabled=no.visible);Mh.textContent=no.visible?"Hide furniture":"Show furniture",qt()});let ot,Uo=!1;try{ot=new t2({antialias:ui||!Do.matches,powerPreference:"high-performance"})}catch{Uo=!0,ot=new fv,document.body.classList.add("software-mode"),document.querySelector("#overlay .card p").textContent="Explore the exact reference model in compatible 3D mode. WebGL 2 is unavailable in this browser, so lighting and detail are simplified. Open in Chrome with WebGL 2 for enhanced quality.",document.querySelector(".project-label").textContent="MAHARSHI · COMPATIBLE 3D"}ot.setPixelRatio(Yl(window.innerWidth,window.innerHeight));ot.setSize(window.innerWidth,window.innerHeight);ot.shadowMap.enabled=!0;ot.shadowMap.type=ui?bl:Ph;ot.shadowMap.autoUpdate=!1;ot.shadowMap.needsUpdate=!0;ot.toneMapping=Al;ot.toneMappingExposure=1.12;pv.appendChild(ot.domElement);if(!Uo){const i=new fl(ot),e=new n2,t=i.fromScene(e,.04).texture;e.dispose(),Ze.environment=t,Ze.environmentIntensity=.73,i.dispose()}const _v=new d0(16119279,12036241,.62);Ze.add(_v);const In=new Vi(16774628,15.5,14,Math.PI*.44,.58,1.25);In.position.set(4.85,1.85,.4);In.target.position.set(-.8,.55,.4);In.castShadow=!0;const Sh=ui?2048:1024;In.shadow.mapSize.set(Sh,Sh);In.shadow.bias=-.0012;In.shadow.normalBias=.018;In.shadow.radius=2.8;In.shadow.intensity=.7;Ze.add(In,In.target);const Lu=new Ft(15660282,.85,7,1.45);Lu.position.set(3.85,1.75,.4);Ze.add(Lu);const di=new Vi(16774110,12,8.5,Math.PI*.45,.6,1.3);di.position.set(4.8,1.85,2.85);di.target.position.set(2.4,.9,3.3);di.castShadow=!0;di.shadow.mapSize.set(1024,1024);di.shadow.bias=-.0012;di.shadow.normalBias=.02;Ze.add(di,di.target);const Uu=new Ft(15985888,1.8,6,1.4);Uu.position.set(3.35,2.25,2.85);Ze.add(Uu);const Nu=new Ft(15985368,.3,6,1.5);Nu.position.set(-.65,2.4,.15);Ze.add(Nu);const fi=new Vi(12835310,8,9,Math.PI*.38,.57,1.3);fi.position.set(-5.25,2.75,1.25);fi.target.position.set(-2.75,.8,.05);fi.castShadow=!0;fi.shadow.mapSize.set(1024,1024);fi.shadow.bias=-.0012;fi.shadow.normalBias=.025;Ze.add(fi,fi.target);const pi=new Vi(16773596,12,9.5,Math.PI*.42,.5,1.2);pi.position.set(-3.45,2.75,4.35);pi.target.position.set(-3.3,.9,1.35);pi.castShadow=!0;pi.shadow.mapSize.set(1024,1024);pi.shadow.bias=-.0012;pi.shadow.normalBias=.02;Ze.add(pi,pi.target);const Fu=new Ft(15130580,1.8,5,1.4);Fu.position.set(-3.65,2.35,3.55);Ze.add(Fu);const Ou=new Ft(16773588,4.2,7.5,1.3);Ou.position.set(.35,2.35,3.45);Ze.add(Ou);const Bu=new Ft(14604751,2.4,6,1.4);Bu.position.set(-1.65,2.3,3.55);Ze.add(Bu);const zu=new Ft(13157048,1.4,5,1.5);zu.position.set(.15,-.35,4.05);Ze.add(zu);const As=new g0(16774628,0);As.position.set(10,.5,1.5);As.target.position.set(-4,-2.8,2.5);Ze.add(As,As.target);const ku=[];for(const[i,e,t,n]of[[-3.8,3.2,15920612,3.8],[-.5,1.2,16774110,4.2],[-7.5,1.8,15265008,3.6],[3.6,1.5,16774628,4.8]]){const s=new Ft(t,n,9.5,1.3);s.position.set(i,-.55,e),s.visible=!1,ku.push({light:s,intensity:n}),Ze.add(s)}for(const[i,e,t]of[[-6.2,16774110,3.2],[-9.5,14674160,3.5],[-12.8,16773588,4],[-14.8,16770232,3.8]]){const n=new Ft(e,t,7.5,1.3);n.position.set(i,2.35,3.5),Ze.add(n)}for(const i of[2.1,4.9]){const e=new Ft(14279918,2.2,7,1.3);e.position.set(-6.4,2.6,i),Ze.add(e)}const Vu=[];function yn(i,e,t,n=1.6,s=4.5){const r=new Ft(16772305,n*3.4,s,1.55);r.position.set(i,e,t),Ze.add(r),Vu.push(r)}yn(-.65,2.66,-.85,2.6,5.2);yn(-.65,2.66,1.22,2.2,5.2);yn(3.67,2.55,2.83,2.1,4.6);yn(3.78,2.3,-.84,1.1,4.2);yn(2.55,2.3,1.76,1.1,4.2);yn(.35,2.45,-2.95,2.2,4.8);yn(2.45,2.25,-1.71,1.8,4);const Gu=new Ft(14477038,2.8,4.2,1.4);Gu.position.set(.15,1.95,-5.25);Ze.add(Gu);const mi=new Vi(15660282,18,9.5,Math.PI*.48,.6,1.3);mi.position.set(4.38,1.75,-3.65);mi.target.position.set(1.4,.7,-3.65);mi.castShadow=!0;mi.shadow.mapSize.set(1024,1024);mi.shadow.bias=-.0012;mi.shadow.normalBias=.02;Ze.add(mi,mi.target);const Hu=new Ft(16774628,1.6,6,1.4);Hu.position.set(3.45,1.75,-4.95);Ze.add(Hu);yn(2.85,2.4,-3.85,.85,5.2);const gi=new Vi(15660282,18,9.5,Math.PI*.48,.6,1.3);gi.position.set(-2.55,1.65,-5.1);gi.target.position.set(-2,.65,-2.4);gi.castShadow=!0;gi.shadow.mapSize.set(1024,1024);gi.shadow.bias=-.0012;gi.shadow.normalBias=.02;Ze.add(gi,gi.target);yn(-2.05,2.35,-3.75,.85,5.2);yn(.32,2.35,-4.45,.9,3.6);yn(3.55,2.25,-1.65,1.15,4.5);const Wu=new Ft(15394012,.85,3.8,1.5);Wu.position.set(3.85,1.85,-1.68);Ze.add(Wu);const Xu=new Ft(13620958,.9,4,1.6);Xu.position.set(.35,1.9,-2.9);Ze.add(Xu);const qu=new Ft(14275784,.22,2.3,1.6);qu.position.set(2.35,1.9,-1.71);Ze.add(qu);let Mo=!0;function Yu(i){Mo=i;for(const e of Vu)e.visible=i;for(const e of vv)e.emissiveIntensity=i?.35:.02}Yu(!0);const yr=new Vi(16773846,0,13,Math.PI*.22,.48,1.2);pt.add(yr);pt.add(yr.target);yr.position.set(.12,-.08,0);yr.target.position.set(0,-.05,-2);Ze.add(pt);let lr=!1;function Mv(){lr=!lr,yr.intensity=lr?12:0}const Hi={entry:{pos:new D(-4.48,1.54,.9),yaw:-1.74,pitch:-.13,fov:70,btnIndex:0},living:{pos:new D(-1.88,gs,2.1),yaw:-1.07,pitch:-.04,btnIndex:1},yellowWall:{pos:new D(-.75,gs,1.55),yaw:.04,pitch:-.04,btnIndex:2},dining:{pos:new D(1.07,gs,.42),yaw:-Math.PI/2,pitch:-.075,fov:69,btnIndex:3},cupboard:{pos:new D(2.22,1.52,.55),yaw:.02,pitch:-.05,btnIndex:4},pooja:{pos:new D(1.35,1.54,-1.68),yaw:-Math.PI/2,pitch:-.04,btnIndex:5},passage:{pos:new D(.3,1.54,-2.24),yaw:-.02,pitch:-.04,btnIndex:6},kitchen:{pos:new D(3.48,1.54,1.25),yaw:Math.PI,pitch:-.02,btnIndex:7},washroom:{pos:new D(.12,1.52,-3.28),yaw:-.04,pitch:-.1,btnIndex:8},bedroom:{pos:new D(1.28,1.54,-2.92),yaw:-.72,pitch:-.06,btnIndex:9},guestBedroom:{pos:new D(-.38,1.54,-2.92),yaw:.72,pitch:-.06,btnIndex:10},attachedWashroom:{pos:new D(3.24,1.54,-2.62),yaw:Math.PI+.44,pitch:-.08,btnIndex:11},gate:{pos:new D(-3.65,1.54,4.18),yaw:-.1,pitch:-.02,btnIndex:12},corridor:{pos:new D(-4.85,1.54,3.5),yaw:Math.PI/2,pitch:-.02,btnIndex:13},staircase:{pos:new D(-3.35,1.54,3.65),yaw:-Math.PI/2,pitch:-.02,btnIndex:14},parking:{pos:new D(-4.25,-2.88+1.54,3.22),yaw:-Math.PI/2,pitch:-.04,btnIndex:15},exterior:{pos:new D(10,-2.88+1.58,6.65),yaw:.78,pitch:.39,fov:79,btnIndex:16}};let Vn=Hi.entry.yaw,Tn=Hi.entry.pitch;pt.position.copy(Hi.entry.pos);let Et=0,tc=!1,$s=0,nc=!1,Qs=0,ic=!1,er=0,No=!1,io=1;function Zu(i){tc=i,jl.enabled=!i}function ju(i){nc=i,Jl.enabled=!i}function Ku(i){ic=i,Ql.enabled=!i}function Sv(i){No=i,ec.enabled=!i}function Ju(){if(Et<-.7)return;const{x:i,z:e}=pt.position,t=[[ec,()=>Sv(!No)],[Ql,()=>Ku(!ic)],[Jl,()=>ju(!nc)],[jl,()=>Zu(!tc)]];let n=null,s=vs==="gate"?1.85:1.15;for(const[r,o]of t){const a=i-Pn.clamp(i,r.minX,r.maxX),l=e-Pn.clamp(e,r.minZ,r.maxZ),c=Math.hypot(a,l);c<s&&(n=o,s=c)}n==null||n()}const sc=Array.from(document.querySelectorAll("#presets button")),cs=Object.keys(Hi),mr=document.getElementById("viewpoint-select"),yv=sc.map(i=>new Option(i.textContent,i.dataset.preset));mr.replaceChildren(...yv);let So=0,vs="entry";function Dt(i){const e=Hi[i];e&&(So=e.btnIndex,vs=i,qt(),Et=i==="parking"||i==="exterior"?-2.88:0,pt.position.copy(e.pos),mr.value=i,ad(),Vn=e.yaw,Tn=e.pitch,i==="washroom"&&(Zu(!0),$s=1.48,Zl.rotation.y=1.48,ot.shadowMap.needsUpdate=!0),i==="bedroom"&&(ju(!0),Qs=-1.48,Kl.rotation.y=-1.48,ot.shadowMap.needsUpdate=!0),i==="attachedWashroom"&&(Ku(!0),er=-1.48,$l.rotation.y=-1.48,ot.shadowMap.needsUpdate=!0),sc.forEach((t,n)=>{const s=n===e.btnIndex;t.classList.toggle("active",s),t.setAttribute("aria-pressed",String(s))}))}xv.connect(i=>{Dt(i),document.getElementById("overlay").classList.add("hidden"),document.getElementById("overlay").inert=!0,document.getElementById("hud").classList.add("playing")});mr.addEventListener("change",()=>Dt(mr.value));sc.forEach(i=>{i.addEventListener("click",e=>{e.stopPropagation(),Dt(i.dataset.preset)})});const vl=document.getElementById("overlay"),wv=document.getElementById("start-btn"),Ev=document.getElementById("room-label"),rc=document.getElementById("hud"),xs=document.getElementById("touch-stick"),$u=xs.querySelector("span"),Qu=document.getElementById("touch-flashlight"),oc=document.getElementById("touch-lights");oc.setAttribute("aria-pressed","true");const gr=new me;let vr=null,Cs=null,ed=0,td=0,tr=1,xl=0,_l=0,Ml=!1,Fo=!1,Sl=0,yl=0;function Tv(){var i,e;try{const t=(e=(i=ot.domElement).requestPointerLock)==null?void 0:e.call(i);t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}function bv(i){vl.classList.add("hidden"),vl.inert=!0,rc.classList.add("playing"),qt()}wv.addEventListener("click",i=>{i.stopPropagation(),bv(i.pointerType==="touch")});document.getElementById("mouse-lock").addEventListener("click",()=>{document.pointerLockElement?document.exitPointerLock():Tv()});document.addEventListener("pointerlockchange",()=>{Ml=document.pointerLockElement===ot.domElement,document.getElementById("mouse-lock").textContent=Ml?"Release mouse":"Mouse lock"});document.addEventListener("mousemove",i=>{if(Ml)Vn-=i.movementX*.0022,Tn-=i.movementY*.0022,Tn=Math.max(-1.42,Math.min(1.42,Tn)),qt();else if(Fo){const e=i.clientX-Sl,t=i.clientY-yl;Sl=i.clientX,yl=i.clientY,Vn-=e*.004,Tn-=t*.004,Tn=Math.max(-1.42,Math.min(1.42,Tn)),qt()}});ot.domElement.addEventListener("mousedown",i=>{Fo=!0,Sl=i.clientX,yl=i.clientY});window.addEventListener("mouseup",()=>{Fo=!1});function Av(i){i.pointerId===Cs&&(Vn-=(i.clientX-xl)*.0055,Tn=Pn.clamp(Tn-(i.clientY-_l)*.0055,-1.42,1.42),xl=i.clientX,_l=i.clientY,qt())}ot.domElement.addEventListener("pointerdown",i=>{i.pointerType!=="touch"||Cs!==null||!rc.classList.contains("playing")||(Cs=i.pointerId,xl=i.clientX,_l=i.clientY,ot.domElement.setPointerCapture(i.pointerId))});ot.domElement.addEventListener("pointermove",Av);for(const i of["pointerup","pointercancel","lostpointercapture"])ot.domElement.addEventListener(i,e=>{e.pointerId===Cs&&(Cs=null)});function nd(i){if(i.pointerId!==vr)return;const e=(i.clientX-ed)/tr,t=(i.clientY-td)/tr,n=Math.hypot(e,t),s=Math.max(1,n);if($u.style.translate=e/s*tr+"px "+t/s*tr+"px",n<=.14)gr.set(0,0);else{const r=(Math.min(n,1)-.14)/.86;gr.set(e/n*r,-t/n*r)}qt()}function id(){vr=null,gr.set(0,0),$u.style.translate="",qt()}xs.addEventListener("pointerdown",i=>{if(vr!==null||i.button!==0)return;i.preventDefault();const e=xs.getBoundingClientRect();vr=i.pointerId,ed=e.left+e.width/2,td=e.top+e.height/2,tr=Math.max(1,e.width*.33),xs.setPointerCapture(i.pointerId),nd(i)});xs.addEventListener("pointermove",nd);for(const i of["pointerup","pointercancel","lostpointercapture"])xs.addEventListener(i,e=>{e.pointerId===vr&&id()});function sd(){Yu(!Mo),oc.setAttribute("aria-pressed",String(Mo)),qt()}function rd(){Mv(),Qu.setAttribute("aria-pressed",String(lr)),qt()}document.getElementById("touch-door").addEventListener("click",()=>{Ju(),qt()});Qu.addEventListener("click",rd);oc.addEventListener("click",sd);const Cv=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]),tn=new Set;window.addEventListener("keydown",i=>{const e=i.code;document.getElementById("model-plan").open||!vl.classList.contains("hidden")||i.target===mr||i.ctrlKey||i.altKey||i.metaKey||(Cv.has(e)&&(i.preventDefault(),tn.add(e)),qt(),!i.repeat&&(e==="KeyE"&&Ju(),e==="KeyF"&&rd(),e==="KeyL"&&sd(),e==="KeyH"&&rc.classList.toggle("minimal"),e==="BracketRight"&&Dt(cs[(So+1)%cs.length]),e==="BracketLeft"&&Dt(cs[(So-1+cs.length)%cs.length]),e==="Digit1"&&Dt("entry"),e==="Digit2"&&Dt("living"),e==="Digit3"&&Dt("yellowWall"),e==="Digit4"&&Dt("dining"),e==="Digit5"&&Dt("cupboard"),e==="Digit6"&&Dt("pooja"),e==="Digit7"&&Dt("passage"),e==="Digit8"&&Dt("kitchen"),e==="Digit9"&&Dt("washroom"),e==="Digit0"&&Dt("bedroom")))});window.addEventListener("keyup",i=>tn.delete(i.code));window.addEventListener("blur",od);document.addEventListener("visibilitychange",()=>{document.hidden?od():qt()});function od(){tn.clear(),Fo=!1,Cs=null,id()}const Ci=.22;function Rv(i){const e=Et<-1.8,t=Et>-1;for(const n of Lo){if(n.enabled===!1)continue;const s=n.layer||"upper";if(s==="upper"&&!t||s==="ground"&&!e)continue;const r=Math.max(n.minX,Math.min(i.x,n.maxX)),o=Math.max(n.minZ,Math.min(i.z,n.maxZ)),a=i.x-r,l=i.z-o,c=a*a+l*l;if(c<Ci*Ci)if(c===0){const u=[i.x-n.minX,n.maxX-i.x,i.z-n.minZ,n.maxZ-i.z],d=u.indexOf(Math.min(...u));d===0&&(i.x=n.minX-Ci),d===1&&(i.x=n.maxX+Ci),d===2&&(i.z=n.minZ-Ci),d===3&&(i.z=n.maxZ+Ci)}else{const u=Math.sqrt(c),d=Ci-u;i.x+=a/u*d,i.z+=l/u*d}}e?(i.x=Math.max(-14.8,Math.min(10.4,i.x)),i.z=Math.max(-5.2,Math.min(7.1,i.z))):(i.x=Math.max(-13.75,Math.min(4.7,i.x)),i.z=Math.max(-5.55,Math.min(4.35,i.z)))}function Pv(i){if(i.x>=-2.55&&i.x<=.95&&i.z>=2.54&&i.z<=4.55){if(i.z>3.52&&Et>-1.65){Et=-1.44*Math.max(0,Math.min(1,(i.x- -1.1)/1.92));return}if(i.x>-.22&&Et<=-.95){Et=-1.44;return}if(i.z<=3.52&&Et<=-.95){Et=-1.44-1.44*Math.max(0,Math.min(1,(-.22-i.x)/1.92));return}}Et<-2.1?Et=-2.88:Et>-.7&&(Et=0)}function Iv(i){if(Et<-2.2)return i.x>5.45?"Maharshi Apartments — Street Front":"Ground Floor — Stilt Parking Lot";const e={yellowWall:"Yellow Wall",dining:"Dining & Window Room",cupboard:"Maroon Cupboard",kitchen:"Kitchen",washroom:"Washroom",guestBedroom:"West Bedroom",attachedWashroom:"Attached Master Washroom",staircase:"Building Staircase"};return vs&&e[vs]?e[vs]:i.x<-4.7&&i.z>2.4?"Building Atrium Corridor":i.x>-2.65&&i.x<1.05&&i.z>2.45?"Building Staircase":i.x<-2.7&&i.z>2.4?No?"Staircase Landing (Press E to Lock Gate)":"Staircase Landing — Exterior Gate (Press E to Open)":i.x<-2.7?"Exterior Corridor — Door 106 (Maharshi)":i.x>2.15&&i.z>1.95?"Kitchen":i.x>2.82&&i.z>-2.26&&i.z<-1.1?"Attached Master Washroom":i.x>1.05&&i.z<-2.2?"Master Bedroom (Press E near Washroom Door)":i.x<-.44&&i.z<-2.2?"West Bedroom":i.x>1.3&&i.z<-1.1?"Pooja Alcove":i.x>1.3?"Dining & Window Room":i.z<-3.65?"Washroom":i.z<-2.2?"Rear Passage (Press E near Doors to Open)":"Living Room (Main Hall)"}function Dv(){const i=new l2(ot),e=new c2(Ze,pt);i.addPass(e);const t=new gn(Ze,pt,window.innerWidth,window.innerHeight);t.output=gn.OUTPUT.Default,t.updateGtaoMaterial({radius:.42,distanceExponent:1.5,thickness:1,scale:1.05,samples:8}),t.updatePdMaterial({samples:6,rings:2}),t.blendIntensity=.58,i.addPass(t);const n=new bs(new me(window.innerWidth,window.innerHeight),.14,.45,.94);i.addPass(n);const s=new g2;return i.addPass(s),i}const ri=ui&&!Uo?Dv():null,wl=new Set([Ze]);function Lv(i){let e=i;for(;e;)wl.add(e),e=e.parent;i.traverse(t=>wl.add(t))}[pt,Zl,Kl,$l,Du].forEach(Lv);Ze.updateMatrixWorld(!0);Ze.traverse(i=>{wl.has(i)||(i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1)});const yh=new D,wh=new D,Eh=new Mn(0,0,0,"YXZ"),ya=new D;let Th=0,bh="",El=!1,js=null,so=1e3/60,Ah=0,Ch=-1/0,ro=!1;const Uv=matchMedia("(prefers-reduced-motion: reduce)");function qt(){El||document.hidden||(El=!0,requestAnimationFrame(Fv))}function Nv(i){if(ui||i<5||(so+=(Math.min(i,100)-so)*.12,++Ah<30))return;Ah=0;const e=so>24?1:so<17.4?-1:0,t=Pn.clamp(mo+e,0,Iu.length-1);t!==mo&&(mo=t,ot.setPixelRatio(Yl(window.innerWidth,window.innerHeight)))}function Fv(i){if(El=!1,document.hidden){js=null;return}const e=js===null?1e3/60:i-js;js=i;const t=Math.min(e/1e3,.05);Eh.set(Tn,Vn,0,"YXZ"),pt.quaternion.setFromEuler(Eh);let n=gr.y,s=gr.x;(tn.has("KeyW")||tn.has("ArrowUp"))&&(n+=1),(tn.has("KeyS")||tn.has("ArrowDown"))&&(n-=1),(tn.has("KeyA")||tn.has("ArrowLeft"))&&(s-=1),(tn.has("KeyD")||tn.has("ArrowRight"))&&(s+=1);const r=n!==0||s!==0;if(r){vs=null,Nv(e);const g=tn.has("ShiftLeft")||tn.has("ShiftRight")?3.2:1.85;yh.set(-Math.sin(Vn),0,-Math.cos(Vn)).normalize(),wh.set(Math.cos(Vn),0,-Math.sin(Vn)).normalize(),ya.set(0,0,0).addScaledVector(yh,n).addScaledVector(wh,s).clampLength(0,1).multiplyScalar(g*t),pt.position.x+=ya.x,pt.position.z+=ya.z,Pv(pt.position),Rv(pt.position),Th+=t*(g>2.5?11:7.5);const M=Uv.matches?0:Math.sin(Th)*.019;pt.position.y=Et+gs+M}else{const g=Et+gs;pt.position.y+=(g-pt.position.y)*(1-Math.exp(-t*10))}let o=!1;const a=tc?1.48:0;Math.abs($s-a)>.005&&($s+=(a-$s)*Math.min(1,t*8),Zl.rotation.y=$s,o=!0);const l=nc?-1.48:0;Math.abs(Qs-l)>.005&&(Qs+=(l-Qs)*Math.min(1,t*8),Kl.rotation.y=Qs,o=!0);const c=ic?-1.48:0;Math.abs(er-c)>.005&&(er+=(c-er)*Math.min(1,t*8),$l.rotation.y=er,o=!0);const u=No?.16:1;Math.abs(io-u)>.004&&(io+=(u-io)*Math.min(1,t*7),Du.scale.x=io,o=!0),ro||(ro=o),ro&&(!o||i-Ch>=85)&&(ot.shadowMap.needsUpdate=!0,ro=!1,Ch=i),Ze.background=Et<-2.2&&pt.position.x>5.45?mv:gv;const d=Pn.smoothstep(-Et,.35,2.35);As.visible=d>0,As.intensity=1.6*d;for(const{light:g,intensity:M}of ku)g.visible=d>0,g.intensity=M*d;const f=Iv(pt.position);f!==bh&&(bh=f,Ev.textContent=f),ri?ri.render():(Uo&&(ot.interiorOn=Mo,ot.torchOn=lr),ot.render(Ze,pt));const p=Math.abs(pt.position.y-Et-gs)>5e-4;r||p||o||ro?qt():js=null}function ad(){const i=Hi[cs[So]].fov??64,e=window.innerWidth/Math.max(1,window.innerHeight),t=Pn.radToDeg(2*Math.atan(Math.tan(Pn.degToRad(27))/e));pt.aspect=e,pt.fov=Do.matches?Math.min(92,Math.max(i,t)):i,pt.updateProjectionMatrix()}function ld(){const i=window.innerWidth,e=Math.max(1,window.innerHeight);ad(),ot.setPixelRatio(Yl(i,e)),ot.setSize(i,e),ri==null||ri.setPixelRatio(ot.getPixelRatio()),ri==null||ri.setSize(i,e),qt()}window.addEventListener("resize",ld);Do.addEventListener("change",ld);Dt("entry");const Rh=new URLSearchParams(location.hash.slice(1)).get("room");Hi[Rh]&&Dt(Rh);
