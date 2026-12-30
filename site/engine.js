(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sh=0,ml=1,rh=2;var ir=1,ah=2,bn=3,gn=0,Ft=1,$t=2,Qn=0,Un=1,Al=2,Bl=3,wl=4,oh=5,$n=100,lh=101,ch=102,hh=103,uh=104,dh=200,fh=201,ph=202,gh=203,Xr=204,qr=205,mh=206,Ah=207,Bh=208,wh=209,_h=210,xh=211,vh=212,yh=213,bh=214,pa=0,ga=1,ma=2,Bi=3,Aa=4,Ba=5,wa=6,_a=7,_l=0,Mh=1,Sh=2,zn=0,Eh=1,Th=2,Rh=3,Ch=4,Ph=5,xa=6,Ih=7;var xl=300,yi=301,bi=302,as=303,va=304,sr=306,wi=1e3,jn=1001,Zr=1002,zt=1003,Nh=1004;var rr=1005;var bt=1006,ya=1007;var Wt=1008;var en=1009,vl=1010,yl=1011,os=1012,ba=1013,ri=1014,An=1015,ai=1016,Ma=1017,Sa=1018,ls=1020,bl=35902,Ml=35899,Sl=1021,El=1022,It=1023,Ji=1026,cs=1027,hs=1028,Ea=1029,ar=1030,Ta=1031;var Ra=1033,or=33776,lr=33777,cr=33778,hr=33779,Ca=35840,Pa=35841,Ia=35842,Na=35843,Da=36196,La=37492,Ua=37496,Fa=37808,Oa=37809,Qa=37810,za=37811,Va=37812,ka=37813,Ha=37814,Wa=37815,Ga=37816,Xa=37817,qa=37818,Za=37819,Ya=37820,Ka=37821,Ja=36492,ja=36494,$a=36495,eo=36283,to=36284,no=36285,io=36286;var Is=2300,Yr=2301,Gr=2302,al=2400,ol=2401,ll=2402;var Dh=3200,Lh=3201;var Tl=0,Uh=1,tn="",Ct="srgb",Fn="srgb-linear",Ns="linear",nt="srgb";var Ai=7680;var cl=519,Fh=512,Oh=513,Qh=514,Rl=515,zh=516,Vh=517,kh=518,Hh=519,hl=35044,Cl=35048;var Pl="300 es",pn=2e3,Ds=2001;var vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=1234567,Cs=Math.PI/180,ji=180/Math.PI;function us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Il(i,e){return(i%e+e)%e}function Sd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ed(i,e,t){return i!==e?(t-i)/(e-i):0}function Ps(i,e,t){return(1-t)*i+t*e}function Td(i,e,t,n){return Ps(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(Il(i,e*2)-e)}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Id(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Dd(i){return i*(.5-Math.random())}function Ld(i){i!==void 0&&(Ic=i);let e=Ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ud(i){return i*Cs}function Fd(i){return i*ji}function Od(i){return(i&i-1)===0&&i!==0}function Qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),g=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*g,o*c);break;case"YXY":i.set(l*g,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*g,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ds={DEG2RAD:Cs,RAD2DEG:ji,generateUUID:us,clamp:We,euclideanModulo:Il,mapLinear:Sd,inverseLerp:Ed,lerp:Ps,damp:Td,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Id,randFloat:Nd,randFloatSpread:Dd,seededRandom:Ld,degToRad:Ud,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:Qd,floorPowerOfTwo:zd,setQuaternionFromProperEuler:Vd,normalize:Lt,denormalize:Yi},Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],g=r[a+1],m=r[a+2],B=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=g,e[t+2]=m,e[t+3]=B;return}if(u!==B||l!==d||c!==g||h!==m){let p=1-o,f=l*d+c*g+h*m+u*B,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let P=Math.sqrt(M),E=Math.atan2(P,f*b);p=Math.sin(p*E)/P,o=Math.sin(o*E)/P}let _=o*b;if(l=l*p+d*_,c=c*p+g*_,h=h*p+m*_,u=u*p+B*_,p===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],g=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*g-c*d,e[t+1]=l*m+h*d+c*u-o*g,e[t+2]=c*m+h*g+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),g=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*g*m,this._y=c*g*u-d*h*m,this._z=c*h*m+d*g*u,this._w=c*h*u-d*g*m;break;case"YXZ":this._x=d*h*u+c*g*m,this._y=c*g*u-d*h*m,this._z=c*h*m-d*g*u,this._w=c*h*u+d*g*m;break;case"ZXY":this._x=d*h*u-c*g*m,this._y=c*g*u+d*h*m,this._z=c*h*m+d*g*u,this._w=c*h*u-d*g*m;break;case"ZYX":this._x=d*h*u-c*g*m,this._y=c*g*u+d*h*m,this._z=c*h*m-d*g*u,this._w=c*h*u+d*g*m;break;case"YZX":this._x=d*h*u+c*g*m,this._y=c*g*u+d*h*m,this._z=c*h*m-d*g*u,this._w=c*h*u-d*g*m;break;case"XZY":this._x=d*h*u-c*g*m,this._y=c*g*u-d*h*m,this._z=c*h*m+d*g*u,this._w=c*h*u+d*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>u){let g=2*Math.sqrt(1+n-o-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-n-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new O,Nc=new Vt,ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],g=n[5],m=n[8],B=s[0],p=s[3],f=s[6],b=s[1],M=s[4],_=s[7],P=s[2],E=s[5],N=s[8];return r[0]=a*B+o*b+l*P,r[3]=a*p+o*M+l*E,r[6]=a*f+o*_+l*N,r[1]=c*B+h*b+u*P,r[4]=c*p+h*M+u*E,r[7]=c*f+h*_+u*N,r[2]=d*B+g*b+m*P,r[5]=d*p+g*M+m*E,r[8]=d*f+g*_+m*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,g=c*r-a*l,m=t*u+n*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/m;return e[0]=u*B,e[1]=(s*c-h*n)*B,e[2]=(o*n-s*a)*B,e[3]=d*B,e[4]=(h*t-s*l)*B,e[5]=(s*r-o*t)*B,e[6]=g*B,e[7]=(n*l-c*t)*B,e[8]=(a*t-n*r)*B,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qo.makeScale(e,t)),this}rotate(e){return this.premultiply(Qo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new ke;function Nl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wh(){let i=Ls("canvas");return i.style.display="block",i}var Dc={};function $i(i){i in Dc||(Dc[i]=!0,console.warn(i))}function Gh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:Lc,fromXYZ:Uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Lc,fromXYZ:Uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var Ke=kd();function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Ls("canvas")),Ui.width=e.width,Ui.height=e.height;let s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hd=0,es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wd=0,Vo=new O,Pt=class i extends vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=bt,a=Wt,o=It,l=en,c=i.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=us(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=xl;Pt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],g=l[5],m=l[9],B=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-B)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+B)<.1&&Math.abs(m+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(g+1)/2,P=(f+1)/2,E=(h+d)/4,N=(u+B)/4,Q=(m+p)/4;return M>_&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=N/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=Q/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=N/r,s=Q/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-m)*(p-m)+(u-B)*(u-B)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(u-B)/b,this.z=(d-h)/b,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jr=class extends vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Pt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),Mr.subVectors(this.max,bs),Fi.subVectors(e.a,bs),Oi.subVectors(e.b,bs),Qi.subVectors(e.c,bs),Gn.subVectors(Oi,Fi),Xn.subVectors(Qi,Oi),fi.subVectors(Fi,Qi);let t=[0,-Gn.z,Gn.y,0,-Xn.z,Xn.y,0,-fi.z,fi.y,Gn.z,0,-Gn.x,Xn.z,0,-Xn.x,fi.z,0,-fi.x,-Gn.y,Gn.x,0,-Xn.y,Xn.x,0,-fi.y,fi.x,0];return!ko(t,Fi,Oi,Qi,Mr)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,Fi,Oi,Qi,Mr))?!1:(Sr.crossVectors(Gn,Xn),t=[Sr.x,Sr.y,Sr.z],ko(t,Fi,Oi,Qi,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tn=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,br=new kt,Fi=new O,Oi=new O,Qi=new O,Gn=new O,Xn=new O,fi=new O,bs=new O,Mr=new O,Sr=new O,pi=new O;function ko(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gd=new kt,Ms=new O,Ho=new O,Kt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Ho)),this.expandByPoint(Ms.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rn=new O,Wo=new O,Er=new O,qn=new O,Go=new O,Tr=new O,Xo=new O,ei=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=qn.dot(this.direction),l=-qn.dot(Er),c=qn.lengthSq(),h=Math.abs(1-a*a),u,d,g,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let B=1/h;u*=B,d*=B,g=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wo).addScaledVector(Er,d),g}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,s,r){Go.subVectors(t,e),Tr.subVectors(n,e),Xo.crossVectors(Go,Tr);let a=this.direction.dot(Xo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);let l=o*this.direction.dot(Tr.crossVectors(qn,Tr));if(l<0)return null;let c=o*this.direction.dot(Go.cross(qn));if(c<0||l+c>a)return null;let h=-o*qn.dot(Xo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,g,m,B,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,g,m,B,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,g,m,B,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=g,f[7]=m,f[11]=B,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,g=a*u,m=o*h,B=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=g+m*c,t[5]=d-B*c,t[9]=-o*l,t[2]=B-d*c,t[6]=m+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,g=l*u,m=c*h,B=c*u;t[0]=d+B*o,t[4]=m*o-g,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=g*o-m,t[6]=B+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,g=l*u,m=c*h,B=c*u;t[0]=d-B*o,t[4]=-a*u,t[8]=m+g*o,t[1]=g+m*o,t[5]=a*h,t[9]=B-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,g=a*u,m=o*h,B=o*u;t[0]=l*h,t[4]=m*c-g,t[8]=d*c+B,t[1]=l*u,t[5]=B*c+d,t[9]=g*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,m=o*l,B=o*c;t[0]=l*h,t[4]=B-d*u,t[8]=m*u+g,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*u+m,t[10]=d-B*u}else if(e.order==="XZY"){let d=a*l,g=a*c,m=o*l,B=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+B,t[5]=a*h,t[9]=g*u-m,t[2]=m*u-g,t[6]=o*h,t[10]=B*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xd,e,qd)}lookAt(e,t,n){let s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Zn.crossVectors(n,Zt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Zn.crossVectors(n,Zt)),Zn.normalize(),Rr.crossVectors(Zt,Zn),s[0]=Zn.x,s[4]=Rr.x,s[8]=Zt.x,s[1]=Zn.y,s[5]=Rr.y,s[9]=Zt.y,s[2]=Zn.z,s[6]=Rr.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],g=n[13],m=n[2],B=n[6],p=n[10],f=n[14],b=n[3],M=n[7],_=n[11],P=n[15],E=s[0],N=s[4],Q=s[8],v=s[12],x=s[1],C=s[5],R=s[9],V=s[13],L=s[2],D=s[6],F=s[10],T=s[14],I=s[3],G=s[7],W=s[11],te=s[15];return r[0]=a*E+o*x+l*L+c*I,r[4]=a*N+o*C+l*D+c*G,r[8]=a*Q+o*R+l*F+c*W,r[12]=a*v+o*V+l*T+c*te,r[1]=h*E+u*x+d*L+g*I,r[5]=h*N+u*C+d*D+g*G,r[9]=h*Q+u*R+d*F+g*W,r[13]=h*v+u*V+d*T+g*te,r[2]=m*E+B*x+p*L+f*I,r[6]=m*N+B*C+p*D+f*G,r[10]=m*Q+B*R+p*F+f*W,r[14]=m*v+B*V+p*T+f*te,r[3]=b*E+M*x+_*L+P*I,r[7]=b*N+M*C+_*D+P*G,r[11]=b*Q+M*R+_*F+P*W,r[15]=b*v+M*V+_*T+P*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],g=e[14],m=e[3],B=e[7],p=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*g-n*l*g)+B*(+t*l*g-t*c*d+r*a*d-s*a*g+s*c*h-r*l*h)+p*(+t*c*u-t*o*g-r*a*u+n*a*g+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],g=e[11],m=e[12],B=e[13],p=e[14],f=e[15],b=u*p*c-B*d*c+B*l*g-o*p*g-u*l*f+o*d*f,M=m*d*c-h*p*c-m*l*g+a*p*g+h*l*f-a*d*f,_=h*B*c-m*u*c+m*o*g-a*B*g-h*o*f+a*u*f,P=m*u*l-h*B*l-m*o*d+a*B*d+h*o*p-a*u*p,E=t*b+n*M+s*_+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return e[0]=b*N,e[1]=(B*d*r-u*p*r-B*s*g+n*p*g+u*s*f-n*d*f)*N,e[2]=(o*p*r-B*l*r+B*s*c-n*p*c-o*s*f+n*l*f)*N,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*g-n*l*g)*N,e[4]=M*N,e[5]=(h*p*r-m*d*r+m*s*g-t*p*g-h*s*f+t*d*f)*N,e[6]=(m*l*r-a*p*r-m*s*c+t*p*c+a*s*f-t*l*f)*N,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*g+t*l*g)*N,e[8]=_*N,e[9]=(m*u*r-h*B*r-m*n*g+t*B*g+h*n*f-t*u*f)*N,e[10]=(a*B*r-m*o*r+m*n*c-t*B*c-a*n*f+t*o*f)*N,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*g-t*o*g)*N,e[12]=P*N,e[13]=(h*B*s-m*u*s+m*n*d-t*B*d-h*n*p+t*u*p)*N,e[14]=(m*o*s-a*B*s-m*n*l+t*B*l+a*n*p-t*o*p)*N,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,g=r*h,m=r*u,B=a*h,p=a*u,f=o*u,b=l*c,M=l*h,_=l*u,P=n.x,E=n.y,N=n.z;return s[0]=(1-(B+f))*P,s[1]=(g+_)*P,s[2]=(m-M)*P,s[3]=0,s[4]=(g-_)*E,s[5]=(1-(d+f))*E,s[6]=(p+b)*E,s[7]=0,s[8]=(m+M)*N,s[9]=(p-b)*N,s[10]=(1-(d+B))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zi.set(s[0],s[1],s[2]).length(),a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);let c=1/r,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s),m,B;if(l)m=r/(a-r),B=a*r/(a-r);else if(o===pn)m=-(a+r)/(a-r),B=-2*a*r/(a-r);else if(o===Ds)m=-a/(a-r),B=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=B,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s),m,B;if(l)m=1/(a-r),B=a/(a-r);else if(o===pn)m=-2/(a-r),B=-(a+r)/(a-r);else if(o===Ds)m=-1/(a-r),B=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=B,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new O,dn=new Xe,Xd=new O(0,0,0),qd=new O(1,1,1),Zn=new O,Rr=new O,Zt=new O,Fc=new Xe,Oc=new Vt,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zd=0,Qc=new O,Vi=new Vt,Cn=new Xe,Cr=new O,Ss=new O,Yd=new O,Kd=new Vt,zc=new O(1,0,0),Vc=new O(0,1,0),kc=new O(0,0,1),Hc={type:"added"},Jd={type:"removed"},ki={type:"childadded",child:null},qo={type:"childremoved",child:null},Et=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new mn,n=new Vt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Ss,Cr,this.up):Cn.lookAt(Cr,Ss,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),qo.child=e,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),g=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new O(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new O,Pn=new O,Zo=new O,In=new O,Hi=new O,Wi=new O,Wc=new O,Yo=new O,Ko=new O,Jo=new O,jo=new ot,$o=new ot,el=new ot,Jn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Pn.subVectors(n,t),Zo.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Pn),l=fn.dot(Zo),c=Pn.dot(Pn),h=Pn.dot(Zo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-g-m,m,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return jo.setScalar(0),$o.setScalar(0),el.setScalar(0),jo.fromBufferAttribute(e,t),$o.fromBufferAttribute(e,n),el.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Pn.subVectors(e,t),fn.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),fn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Wi.subVectors(r,n),Yo.subVectors(e,n);let l=Hi.dot(Yo),c=Wi.dot(Yo);if(l<=0&&c<=0)return t.copy(n);Ko.subVectors(e,s);let h=Hi.dot(Ko),u=Wi.dot(Ko);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Hi,a);Jo.subVectors(e,r);let g=Hi.dot(Jo),m=Wi.dot(Jo);if(m>=0&&g<=m)return t.copy(r);let B=g*c-l*m;if(B<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Wi,o);let p=h*m-g*u;if(p<=0&&u-h>=0&&g-m>=0)return Wc.subVectors(r,s),o=(u-h)/(u-h+(g-m)),t.copy(s).addScaledVector(Wc,o);let f=1/(p+B+d);return a=B*f,o=d*f,t.copy(n).addScaledVector(Hi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Il(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tl(a,r,e+1/3),this.g=tl(a,r,e),this.b=tl(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Ke.workingToColorSpace(Rt.copy(this),e),Math.round(We(Rt.r*255,0,255))*65536+Math.round(We(Rt.g*255,0,255))*256+Math.round(We(Rt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,s=Rt.g,r=Rt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Ct){Ke.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,s=Rt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Pr);let n=Ps(Yn.h,Pr.h,t),s=Ps(Yn.s,Pr.s,t),r=Ps(Yn.l,Pr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new ze;ze.NAMES=Xh;var jd=0,On=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Un,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=qr,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(n.blending=this.blending),this.side!==gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xr&&(n.blendSrc=this.blendSrc),this.blendDst!==qr&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fs=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nn=$d();function $d(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ef(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=We(i,-65504,65504),Nn.floatView[0]=i;let e=Nn.uint32View[0],t=e>>23&511;return Nn.baseTable[t]+((e&8388607)>>Nn.shiftTable[t])}function tf(i){let e=i>>10;return Nn.uint32View[0]=Nn.mantissaTable[Nn.offsetTable[e]+(i&1023)]+Nn.exponentTable[e],Nn.floatView[0]}var _i=class{static toHalfFloat(e){return ef(e)}static fromHalfFloat(e){return tf(e)}},At=new O,Ir=new Ue,nf=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}};var Os=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var on=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=0,an=new Xe,nl=new Et,Gi=new O,Yt=new kt,Es=new kt,vt=new O,Jt=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nl(e)?Qs:Os)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Yt.min,Es.min),Yt.expandByPoint(vt),vt.addVectors(Yt.max,Es.max),Yt.expandByPoint(vt)):(Yt.expandByPoint(Es.min),Yt.expandByPoint(Es.max))}Yt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vt.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(e,c),vt.add(Gi)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Q=0;Q<n.count;Q++)o[Q]=new O,l[Q]=new O;let c=new O,h=new O,u=new O,d=new Ue,g=new Ue,m=new Ue,B=new O,p=new O;function f(Q,v,x){c.fromBufferAttribute(n,Q),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,Q),g.fromBufferAttribute(r,v),m.fromBufferAttribute(r,x),h.sub(c),u.sub(c),g.sub(d),m.sub(d);let C=1/(g.x*m.y-m.x*g.y);isFinite(C)&&(B.copy(h).multiplyScalar(m.y).addScaledVector(u,-g.y).multiplyScalar(C),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(C),o[Q].add(B),o[v].add(B),o[x].add(B),l[Q].add(p),l[v].add(p),l[x].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let Q=0,v=b.length;Q<v;++Q){let x=b[Q],C=x.start,R=x.count;for(let V=C,L=C+R;V<L;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new O,_=new O,P=new O,E=new O;function N(Q){P.fromBufferAttribute(s,Q),E.copy(P);let v=o[Q];M.copy(v),M.sub(P.multiplyScalar(P.dot(v))).normalize(),_.crossVectors(E,v);let C=_.dot(l[Q])<0?-1:1;a.setXYZW(Q,M.x,M.y,M.z,C)}for(let Q=0,v=b.length;Q<v;++Q){let x=b[Q],C=x.start,R=x.count;for(let V=C,L=C+R;V<L;V+=3)N(e.getX(V+0)),N(e.getX(V+1)),N(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,g=e.count;d<g;d+=3){let m=e.getX(d+0),B=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,B),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,B),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(B,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),g=0,m=0;for(let B=0,p=l.length;B<p;B++){o.isInterleavedBufferAttribute?g=l[B]*o.data.stride+o.offset:g=l[B]*h;for(let f=0;f<h;f++)d[m++]=c[g++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=new Xe,gi=new ei,Nr=new Kt,Xc=new O,Dr=new O,Lr=new O,Ur=new O,il=new O,Fr=new O,qc=new O,Or=new O,Mt=class extends Et{constructor(e=new Jt,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(il.fromBufferAttribute(u,e),a?Fr.addScaledVector(il,h):Fr.addScaledVector(il.sub(t),h))}t.add(Fr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(Nr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Nr,Xc)===null||gi.origin.distanceToSquared(Xc)>(e.far-e.near)**2))&&(Gc.copy(r).invert(),gi.copy(e.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,B=d.length;m<B;m++){let p=d[m],f=a[p.materialIndex],b=Math.max(p.start,g.start),M=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let _=b,P=M;_<P;_+=3){let E=o.getX(_),N=o.getX(_+1),Q=o.getX(_+2);s=Qr(this,f,e,n,c,h,u,E,N,Q),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),B=Math.min(o.count,g.start+g.count);for(let p=m,f=B;p<f;p+=3){let b=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=Qr(this,a,e,n,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,B=d.length;m<B;m++){let p=d[m],f=a[p.materialIndex],b=Math.max(p.start,g.start),M=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let _=b,P=M;_<P;_+=3){let E=_,N=_+1,Q=_+2;s=Qr(this,f,e,n,c,h,u,E,N,Q),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),B=Math.min(l.count,g.start+g.count);for(let p=m,f=B;p<f;p+=3){let b=p,M=p+1,_=p+2;s=Qr(this,a,e,n,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function rf(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gn,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Or);return c<t.near||c>t.far?null:{distance:c,point:Or.clone(),object:i}}function Qr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Lr),i.getVertexPosition(c,Ur);let h=rf(i,e,t,n,Dr,Lr,Ur,qc);if(h){let u=new O;Jn.getBarycoord(qc,Dr,Lr,Ur,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,o,l,c,u,new Ue)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,l,c,u,new Ue)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Jn.getNormal(Dr,Lr,Ur,d.normal),h.face=d,h.barycoord=u}return h}var ns=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,g=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(u,2));function m(B,p,f,b,M,_,P,E,N,Q,v){let x=_/N,C=P/Q,R=_/2,V=P/2,L=E/2,D=N+1,F=Q+1,T=0,I=0,G=new O;for(let W=0;W<F;W++){let te=W*C-V;for(let ne=0;ne<D;ne++){let Te=ne*x-R;G[B]=Te*b,G[p]=te*M,G[f]=L,c.push(G.x,G.y,G.z),G[B]=0,G[p]=0,G[f]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(ne/N),u.push(1-W/Q),T+=1}}for(let W=0;W<Q;W++)for(let te=0;te<N;te++){let ne=d+te+D*W,Te=d+te+D*(W+1),Pe=d+(te+1)+D*(W+1),Fe=d+(te+1)+D*W;l.push(ne,Te,Fe),l.push(Te,Pe,Fe),I+=6}o.addGroup(g,I,v),g+=I,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Mi(i[t]);for(let s in n)e[s]=n[s]}return e}function af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var ur={clone:Mi,merge:Nt},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zs=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new O,Zc=new Ue,Yc=new Ue,yt=class extends zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Zc,Yc),t.subVectors(Yc,Zc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xi=-90,qi=1,$r=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yt(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new yt(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new yt(Xi,qi,e,t);a.layers=this.layers,this.add(a);let o=new yt(Xi,qi,e,t);o.layers=this.layers,this.add(o);let l=new yt(Xi,qi,e,t);l.layers=this.layers,this.add(l);let c=new yt(Xi,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let B=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=B,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,g),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vs=class extends Pt{constructor(e=[],t=yi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ea=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Qn});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===Wt&&(t.minFilter=bt),new $r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Dn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},cf={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let B of e.hand.values()){let p=t.getJointPose(B,n),f=this._getHandJoint(c,B);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,m=.005;c.inputState.pinching&&d>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ks=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hs=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ht=class extends Pt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zt,h=zt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Xe,Kc=new Xe,zr=[],Jc=new kt,hf=new Xe,Ts=new Mt,Rs=new Kt,Gs=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Jc.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Jc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Rs.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Kc.multiplyMatrices(n,Zi),Ts.matrixWorld=Kc,Ts.raycast(e,zr);for(let a=0,o=zr.length;a<o;a++){let l=zr[a];l.instanceId=r,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ht(new Float32Array(s*this.count),s,this.count,hs,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sl=new O,uf=new O,df=new ke,Qt=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||df.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Kt,ff=new Ue(.5,.5),Vr=new O,yn=class{constructor(e=new Qt,t=new Qt,n=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],g=r[7],m=r[8],B=r[9],p=r[10],f=r[11],b=r[12],M=r[13],_=r[14],P=r[15];if(s[0].setComponents(c-a,g-h,f-m,P-b).normalize(),s[1].setComponents(c+a,g+h,f+m,P+b).normalize(),s[2].setComponents(c+o,g+u,f+B,P+M).normalize(),s[3].setComponents(c-o,g-u,f-B,P-M).normalize(),n)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,g-d,f-p,P-_).normalize();else if(s[4].setComponents(c-l,g-d,f-p,P-_).normalize(),t===pn)s[5].setComponents(c+l,g+d,f+p,P+_).normalize();else if(t===Ds)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);let t=ff.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vr.x=s.normal.x>0?e.max.x:e.min.x,Vr.y=s.normal.y>0?e.max.y:e.min.y,Vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ta=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jc=new Xe,ul=new ei,kr=new Kt,Hr=new O,Xs=class extends Et{constructor(e=new Jt,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;jc.copy(s).invert(),ul.copy(e.ray).applyMatrix4(jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let m=d,B=g;m<B;m++){let p=c.getX(m);Hr.fromBufferAttribute(u,p),$c(Hr,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=d,B=g;m<B;m++)Hr.fromBufferAttribute(u,m),$c(Hr,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $c(i,e,t,n,s,r,a){let o=ul.distanceSqToPoint(i);if(o<t){let l=new O;ul.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qs=class extends Pt{constructor(e,t,n=ri,s,r,a,o=zt,l=zt,c,h=Ji,u=1){if(h!==Ji&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zs=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xi=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,g=[],m=[],B=[],p=[];for(let f=0;f<h;f++){let b=f*d-a;for(let M=0;M<c;M++){let _=M*u-r;m.push(_,-b,0),B.push(0,0,1),p.push(M/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let M=b+c*f,_=b+c*(f+1),P=b+1+c*(f+1),E=b+1+c*f;g.push(M,_,E),g.push(_,P,E)}this.setIndex(g),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(B,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ss=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ys=class extends ss{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var na=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sa=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=e,o=2*t-n;break;case ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,l=2*n-t;break;case ll:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(n-t)/(s-t),B=m*m,p=B*m,f=-d*p+2*d*B-d*m,b=(1+d)*p+(-1.5-2*d)*B+(-.5+d)*m+1,M=(-1-g)*p+(1.5+g)*B+.5*m,_=g*p-g*B;for(let P=0;P!==o;++P)r[P]=f*a[h+P]+b*a[c+P]+M*a[l+P]+_*a[u+P];return r}},ra=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},aa=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case Gr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,g=u+n;for(let m=0;m!==n;++m){let B=t[u+m];if(B!==t[d+m]||B!==t[g+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[u+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=Yr;var ti=class extends jt{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Is;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="color";var la=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ks=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends jt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Is;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends jt{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],m=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qh=new ua,da=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},js=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rl=new Xe,eh=new O,th=new O,dl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $s=class extends zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fl=class extends dl{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fa=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ll="\\[\\]\\.:\\/",gf=new RegExp("["+Ll+"]","g"),Ul="[^"+Ll+"]",mf="[^"+Ll.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Bf=/(WCOD+)?/.source.replace("WCOD",mf),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),_f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),xf=new RegExp("^"+Af+Bf+wf+_f+"$"),vf=["material","materials","bones","map"],pl=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=pl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fA=new Float32Array(1);var nh=new Xe,tr=class{constructor(e,t,n=0,s=1/0){this.ray=new ei(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,n=[]){return gl(e,this,n,t),n.sort(ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gl(e[s],this,n,t);return n.sort(ih),n}};function ih(i,e){return i.distance-e.distance}function gl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gl(r[a],e,t,!0)}}var rs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nr=class extends vn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Fl(i,e,t,n){let s=yf(n);switch(t){case Sl:return i*e;case hs:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case ar:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case El:return i*e*3/s.components*s.byteLength;case It:return i*e*4/s.components*s.byteLength;case Ra:return i*e*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case Da:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ja:case ja:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(i){switch(i){case en:case vl:return{byteLength:1,components:1};case os:case yl:case ai:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case ri:case ba:case An:return{byteLength:4,components:1};case bl:case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Au(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((g,m)=>g.start-m.start);let d=0;for(let g=1;g<u.length;g++){let m=u[d],B=u[g];B.start<=m.start+m.count+1?m.count=Math.max(m.count,B.start+B.count-m.start):(++d,u[d]=B)}u.length=d+1;for(let g=0,m=u.length;g<m;g++){let B=u[g];i.bufferSubData(c,B.start*h.BYTES_PER_ELEMENT,h,B.start,B.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,M0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Hp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Gp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,jp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Sf,alphahash_pars_fragment:Ef,alphamap_fragment:Tf,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:Pf,aomap_fragment:If,aomap_pars_fragment:Nf,batching_pars_vertex:Df,batching_vertex:Lf,begin_vertex:Uf,beginnormal_vertex:Ff,bsdfs:Of,iridescence_fragment:Qf,bumpmap_pars_fragment:zf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Wf,color_fragment:Gf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Zf,common:Yf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:jf,displacementmap_vertex:$f,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:B0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:p0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:m0,lights_pars_begin:A0,lights_toon_fragment:w0,lights_toon_pars_fragment:_0,lights_phong_fragment:x0,lights_phong_pars_fragment:v0,lights_physical_fragment:y0,lights_physical_pars_fragment:b0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:N0,map_particle_fragment:D0,map_particle_pars_fragment:L0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:Q0,morphnormal_vertex:z0,morphtarget_pars_vertex:V0,morphtarget_vertex:k0,normal_fragment_begin:H0,normal_fragment_maps:W0,normal_pars_fragment:G0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:j0,opaque_fragment:$0,packing:ep,premultiplied_alpha_fragment:tp,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:gp,specularmap_pars_fragment:mp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Bp,transmission_fragment:wp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:vp,uv_vertex:yp,worldpos_vertex:bp,background_vert:Mp,background_frag:Sp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:Rp,cube_frag:Cp,depth_vert:Pp,depth_frag:Ip,distanceRGBA_vert:Np,distanceRGBA_frag:Dp,equirect_vert:Lp,equirect_frag:Up,linedashed_vert:Fp,linedashed_frag:Op,meshbasic_vert:Qp,meshbasic_frag:zp,meshlambert_vert:Vp,meshlambert_frag:kp,meshmatcap_vert:Hp,meshmatcap_frag:Wp,meshnormal_vert:Gp,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:Zp,meshphysical_vert:Yp,meshphysical_frag:Kp,meshtoon_vert:Jp,meshtoon_frag:jp,points_vert:$p,points_frag:eg,shadow_vert:tg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},he={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Mn={basic:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Nt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Nt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Nt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Nt([he.points,he.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Nt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Nt([he.common,he.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Nt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Nt([he.sprite,he.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Nt([he.common,he.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Nt([he.lights,he.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Mn.physical={uniforms:Nt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var so={r:0,b:0,g:0},Si=new mn,rg=new Xe;function ag(i,e,t,n,s,r,a){let o=new ze(0),l=r===!0?0:1,c,h,u=null,d=0,g=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function B(M){let _=!1,P=m(M);P===null?f(o,l):P&&P.isColor&&(f(P,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,_){let P=m(_);P&&(P.isCubeTexture||P.mapping===sr)?(h===void 0&&(h=new Mt(new ns(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Mi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,N,Q){this.matrixWorld.copyPosition(Q.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(_.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(Si)),h.material.toneMapped=Ke.getTransfer(P.colorSpace)!==nt,(u!==P||d!==P.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,g=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Mt(new xi(2,2),new Ut({name:"BackgroundMaterial",uniforms:Mi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(P.colorSpace)!==nt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,g=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(so,Dl(i)),n.buffers.color.setClear(so.r,so.g,so.b,_,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:B,addToRenderList:p,dispose:b}}function og(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(x,C,R,V,L){let D=!1,F=u(V,R,C);r!==F&&(r=F,c(r.object)),D=g(x,V,R,L),D&&m(x,V,R,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(x,C,R,V),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,C,R){let V=R.wireframe===!0,L=n[x.id];L===void 0&&(L={},n[x.id]=L);let D=L[C.id];D===void 0&&(D={},L[C.id]=D);let F=D[V];return F===void 0&&(F=d(l()),D[V]=F),F}function d(x){let C=[],R=[],V=[];for(let L=0;L<t;L++)C[L]=0,R[L]=0,V[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:V,object:x,attributes:{},index:null}}function g(x,C,R,V){let L=r.attributes,D=C.attributes,F=0,T=R.getAttributes();for(let I in T)if(T[I].location>=0){let W=L[I],te=D[I];if(te===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(te=x.instanceColor)),W===void 0||W.attribute!==te||te&&W.data!==te.data)return!0;F++}return r.attributesNum!==F||r.index!==V}function m(x,C,R,V){let L={},D=C.attributes,F=0,T=R.getAttributes();for(let I in T)if(T[I].location>=0){let W=D[I];W===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(W=x.instanceColor));let te={};te.attribute=W,W&&W.data&&(te.data=W.data),L[I]=te,F++}r.attributes=L,r.attributesNum=F,r.index=V}function B(){let x=r.newAttributes;for(let C=0,R=x.length;C<R;C++)x[C]=0}function p(x){f(x,0)}function f(x,C){let R=r.newAttributes,V=r.enabledAttributes,L=r.attributeDivisors;R[x]=1,V[x]===0&&(i.enableVertexAttribArray(x),V[x]=1),L[x]!==C&&(i.vertexAttribDivisor(x,C),L[x]=C)}function b(){let x=r.newAttributes,C=r.enabledAttributes;for(let R=0,V=C.length;R<V;R++)C[R]!==x[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function M(x,C,R,V,L,D,F){F===!0?i.vertexAttribIPointer(x,C,R,L,D):i.vertexAttribPointer(x,C,R,V,L,D)}function _(x,C,R,V){B();let L=V.attributes,D=R.getAttributes(),F=C.defaultAttributeValues;for(let T in D){let I=D[T];if(I.location>=0){let G=L[T];if(G===void 0&&(T==="instanceMatrix"&&x.instanceMatrix&&(G=x.instanceMatrix),T==="instanceColor"&&x.instanceColor&&(G=x.instanceColor)),G!==void 0){let W=G.normalized,te=G.itemSize,ne=e.get(G);if(ne===void 0)continue;let Te=ne.buffer,Pe=ne.type,Fe=ne.bytesPerElement,Z=Pe===i.INT||Pe===i.UNSIGNED_INT||G.gpuType===ba;if(G.isInterleavedBufferAttribute){let J=G.data,ce=J.stride,Ae=G.offset;if(J.isInstancedInterleavedBuffer){for(let _e=0;_e<I.locationSize;_e++)f(I.location+_e,J.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<I.locationSize;_e++)p(I.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let _e=0;_e<I.locationSize;_e++)M(I.location+_e,te/I.locationSize,Pe,W,ce*Fe,(Ae+te/I.locationSize*_e)*Fe,Z)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<I.locationSize;J++)f(I.location+J,G.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<I.locationSize;J++)p(I.location+J);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let J=0;J<I.locationSize;J++)M(I.location+J,te/I.locationSize,Pe,W,te*Fe,te/I.locationSize*J*Fe,Z)}}else if(F!==void 0){let W=F[T];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(I.location,W);break;case 3:i.vertexAttrib3fv(I.location,W);break;case 4:i.vertexAttrib4fv(I.location,W);break;default:i.vertexAttrib1fv(I.location,W)}}}}b()}function P(){Q();for(let x in n){let C=n[x];for(let R in C){let V=C[R];for(let L in V)h(V[L].object),delete V[L];delete C[R]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let R in C){let V=C[R];for(let L in V)h(V[L].object),delete V[L];delete C[R]}delete n[x.id]}function N(x){for(let C in n){let R=n[C];if(R[x.id]===void 0)continue;let V=R[x.id];for(let L in V)h(V[L].object),delete V[L];delete R[x.id]}}function Q(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Q,resetDefaultState:v,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:N,initAttributes:B,enableAttribute:p,disableUnusedAttributes:b}}function lg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m];t.update(g,n,1)}function l(c,h,u,d){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let B=0;B<u;B++)m+=h[B]*d[B];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==It&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let Q=N===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==en&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==An&&!Q)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:m,maxTextureSize:B,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function hg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qt,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||n!==0||s;return s=d,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,g){let m=u.clippingPlanes,B=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,M=b*4,_=f.clippingState||null;l.value=_,_=h(m,d,M,g);for(let P=0;P!==M;++P)_[P]=t[P];f.clippingState=_,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,g,m){let B=u!==null?u.length:0,p=null;if(B!==0){if(p=l.value,m!==!0||p===null){let f=g+B*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,_=g;M!==B;++M,_+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=B,e.numIntersection=0,p}}function ug(i){let e=new WeakMap;function t(a,o){return o===as?a.mapping=yi:o===va&&(a.mapping=bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===as||o===va)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ea(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ps=4,Zh=[.125,.215,.35,.446,.526,.582],Ri=20,Ol=new $s,Yh=new ze,Ql=null,zl=0,Vl=0,kl=!1,Ti=(1+Math.sqrt(5))/2,fs=1/Ti,Kh=[new O(-Ti,fs,0),new O(Ti,fs,0),new O(-fs,0,Ti),new O(fs,0,Ti),new O(0,Ti,-fs),new O(0,Ti,fs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],dg=new O,oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=dg}=r;Ql=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,zl,Vl),this._renderer.xr.enabled=kl,e.scissorTest=!1,ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:ai,format:It,colorSpace:Fn,depthBuffer:!1},s=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fg(r)),this._blurMaterial=pg(r,e,t)}return s}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,s,r){let l=new yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,g=u.toneMapping;u.getClearColor(Yh),u.toneMapping=zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let B=new Fs({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),p=new Mt(new ns,B),f=!1,b=e.background;b?b.isColor&&(B.color.copy(b),e.background=null,f=!0):(B.color.copy(Yh),f=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let P=this._cubeSize;ro(s,_*P,M>2?P:0,P,P),u.setRenderTarget(s),f&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=g,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===yi||e.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ro(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kh[(s-r-1)%Kh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[s],c),d=c.uniforms,g=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ri-1),B=r/m,p=isFinite(r)?1+Math.floor(h*B):Ri;p>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);let f=[],b=0;for(let N=0;N<Ri;++N){let Q=N/B,v=Math.exp(-Q*Q/2);f.push(v),N===0?b+=v:N<p&&(b+=2*v)}for(let N=0;N<f.length;N++)f[N]=f[N]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let _=this._sizeLods[s],P=3*_*(s>M-ps?s-M+ps:0),E=4*(this._cubeSize-_);ro(t,P,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Ol)}};function fg(i){let e=[],t=[],n=[],s=i,r=i-ps+1+Zh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ps?l=Zh[a-i+ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,m=6,B=3,p=2,f=1,b=new Float32Array(B*m*g),M=new Float32Array(p*m*g),_=new Float32Array(f*m*g);for(let E=0;E<g;E++){let N=E%3*2/3-1,Q=E>2?0:-1,v=[N,Q,0,N+2/3,Q,0,N+2/3,Q+1,0,N,Q,0,N+2/3,Q+1,0,N,Q+1,0];b.set(v,B*m*E),M.set(d,p*m*E);let x=[E,E,E,E,E,E];_.set(x,f*m*E)}let P=new Jt;P.setAttribute("position",new Bt(b,B)),P.setAttribute("uv",new Bt(M,p)),P.setAttribute("faceIndex",new Bt(_,f)),e.push(P),s>ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pg(i,e,t){let n=new Float32Array(Ri),s=new O(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function jh(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function $h(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}function gg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===as||l===va,h=l===yi||l===bi;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new oo(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let g=o.image;return c&&g&&g.height>0||h&&g&&s(g)?(t===null&&(t=new oo(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function mg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let g=r.get(d);g&&(e.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER)}function c(u){let d=[],g=u.index,m=u.attributes.position,B=0;if(g!==null){let b=g.array;B=g.version;for(let M=0,_=b.length;M<_;M+=3){let P=b[M+0],E=b[M+1],N=b[M+2];d.push(P,E,E,N,N,P)}}else if(m!==void 0){let b=m.array;B=m.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let P=M+0,E=M+1,N=M+2;d.push(P,E,E,N,N,P)}}else return;let p=new(Nl(d)?Qs:Os)(d,1);p.version=B;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let g=u.index;g!==null&&d.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Bg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,g){i.drawElements(n,g,r,d*a),t.update(g,n,1)}function c(d,g,m){m!==0&&(i.drawElementsInstanced(n,g,r,d*a,m),t.update(g,n,m))}function h(d,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,d,0,m);let p=0;for(let f=0;f<m;f++)p+=g[f];t.update(p,n,1)}function u(d,g,m,B){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/a,g[f],B[f]);else{p.multiDrawElementsInstancedWEBGL(n,g,0,r,d,0,B,0,m);let f=0;for(let b=0;b<m;b++)f+=g[b]*B[b];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let v=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,B=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;g===!0&&(M=1),m===!0&&(M=2),B===!0&&(M=3);let _=o.attributes.position.count*M,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*P*4*u),N=new Us(E,_,P,u);N.type=An,N.needsUpdate=!0;let Q=M*4;for(let x=0;x<u;x++){let C=p[x],R=f[x],V=b[x],L=_*P*4*x;for(let D=0;D<C.count;D++){let F=D*Q;g===!0&&(s.fromBufferAttribute(C,D),E[L+F+0]=s.x,E[L+F+1]=s.y,E[L+F+2]=s.z,E[L+F+3]=0),m===!0&&(s.fromBufferAttribute(R,D),E[L+F+4]=s.x,E[L+F+5]=s.y,E[L+F+6]=s.z,E[L+F+7]=0),B===!0&&(s.fromBufferAttribute(V,D),E[L+F+8]=s.x,E[L+F+9]=s.y,E[L+F+10]=s.z,E[L+F+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Ue(_,P)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let B=0;B<c.length;B++)g+=c[B];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Bu=new Pt,eu=new qs(1,1),wu=new Us,_u=new jr,xu=new Vs,tu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),_t(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),_t(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),_t(t,e)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(wt(t,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),_t(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(wt(t,n))return;su.set(n),i.uniformMatrix3fv(this.addr,!1,su),_t(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(wt(t,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),_t(t,n)}}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),_t(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),_t(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),_t(t,e)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),_t(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),_t(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),_t(t,e)}}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=Rl,r=eu):r=Bu,t.setTexture2D(e||r,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_u,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xu,s)}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wu,s)}function Vg(i){switch(i){case 5126:return vg;case 35664:return yg;case 35665:return bg;case 35666:return Mg;case 35674:return Sg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Ng;case 36294:return Dg;case 36295:return Lg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return zg}}function kg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Wg(i,e){let t=ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Gg(i,e){let t=ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){let t=ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){let t=ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zg(i,e){let t=ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function Kg(i,e){i.uniform2iv(this.addr,e)}function Jg(i,e){i.uniform3iv(this.addr,e)}function jg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function em(i,e){i.uniform2uiv(this.addr,e)}function tm(i,e){i.uniform3uiv(this.addr,e)}function nm(i,e){i.uniform4uiv(this.addr,e)}function im(i,e,t){let n=this.cache,s=e.length,r=co(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bu,r[a])}function sm(i,e,t){let n=this.cache,s=e.length,r=co(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_u,r[a])}function rm(i,e,t){let n=this.cache,s=e.length,r=co(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||xu,r[a])}function am(i,e,t){let n=this.cache,s=e.length,r=co(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wu,r[a])}function om(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Wg;case 35666:return Gg;case 35674:return Xg;case 35675:return qg;case 35676:return Zg;case 5124:case 35670:return Yg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return jg;case 5125:return $g;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=om(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function au(i,e){i.seq.push(e),i.map[e.id]=e}function lm(i,e,t){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),a=Hl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){au(t,c===void 0?new Wl(o,i,e):new Gl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Xl(o),au(t,u)),t=u}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);lm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ou(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cm=37297,hm=0;function um(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lu=new ke;function dm(i){Ke._getMatrix(lu,Ke.workingColorSpace,i);let e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(e),o)}else return r}function fm(i,e){let t=dm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pm(i,e){let t;switch(e){case Eh:t="Linear";break;case Th:t="Reinhard";break;case Rh:t="Cineon";break;case Ch:t="ACESFilmic";break;case xa:t="AgX";break;case Ih:t="Neutral";break;case Ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ao=new O;function gm(){Ke.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function Am(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function dr(i){return i!==""}function hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(wm,xm)}var _m=new Map;function xm(i,e){let t=Ge[e];if(t===void 0){let n=_m.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}var vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(vm,ym)}function ym(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ir?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Mm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yi:case bi:e="ENVMAP_TYPE_CUBE";break;case sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bi&&(e="ENVMAP_MODE_REFRACTION"),e}function Em(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case Mh:e="ENVMAP_BLENDING_MIX";break;case Sh:e="ENVMAP_BLENDING_ADD";break}return e}function Tm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bm(t),c=Mm(t),h=Sm(t),u=Em(t),d=Tm(t),g=mm(t),m=Am(r),B=s.createProgram(),p,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(dr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(p=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==zn?pm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,fm("linearToOutputTexel",t.outputColorSpace),gm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dr).join(`
`)),a=ql(a),a=hu(a,t),a=uu(a,t),o=ql(o),o=hu(o,t),o=uu(o,t),a=du(a),o=du(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+p+a,_=b+f+o,P=ou(s,s.VERTEX_SHADER,M),E=ou(s,s.FRAGMENT_SHADER,_);s.attachShader(B,P),s.attachShader(B,E),t.index0AttributeName!==void 0?s.bindAttribLocation(B,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(B,0,"position"),s.linkProgram(B);function N(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(B)||"",V=s.getShaderInfoLog(P)||"",L=s.getShaderInfoLog(E)||"",D=R.trim(),F=V.trim(),T=L.trim(),I=!0,G=!0;if(s.getProgramParameter(B,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,B,P,E);else{let W=cu(s,P,"vertex"),te=cu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(B,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+te)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||T==="")&&(G=!1);G&&(C.diagnostics={runnable:I,programLog:D,vertexShader:{log:F,prefix:p},fragmentShader:{log:T,prefix:f}})}s.deleteShader(P),s.deleteShader(E),Q=new gs(s,B),v=Bm(s,B)}let Q;this.getUniforms=function(){return Q===void 0&&N(this),Q};let v;this.getAttributes=function(){return v===void 0&&N(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(B,cm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(B),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hm++,this.cacheKey=e,this.usedTimes=1,this.program=B,this.vertexShader=P,this.fragmentShader=E,this}var Cm=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=Cm++,this.code=e,this.usedTimes=0}};function Pm(i,e,t,n,s,r,a){let o=new ts,l=new Zl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,x,C,R,V){let L=R.fog,D=V.geometry,F=v.isMeshStandardMaterial?R.environment:null,T=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),I=T&&T.mapping===sr?T.image.height:null,G=m[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=W!==void 0?W.length:0,ne=0;D.morphAttributes.position!==void 0&&(ne=1),D.morphAttributes.normal!==void 0&&(ne=2),D.morphAttributes.color!==void 0&&(ne=3);let Te,Pe,Fe,Z;if(G){let tt=Mn[G];Te=tt.vertexShader,Pe=tt.fragmentShader}else Te=v.vertexShader,Pe=v.fragmentShader,l.update(v),Fe=l.getVertexShaderID(v),Z=l.getFragmentShaderID(v);let J=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ae=V.isInstancedMesh===!0,_e=V.isBatchedMesh===!0,Oe=!!v.map,$=!!v.matcap,y=!!T,Re=!!v.aoMap,me=!!v.lightMap,Be=!!v.bumpMap,de=!!v.normalMap,qe=!!v.displacementMap,ue=!!v.emissiveMap,Ie=!!v.metalnessMap,ut=!!v.roughnessMap,dt=v.anisotropy>0,S=v.clearcoat>0,A=v.dispersion>0,H=v.iridescence>0,K=v.sheen>0,ee=v.transmission>0,Y=dt&&!!v.anisotropyMap,be=S&&!!v.clearcoatMap,oe=S&&!!v.clearcoatNormalMap,Me=S&&!!v.clearcoatRoughnessMap,Se=H&&!!v.iridescenceMap,re=H&&!!v.iridescenceThicknessMap,ge=K&&!!v.sheenColorMap,Le=K&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,fe=!!v.specularColorMap,He=!!v.specularIntensityMap,U=ee&&!!v.transmissionMap,ae=ee&&!!v.thicknessMap,le=!!v.gradientMap,xe=!!v.alphaMap,ie=v.alphaTest>0,j=!!v.alphaHash,ye=!!v.extensions,Ve=zn;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let at={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:Te,fragmentShader:Pe,defines:v.defines,customVertexShaderID:Fe,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:_e,batchingColor:_e&&V._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,instancingMorph:Ae&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Fn,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:$,envMap:y,envMapMode:y&&T.mapping,envMapCubeUVHeight:I,aoMap:Re,lightMap:me,bumpMap:Be,normalMap:de,displacementMap:d&&qe,emissiveMap:ue,normalMapObjectSpace:de&&v.normalMapType===Uh,normalMapTangentSpace:de&&v.normalMapType===Tl,metalnessMap:Ie,roughnessMap:ut,anisotropy:dt,anisotropyMap:Y,clearcoat:S,clearcoatMap:be,clearcoatNormalMap:oe,clearcoatRoughnessMap:Me,dispersion:A,iridescence:H,iridescenceMap:Se,iridescenceThicknessMap:re,sheen:K,sheenColorMap:ge,sheenRoughnessMap:Le,specularMap:Ee,specularColorMap:fe,specularIntensityMap:He,transmission:ee,transmissionMap:U,thicknessMap:ae,gradientMap:le,opaque:v.transparent===!1&&v.blending===Un&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:ie,alphaHash:j,combine:v.combine,mapUv:Oe&&B(v.map.channel),aoMapUv:Re&&B(v.aoMap.channel),lightMapUv:me&&B(v.lightMap.channel),bumpMapUv:Be&&B(v.bumpMap.channel),normalMapUv:de&&B(v.normalMap.channel),displacementMapUv:qe&&B(v.displacementMap.channel),emissiveMapUv:ue&&B(v.emissiveMap.channel),metalnessMapUv:Ie&&B(v.metalnessMap.channel),roughnessMapUv:ut&&B(v.roughnessMap.channel),anisotropyMapUv:Y&&B(v.anisotropyMap.channel),clearcoatMapUv:be&&B(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&B(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&B(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&B(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&B(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&B(v.sheenColorMap.channel),sheenRoughnessMapUv:Le&&B(v.sheenRoughnessMap.channel),specularMapUv:Ee&&B(v.specularMap.channel),specularColorMapUv:fe&&B(v.specularColorMap.channel),specularIntensityMapUv:He&&B(v.specularIntensityMap.channel),transmissionMapUv:U&&B(v.transmissionMap.channel),thicknessMapUv:ae&&B(v.thicknessMap.channel),alphaMapUv:xe&&B(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||dt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!D.attributes.uv&&(Oe||xe),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:V.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:ue&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$t,flipSided:v.side===Ft,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function f(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)x.push(C),x.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(b(x,v),M(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function b(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function M(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)}function _(v){let x=m[v.type],C;if(x){let R=Mn[x];C=ur.clone(R.uniforms)}else C=v.uniforms;return C}function P(v,x){let C;for(let R=0,V=h.length;R<V;R++){let L=h[R];if(L.cacheKey===x){C=L,++C.usedTimes;break}}return C===void 0&&(C=new Rm(i,x,v,r),h.push(C)),C}function E(v){if(--v.usedTimes===0){let x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function N(v){l.remove(v)}function Q(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:N,programs:h,dispose:Q}}function Im(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,g,m,B,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:g,groupOrder:m,renderOrder:u.renderOrder,z:B,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=g,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=B,f.group=p),e++,f}function o(u,d,g,m,B,p){let f=a(u,d,g,m,B,p);g.transmission>0?n.push(f):g.transparent===!0?s.push(f):t.push(f)}function l(u,d,g,m,B,p){let f=a(u,d,g,m,B,p);g.transmission>0?n.unshift(f):g.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Nm),n.length>1&&n.sort(d||pu),s.length>1&&s.sort(d||pu)}function h(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Dm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gu,i.set(n,[a])):s>=r.length?(a=new gu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ze};break;case"SpotLight":t={position:new O,direction:new O,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Um(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fm=0;function Om(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qm(i){let e=new Lm,t=Um(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Xe,a=new Xe;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let g=0,m=0,B=0,p=0,f=0,b=0,M=0,_=0,P=0,E=0,N=0;c.sort(Om);for(let v=0,x=c.length;v<x;v++){let C=c[v],R=C.color,V=C.intensity,L=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*V,u+=R.g*V,d+=R.b*V;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],V);N++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let T=C.shadow,I=t.get(C);I.shadowIntensity=T.intensity,I.shadowBias=T.bias,I.shadowNormalBias=T.normalBias,I.shadowRadius=T.radius,I.shadowMapSize=T.mapSize,n.directionalShadow[g]=I,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=C.shadow.matrix,b++}n.directional[g]=F,g++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(R).multiplyScalar(V),F.distance=L,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[B]=F;let T=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,T.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[B]=T.matrix,C.castShadow){let I=t.get(C);I.shadowIntensity=T.intensity,I.shadowBias=T.bias,I.shadowNormalBias=T.normalBias,I.shadowRadius=T.radius,I.shadowMapSize=T.mapSize,n.spotShadow[B]=I,n.spotShadowMap[B]=D,_++}B++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(R).multiplyScalar(V),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=F,p++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let T=C.shadow,I=t.get(C);I.shadowIntensity=T.intensity,I.shadowBias=T.bias,I.shadowNormalBias=T.normalBias,I.shadowRadius=T.radius,I.shadowMapSize=T.mapSize,I.shadowCameraNear=T.camera.near,I.shadowCameraFar=T.camera.far,n.pointShadow[m]=I,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=F,m++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(V),F.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[f]=F,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let Q=n.hash;(Q.directionalLength!==g||Q.pointLength!==m||Q.spotLength!==B||Q.rectAreaLength!==p||Q.hemiLength!==f||Q.numDirectionalShadows!==b||Q.numPointShadows!==M||Q.numSpotShadows!==_||Q.numSpotMaps!==P||Q.numLightProbes!==N)&&(n.directional.length=g,n.spot.length=B,n.rectArea.length=p,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=N,Q.directionalLength=g,Q.pointLength=m,Q.spotLength=B,Q.rectAreaLength=p,Q.hemiLength=f,Q.numDirectionalShadows=b,Q.numPointShadows=M,Q.numSpotShadows=_,Q.numSpotMaps=P,Q.numLightProbes=N,n.version=Fm++)}function l(c,h){let u=0,d=0,g=0,m=0,B=0,p=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(M.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let _=n.hemi[B];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),B++}}}return{setup:o,setupView:l,state:n}}function mu(i){let e=new Qm(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function zm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mu(i),e.set(s,[o])):r>=a.length?(o=new mu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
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
}`;function Hm(i,e,t){let n=new yn,s=new Ue,r=new Ue,a=new ot,o=new na({depthPacking:Lh}),l=new ia,c={},h=t.maxTextureSize,u={[gn]:Ft,[Ft]:gn,[$t]:$t},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Vm,fragmentShader:km}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new Jt;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let B=new Mt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let f=this.type;this.render=function(E,N,Q){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Qn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let V=f!==bn&&this.type===bn,L=f===bn&&this.type!==bn;for(let D=0,F=E.length;D<F;D++){let T=E[D],I=T.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let G=I.getFrameExtents();if(s.multiply(G),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,I.mapSize.y=r.y)),I.map===null||V===!0||L===!0){let te=this.type!==bn?{minFilter:zt,magFilter:zt}:{};I.map!==null&&I.map.dispose(),I.map=new ln(s.x,s.y,te),I.map.texture.name=T.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let W=I.getViewportCount();for(let te=0;te<W;te++){let ne=I.getViewport(te);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),R.viewport(a),I.updateMatrices(T,te),n=I.getFrustum(),_(N,Q,I.camera,T,this.type)}I.isPointLightShadow!==!0&&this.type===bn&&b(I,Q),I.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(v,x,C)};function b(E,N){let Q=e.update(B);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(N,null,Q,d,B,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(N,null,Q,g,B,null)}function M(E,N,Q,v){let x=null,C=Q.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)x=C;else if(x=Q.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let R=x.uuid,V=N.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let D=L[V];D===void 0&&(D=x.clone(),L[V]=D,N.addEventListener("dispose",P)),x=D}if(x.visible=N.visible,x.wireframe=N.wireframe,v===bn?x.side=N.shadowSide!==null?N.shadowSide:N.side:x.side=N.shadowSide!==null?N.shadowSide:u[N.side],x.alphaMap=N.alphaMap,x.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,x.map=N.map,x.clipShadows=N.clipShadows,x.clippingPlanes=N.clippingPlanes,x.clipIntersection=N.clipIntersection,x.displacementMap=N.displacementMap,x.displacementScale=N.displacementScale,x.displacementBias=N.displacementBias,x.wireframeLinewidth=N.wireframeLinewidth,x.linewidth=N.linewidth,Q.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=i.properties.get(x);R.light=Q}return x}function _(E,N,Q,v,x){if(E.visible===!1)return;if(E.layers.test(N.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===bn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld);let V=e.update(E),L=E.material;if(Array.isArray(L)){let D=V.groups;for(let F=0,T=D.length;F<T;F++){let I=D[F],G=L[I.materialIndex];if(G&&G.visible){let W=M(E,G,v,x);E.onBeforeShadow(i,E,N,Q,V,W,I),i.renderBufferDirect(Q,null,V,W,E,I),E.onAfterShadow(i,E,N,Q,V,W,I)}}}else if(L.visible){let D=M(E,L,v,x);E.onBeforeShadow(i,E,N,Q,V,D,null),i.renderBufferDirect(Q,null,V,D,E,null),E.onAfterShadow(i,E,N,Q,V,D,null)}}let R=E.children;for(let V=0,L=R.length;V<L;V++)_(R[V],N,Q,v,x)}function P(E){E.target.removeEventListener("dispose",P);for(let Q in c){let v=c[Q],x=E.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var Wm={[pa]:ga,[ma]:wa,[Aa]:_a,[Bi]:Ba,[ga]:pa,[wa]:ma,[_a]:Aa,[Ba]:Bi};function Gm(i,e){function t(){let U=!1,ae=new ot,le=null,xe=new ot(0,0,0,0);return{setMask:function(ie){le!==ie&&!U&&(i.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){U=ie},setClear:function(ie,j,ye,Ve,at){at===!0&&(ie*=Ve,j*=Ve,ye*=Ve),ae.set(ie,j,ye,Ve),xe.equals(ae)===!1&&(i.clearColor(ie,j,ye,Ve),xe.copy(ae))},reset:function(){U=!1,le=null,xe.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,le=null,xe=null,ie=null;return{setReversed:function(j){if(ae!==j){let ye=e.get("EXT_clip_control");j?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ae=j;let Ve=ie;ie=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(j){j?J(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(j){le!==j&&!U&&(i.depthMask(j),le=j)},setFunc:function(j){if(ae&&(j=Wm[j]),xe!==j){switch(j){case pa:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=j}},setLocked:function(j){U=j},setClear:function(j){ie!==j&&(ae&&(j=1-j),i.clearDepth(j),ie=j)},reset:function(){U=!1,le=null,xe=null,ie=null,ae=!1}}}function s(){let U=!1,ae=null,le=null,xe=null,ie=null,j=null,ye=null,Ve=null,at=null;return{setTest:function(tt){U||(tt?J(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(tt){ae!==tt&&!U&&(i.stencilMask(tt),ae=tt)},setFunc:function(tt,En,xn){(le!==tt||xe!==En||ie!==xn)&&(i.stencilFunc(tt,En,xn),le=tt,xe=En,ie=xn)},setOp:function(tt,En,xn){(j!==tt||ye!==En||Ve!==xn)&&(i.stencilOp(tt,En,xn),j=tt,ye=En,Ve=xn)},setLocked:function(tt){U=tt},setClear:function(tt){at!==tt&&(i.clearStencil(tt),at=tt)},reset:function(){U=!1,ae=null,le=null,xe=null,ie=null,j=null,ye=null,Ve=null,at=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,g=[],m=null,B=!1,p=null,f=null,b=null,M=null,_=null,P=null,E=null,N=new ze(0,0,0),Q=0,v=!1,x=null,C=null,R=null,V=null,L=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,T=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(I)[1]),F=T>=1):I.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),F=T>=2);let G=null,W={},te=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),Te=new ot().fromArray(te),Pe=new ot().fromArray(ne);function Fe(U,ae,le,xe){let ie=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<le;ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(ae+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return j}let Z={};Z[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Bi),Be(!1),de(ml),J(i.CULL_FACE),Re(Qn);function J(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ce(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ae(U,ae){return u[U]!==ae?(i.bindFramebuffer(U,ae),u[U]=ae,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function _e(U,ae){let le=g,xe=!1;if(U){le=d.get(ae),le===void 0&&(le=[],d.set(ae,le));let ie=U.textures;if(le.length!==ie.length||le[0]!==i.COLOR_ATTACHMENT0){for(let j=0,ye=ie.length;j<ye;j++)le[j]=i.COLOR_ATTACHMENT0+j;le.length=ie.length,xe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,xe=!0);xe&&i.drawBuffers(le)}function Oe(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let $={[$n]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};$[hh]=i.MIN,$[uh]=i.MAX;let y={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[Xr]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[qr]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[Ah]:i.ONE_MINUS_DST_ALPHA,[xh]:i.CONSTANT_COLOR,[vh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(U,ae,le,xe,ie,j,ye,Ve,at,tt){if(U===Qn){B===!0&&(ce(i.BLEND),B=!1);return}if(B===!1&&(J(i.BLEND),B=!0),U!==oh){if(U!==p||tt!==v){if((f!==$n||_!==$n)&&(i.blendEquation(i.FUNC_ADD),f=$n,_=$n),tt)switch(U){case Un:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,M=null,P=null,E=null,N.set(0,0,0),Q=0,p=U,v=tt}return}ie=ie||ae,j=j||le,ye=ye||xe,(ae!==f||ie!==_)&&(i.blendEquationSeparate($[ae],$[ie]),f=ae,_=ie),(le!==b||xe!==M||j!==P||ye!==E)&&(i.blendFuncSeparate(y[le],y[xe],y[j],y[ye]),b=le,M=xe,P=j,E=ye),(Ve.equals(N)===!1||at!==Q)&&(i.blendColor(Ve.r,Ve.g,Ve.b,at),N.copy(Ve),Q=at),p=U,v=!1}function me(U,ae){U.side===$t?ce(i.CULL_FACE):J(i.CULL_FACE);let le=U.side===Ft;ae&&(le=!le),Be(le),U.blending===Un&&U.transparent===!1?Re(Qn):Re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let xe=U.stencilWrite;o.setTest(xe),xe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function de(U){U!==sh?(J(i.CULL_FACE),U!==C&&(U===ml?i.cullFace(i.BACK):U===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),C=U}function qe(U){U!==R&&(F&&i.lineWidth(U),R=U)}function ue(U,ae,le){U?(J(i.POLYGON_OFFSET_FILL),(V!==ae||L!==le)&&(i.polygonOffset(ae,le),V=ae,L=le)):ce(i.POLYGON_OFFSET_FILL)}function Ie(U){U?J(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function ut(U){U===void 0&&(U=i.TEXTURE0+D-1),G!==U&&(i.activeTexture(U),G=U)}function dt(U,ae,le){le===void 0&&(G===null?le=i.TEXTURE0+D-1:le=G);let xe=W[le];xe===void 0&&(xe={type:void 0,texture:void 0},W[le]=xe),(xe.type!==U||xe.texture!==ae)&&(G!==le&&(i.activeTexture(le),G=le),i.bindTexture(U,ae||Z[U]),xe.type=U,xe.texture=ae)}function S(){let U=W[G];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(U){Te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Te.copy(U))}function Le(U){Pe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Pe.copy(U))}function Ee(U,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let xe=le.get(U);xe===void 0&&(xe=i.getUniformBlockIndex(ae,U.name),le.set(U,xe))}function fe(U,ae){let xe=c.get(ae).get(U);l.get(ae)!==xe&&(i.uniformBlockBinding(ae,xe,U.__bindingPointIndex),l.set(ae,xe))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,W={},u={},d=new WeakMap,g=[],m=null,B=!1,p=null,f=null,b=null,M=null,_=null,P=null,E=null,N=new ze(0,0,0),Q=0,v=!1,x=null,C=null,R=null,V=null,L=null,Te.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ce,bindFramebuffer:Ae,drawBuffers:_e,useProgram:Oe,setBlending:Re,setMaterial:me,setFlipSided:Be,setCullFace:de,setLineWidth:qe,setPolygonOffset:ue,setScissorTest:Ie,activeTexture:ut,bindTexture:dt,unbindTexture:S,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Se,texImage3D:re,updateUBOMapping:Ee,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:Me,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:Y,compressedTexSubImage3D:be,scissor:ge,viewport:Le,reset:He}}function Xm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,h=new WeakMap,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,A){return g?new OffscreenCanvas(S,A):Ls("canvas")}function B(S,A,H){let K=1,ee=dt(S);if((ee.width>H||ee.height>H)&&(K=H/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Y=Math.floor(K*ee.width),be=Math.floor(K*ee.height);u===void 0&&(u=m(Y,be));let oe=A?m(Y,be):u;return oe.width=Y,oe.height=be,oe.getContext("2d").drawImage(S,0,0,Y,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+be+")."),oe}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function p(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(S,A,H,K,ee=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Y=A;if(A===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),A===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),A===i.RGBA){let be=ee?Ns:Ke.getTransfer(K);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=be===nt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(S,A){let H;return S?A===null||A===ri||A===ls?H=i.DEPTH24_STENCIL8:A===An?H=i.DEPTH32F_STENCIL8:A===os&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ri||A===ls?H=i.DEPTH_COMPONENT24:A===An?H=i.DEPTH_COMPONENT32F:A===os&&(H=i.DEPTH_COMPONENT16),H}function P(S,A){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==zt&&S.minFilter!==bt?Math.log2(Math.max(A.width,A.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?A.mipmaps.length:1}function E(S){let A=S.target;A.removeEventListener("dispose",E),Q(A),A.isVideoTexture&&h.delete(A)}function N(S){let A=S.target;A.removeEventListener("dispose",N),x(A)}function Q(S){let A=n.get(S);if(A.__webglInit===void 0)return;let H=S.source,K=d.get(H);if(K){let ee=K[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(S),Object.keys(K).length===0&&d.delete(H)}n.remove(S)}function v(S){let A=n.get(S);i.deleteTexture(A.__webglTexture);let H=S.source,K=d.get(H);delete K[A.__cacheKey],a.memory.textures--}function x(S){let A=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ee=0;ee<A.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=S.textures;for(let K=0,ee=H.length;K<ee;K++){let Y=n.get(H[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(S)}let C=0;function R(){C=0}function V(){let S=C;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),C+=1,S}function L(S){let A=[];return A.push(S.wrapS),A.push(S.wrapT),A.push(S.wrapR||0),A.push(S.magFilter),A.push(S.minFilter),A.push(S.anisotropy),A.push(S.internalFormat),A.push(S.format),A.push(S.type),A.push(S.generateMipmaps),A.push(S.premultiplyAlpha),A.push(S.flipY),A.push(S.unpackAlignment),A.push(S.colorSpace),A.join()}function D(S,A){let H=n.get(S);if(S.isVideoTexture&&Ie(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&H.__version!==S.version){let K=S.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,S,A);return}}else S.isExternalTexture&&(H.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function F(S,A){let H=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&H.__version!==S.version){Z(H,S,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function T(S,A){let H=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&H.__version!==S.version){Z(H,S,A);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function I(S,A){let H=n.get(S);if(S.version>0&&H.__version!==S.version){J(H,S,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let G={[wi]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},W={[zt]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},te={[Fh]:i.NEVER,[Hh]:i.ALWAYS,[Oh]:i.LESS,[Rl]:i.LEQUAL,[Qh]:i.EQUAL,[kh]:i.GEQUAL,[zh]:i.GREATER,[Vh]:i.NOTEQUAL};function ne(S,A){if(A.type===An&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===bt||A.magFilter===ya||A.magFilter===rr||A.magFilter===Wt||A.minFilter===bt||A.minFilter===ya||A.minFilter===rr||A.minFilter===Wt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,G[A.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,G[A.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,G[A.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,W[A.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,W[A.minFilter]),A.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,te[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===zt||A.minFilter!==rr&&A.minFilter!==Wt||A.type===An&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Te(S,A){let H=!1;S.__webglInit===void 0&&(S.__webglInit=!0,A.addEventListener("dispose",E));let K=A.source,ee=d.get(K);ee===void 0&&(ee={},d.set(K,ee));let Y=L(A);if(Y!==S.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[Y].usedTimes++;let be=ee[S.__cacheKey];be!==void 0&&(ee[S.__cacheKey].usedTimes--,be.usedTimes===0&&v(A)),S.__cacheKey=Y,S.__webglTexture=ee[Y].texture}return H}function Pe(S,A,H){return Math.floor(Math.floor(S/H)/A)}function Fe(S,A,H,K){let Y=S.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,K,A.data);else{Y.sort((re,ge)=>re.start-ge.start);let be=0;for(let re=1;re<Y.length;re++){let ge=Y[be],Le=Y[re],Ee=ge.start+ge.count,fe=Pe(Le.start,A.width,4),He=Pe(ge.start,A.width,4);Le.start<=Ee+1&&fe===He&&Pe(Le.start+Le.count-1,A.width,4)===fe?ge.count=Math.max(ge.count,Le.start+Le.count-ge.start):(++be,Y[be]=Le)}Y.length=be+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let re=0,ge=Y.length;re<ge;re++){let Le=Y[re],Ee=Math.floor(Le.start/4),fe=Math.ceil(Le.count/4),He=Ee%A.width,U=Math.floor(Ee/A.width),ae=fe,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,He,U,ae,le,H,K,A.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Z(S,A,H){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let ee=Te(S,A),Y=A.source;t.bindTexture(K,S.__webglTexture,i.TEXTURE0+H);let be=n.get(Y);if(Y.version!==be.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let oe=Ke.getPrimaries(Ke.workingColorSpace),Me=A.colorSpace===tn?null:Ke.getPrimaries(A.colorSpace),Se=A.colorSpace===tn||oe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let re=B(A.image,!1,s.maxTextureSize);re=ut(A,re);let ge=r.convert(A.format,A.colorSpace),Le=r.convert(A.type),Ee=M(A.internalFormat,ge,Le,A.colorSpace,A.isVideoTexture);ne(K,A);let fe,He=A.mipmaps,U=A.isVideoTexture!==!0,ae=be.__version===void 0||ee===!0,le=Y.dataReady,xe=P(A,re);if(A.isDepthTexture)Ee=_(A.format===cs,A.type),ae&&(U?t.texStorage2D(i.TEXTURE_2D,1,Ee,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ee,re.width,re.height,0,ge,Le,null));else if(A.isDataTexture)if(He.length>0){U&&ae&&t.texStorage2D(i.TEXTURE_2D,xe,Ee,He[0].width,He[0].height);for(let ie=0,j=He.length;ie<j;ie++)fe=He[ie],U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe.width,fe.height,ge,Le,fe.data):t.texImage2D(i.TEXTURE_2D,ie,Ee,fe.width,fe.height,0,ge,Le,fe.data);A.generateMipmaps=!1}else U?(ae&&t.texStorage2D(i.TEXTURE_2D,xe,Ee,re.width,re.height),le&&Fe(A,re,ge,Le)):t.texImage2D(i.TEXTURE_2D,0,Ee,re.width,re.height,0,ge,Le,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ee,He[0].width,He[0].height,re.depth);for(let ie=0,j=He.length;ie<j;ie++)if(fe=He[ie],A.format!==It)if(ge!==null)if(U){if(le)if(A.layerUpdates.size>0){let ye=Fl(fe.width,fe.height,A.format,A.type);for(let Ve of A.layerUpdates){let at=fe.data.subarray(Ve*ye/fe.data.BYTES_PER_ELEMENT,(Ve+1)*ye/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ve,fe.width,fe.height,1,ge,at)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,re.depth,ge,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ee,fe.width,fe.height,re.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,re.depth,ge,Le,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ee,fe.width,fe.height,re.depth,0,ge,Le,fe.data)}else{U&&ae&&t.texStorage2D(i.TEXTURE_2D,xe,Ee,He[0].width,He[0].height);for(let ie=0,j=He.length;ie<j;ie++)fe=He[ie],A.format!==It?ge!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,fe.width,fe.height,ge,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ee,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe.width,fe.height,ge,Le,fe.data):t.texImage2D(i.TEXTURE_2D,ie,Ee,fe.width,fe.height,0,ge,Le,fe.data)}else if(A.isDataArrayTexture)if(U){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ee,re.width,re.height,re.depth),le)if(A.layerUpdates.size>0){let ie=Fl(re.width,re.height,A.format,A.type);for(let j of A.layerUpdates){let ye=re.data.subarray(j*ie/re.data.BYTES_PER_ELEMENT,(j+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,re.width,re.height,1,ge,Le,ye)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Le,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,re.width,re.height,re.depth,0,ge,Le,re.data);else if(A.isData3DTexture)U?(ae&&t.texStorage3D(i.TEXTURE_3D,xe,Ee,re.width,re.height,re.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Le,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,re.width,re.height,re.depth,0,ge,Le,re.data);else if(A.isFramebufferTexture){if(ae)if(U)t.texStorage2D(i.TEXTURE_2D,xe,Ee,re.width,re.height);else{let ie=re.width,j=re.height;for(let ye=0;ye<xe;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ee,ie,j,0,ge,Le,null),ie>>=1,j>>=1}}else if(He.length>0){if(U&&ae){let ie=dt(He[0]);t.texStorage2D(i.TEXTURE_2D,xe,Ee,ie.width,ie.height)}for(let ie=0,j=He.length;ie<j;ie++)fe=He[ie],U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ge,Le,fe):t.texImage2D(i.TEXTURE_2D,ie,Ee,ge,Le,fe);A.generateMipmaps=!1}else if(U){if(ae){let ie=dt(re);t.texStorage2D(i.TEXTURE_2D,xe,Ee,ie.width,ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Le,re)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ge,Le,re);p(A)&&f(K),be.__version=Y.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function J(S,A,H){if(A.image.length!==6)return;let K=Te(S,A),ee=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+H);let Y=n.get(ee);if(ee.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let be=Ke.getPrimaries(Ke.workingColorSpace),oe=A.colorSpace===tn?null:Ke.getPrimaries(A.colorSpace),Me=A.colorSpace===tn||be===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Se=A.isCompressedTexture||A.image[0].isCompressedTexture,re=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let j=0;j<6;j++)!Se&&!re?ge[j]=B(A.image[j],!0,s.maxCubemapSize):ge[j]=re?A.image[j].image:A.image[j],ge[j]=ut(A,ge[j]);let Le=ge[0],Ee=r.convert(A.format,A.colorSpace),fe=r.convert(A.type),He=M(A.internalFormat,Ee,fe,A.colorSpace),U=A.isVideoTexture!==!0,ae=Y.__version===void 0||K===!0,le=ee.dataReady,xe=P(A,Le);ne(i.TEXTURE_CUBE_MAP,A);let ie;if(Se){U&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,He,Le.width,Le.height);for(let j=0;j<6;j++){ie=ge[j].mipmaps;for(let ye=0;ye<ie.length;ye++){let Ve=ie[ye];A.format!==It?Ee!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,He,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,Ve.width,Ve.height,Ee,fe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,He,Ve.width,Ve.height,0,Ee,fe,Ve.data)}}}else{if(ie=A.mipmaps,U&&ae){ie.length>0&&xe++;let j=dt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,He,j.width,j.height)}for(let j=0;j<6;j++)if(re){U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ge[j].width,ge[j].height,Ee,fe,ge[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,He,ge[j].width,ge[j].height,0,Ee,fe,ge[j].data);for(let ye=0;ye<ie.length;ye++){let at=ie[ye].image[j].image;U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,at.width,at.height,Ee,fe,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,He,at.width,at.height,0,Ee,fe,at.data)}}else{U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ee,fe,ge[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,He,Ee,fe,ge[j]);for(let ye=0;ye<ie.length;ye++){let Ve=ie[ye];U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,Ee,fe,Ve.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,He,Ee,fe,Ve.image[j])}}}p(A)&&f(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,A.onUpdate&&A.onUpdate(A)}S.__version=A.version}function ce(S,A,H,K,ee,Y){let be=r.convert(H.format,H.colorSpace),oe=r.convert(H.type),Me=M(H.internalFormat,be,oe,H.colorSpace),Se=n.get(A),re=n.get(H);if(re.__renderTarget=A,!Se.__hasExternalTextures){let ge=Math.max(1,A.width>>Y),Le=Math.max(1,A.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,Me,ge,Le,A.depth,0,be,oe,null):t.texImage2D(ee,Y,Me,ge,Le,0,be,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ue(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,re.__webglTexture,0,qe(A)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,re.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(S,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,S),A.depthBuffer){let K=A.depthTexture,ee=K&&K.isDepthTexture?K.type:null,Y=_(A.stencilBuffer,ee),be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=qe(A);ue(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Y,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Y,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Y,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,S)}else{let K=A.textures;for(let ee=0;ee<K.length;ee++){let Y=K[ee],be=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),Me=M(Y.internalFormat,be,oe,Y.colorSpace),Se=qe(A);H&&ue(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Me,A.width,A.height):ue(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,Me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Me,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(S,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);let ee=K.__webglTexture,Y=qe(A);if(A.depthTexture.format===Ji)ue(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(A.depthTexture.format===cs)ue(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Oe(S){let A=n.get(S),H=S.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==S.depthTexture){let K=S.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=K}if(S.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=S.texture.mipmaps;K&&K.length>0?_e(A.__webglFramebuffer[0],S):_e(A.__webglFramebuffer,S)}else if(H){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),Ae(A.__webglDepthbuffer[K],S,!1);else{let ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else{let K=S.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ae(A.__webglDepthbuffer,S,!1);else{let ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(S,A,H){let K=n.get(S);A!==void 0&&ce(K.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Oe(S)}function y(S){let A=S.texture,H=n.get(S),K=n.get(A);S.addEventListener("dispose",N);let ee=S.textures,Y=S.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,a.memory.textures++),Y){H.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[oe]=[];for(let Me=0;Me<A.mipmaps.length;Me++)H.__webglFramebuffer[oe][Me]=i.createFramebuffer()}else H.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)H.__webglFramebuffer[oe]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(be)for(let oe=0,Me=ee.length;oe<Me;oe++){let Se=n.get(ee[oe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ue(S)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){let Me=ee[oe];H.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[oe]);let Se=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),ge=M(Me.internalFormat,Se,re,Me.colorSpace,S.isXRRenderTarget===!0),Le=qe(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,H.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(H.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ne(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)ce(H.__webglFramebuffer[oe][Me],S,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Me);else ce(H.__webglFramebuffer[oe],S,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(A)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let oe=0,Me=ee.length;oe<Me;oe++){let Se=ee[oe],re=n.get(Se),ge=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ge=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),ne(ge,Se),ce(H.__webglFramebuffer,S,Se,i.COLOR_ATTACHMENT0+oe,ge,0),p(Se)&&f(ge)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(oe=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),ne(oe,A),A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)ce(H.__webglFramebuffer[Me],S,A,i.COLOR_ATTACHMENT0,oe,Me);else ce(H.__webglFramebuffer,S,A,i.COLOR_ATTACHMENT0,oe,0);p(A)&&f(oe),t.unbindTexture()}S.depthBuffer&&Oe(S)}function Re(S){let A=S.textures;for(let H=0,K=A.length;H<K;H++){let ee=A[H];if(p(ee)){let Y=b(S),be=n.get(ee).__webglTexture;t.bindTexture(Y,be),f(Y),t.unbindTexture()}}}let me=[],Be=[];function de(S){if(S.samples>0){if(ue(S)===!1){let A=S.textures,H=S.width,K=S.height,ee=i.COLOR_BUFFER_BIT,Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(S),oe=A.length>1;if(oe)for(let Se=0;Se<A.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Me=S.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<A.length;Se++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let re=n.get(A[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,ee,i.NEAREST),l===!0&&(me.length=0,Be.length=0,me.push(i.COLOR_ATTACHMENT0+Se),S.depthBuffer&&S.resolveDepthBuffer===!1&&(me.push(Y),Be.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Se=0;Se<A.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let re=n.get(A[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let A=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function qe(S){return Math.min(s.maxSamples,S.samples)}function ue(S){let A=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ie(S){let A=a.render.frame;h.get(S)!==A&&(h.set(S,A),S.update())}function ut(S,A){let H=S.colorSpace,K=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||H!==Fn&&H!==tn&&(Ke.getTransfer(H)===nt?(K!==It||ee!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function dt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=T,this.setTextureCube=I,this.rebindTextures=$,this.setupRenderTarget=y,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ue}function qm(i,e){function t(n,s=tn){let r,a=Ke.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ml)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===yl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===El)return i.RGB;if(n===It)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===hs)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===ar)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Pa||n===Ia||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===La||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===La)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===Qa||n===za||n===Va||n===ka||n===Ha||n===Wa||n===Ga||n===Xa||n===qa||n===Za||n===Ya||n===Ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===ja||n===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eo||n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:Zm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,g=null,m=null,B=typeof XRWebGLBinding<"u",p=new Kl,f={},b=t.getContextAttributes(),M=null,_=null,P=[],E=[],N=new Ue,Q=null,v=new yt;v.viewport=new ot;let x=new yt;x.viewport=new ot;let C=[v,x],R=new fa,V=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=P[Z];return J===void 0&&(J=new is,P[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=P[Z];return J===void 0&&(J=new is,P[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=P[Z];return J===void 0&&(J=new is,P[Z]=J),J.getHandSpace()};function D(Z){let J=E.indexOf(Z.inputSource);if(J===-1)return;let ce=P[J];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||a),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",T);for(let Z=0;Z<P.length;Z++){let J=E[Z];J!==null&&(E[Z]=null,P[Z].disconnect(J))}V=null,L=null,p.reset();for(let Z in f)delete f[Z];e.setRenderTarget(M),g=null,d=null,u=null,s=null,_=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(Q),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&B&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",T),b.xrCompatible!==!0&&await t.makeXRCompatible(),Q=e.getPixelRatio(),e.getSize(N),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Ae=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?cs:Ji,Ae=b.stencil?ls:ri);let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ln(d.textureWidth,d.textureHeight,{format:It,type:en,depthTexture:new qs(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new ln(g.framebufferWidth,g.framebufferHeight,{format:It,type:en,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function T(Z){for(let J=0;J<Z.removed.length;J++){let ce=Z.removed[J],Ae=E.indexOf(ce);Ae>=0&&(E[Ae]=null,P[Ae].disconnect(ce))}for(let J=0;J<Z.added.length;J++){let ce=Z.added[J],Ae=E.indexOf(ce);if(Ae===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=E.length){E.push(ce),Ae=Oe;break}else if(E[Oe]===null){E[Oe]=ce,Ae=Oe;break}if(Ae===-1)break}let _e=P[Ae];_e&&_e.connect(ce)}}let I=new O,G=new O;function W(Z,J,ce){I.setFromMatrixPosition(J.matrixWorld),G.setFromMatrixPosition(ce.matrixWorld);let Ae=I.distanceTo(G),_e=J.projectionMatrix.elements,Oe=ce.projectionMatrix.elements,$=_e[14]/(_e[10]-1),y=_e[14]/(_e[10]+1),Re=(_e[9]+1)/_e[5],me=(_e[9]-1)/_e[5],Be=(_e[8]-1)/_e[0],de=(Oe[8]+1)/Oe[0],qe=$*Be,ue=$*de,Ie=Ae/(-Be+de),ut=Ie*-Be;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(Ie),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_e[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let dt=$+Ie,S=y+Ie,A=qe-ut,H=ue+(Ae-ut),K=Re*y/S*dt,ee=me*y/S*dt;Z.projectionMatrix.makePerspective(A,H,K,ee,dt,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let J=Z.near,ce=Z.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),R.near=x.near=v.near=J,R.far=x.far=v.far=ce,(V!==R.near||L!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),V=R.near,L=R.far),R.layers.mask=Z.layers.mask|6,v.layers.mask=R.layers.mask&3,x.layers.mask=R.layers.mask&5;let Ae=Z.parent,_e=R.cameras;te(R,Ae);for(let Oe=0;Oe<_e.length;Oe++)te(_e[Oe],Ae);_e.length===2?W(R,v,x):R.projectionMatrix.copy(v.projectionMatrix),ne(Z,R,Ae)};function ne(Z,J,ce){ce===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ji*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Z){return f[Z]};let Te=null;function Pe(Z,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let ce=h.views;g!==null&&(e.setRenderTargetFramebuffer(_,g.framebuffer),e.setRenderTarget(_));let Ae=!1;ce.length!==R.cameras.length&&(R.cameras.length=0,Ae=!0);for(let y=0;y<ce.length;y++){let Re=ce[y],me=null;if(g!==null)me=g.getViewport(Re);else{let de=u.getViewSubImage(d,Re);me=de.viewport,y===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let Be=C[y];Be===void 0&&(Be=new yt,Be.layers.enable(y),Be.viewport=new ot,C[y]=Be),Be.matrix.fromArray(Re.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Re.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(me.x,me.y,me.width,me.height),y===0&&(R.matrix.copy(Be.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ae===!0&&R.cameras.push(Be)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&B){u=n.getBinding();let y=u.getDepthInformation(ce[0]);y&&y.isValid&&y.texture&&p.init(y,s.renderState)}if(_e&&_e.includes("camera-access")&&B){e.state.unbindTexture(),u=n.getBinding();for(let y=0;y<ce.length;y++){let Re=ce[y].camera;if(Re){let me=f[Re];me||(me=new Zs,f[Re]=me);let Be=u.getCameraImage(Re);me.sourceTexture=Be}}}}for(let ce=0;ce<P.length;ce++){let Ae=E[ce],_e=P[ce];Ae!==null&&_e!==void 0&&_e.update(Ae,J,c||a)}Te&&Te(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let Fe=new Au;Fe.setAnimationLoop(Pe),this.setAnimationLoop=function(Z){Te=Z},this.dispose=function(){}}},Ei=new mn,Km=new Xe;function Jm(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Dl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,b,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&g(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),B(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,b,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ft&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ft&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let b=e.get(f),M=b.envMap,_=b.envMapRotation;M&&(p.envMap.value=M,Ei.copy(_),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ei)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,b,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,b){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function B(p,f){let b=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let _=M.program;n.uniformBlockBinding(b,_)}function c(b,M){let _=s[b.id];_===void 0&&(m(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",p));let P=M.program;n.updateUBOMapping(b,P);let E=e.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let M=u();b.__bindingPointIndex=M;let _=i.createBuffer(),P=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],_=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,N=_.length;E<N;E++){let Q=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,x=Q.length;v<x;v++){let C=Q[v];if(g(C,E,v,P)===!0){let R=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],L=0;for(let D=0;D<V.length;D++){let F=V[D],T=B(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,R+L,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,L),L+=T.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(b,M,_,P){let E=b.value,N=M+"_"+_;if(P[N]===void 0)return typeof E=="number"||typeof E=="boolean"?P[N]=E:P[N]=E.clone(),!0;{let Q=P[N];if(typeof E=="number"||typeof E=="boolean"){if(Q!==E)return P[N]=E,!0}else if(Q.equals(E)===!1)return Q.copy(E),!0}return!1}function m(b){let M=b.uniforms,_=0,P=16;for(let N=0,Q=M.length;N<Q;N++){let v=Array.isArray(M[N])?M[N]:[M[N]];for(let x=0,C=v.length;x<C;x++){let R=v[x],V=Array.isArray(R.value)?R.value:[R.value];for(let L=0,D=V.length;L<D;L++){let F=V[L],T=B(F),I=_%P,G=I%T.boundary,W=I+G;_+=G,W!==0&&P-W<T.storage&&(_+=P-W),R.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=T.storage}}}let E=_%P;return E>0&&(_+=P-E),b.__size=_,b.__cache={},this}function B(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){let M=b.target;M.removeEventListener("dispose",p);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var lo=class{constructor(e={}){let{canvas:t=Wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=new Uint32Array(4),B=new Int32Array(4),p=null,f=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,P=!1;this._outputColorSpace=Ct;let E=0,N=0,Q=null,v=-1,x=null,C=new ot,R=new ot,V=null,L=new ze(0),D=0,F=t.width,T=t.height,I=1,G=null,W=null,te=new ot(0,0,F,T),ne=new ot(0,0,F,T),Te=!1,Pe=new yn,Fe=!1,Z=!1,J=new Xe,ce=new O,Ae=new ot,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function $(){return Q===null?I:1}let y=n;function Re(w,z){return t.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ie,!1),y===null){let z="webgl2";if(y=Re(z,w),y===null)throw Re(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let me,Be,de,qe,ue,Ie,ut,dt,S,A,H,K,ee,Y,be,oe,Me,Se,re,ge,Le,Ee,fe,He;function U(){me=new mg(y),me.init(),Ee=new qm(y,me),Be=new cg(y,me,e,Ee),de=new Gm(y,me),Be.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),qe=new wg(y),ue=new Im,Ie=new Xm(y,me,de,ue,Be,Ee,qe),ut=new ug(_),dt=new gg(_),S=new Mf(y),fe=new og(y,S),A=new Ag(y,S,qe,fe),H=new xg(y,A,S,qe),re=new _g(y,Be,Ie),oe=new hg(ue),K=new Pm(_,ut,dt,me,Be,fe,oe),ee=new Jm(_,ue),Y=new Dm,be=new zm(me),Se=new ag(_,ut,dt,de,H,g,l),Me=new Hm(_,H,Be),He=new jm(y,qe,Be,de),ge=new lg(y,me,qe),Le=new Bg(y,me,qe),qe.programs=K.programs,_.capabilities=Be,_.extensions=me,_.properties=ue,_.renderLists=Y,_.shadowMap=Me,_.state=de,_.info=qe}U();let ae=new Jl(_,y);this.xr=ae,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(w){w!==void 0&&(I=w,this.setSize(F,T,!1))},this.getSize=function(w){return w.set(F,T)},this.setSize=function(w,z,X=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,T=z,t.width=Math.floor(w*I),t.height=Math.floor(z*I),X===!0&&(t.style.width=w+"px",t.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(F*I,T*I).floor()},this.setDrawingBufferSize=function(w,z,X){F=w,T=z,I=X,t.width=Math.floor(w*X),t.height=Math.floor(z*X),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(te)},this.setViewport=function(w,z,X,q){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,z,X,q),de.viewport(C.copy(te).multiplyScalar(I).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,z,X,q){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,z,X,q),de.scissor(R.copy(ne).multiplyScalar(I).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(w){de.setScissorTest(Te=w)},this.setOpaqueSort=function(w){G=w},this.setTransparentSort=function(w){W=w},this.getClearColor=function(w){return w.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,X=!0){let q=0;if(w){let k=!1;if(Q!==null){let se=Q.texture.format;k=se===Ra||se===Ta||se===Ea}if(k){let se=Q.texture.type,pe=se===en||se===ri||se===os||se===ls||se===Ma||se===Sa,ve=Se.getClearColor(),we=Se.getClearAlpha(),De=ve.r,Qe=ve.g,Ce=ve.b;pe?(m[0]=De,m[1]=Qe,m[2]=Ce,m[3]=we,y.clearBufferuiv(y.COLOR,0,m)):(B[0]=De,B[1]=Qe,B[2]=Ce,B[3]=we,y.clearBufferiv(y.COLOR,0,B))}else q|=y.COLOR_BUFFER_BIT}z&&(q|=y.DEPTH_BUFFER_BIT),X&&(q|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Se.dispose(),Y.dispose(),be.dispose(),ue.dispose(),ut.dispose(),dt.dispose(),H.dispose(),fe.dispose(),He.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",xn),ae.removeEventListener("sessionend",Sc),ui.stop()};function le(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=qe.autoReset,z=Me.enabled,X=Me.autoUpdate,q=Me.needsUpdate,k=Me.type;U(),qe.autoReset=w,Me.enabled=z,Me.autoUpdate=X,Me.needsUpdate=q,Me.type=k}function ie(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){let z=w.target;z.removeEventListener("dispose",j),ye(z)}function ye(w){Ve(w),ue.remove(w)}function Ve(w){let z=ue.get(w).programs;z!==void 0&&(z.forEach(function(X){K.releaseProgram(X)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,X,q,k,se){z===null&&(z=_e);let pe=k.isMesh&&k.matrixWorld.determinant()<0,ve=_d(w,z,X,q,k);de.setMaterial(q,pe);let we=X.index,De=1;if(q.wireframe===!0){if(we=A.getWireframeAttribute(X),we===void 0)return;De=2}let Qe=X.drawRange,Ce=X.attributes.position,Ze=Qe.start*De,it=(Qe.start+Qe.count)*De;se!==null&&(Ze=Math.max(Ze,se.start*De),it=Math.min(it,(se.start+se.count)*De)),we!==null?(Ze=Math.max(Ze,0),it=Math.min(it,we.count)):Ce!=null&&(Ze=Math.max(Ze,0),it=Math.min(it,Ce.count));let mt=it-Ze;if(mt<0||mt===1/0)return;fe.setup(k,q,ve,X,we);let lt,rt=ge;if(we!==null&&(lt=S.get(we),rt=Le,rt.setIndex(lt)),k.isMesh)q.wireframe===!0?(de.setLineWidth(q.wireframeLinewidth*$()),rt.setMode(y.LINES)):rt.setMode(y.TRIANGLES);else if(k.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),de.setLineWidth(Ne*$()),k.isLineSegments?rt.setMode(y.LINES):k.isLineLoop?rt.setMode(y.LINE_LOOP):rt.setMode(y.LINE_STRIP)}else k.isPoints?rt.setMode(y.POINTS):k.isSprite&&rt.setMode(y.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,ft=k._multiDrawCounts,Je=k._multiDrawCount,Xt=we?S.get(we).bytesPerElement:1,Li=ue.get(q).currentProgram.getUniforms();for(let qt=0;qt<Je;qt++)Li.setValue(y,"_gl_DrawID",qt),rt.render(Ne[qt]/Xt,ft[qt])}else if(k.isInstancedMesh)rt.renderInstances(Ze,mt,k.count);else if(X.isInstancedBufferGeometry){let Ne=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ft=Math.min(X.instanceCount,Ne);rt.renderInstances(Ze,mt,ft)}else rt.render(Ze,mt)};function at(w,z,X){w.transparent===!0&&w.side===$t&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,yr(w,z,X),w.side=gn,w.needsUpdate=!0,yr(w,z,X),w.side=$t):yr(w,z,X)}this.compile=function(w,z,X=null){X===null&&(X=w),f=be.get(X),f.init(z),M.push(f),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),w!==X&&w.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let q=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let se=k.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let ve=se[pe];at(ve,X,k),q.add(ve)}else at(se,X,k),q.add(se)}),f=M.pop(),q},this.compileAsync=function(w,z,X=null){let q=this.compile(w,z,X);return new Promise(k=>{function se(){if(q.forEach(function(pe){ue.get(pe).currentProgram.isReady()&&q.delete(pe)}),q.size===0){k(w);return}setTimeout(se,10)}me.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let tt=null;function En(w){tt&&tt(w)}function xn(){ui.stop()}function Sc(){ui.start()}let ui=new Au;ui.setAnimationLoop(En),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(w){tt=w,ae.setAnimationLoop(w),w===null?ui.stop():ui.start()},ae.addEventListener("sessionstart",xn),ae.addEventListener("sessionend",Sc),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,Q),f=be.get(w,M.length),f.init(z),M.push(f),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Pe.setFromProjectionMatrix(J,pn,z.reversedDepth),Z=this.localClippingEnabled,Fe=oe.init(this.clippingPlanes,Z),p=Y.get(w,b.length),p.init(),b.push(p),ae.enabled===!0&&ae.isPresenting===!0){let se=_.xr.getDepthSensingMesh();se!==null&&Uo(se,z,-1/0,_.sortObjects)}Uo(w,z,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(G,W),Oe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Oe&&Se.addToRenderList(p,w),this.info.render.frame++,Fe===!0&&oe.beginShadows();let X=f.state.shadowsArray;Me.render(X,w,z),Fe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,k=p.transmissive;if(f.setupLights(),z.isArrayCamera){let se=z.cameras;if(k.length>0)for(let pe=0,ve=se.length;pe<ve;pe++){let we=se[pe];Tc(q,k,w,we)}Oe&&Se.render(w);for(let pe=0,ve=se.length;pe<ve;pe++){let we=se[pe];Ec(p,w,we,we.viewport)}}else k.length>0&&Tc(q,k,w,z),Oe&&Se.render(w),Ec(p,w,z);Q!==null&&N===0&&(Ie.updateMultisampleRenderTarget(Q),Ie.updateRenderTargetMipmap(Q)),w.isScene===!0&&w.onAfterRender(_,w,z),fe.resetDefaultState(),v=-1,x=null,M.pop(),M.length>0?(f=M[M.length-1],Fe===!0&&oe.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Uo(w,z,X,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Pe.intersectsSprite(w)){q&&Ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let pe=H.update(w),ve=w.material;ve.visible&&p.push(w,pe,ve,X,Ae.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Pe.intersectsObject(w))){let pe=H.update(w),ve=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ae.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ae.copy(pe.boundingSphere.center)),Ae.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(ve)){let we=pe.groups;for(let De=0,Qe=we.length;De<Qe;De++){let Ce=we[De],Ze=ve[Ce.materialIndex];Ze&&Ze.visible&&p.push(w,pe,Ze,X,Ae.z,Ce)}}else ve.visible&&p.push(w,pe,ve,X,Ae.z,null)}}let se=w.children;for(let pe=0,ve=se.length;pe<ve;pe++)Uo(se[pe],z,X,q)}function Ec(w,z,X,q){let k=w.opaque,se=w.transmissive,pe=w.transparent;f.setupLightsView(X),Fe===!0&&oe.setGlobalState(_.clippingPlanes,X),q&&de.viewport(C.copy(q)),k.length>0&&vr(k,z,X),se.length>0&&vr(se,z,X),pe.length>0&&vr(pe,z,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Tc(w,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new ln(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?ai:en,minFilter:Wt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let se=f.state.transmissionRenderTarget[q.id],pe=q.viewport||C;se.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);let ve=_.getRenderTarget(),we=_.getActiveCubeFace(),De=_.getActiveMipmapLevel();_.setRenderTarget(se),_.getClearColor(L),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Oe&&Se.render(X);let Qe=_.toneMapping;_.toneMapping=zn;let Ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),Fe===!0&&oe.setGlobalState(_.clippingPlanes,q),vr(w,X,q),Ie.updateMultisampleRenderTarget(se),Ie.updateRenderTargetMipmap(se),me.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let it=0,mt=z.length;it<mt;it++){let lt=z[it],rt=lt.object,Ne=lt.geometry,ft=lt.material,Je=lt.group;if(ft.side===$t&&rt.layers.test(q.layers)){let Xt=ft.side;ft.side=Ft,ft.needsUpdate=!0,Rc(rt,X,q,Ne,ft,Je),ft.side=Xt,ft.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ie.updateMultisampleRenderTarget(se),Ie.updateRenderTargetMipmap(se))}_.setRenderTarget(ve,we,De),_.setClearColor(L,D),Ce!==void 0&&(q.viewport=Ce),_.toneMapping=Qe}function vr(w,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,se=w.length;k<se;k++){let pe=w[k],ve=pe.object,we=pe.geometry,De=pe.group,Qe=pe.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),ve.layers.test(X.layers)&&Rc(ve,z,X,we,Qe,De)}}function Rc(w,z,X,q,k,se){w.onBeforeRender(_,z,X,q,k,se),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(_,z,X,q,w,se),k.transparent===!0&&k.side===$t&&k.forceSinglePass===!1?(k.side=Ft,k.needsUpdate=!0,_.renderBufferDirect(X,z,q,k,w,se),k.side=gn,k.needsUpdate=!0,_.renderBufferDirect(X,z,q,k,w,se),k.side=$t):_.renderBufferDirect(X,z,q,k,w,se),w.onAfterRender(_,z,X,q,k,se)}function yr(w,z,X){z.isScene!==!0&&(z=_e);let q=ue.get(w),k=f.state.lights,se=f.state.shadowsArray,pe=k.state.version,ve=K.getParameters(w,k.state,se,z,X),we=K.getProgramCacheKey(ve),De=q.programs;q.environment=w.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(w.isMeshStandardMaterial?dt:ut).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",j),De=new Map,q.programs=De);let Qe=De.get(we);if(Qe!==void 0){if(q.currentProgram===Qe&&q.lightsStateVersion===pe)return Pc(w,ve),Qe}else ve.uniforms=K.getUniforms(w),w.onBeforeCompile(ve,_),Qe=K.acquireProgram(ve,we),De.set(we,Qe),q.uniforms=ve.uniforms;let Ce=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=oe.uniform),Pc(w,ve),q.needsLights=vd(w),q.lightsStateVersion=pe,q.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.lightProbe.value=k.state.probe,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.directionalShadowMap.value=k.state.directionalShadowMap,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotShadowMap.value=k.state.spotShadowMap,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMap.value=k.state.pointShadowMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Qe,q.uniformsList=null,Qe}function Cc(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=gs.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Pc(w,z){let X=ue.get(w);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function _d(w,z,X,q,k){z.isScene!==!0&&(z=_e),Ie.resetTextureUnits();let se=z.fog,pe=q.isMeshStandardMaterial?z.environment:null,ve=Q===null?_.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Fn,we=(q.isMeshStandardMaterial?dt:ut).get(q.envMap||pe),De=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ce=!!X.morphAttributes.position,Ze=!!X.morphAttributes.normal,it=!!X.morphAttributes.color,mt=zn;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(mt=_.toneMapping);let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rt=lt!==void 0?lt.length:0,Ne=ue.get(q),ft=f.state.lights;if(Fe===!0&&(Z===!0||w!==x)){let Dt=w===x&&q.id===v;oe.setState(q,w,Dt)}let Je=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==ft.state.version||Ne.outputColorSpace!==ve||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==we||q.fog===!0&&Ne.fog!==se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==De||Ne.vertexTangents!==Qe||Ne.morphTargets!==Ce||Ne.morphNormals!==Ze||Ne.morphColors!==it||Ne.toneMapping!==mt||Ne.morphTargetsCount!==rt)&&(Je=!0):(Je=!0,Ne.__version=q.version);let Xt=Ne.currentProgram;Je===!0&&(Xt=yr(q,z,k));let Li=!1,qt=!1,ys=!1,pt=Xt.getUniforms(),sn=Ne.uniforms;if(de.useProgram(Xt.program)&&(Li=!0,qt=!0,ys=!0),q.id!==v&&(v=q.id,qt=!0),Li||x!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(y,"projectionMatrix",w.projectionMatrix),pt.setValue(y,"viewMatrix",w.matrixWorldInverse);let Ot=pt.map.cameraPosition;Ot!==void 0&&Ot.setValue(y,ce.setFromMatrixPosition(w.matrixWorld)),Be.logarithmicDepthBuffer&&pt.setValue(y,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(y,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,qt=!0,ys=!0)}if(k.isSkinnedMesh){pt.setOptional(y,k,"bindMatrix"),pt.setOptional(y,k,"bindMatrixInverse");let Dt=k.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(y,"boneTexture",Dt.boneTexture,Ie))}k.isBatchedMesh&&(pt.setOptional(y,k,"batchingTexture"),pt.setValue(y,"batchingTexture",k._matricesTexture,Ie),pt.setOptional(y,k,"batchingIdTexture"),pt.setValue(y,"batchingIdTexture",k._indirectTexture,Ie),pt.setOptional(y,k,"batchingColorTexture"),k._colorsTexture!==null&&pt.setValue(y,"batchingColorTexture",k._colorsTexture,Ie));let rn=X.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&re.update(k,X,Xt),(qt||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,pt.setValue(y,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(sn.envMap.value=we,sn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),qt&&(pt.setValue(y,"toneMappingExposure",_.toneMappingExposure),Ne.needsLights&&xd(sn,ys),se&&q.fog===!0&&ee.refreshFogUniforms(sn,se),ee.refreshMaterialUniforms(sn,q,I,T,f.state.transmissionRenderTarget[w.id]),gs.upload(y,Cc(Ne),sn,Ie)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gs.upload(y,Cc(Ne),sn,Ie),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(y,"center",k.center),pt.setValue(y,"modelViewMatrix",k.modelViewMatrix),pt.setValue(y,"normalMatrix",k.normalMatrix),pt.setValue(y,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Dt=q.uniformsGroups;for(let Ot=0,Fo=Dt.length;Ot<Fo;Ot++){let di=Dt[Ot];He.update(di,Xt),He.bind(di,Xt)}}return Xt}function xd(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function vd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,z,X){let q=ue.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ue.get(w.texture).__webglTexture=z,ue.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let X=ue.get(w);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let yd=y.createFramebuffer();this.setRenderTarget=function(w,z=0,X=0){Q=w,E=z,N=X;let q=!0,k=null,se=!1,pe=!1;if(w){let we=ue.get(w);if(we.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(y.FRAMEBUFFER,null),q=!1;else if(we.__webglFramebuffer===void 0)Ie.setupRenderTarget(w);else if(we.__hasExternalTextures)Ie.rebindTextures(w,ue.get(w.texture).__webglTexture,ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ce=w.depthTexture;if(we.__boundDepthTexture!==Ce){if(Ce!==null&&ue.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);let Qe=ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?k=Qe[z][X]:k=Qe[z],se=!0):w.samples>0&&Ie.useMultisampledRTT(w)===!1?k=ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Qe)?k=Qe[X]:k=Qe,C.copy(w.viewport),R.copy(w.scissor),V=w.scissorTest}else C.copy(te).multiplyScalar(I).floor(),R.copy(ne).multiplyScalar(I).floor(),V=Te;if(X!==0&&(k=yd),de.bindFramebuffer(y.FRAMEBUFFER,k)&&q&&de.drawBuffers(w,k),de.viewport(C),de.scissor(R),de.setScissorTest(V),se){let we=ue.get(w.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,X)}else if(pe){let we=z;for(let De=0;De<w.textures.length;De++){let Qe=ue.get(w.textures[De]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+De,Qe.__webglTexture,X,we)}}else if(w!==null&&X!==0){let we=ue.get(w.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,we.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(w,z,X,q,k,se,pe,ve=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){de.bindFramebuffer(y.FRAMEBUFFER,we);try{let De=w.textures[ve],Qe=De.format,Ce=De.type;if(!Be.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&X>=0&&X<=w.height-k&&(w.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+ve),y.readPixels(z,X,q,k,Ee.convert(Qe),Ee.convert(Ce),se))}finally{let De=Q!==null?ue.get(Q).__webglFramebuffer:null;de.bindFramebuffer(y.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,z,X,q,k,se,pe,ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we)if(z>=0&&z<=w.width-q&&X>=0&&X<=w.height-k){de.bindFramebuffer(y.FRAMEBUFFER,we);let De=w.textures[ve],Qe=De.format,Ce=De.type;if(!Be.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Ze),y.bufferData(y.PIXEL_PACK_BUFFER,se.byteLength,y.STREAM_READ),w.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+ve),y.readPixels(z,X,q,k,Ee.convert(Qe),Ee.convert(Ce),0);let it=Q!==null?ue.get(Q).__webglFramebuffer:null;de.bindFramebuffer(y.FRAMEBUFFER,it);let mt=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Gh(y,mt,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Ze),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,se),y.deleteBuffer(Ze),y.deleteSync(mt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,X=0){let q=Math.pow(2,-X),k=Math.floor(w.image.width*q),se=Math.floor(w.image.height*q),pe=z!==null?z.x:0,ve=z!==null?z.y:0;Ie.setTexture2D(w,0),y.copyTexSubImage2D(y.TEXTURE_2D,X,0,0,pe,ve,k,se),de.unbindTexture()};let bd=y.createFramebuffer(),Md=y.createFramebuffer();this.copyTextureToTexture=function(w,z,X=null,q=null,k=0,se=null){se===null&&(k!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=k,k=0):se=0);let pe,ve,we,De,Qe,Ce,Ze,it,mt,lt=w.isCompressedTexture?w.mipmaps[se]:w.image;if(X!==null)pe=X.max.x-X.min.x,ve=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Qe=X.min.y,Ce=X.isBox3?X.min.z:0;else{let rn=Math.pow(2,-k);pe=Math.floor(lt.width*rn),ve=Math.floor(lt.height*rn),w.isDataArrayTexture?we=lt.depth:w.isData3DTexture?we=Math.floor(lt.depth*rn):we=1,De=0,Qe=0,Ce=0}q!==null?(Ze=q.x,it=q.y,mt=q.z):(Ze=0,it=0,mt=0);let rt=Ee.convert(z.format),Ne=Ee.convert(z.type),ft;z.isData3DTexture?(Ie.setTexture3D(z,0),ft=y.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ie.setTexture2DArray(z,0),ft=y.TEXTURE_2D_ARRAY):(Ie.setTexture2D(z,0),ft=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,z.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,z.unpackAlignment);let Je=y.getParameter(y.UNPACK_ROW_LENGTH),Xt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Li=y.getParameter(y.UNPACK_SKIP_PIXELS),qt=y.getParameter(y.UNPACK_SKIP_ROWS),ys=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,lt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,lt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,De),y.pixelStorei(y.UNPACK_SKIP_ROWS,Qe),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Ce);let pt=w.isDataArrayTexture||w.isData3DTexture,sn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let rn=ue.get(w),Dt=ue.get(z),Ot=ue.get(rn.__renderTarget),Fo=ue.get(Dt.__renderTarget);de.bindFramebuffer(y.READ_FRAMEBUFFER,Ot.__webglFramebuffer),de.bindFramebuffer(y.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let di=0;di<we;di++)pt&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ue.get(w).__webglTexture,k,Ce+di),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ue.get(z).__webglTexture,se,mt+di)),y.blitFramebuffer(De,Qe,pe,ve,Ze,it,pe,ve,y.DEPTH_BUFFER_BIT,y.NEAREST);de.bindFramebuffer(y.READ_FRAMEBUFFER,null),de.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||ue.has(w)){let rn=ue.get(w),Dt=ue.get(z);de.bindFramebuffer(y.READ_FRAMEBUFFER,bd),de.bindFramebuffer(y.DRAW_FRAMEBUFFER,Md);for(let Ot=0;Ot<we;Ot++)pt?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,rn.__webglTexture,k,Ce+Ot):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,rn.__webglTexture,k),sn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Dt.__webglTexture,se,mt+Ot):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Dt.__webglTexture,se),k!==0?y.blitFramebuffer(De,Qe,pe,ve,Ze,it,pe,ve,y.COLOR_BUFFER_BIT,y.NEAREST):sn?y.copyTexSubImage3D(ft,se,Ze,it,mt+Ot,De,Qe,pe,ve):y.copyTexSubImage2D(ft,se,Ze,it,De,Qe,pe,ve);de.bindFramebuffer(y.READ_FRAMEBUFFER,null),de.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else sn?w.isDataTexture||w.isData3DTexture?y.texSubImage3D(ft,se,Ze,it,mt,pe,ve,we,rt,Ne,lt.data):z.isCompressedArrayTexture?y.compressedTexSubImage3D(ft,se,Ze,it,mt,pe,ve,we,rt,lt.data):y.texSubImage3D(ft,se,Ze,it,mt,pe,ve,we,rt,Ne,lt):w.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,se,Ze,it,pe,ve,rt,Ne,lt.data):w.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,se,Ze,it,lt.width,lt.height,rt,lt.data):y.texSubImage2D(y.TEXTURE_2D,se,Ze,it,pe,ve,rt,Ne,lt);y.pixelStorei(y.UNPACK_ROW_LENGTH,Je),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Xt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Li),y.pixelStorei(y.UNPACK_SKIP_ROWS,qt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,ys),se===0&&z.generateMipmaps&&y.generateMipmap(ft),de.unbindTexture()},this.initRenderTarget=function(w){ue.get(w).__webglFramebuffer===void 0&&Ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ie.setTextureCube(w,0):w.isData3DTexture?Ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ie.setTexture2DArray(w,0):Ie.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){E=0,N=0,Q=null,de.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var nn=Uint8Array,As=Uint16Array,$m=Int32Array,vu=new nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yu=new nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),e1=new nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),bu=function(i,e){for(var t=new As(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new $m(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Mu=bu(vu,2),Su=Mu.b,t1=Mu.r;Su[28]=258,t1[258]=28;var Eu=bu(yu,0),n1=Eu.b,C3=Eu.r,tc=new As(32768);for($e=0;$e<32768;++$e)Vn=($e&43690)>>1|($e&21845)<<1,Vn=(Vn&52428)>>2|(Vn&13107)<<2,Vn=(Vn&61680)>>4|(Vn&3855)<<4,tc[$e]=((Vn&65280)>>8|(Vn&255)<<8)>>1;var Vn,$e,fr=(function(i,e,t){for(var n=i.length,s=0,r=new As(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new As(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new As(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[tc[u]>>l]=c}else for(o=new As(n),s=0;s<n;++s)i[s]&&(o[s]=tc[a[i[s]-1]++]>>15-i[s]);return o}),pr=new nn(288);for($e=0;$e<144;++$e)pr[$e]=8;var $e;for($e=144;$e<256;++$e)pr[$e]=9;var $e;for($e=256;$e<280;++$e)pr[$e]=7;var $e;for($e=280;$e<288;++$e)pr[$e]=8;var $e,Tu=new nn(32);for($e=0;$e<32;++$e)Tu[$e]=5;var $e;var i1=fr(pr,9,1);var s1=fr(Tu,5,1),$l=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Bn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ec=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},r1=function(i){return(i+7)/8|0},a1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new nn(i.subarray(e,t))};var o1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],wn=function(i,e,t){var n=new Error(e||o1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,wn),!t)throw n;return n},l1=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new nn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new nn(s*3));var c=function(Oe){var $=t.length;if(Oe>$){var y=new nn(Math.max($*2,Oe));y.set(t),t=y}},h=e.f||0,u=e.p||0,d=e.b||0,g=e.l,m=e.d,B=e.m,p=e.n,f=s*8;do{if(!g){h=Bn(i,u,1);var b=Bn(i,u+1,3);if(u+=3,b)if(b==1)g=i1,m=s1,B=9,p=5;else if(b==2){var E=Bn(i,u,31)+257,N=Bn(i,u+10,15)+4,Q=E+Bn(i,u+5,31)+1;u+=14;for(var v=new nn(Q),x=new nn(19),C=0;C<N;++C)x[e1[C]]=Bn(i,u+C*3,7);u+=N*3;for(var R=$l(x),V=(1<<R)-1,L=fr(x,R,1),C=0;C<Q;){var D=L[Bn(i,u,V)];u+=D&15;var M=D>>4;if(M<16)v[C++]=M;else{var F=0,T=0;for(M==16?(T=3+Bn(i,u,3),u+=2,F=v[C-1]):M==17?(T=3+Bn(i,u,7),u+=3):M==18&&(T=11+Bn(i,u,127),u+=7);T--;)v[C++]=F}}var I=v.subarray(0,E),G=v.subarray(E);B=$l(I),p=$l(G),g=fr(I,B,1),m=fr(G,p,1)}else wn(1);else{var M=r1(u)+4,_=i[M-4]|i[M-3]<<8,P=M+_;if(P>s){l&&wn(0);break}o&&c(d+_),t.set(i.subarray(M,P),d),e.b=d+=_,e.p=u=P*8,e.f=h;continue}if(u>f){l&&wn(0);break}}o&&c(d+131072);for(var W=(1<<B)-1,te=(1<<p)-1,ne=u;;ne=u){var F=g[ec(i,u)&W],Te=F>>4;if(u+=F&15,u>f){l&&wn(0);break}if(F||wn(2),Te<256)t[d++]=Te;else if(Te==256){ne=u,g=null;break}else{var Pe=Te-254;if(Te>264){var C=Te-257,Fe=vu[C];Pe=Bn(i,u,(1<<Fe)-1)+Su[C],u+=Fe}var Z=m[ec(i,u)&te],J=Z>>4;Z||wn(3),u+=Z&15;var G=n1[J];if(J>3){var Fe=yu[J];G+=ec(i,u)&(1<<Fe)-1,u+=Fe}if(u>f){l&&wn(0);break}o&&c(d+131072);var ce=d+Pe;if(d<G){var Ae=r-G,_e=Math.min(G,ce);for(Ae+d<0&&wn(3);d<_e;++d)t[d]=n[Ae+d]}for(;d<ce;++d)t[d]=t[d-G]}}e.l=g,e.p=ne,e.b=d,e.f=h,g&&(h=1,e.m=B,e.d=m,e.n=p)}while(!h);return d!=t.length&&a?a1(t,0,d):t.subarray(0,d)};var c1=new nn(0);var h1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&wn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},u1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function nc(i,e){var t=h1(i);return t+8>i.length&&wn(6,"invalid gzip data"),l1(i.subarray(t,-8),{i:2},e&&e.out||new nn(u1(i)),e&&e.dictionary)}var d1=typeof TextDecoder<"u"&&new TextDecoder,f1=0;try{d1.decode(c1,{stream:!0}),f1=1}catch{}var et=(i,e=document)=>e.querySelector(i),gr=(i,e=document)=>Array.from(e.querySelectorAll(i)),ic=(i,e=!1)=>"./site/img/"+i+(e?"-sm":"")+".webp",p1={back:"M20 12H4m7-7-7 7 7 7",next:"M4 12H20m-7-7 7 7-7 7",out:"M5 19 19 5M5 5h14v14",v:"m6 9 6 6 6-6",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",board:"M3 3h8v18H3zM14 3h7v18h-7zM5 7h4m-4 3h4m7 5h3m-3 3h3",cube:"M12 1 2 6.5v11L12 23l10-5.5v-11zM2 6.5 12 12l10-5.5M12 12v11",layers:"m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5",compass:"M12 3 5 21l7-5 7 5ZM12 3v13",map:"M2 5l6-2 8 2 6-2v16l-6 2-8-2-6 2zM8 3v16m8-14v16",menu:"M2 6h20M2 12h20M2 18h12",close:"M5 5l14 14M5 19 19 5",plus:"M4 12h16M12 4v16",minus:"M4 12h16",fit:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",download:"M12 3v12M6 10l6 6 6-6M3 15v5h18v-5",zoom:"M11 7v8m-4-4h8m4 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM17 17l5 5",eye:"M1.5 12Q12 -3 22.5 12 12 27 1.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM5 20 19 4",point:"M12 21Q5 14 5 10a7 7 0 0 1 14 0q0 4-7 11ZM14.4 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0Z",stack:"M3 3h14v14H3zM7 21h14V7",pause:"M8 4v16M16 4v16",play:"M6 3v18l14-9Z",rotate:"M20 9a8.5 8.5 0 1 0 0 6M21 3v7h-7",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 0 2-2M4 20l2-2m12 0 2 2",night:"M21 15a9 9 0 1 1-12-12A9 9 0 0 0 21 15Z",walk:"M14.5 3.5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 1 1 3.8 0ZM5 13l1-4 6-2 3 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 4-4 3",orbit:"M5 7C.5 13 14 22 19 17S11 2 5 7ZM5 17C0 11 15 1 19 7S10 22 5 17ZM13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",tune:"M3 6h6m4 0h8M9 4h4v4H9zM3 12h11m4 0h3m-7-2h4v4h-4zM3 18h3m4 0h11M6 16h4v4H6z",route:"M4 19h12a4 4 0 1 0 0-8H8a3 3 0 1 1 0-6h12M16 2l4 3-4 3M4 17v4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9a3 3 0 1 1 4 2.8q-1 .2-1 2.2m0 2v1",fly:"M2 11 21 3l-7 19-3-8zm9 3L21 3"},St=(i,e="")=>`<svg class="i ${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${p1[i]}"/></svg>`;var mr=(i,e,t="",n="")=>`<button data-go="${i}" class="${t}">${n?St(n):""}${e}</button>`,sc=(i,e,t="",n=!1)=>`<img class="${t}" src="${ic(i,n)}" alt="${e}" decoding="async" draggable="false">`;var Ru;function Bs(i){let e=et("#toast");e.innerText=i,e.classList.add("up"),clearTimeout(Ru),Ru=setTimeout(()=>e.classList.remove("up"),3300)}function ws(i,{retries:e=2,timeout:t=45e3}={}){let n=s=>new Promise((r,a)=>{let o=document.createElement("script");o.src=s?i+(i.includes("?")?"&":"?")+"retry="+s:i,o.async=!0;let l=!1,c=u=>{l||(l=!0,clearTimeout(h),o.onload=o.onerror=null,o.remove(),u?a(u):r())},h=setTimeout(()=>c(new Error("资源加载超时 "+i)),t);o.onload=()=>c(),o.onerror=()=>c(new Error("无法读取 "+i)),document.head.append(o)}).catch(async r=>{if(s>=e)throw r;return await new Promise(a=>setTimeout(a,350*(s+1))),n(s+1)});return n(0)}var Cu=!1,rc,ho=new Map,uo=new Map,Pu=new Map,kn=window.skyCyclesStatus||(window.skyCyclesStatus={configured:!1,loaded:0,vertices:0,errors:[]}),Iu=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t};async function Nu(){return new URLSearchParams(location.search).get("gi")==="off"?null:(rc||(rc=ws("./site/data/cycles-manifest.js?v=final-review14-2048").then(()=>(kn.configured=!0,kn.disabled=!1,window.skyCyclesManifest)).catch(i=>(kn.errors.push("manifest: "+i.message),null))),rc)}async function Du(i){let e=await Nu();if(!e?.packets?.[i])return Pu;if(uo.has(i))return uo.get(i);if(ho.has(i))return ho.get(i);let t=(async()=>{try{await ws("./site/gi/"+(e.folder?e.folder+"/":"")+i+".js?v="+e.version);let n=window.skyCyclesPackets?.[i];if(!n)throw Error("Missing packet "+i);let s=nc(Iu(n.data));if(s.length!==n.bytes)throw Error("Bad data length "+i);let r=new Map,a=0;for(let o of n.sections){let l=o.v*4;r.set(o.i,{v:o.v,day:s.subarray(a,a+l),night:s.subarray(a+l,a+2*l)}),a+=2*l,kn.vertices+=o.v}if(a!==s.length)throw Error("Section layout mismatch "+i);return delete window.skyCyclesPackets[i],kn.loaded++,uo.set(i,r),r}catch(n){return kn.errors.push(i+": "+n.message),Pu}finally{ho.delete(i)}})();return ho.set(i,t),t}function Lu(i,e,t){!e||e.v!==t.v||e.day.length!==t.v*4||(i.setAttribute("giDay",new Bt(e.day,4,!0)),i.setAttribute("giNight",new Bt(e.night,4,!0)))}function Uu(i){uo.delete(i)}async function g1(i,e,t){for(let n of["ground","upper"])if(!(!i?.projected?.[n]||n==="upper"&&matchMedia("(max-width:700px),(pointer:coarse)").matches))try{await ws("./site/gi/"+(i.folder?i.folder+"/":"")+n+".js?v="+i.version);let s=window.skyCyclesProjected?.[n];if(!s)throw Error("Projected lightmap missing "+n);let r=nc(Iu(s.data)),a=s.w*s.h*4;if(r.length!==2*a)throw Error("Projected lightmap byte mismatch "+n);for(let[o,l]of["D","N"].entries()){let c=new Ht(r.subarray(o*a,(o+1)*a),s.w,s.h,It,en);c.magFilter=bt,c.minFilter=Wt,c.generateMipmaps=!0,c.colorSpace=tn,c.needsUpdate=!0,e["spGI"+(n==="ground"?"Ground":"Upper")+l].value=c}delete window.skyCyclesProjected[n],kn["projection_"+n]=!0,t("light")}catch(s){kn.errors.push(n+": "+s.message)}}function Fu(i,e){i.spGI={value:Cu||new URLSearchParams(location.search).get("gi")==="off"?0:1},i.spGIScale={value:new Ue(16,16)},i.spGIDayTotal={value:0},i.spGIProjDayTotal={value:0},i.spGIProjScale={value:new Ue(16,16)};let t=new Ht(new Uint8Array(4),1,1);t.needsUpdate=!0;for(let n of["GroundD","GroundN","UpperD","UpperN"])i["spGI"+n]={value:t};Nu().then(n=>{n?.scale&&i.spGIScale.value.set(...n.scale),i.spGIDayTotal.value=+!!n?.dayTotal,i.spGIProjDayTotal.value=+!!n?.projectedDayTotal,n?.scale&&i.spGIProjScale.value.set(...n.projectedScale||n.scale),g1(n,i,e),e("light")}),window.skyCyclesCompare={set:n=>{i.spGI.value=Cu?0:+!!n,e("light")},get:()=>i.spGI.value,report:()=>({...kn})}}var cn={source:"temp/Stream/scene.json + mesh.bin (actual evaluated objects 2915 and 5426)",units:"metres, GLTF/Three Y-up",nozzles:[[146.5252,.341,-169.14],[146.458,.341,-169.8228],[146.2588,.341,-170.4794],[145.9353,.341,-171.0845],[145.5001,.341,-171.6148],[144.9697,.341,-172.0501],[144.3646,.341,-172.3735],[143.708,.341,-172.5727],[143.0252,.341,-172.64],[142.3424,.341,-172.5727],[141.6858,.341,-172.3735],[141.0807,.341,-172.0501],[140.5503,.341,-171.6148],[140.1151,.341,-171.0845],[139.7916,.341,-170.4794],[139.5925,.341,-169.8228],[139.5252,.341,-169.14],[139.5925,.341,-168.4572],[139.7916,.341,-167.8006],[140.1151,.341,-167.1955],[140.5503,.341,-166.6651],[141.0807,.341,-166.2298],[141.6858,.341,-165.9064],[142.3424,.341,-165.7072],[143.0252,.341,-165.64],[143.708,.341,-165.7072],[144.3646,.341,-165.9064],[144.9697,.341,-166.2298],[145.5001,.341,-166.6651],[145.9353,.341,-167.1955],[146.2588,.341,-167.8006],[146.458,.341,-168.4572],[144.5656,.341,-169.14],[144.3593,.341,-169.91],[143.7956,.341,-170.4737],[143.0256,.341,-170.68],[142.2556,.341,-170.4737],[141.692,.341,-169.91],[141.4856,.341,-169.14],[141.692,.341,-168.37],[142.2556,.341,-167.8063],[143.0256,.341,-167.6],[143.7956,.341,-167.8063],[144.3593,.341,-168.37],[143.0256,.341,-169.14]],counts:[7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,190],streams:[[0,.7668,-.0684,-.0777],[0,.8022,.0555,-.0632],[0,.7649,.0215,.1164],[0,.6506,-.0371,-.0341],[0,.6524,-.1185,.0449],[0,.7484,-.0832,-.0572],[0,.5214,-.0335,.0108],[1,.8306,.0649,.0025],[1,.9005,-.0592,-.0493],[1,.6739,-.0289,.0334],[1,.7837,.0117,.1373],[1,.7226,.0528,-.1059],[1,.6825,-.1118,.0581],[1,.6111,-.012,.1638],[2,.6199,.0375,-.0603],[2,.8686,.1637,.0653],[2,.6548,.009,-.0442],[2,.6697,.033,-.159],[2,.6161,.0116,-.0759],[2,.9052,.0271,.0788],[2,.8568,.046,-.016],[3,.7505,.0101,-.0983],[3,.6992,-.0195,.0341],[3,.8443,-.0556,.1011],[3,.8714,-.1563,-.0736],[3,.9215,-.0817,-.1064],[3,.6948,.0454,.0154],[3,.847,-.0452,.1557],[4,.6959,.0347,.0566],[4,.807,.0954,.0014],[4,.9225,-.0483,-.1703],[4,.9777,-.0887,-.0472],[4,.8746,-.0604,.0953],[4,.6016,-.028,-.0648],[4,.8456,.1399,-.0465],[5,.8116,-8e-4,-.0304],[5,.9106,-.0287,-.0142],[5,.8594,.049,.0574],[5,.5979,-.0882,-.0341],[5,.7925,.0945,.0184],[5,.7495,-.0485,-.0166],[5,.7081,-.0681,-.0984],[6,.8882,-.1454,-.0145],[6,.8329,.0582,.0423],[6,.8086,-.0128,-.0694],[6,.7994,.1102,.002],[6,.6278,.0247,.1301],[6,.5805,.0245,-.0385],[6,.6772,-.0439,.023],[7,.7482,.0219,-.0854],[7,.588,-.0459,.0571],[7,.5933,-.0941,.1034],[7,.7656,.0668,-.026],[7,.6022,.0978,-.0632],[7,.6266,.1297,.0956],[7,.7816,-.1126,-.0459],[8,.7305,.0117,-.0456],[8,.8881,-.0384,.0282],[8,.7845,-.077,-.1032],[8,.6306,.1071,.0356],[8,.8297,.0843,.0671],[8,.7187,-.0244,.0357],[8,.8333,.0558,-.0132],[9,.9203,.0275,.0167],[9,1.0095,.0586,-.1455],[9,.693,-.0107,.0312],[9,.7297,-.0968,-.0266],[9,.6296,-.0632,.0233],[9,.724,-.0377,.0038],[9,.9121,-.0359,.1468],[10,.6842,.0096,-.0256],[10,.6059,.0435,.0787],[10,.807,-.0499,-.0567],[10,.9408,-.0189,-.0459],[10,.8596,.0384,.044],[10,1.0052,.0063,.029],[10,.892,.1224,-.0174],[11,.6865,-.0474,-.033],[11,.8559,-.1746,-.0118],[11,.8412,-.107,.1278],[11,.7337,.0456,-.0935],[11,.9734,-.045,-.111],[11,.699,.0526,-.021],[11,.9319,-.0185,-.0341],[12,.8361,-.0108,-.0665],[12,.9052,-.0083,-.1438],[12,.6573,.0322,-9e-4],[12,.6919,.0149,.0385],[12,.9566,-.0289,.1591],[12,.5927,-.0549,-.0032],[12,.977,.0123,.0782],[13,.7711,-.125,-.0653],[13,.9057,-.1796,.0099],[13,.8745,.0124,-.0932],[13,.8342,.0172,.0922],[13,.7665,.0184,-.0205],[13,.8555,.0652,.0352],[13,.9071,.0168,-.1177],[14,.7494,.0304,-.0961],[14,.5854,.0795,.081],[14,.8301,-.1355,-.0602],[14,.8231,.0262,-.1225],[14,.6632,.0914,.0034],[14,.9278,-.0421,-.0733],[14,.8774,.0284,-.0952],[15,.5757,.0382,.0136],[15,.8976,.0924,.0199],[15,.6064,-.0559,.0018],[15,.7153,.1583,-.0159],[15,.6106,-.0052,-.1075],[15,.7816,-.0162,-.0258],[15,.6481,.0126,-.0347],[16,.9707,.0558,-.0292],[16,.7886,.0036,-.0219],[16,.8527,-.0377,-.1768],[16,.9627,.0606,-.0641],[16,.6653,-.0759,.0245],[16,.9415,.1041,.0436],[16,.8356,.0896,-.0605],[17,.9153,-.0393,.0622],[17,.6933,-.1033,-.0413],[17,.6849,.1203,.1297],[17,.7948,-.0378,-.0936],[17,.7078,.1086,-.0271],[17,.6103,-.1033,-.0652],[17,.6985,-.077,-.0339],[18,.9573,.0245,-.0401],[18,.9885,-.0069,.1464],[18,.5938,-.0991,-.1457],[18,.7443,-.0676,.0322],[18,1.0041,-.009,.04],[18,.6224,-.0298,.0297],[18,.8069,.0862,.0172],[19,.6455,-.0139,-.0798],[19,.9757,.0367,-.0859],[19,.7142,.0162,-.0281],[19,.6653,.0199,-.0528],[19,.8401,.068,-.0247],[19,.5985,.0534,-.1312],[19,.7405,-.0889,.1216],[20,.8992,-.0098,.0456],[20,.635,-.0383,.1056],[20,.6229,-.0553,-.0967],[20,.9296,.1166,-.0741],[20,.6037,-.1374,-.1002],[20,.5492,.0209,.023],[20,.9389,-.0133,.0524],[21,.8195,.0267,-.0075],[21,.8111,-.003,-.0311],[21,.7277,.0463,-.0794],[21,.8903,.0388,.0505],[21,.9663,.0507,.0502],[21,.9502,.1354,.0841],[21,.954,-.1033,-.067],[22,.8021,-.0371,-.1209],[22,.7871,.0121,.0532],[22,.7684,-.0971,.1026],[22,.9088,.0893,-.108],[22,.7584,.112,-.0616],[22,.7742,-.0272,.1027],[22,.7533,.116,.0239],[23,.7057,.0134,.0219],[23,.7032,.0145,-.0858],[23,.9152,.0278,-.1581],[23,.8545,.0305,-.0018],[23,.965,-.0635,-.1311],[23,.7981,.0365,.038],[23,.9681,-.0107,-.1026],[24,.6925,.0544,.0245],[24,.8689,-.0582,-.0187],[24,.9362,.0137,-.0655],[24,.7392,-.0334,-.0093],[24,.9289,-.0494,.0609],[24,.6059,-.0869,-.0029],[24,.806,.0638,-.0055],[25,.7901,-.0017,-.0701],[25,.9452,-.061,-.0332],[25,.5558,.0097,.0848],[25,.9224,.1039,.0356],[25,.7398,.0593,.0047],[25,.8481,.0461,.0347],[25,.5941,-.0576,.0346],[26,.7102,.1135,.0513],[26,.7368,-.043,.0799],[26,.9198,-.0056,-.0801],[26,.8121,-.1757,-.0154],[26,.9942,.002,.1432],[26,.7453,-.0343,.0034],[26,.8216,-.0461,-.1037],[27,.7594,.0451,-.0171],[27,.8711,.0536,-.0781],[27,.7469,-.0179,-.0631],[27,.7114,-.0713,.0418],[27,.9721,.0831,-.1135],[27,.8924,.029,.1159],[27,.8383,-.0831,-.0412],[28,.7017,-.0374,-.1316],[28,.66,-.0919,-.1115],[28,.7444,-.0152,.0509],[28,.8523,-.0878,.068],[28,.6952,.0907,-.0233],[28,.876,-.0098,-.0612],[28,.729,.0402,.0941],[29,.9348,.1201,.0837],[29,.651,.0623,-.1442],[29,.7679,-.0019,.073],[29,.874,-.0693,-.0057],[29,.5324,.0832,.0572],[29,.7677,-.1081,.0231],[29,.7605,.0603,-.0367],[30,.8493,.1086,-.1223],[30,.7508,.0796,-.0185],[30,.5948,.0077,.0715],[30,.6117,.0889,.0877],[30,.8008,-.1217,-.0164],[30,.7121,-.0424,-.132],[30,.824,-.0074,-.0843],[31,.7051,-.0912,-.0667],[31,.9391,-.0616,.1425],[31,.696,.0776,.0181],[31,1.005,.0993,.1299],[31,.6131,.0542,-.113],[31,.6621,-.1477,.1062],[31,.9663,-.0401,.0536],[32,1.7127,.0929,-.1106],[32,1.5504,-.0624,.0532],[32,1.9691,.008,.1582],[32,1.9165,-.2334,-.0223],[32,1.2818,-.0062,.1123],[32,2.0664,.1899,.2629],[32,1.7119,.2334,-.0775],[33,1.4785,.1114,.232],[33,1.776,.0104,.0523],[33,1.8263,-.0208,-.0736],[33,1.6507,-.2089,.1238],[33,1.6226,.199,-.0987],[33,2.0445,-.0516,.0728],[33,1.9334,-.0953,-.0382],[34,1.7922,.1651,.1052],[34,1.3174,-.1108,.2803],[34,1.4994,-.2935,.2381],[34,1.62,-.1078,-.127],[34,1.9008,-.0951,-.2772],[34,1.6425,-.0796,-.1629],[34,1.4615,.2924,.1754],[35,1.8479,.1015,.048],[35,1.4505,-.1897,-.1921],[35,1.8313,-.0521,-.0386],[35,1.3402,-.1809,-.2448],[35,1.4199,.2902,.075],[35,1.4825,.2655,.2461],[35,1.8539,.0406,-.2444],[36,1.7576,.0885,-.1096],[36,1.5791,.0047,-.3088],[36,1.2669,.094,-.0402],[36,1.925,-.1101,.1046],[36,1.5946,-.0816,.0607],[36,1.24,.0834,.1027],[36,2.0548,-.0538,-.2892],[37,1.4366,.1777,-.2137],[37,1.5765,.3485,.0626],[37,1.5208,.0924,-.3148],[37,1.4141,.0728,-.0678],[37,1.8463,.0716,-.091],[37,1.458,-.0323,-.0468],[37,1.6088,.2832,-.0694],[38,1.1942,-.0924,.0505],[38,1.6635,.0776,-.1796],[38,1.926,.1059,.133],[38,1.6175,-.1218,.1516],[38,1.866,-.1528,.1741],[38,1.9634,-.1541,-.0744],[38,1.417,.0151,-.1201],[39,1.5831,.1233,-.2727],[39,1.6227,.0739,.0076],[39,1.6141,.0299,.0658],[39,1.9621,.0241,-.1189],[39,1.2811,.0508,-.3743],[39,1.5852,.048,.0593],[39,1.9088,-.0334,.0605],[40,1.4759,.067,.0132],[40,1.4974,.1374,.2671],[40,1.2041,-.0999,-.047],[40,1.6496,.1725,-.2504],[40,1.3951,-.127,.2057],[40,1.3365,.0939,.0091],[40,1.9214,-.0977,.1912],[41,1.8114,.0431,-.0523],[41,1.5846,-.1487,.0282],[41,1.6586,-.0985,.1877],[41,1.7678,.1289,.2077],[41,1.7397,-.2443,.1841],[41,1.3554,.2432,.1686],[41,1.9978,-.129,.2495],[42,1.3658,-.0149,-.0715],[42,2.0858,.0201,-.3098],[42,1.4804,.1545,.2128],[42,1.3223,.1085,.119],[42,1.4302,-.0114,.1575],[42,1.5429,.0278,.0498],[42,1.5079,.1286,.0813],[43,1.5994,.2295,.1285],[43,1.6763,.0511,.0454],[43,1.458,.0842,-.1763],[43,2.0737,-.0273,-.3014],[43,1.54,.0754,.1935],[43,1.4798,-.1221,.002],[43,1.2937,-.0286,-.0497],[44,3.3398,-.6587,-.5453],[44,3.5813,.5848,-.2296],[44,4.4705,-.1247,-.1865],[44,4.5575,.137,-.1528],[44,4.1018,-.2877,-.0684],[44,4.661,-.3971,.0886],[44,4.3641,.1272,.8327],[44,4.4715,.0918,.1889],[44,3.9667,.3083,-.0157],[44,3.2842,.7263,-.2127],[44,4.2054,-.3611,-.3301],[44,4.1927,.1617,-.2018],[44,3.4649,.578,-.5579],[44,4.5913,-.3591,.7677],[44,3.8814,-.1686,.2301],[44,3.6683,.3206,.4087],[44,4.6462,-.3305,-.1452],[44,4.0068,-.3353,-.3748],[44,3.8839,.0465,-.2422],[44,4.5428,-.0406,.2091],[44,4.7812,.0041,-.1927],[44,3.2407,-.1143,-.7747],[44,2.9624,-.1308,-.5111],[44,4.5605,.4259,-.4354],[44,3.1579,.3939,-.2605],[44,3.5505,-.3985,-.1172],[44,3.7662,.4334,.2923],[44,4.7455,.5832,-.3813],[44,4.3753,-.2661,.2232],[44,4.7455,.1966,-.2628],[44,3.9384,-.0734,.5667],[44,4.565,-.8272,-.2538],[44,4.087,-.488,.225],[44,3.1303,-.1166,.0941],[44,3.304,-.284,-.1193],[44,4.5556,-.1802,.0047],[44,4.4868,.3401,-.2312],[44,4.8862,-.4484,.5182],[44,3.012,-.0534,.1496],[44,4.7894,.5094,-.2885],[44,2.6943,-.1522,.0499],[44,4.4497,.2674,-.4352],[44,4.1695,.2585,-.3782],[44,3.6994,-.1423,.6766],[44,3.5126,.6834,.0954],[44,3.9849,.2992,-.4287],[44,4.5117,.1635,-.0526],[44,4.8418,.5631,.0826],[44,3.5552,.4159,-.3892],[44,3.9493,-.3071,.6477],[44,3.7214,.1062,.1581],[44,3.023,.0517,.7309],[44,4.1714,-.061,.2821],[44,3.2001,-.3241,.4177],[44,3.9741,-.3581,-.1135],[44,3.6938,.0314,.1319],[44,3.617,-.2593,.0542],[44,3.0929,.1625,-.4132],[44,4.7527,-.5893,-.0046],[44,4.0221,.1062,.2223],[44,3.1637,.0841,-.5345],[44,4.8113,.327,.6571],[44,4.3763,.1906,.2378],[44,3.7157,.4339,.3159],[44,3.8816,.2646,.2942],[44,3.9251,.6146,-.4402],[44,3.0114,-.2217,.6797],[44,4.3273,.3497,-.339],[44,4.0854,.5904,-.144],[44,4.8011,.5275,-.2864],[44,3.8266,.7018,-.1225],[44,3.0404,-.4663,.57],[44,3.9616,-.1222,.1211],[44,3.7131,-.3784,-.0863],[44,3.0644,.1826,.3621],[44,4.3511,.2326,-.2703],[44,4.2682,-.3981,.1857],[44,3.2115,.51,.0293],[44,3.773,.3499,-.7188],[44,4.1303,.221,-.7137],[44,3.5889,.3787,-.334],[44,3.2047,.6119,.2732],[44,3.9627,-.2072,.0967],[44,4.4072,.0568,.4818],[44,3.036,.4969,-.3291],[44,3.3162,.2907,-.6871],[44,3.1747,-.6916,.4884],[44,4.0692,.4099,-.3673],[44,4.627,.0743,-.5132],[44,3.6977,.6848,-.3998],[44,3.6408,-.6363,.4774],[44,3.3131,.1753,.4716],[44,4.1499,.0746,.3448],[44,4.0682,-.233,.3442],[44,3.1929,.162,.0842],[44,4.0936,.0905,-.6721],[44,4.6962,.1735,.1438],[44,4.1064,.0616,-.6435],[44,3.8991,-.1912,.4964],[44,2.9871,-.1245,-.5359],[44,4.4838,-.3005,-.3429],[44,4.1681,-.3756,.1154],[44,2.7646,.1439,.376],[44,4.4728,.0508,.4183],[44,3.5132,-.1483,-.0042],[44,3.2604,-.2646,-.5459],[44,4.7532,.1659,-.0864],[44,3.0776,.5698,-.1915],[44,3.9679,.0052,.5435],[44,2.9915,.5648,-.3265],[44,3.2483,-.1033,-.6644],[44,4.343,-.0458,.5913],[44,2.981,-.3966,.4032],[44,3.743,.1812,-.6762],[44,3.4324,-.0172,-.2386],[44,4.2236,-.0209,.421],[44,4.3694,-.542,-.2139],[44,4.2165,-.7041,.2229],[44,4.5215,-.2334,-.2849],[44,4.2695,.5485,.4709],[44,4.1369,.5235,.4236],[44,3.4493,-.0393,-.3321],[44,3.5692,-.0445,-.2736],[44,3.1405,.3732,-.4275],[44,3.8526,.1806,-.2177],[44,3.7772,.3225,-.0306],[44,3.5121,-.3943,-.0217],[44,3.537,-.0148,.4173],[44,3.7368,.566,.2109],[44,3.1406,-.3571,.5534],[44,4.3376,.3475,.7188],[44,4.4013,.2904,-.7871],[44,3.6993,-.0687,-.1866],[44,4.0815,.38,.2066],[44,4.7451,.1738,.0617],[44,4.1693,-.2673,-.1184],[44,3.1598,-.7898,.1992],[44,3.9809,-.4383,.4303],[44,4.7131,-.2239,-.3958],[44,4.7926,.3192,-.2488],[44,4.2896,.1146,.0164],[44,4.4376,.1595,.0014],[44,4.5577,-.1262,-.1984],[44,4.3123,.3276,.2782],[44,3.7773,.4961,.6225],[44,3.8816,.1868,.3935],[44,3.3147,.3867,-.4137],[44,4.3446,-.2573,.0425],[44,3.4655,.2938,.059],[44,2.9967,-.3584,-.5648],[44,3.517,-.758,.1023],[44,3.8263,-.4002,-.3923],[44,3.6676,-.6997,-.4129],[44,4.9227,.1569,-.0471],[44,4.486,.249,.7335],[44,3.8102,.2138,.2934],[44,3.5273,.3367,.4535],[44,3.1096,.1049,.2618],[44,4.4154,.2753,-.5203],[44,3.9246,-.2994,.4174],[44,3.7186,.6906,.0117],[44,2.6093,-.4036,.3695],[44,4.67,-.5416,.301],[44,3.6161,.3993,-.0641],[44,4.7251,.108,-.3496],[44,3.7775,-.2628,.0706],[44,3.4386,-.0793,.0988],[44,3.3793,.4284,.18],[44,3.8365,.0601,-.1347],[44,3.7591,.31,.4429],[44,4.5305,.2246,-.4301],[44,4.7766,.1308,.0452],[44,3.5001,.1985,-.169],[44,4.0283,.5542,.4644],[44,4.232,-.3445,-.1434],[44,4.1078,.2824,-.6648],[44,4.2005,-.1424,.1328],[44,3.3463,-.2297,.3428],[44,3.6452,-.2778,.3324],[44,2.8474,-.4666,-.2785],[44,3.6974,-.188,.0291],[44,3.0121,-.4611,.3329],[44,4.3629,.5683,-.5104],[44,3.8727,-.2292,-.0765],[44,3.4501,-.1531,.4092],[44,3.1672,-.2182,.0026],[44,4.6767,.3721,-.3911],[44,3.2659,-.6908,-.4804],[44,3.9069,-.0187,.2631],[44,4.8869,.07,.302]],waterY:.315,center:[143.0256,.315,-169.14],maxNozzleMatchMetres:.0034,maxLandingRadiusMetres:3.7969};function ac(i){let e=i.l,t=i.h;return i.k==="Foam"&&e&&t&&e[0]>=138.8&&t[0]<=147.2&&e[2]>=-173.3&&t[2]<=-165.1&&e[1]>=.05&&t[1]<=5.55}var Ou=O,Ar=(i,e)=>new kt(new Ou(...i),new Ou(...e)),A1=[{name:"main-lake",y:-.329,box:Ar([142,-.42,-145],[201,-.22,-91])},{name:"market-fountain",y:.315,box:Ar([137.02,.07,-175.14],[149.03,.33,-163.14])},{name:"spring-basins",y:.215,box:Ar([99.93,.19,-170.69],[108.95,.23,-162.38])},{name:"pocket-water",y:.17,box:Ar([192.23,.145,-68.63],[203.09,.18,-61.04])}];function Qu(i,e,t=null){if(i.position.y>=215)return null;let n=A1.filter(a=>a.box.distanceToPoint(i.position)<305&&e.intersectsBox(a.box));if(!n.length)return null;let s=n.find(a=>a.name==="main-lake");if(s&&i.position.y>43)return s;n.sort((a,o)=>a.box.distanceToPoint(i.position)-o.box.distanceToPoint(i.position));let r=n[0];return t&&n.includes(t)&&t.box.distanceToPoint(i.position)<r.box.distanceToPoint(i.position)+8?t:r}function zu(i,e,t){let n=20261230,s=()=>(n=Math.imul(1664525,n)+1013904223>>>0,(n+.5)/4294967296),r=9.81,a=[],o=[],l=[],c=[],h=[],u=[],d=[],g=(L,D,F,T,I,G,W,te)=>{a.push(...L),o.push(...D),l.push(F,T),c.push(I),h.push(G),u.push(W),d.push(te)},m=0,B=0,p=0,f=0,b=Array.from({length:cn.nozzles.length},()=>[]);for(let L=0;L<cn.streams.length;L++){let[D,F,T,I]=cn.streams[L],G=cn.nozzles[D],W=Math.sqrt(2*r*F),te=W/r;b[D].push([F,T,I]);let ne=(W+Math.sqrt(W*W+2*r*(G[1]-cn.waterY)))/r,Te=T/te,Pe=I/te,Fe=D===44,Z=D>=32&&D<44,J=Fe?24:Z?20:16,ce=s(),Ae=[G[0]+ne*Te,cn.waterY+.005,G[2]+ne*Pe];f=Math.max(f,Math.hypot(Ae[0]-cn.center[0],Ae[2]-cn.center[2]));for(let Oe=0;Oe<J;Oe++){let $=s(),y=(Fe?.025:Z?.03:.034)*(.68+$*.73);g(G,[Te,W,Pe],ne,ne,(ce+(Oe+s()*.48)/J)%1,y,0,$),m++}let _e=Fe?2:3;for(let Oe=0;Oe<_e;Oe++){let $=s()*Math.PI*2,y=.03+s()*.065,Re=.2+s()*.84,me=.38+s()*.8,Be=2*me/r,de=s(),qe=.36+s()*.34;g([Ae[0]+Math.cos($)*y,Ae[1],Ae[2]+Math.sin($)*y],[Math.cos($)*Re,me,Math.sin($)*Re],Be,qe,s(),.018+de*.022,1,de),B++}}for(let L=0;L<b.length;L++){let D=b[L],F=D.length;if(!F)continue;let T=cn.nozzles[L],I=D.reduce((ce,Ae)=>ce+Ae[0],0)/F,G=D.reduce((ce,Ae)=>ce+Ae[1],0)/F,W=D.reduce((ce,Ae)=>ce+Ae[2],0)/F,te=Math.sqrt(2*r*I),ne=te/r,Te=ne*.42,Pe=G/ne,Fe=W/ne,Z=L===44?76:L>=32?28:20,J=s();for(let ce=0;ce<Z;ce++){let Ae=s();g(T,[Pe,te,Fe],Te,Te,(J+(ce+s()*.22)/Z)%1,(L===44?.068:.049)*(.79+.31*Ae),2,Ae),p++}}let M=new Jt,_=(L,D,F)=>M.setAttribute(L,new on(D,F));_("position",a,3),_("spVelocity",o,3),_("spLifeCycle",l,2),_("spPhase",c,1),_("spDropletSize",h,1),_("spKind",u,1),_("spSeed",d,1);let P=Ar([137.8,.29,-174.35],[148.25,5.47,-163.9]);M.boundingBox=P.clone(),M.boundingSphere=P.getBoundingSphere(new Kt);let E={spClock:{value:0},spNight:t,spPixelHeight:{value:e.domElement.height||900},spQuality:{value:1}},N=new Ut({name:"Authored Fountain - ballistic droplets and impact splash",uniforms:E,transparent:!0,depthWrite:!1,depthTest:!0,blending:Un,toneMapped:!0,vertexShader:`
   attribute vec3 spVelocity;attribute vec2 spLifeCycle;attribute float spPhase,spDropletSize,spKind,spSeed;
   uniform float spClock,spPixelHeight,spQuality;
   varying vec2 fAxis;varying float fAlpha,fStretch,fKind,fHeight,fSeed;
   void main(){
    float age=fract(spClock/spLifeCycle.y+spPhase)*spLifeCycle.y;
    vec3 p=position+spVelocity*age+vec3(0.,-4.905*age*age,0.);
    vec3 v=spVelocity+vec3(0.,-9.81*age,0.);
    // Small turbulent breakup above the fixed nozzle; gravity controls height.
    float splashFlag=1.-step(.5,abs(spKind-1.)),coreFlag=step(1.5,spKind);
    float turbulence=(.007+.012*splashFlag)*(1.-.72*coreFlag)*smoothstep(0.04,.32,age);
    p.xz+=turbulence*vec2(sin(17.*age+42.*spSeed),cos(21.*age+37.*spSeed));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float depth=max(.03,-mv.z),dist=length(mv.xyz);
    vec3 vv=mat3(modelViewMatrix)*v;
    vec2 screenDir=vec2((vv.x*depth+mv.x*vv.z)*projectionMatrix[0][0],(vv.y*depth+mv.y*vv.z)*projectionMatrix[1][1]);
    fAxis=length(screenDir)>.01?normalize(screenDir):vec2(0.,1.);
    fStretch=mix(1.36,2.75,clamp(length(v)/8.,0.,1.))*(1.-.22*splashFlag)+.7*coreFlag;
    float physicalSize=spDropletSize*fStretch*spPixelHeight*projectionMatrix[1][1]/(2.*depth);
    gl_PointSize=clamp(physicalSize,.85,10.);
    float liveMask=step(age,spLifeCycle.x)*step(.001,depth);
    float fade=1.-smoothstep(95.,188.,dist);
    float qFade=spQuality>.5?1.:mix(.56,1.,step(.42,spSeed));
    float lifeFade=splashFlag>.5?smoothstep(0.,.025,age)*(1.-smoothstep(spLifeCycle.x*.56,spLifeCycle.x,age)):coreFlag>.5?1.-smoothstep(spLifeCycle.x*.60,spLifeCycle.x,age):1.;
    fAlpha=liveMask*fade*qFade*lifeFade*mix(.63,.81,spSeed)*mix(1.,.85,splashFlag);
    fKind=spKind;fHeight=p.y;fSeed=spSeed;
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform float spNight;
   varying vec2 fAxis;varying float fAlpha,fStretch,fKind,fHeight,fSeed;
   void main(){
    vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;
    vec2 crossAxis=vec2(-fAxis.y,fAxis.x);
    vec2 d=vec2(dot(q,crossAxis)*fStretch,dot(q,fAxis));
    float r=length(d);if(r>1.||fAlpha<.003)discard;
    float edge=1.-smoothstep(.54,1.,r),core=1.-smoothstep(.08,.50,length(d-vec2(-.22,.25)));
    // Reflected sky and restrained Fresnel glint. Actual strand uplights justify
    // warm lower water scatter at night; higher droplets remain slightly cool.
    vec3 day=mix(vec3(.44,.62,.68),vec3(.92,.97,1.0),core);
    vec3 lit=mix(vec3(.85,.56,.31),vec3(.24,.32,.39),smoothstep(.38,4.55,fHeight));
    vec3 dusk=lit*mix(.72,1.05,fSeed)+vec3(.39,.43,.46)*core;
    vec3 c=mix(day,dusk,spNight);
    float alpha=edge*fAlpha*mix(.86,1.0,core);
    gl_FragColor=vec4(c,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),Q=new Xs(M,N);Q.name="SKYPORT measured 02 fountain - realtime",Q.castShadow=!1,Q.receiveShadow=!1,Q.renderOrder=3,i.add(Q);let v=new yn,x=new Xe,C=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion:reduce)").matches;function R(L,D=188){return P.distanceToPoint(L.position)<D&&v.setFromProjectionMatrix(x.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)).intersectsBox(P)}function V(L,D,F=1){Q.visible=R(L),E.spClock.value=C?14.176:D,E.spPixelHeight.value=e.domElement.height||900,E.spQuality.value=F}return{mesh:Q,update:V,needsAnimation:L=>!C&&R(L,94),dispose:()=>{i.remove(Q),M.dispose(),N.dispose()},report:()=>({nozzles:cn.nozzles.length,authoredStrands:cn.streams.length,rising:m,splash:B,core:p,vertices:m+B+p,maxLandingRadiusMetres:+f.toFixed(3),visible:Q.visible})}}var fo=class extends Mt{constructor(e,t={}){super(e),this.isWater=!0;let n=this,s=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,a=t.clipBias!==void 0?t.clipBias:0,o=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,h=t.sunDirection!==void 0?t.sunDirection:new O(.70707,.70707,0),u=new ze(t.sunColor!==void 0?t.sunColor:16777215),d=new ze(t.waterColor!==void 0?t.waterColor:8355711),g=t.eye!==void 0?t.eye:new O(0,0,0),m=t.distortionScale!==void 0?t.distortionScale:20,B=t.side!==void 0?t.side:gn,p=t.fog!==void 0?t.fog:!1,f=new Qt,b=new O,M=new O,_=new O,P=new Xe,E=new O(0,0,-1),N=new ot,Q=new O,v=new O,x=new ot,C=new Xe,R=new yt,V=new ln(s,r),L={name:"MirrorShader",uniforms:ur.merge([he.fog,he.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Xe},sunColor:{value:new ze(8355711)},sunDirection:{value:new O(.70707,.70707,0)},eye:{value:new O},waterColor:{value:new ze(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},D=new Ut({name:L.name,uniforms:ur.clone(L.uniforms),vertexShader:L.vertexShader,fragmentShader:L.fragmentShader,lights:!0,side:B,fog:p});D.uniforms.mirrorSampler.value=V.texture,D.uniforms.textureMatrix.value=C,D.uniforms.alpha.value=o,D.uniforms.time.value=l,D.uniforms.normalSampler.value=c,D.uniforms.sunColor.value=u,D.uniforms.waterColor.value=d,D.uniforms.sunDirection.value=h,D.uniforms.distortionScale.value=m,D.uniforms.eye.value=g,n.material=D,n.onBeforeRender=function(F,T,I){if(M.setFromMatrixPosition(n.matrixWorld),_.setFromMatrixPosition(I.matrixWorld),P.extractRotation(n.matrixWorld),b.set(0,0,1),b.applyMatrix4(P),Q.subVectors(M,_),Q.dot(b)>0)return;Q.reflect(b).negate(),Q.add(M),P.extractRotation(I.matrixWorld),E.set(0,0,-1),E.applyMatrix4(P),E.add(_),v.subVectors(M,E),v.reflect(b).negate(),v.add(M),R.position.copy(Q),R.up.set(0,1,0),R.up.applyMatrix4(P),R.up.reflect(b),R.lookAt(v),R.far=I.far,R.updateMatrixWorld(),R.projectionMatrix.copy(I.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(R.projectionMatrix),C.multiply(R.matrixWorldInverse),f.setFromNormalAndCoplanarPoint(b,M),f.applyMatrix4(R.matrixWorldInverse),N.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let G=R.projectionMatrix;x.x=(Math.sign(N.x)+G.elements[8])/G.elements[0],x.y=(Math.sign(N.y)+G.elements[9])/G.elements[5],x.z=-1,x.w=(1+G.elements[10])/G.elements[14],N.multiplyScalar(2/N.dot(x)),G.elements[2]=N.x,G.elements[6]=N.y,G.elements[10]=N.z+1-a,G.elements[14]=N.w,g.setFromMatrixPosition(I.matrixWorld);let W=F.getRenderTarget(),te=F.xr.enabled,ne=F.shadowMap.autoUpdate;n.visible=!1,F.xr.enabled=!1,F.shadowMap.autoUpdate=!1,F.setRenderTarget(V),F.state.buffers.depth.setMask(!0),F.autoClear===!1&&F.clear(),F.render(T,R),n.visible=!0,F.xr.enabled=te,F.shadowMap.autoUpdate=ne,F.setRenderTarget(W);let Te=I.viewport;Te!==void 0&&F.state.viewport(Te)}}};var oi={chunks:[{id:"p000",r:-1,l:[-2.186,-.169,-1.519],h:[2.289,4.678,3.086],b:425617,g:733386,f:7810,m:["Bark","Canopy","Meadow"]},{id:"p001",r:0,l:[-620,-3.85,-870],h:[845,27.261,680],b:814693,g:2916206,f:42834,m:["Enamel","Finish","Granite","Stone","Backplate","Ballast","Clear","Frost","Glazing","Identity","Lagoon","Meadow","Mineral","Oak","Plinth","Teak","Tread","White_Light","Satin"]},{id:"p002",r:0,l:[1.186,-.11,-148.379],h:[157.684,26.846,4.355],b:614601,g:3023981,f:46114,m:["Finish","Glazing","Meadow","Mineral"]},{id:"p003",r:0,l:[-7.062,-.232,-139.663],h:[160.126,25.557,7.006],b:415849,g:2511081,f:46393,m:["Plinth","Satin","Soft_Light","Stone","Ballast"]},{id:"p004",r:0,l:[80.053,6.451,-115.685],h:[122.843,7.314,-72.121],b:257517,g:3201869,f:37512,m:["CanopyCloth"]},{id:"p005",r:0,l:[71.41,-2.451,-168.135],h:[158.005,28.755,-66.017],b:867057,g:2174745,f:25950,m:["Enamel"]},{id:"p006",r:0,l:[53.719,0,-168.093],h:[157.841,27.011,-49.502],b:591769,g:3853470,f:49687,m:["Finish","Glazing"]},{id:"p007",r:0,l:[43.502,-2.75,-174.247],h:[158.045,28.853,-66.039],b:657141,g:2295829,f:35354,m:["Meadow","Mineral","Oak"]},{id:"p008",r:0,l:[44.632,-2.51,-164.887],h:[158.581,25.555,-71.785],b:624953,g:2903232,f:36344,m:["Plinth"]},{id:"p009",r:0,l:[53.472,-.185,-156.199],h:[146.305,26.639,-65.934],b:482497,g:3416421,f:55153,m:["Satin","Soft_Light"]},{id:"p010",r:0,l:[80.219,-.65,-144.477],h:[160.636,23.32,-71.783],b:1063329,g:3448206,f:39743,m:["Stone"]},{id:"p011",r:0,l:[5.926,-.35,-214.629],h:[159.463,27.153,-71.33],b:621405,g:4853836,f:94233,m:["White_Light","Enamel","Finish","Granite","Meadow","Oak","Satin"]},{id:"p012",r:0,l:[5.11,-.02,-218.141],h:[152.369,.583,-143.514],b:1465005,g:4047336,f:51748,m:["Stone"]},{id:"p013",r:0,l:[144.513,.063,-76.799],h:[217.46,22.046,-23.728],b:731097,g:1500243,f:19554,m:["Asset_bqBarkPinusponderosaDif","Asset_bqLeafPinusponderosaDif","Ballast"]},{id:"p014",r:0,l:[124.273,-3.85,-76.799],h:[235.169,24.029,.009],b:1399165,g:2992370,f:36465,m:["Enamel"]},{id:"p015",r:0,l:[138.98,-3.747,-72.618],h:[219.399,24.004,4.355],b:629341,g:4229446,f:53247,m:["Finish"]},{id:"p016",r:0,l:[143.229,-.032,-74.399],h:[219.399,22.841,-.433],b:691161,g:2283122,f:38457,m:["Glazing","Meadow","Oak"]},{id:"p017",r:0,l:[124.207,-.341,-76.141],h:[235.139,22.709,-.71],b:638985,g:3072545,f:49328,m:["Plinth","Satin"]},{id:"p018",r:0,l:[143.953,14.635,-72.055],h:[216.083,23.924,-25.382],b:240217,g:1648803,f:28707,m:["Soft_Light"]},{id:"p019",r:0,l:[124.048,-.29,-76.817],h:[216.843,15.931,-.591],b:1226773,g:4611664,f:62597,m:["Stone"]},{id:"p020",r:0,l:[144.318,2.744,-72.444],h:[216.552,16.75,-9.239],b:20449,g:96751,f:1240,m:["White_Light"]},{id:"p021",r:0,l:[187.866,2.306,-82.153],h:[200.751,18.993,-71.38],b:1761205,g:3219949,f:34757,m:["Asset_bqBarkPinusponderosaDif"]},{id:"p022",r:0,l:[187.445,3.359,-82.693],h:[201.138,19.698,-71.703],b:3289385,g:8016546,f:96683,m:["Asset_bqLeafPinusponderosaDif"]},{id:"p023",r:0,l:[148.362,.05,-144.511],h:[216.557,26.494,-64.16],b:187861,g:576844,f:9294,m:["Ballast"]},{id:"p024",r:0,l:[123.629,-2.451,-152.644],h:[216.81,28.837,-69.373],b:1136245,g:3577064,f:55772,m:["Enamel"]},{id:"p025",r:0,l:[123.864,0,-145.602],h:[217.973,35,-69.373],b:604001,g:3967899,f:50674,m:["Finish"]},{id:"p026",r:0,l:[123.791,-2.75,-149.234],h:[219.603,27.661,-65.167],b:436489,g:1386236,f:24891,m:["Lagoon","Meadow","Mineral"]},{id:"p027",r:0,l:[123.857,-2.51,-152.743],h:[228.334,38.681,-69.814],b:890465,g:2991762,f:49590,m:["Oak","Plinth"]},{id:"p028",r:0,l:[142.44,-.185,-149.234],h:[228.345,38.681,-65.167],b:910433,g:5863711,f:86105,m:["Satin"]},{id:"p029",r:0,l:[143.915,9.796,-144.068],h:[216.073,28.64,-71.952],b:113897,g:1283984,f:25114,m:["Soft_Light"]},{id:"p030",r:0,l:[131.103,-.65,-144.499],h:[216.524,15.931,-63.839],b:1182781,g:4178547,f:58001,m:["Stone"]},{id:"p031",r:0,l:[142.215,-.35,-215.003],h:[248.472,26.082,-71.404],b:853465,g:3256484,f:53468,m:["White_Light","Ballast","Enamel","Finish","Granite","Meadow"]},{id:"p032",r:0,l:[143.865,-2.51,-192.635],h:[212.006,17.834,-136.074],b:540861,g:4981081,f:95633,m:["Oak","Plinth","Satin","Soft_Light"]},{id:"p033",r:0,l:[143.744,-.424,-216.745],h:[248.443,.583,-137.576],b:1305085,g:3647420,f:46340,m:["Stone"]},{id:"p034",r:0,l:[-620,-3.35,-870],h:[845,18.406,680],b:729029,g:2706914,f:42577,m:["Backplate","Enamel","Finish","Stone","Ballast","Glazing","Granite","Identity"]},{id:"p035",r:0,l:[186.501,0,-137.556],h:[245.196,18.383,-3.017],b:763385,g:2822477,f:46301,m:["Meadow","Mineral","Oak","Plinth","Satin","Soft_Light"]},{id:"p036",r:0,l:[194.512,-.139,-189.169],h:[263.667,17.257,-1.119],b:730849,g:2134991,f:28635,m:["Stone","White_Light","Enamel"]},{id:"p037",r:0,l:[205.647,-.11,-146.784],h:[253.371,17.232,-4.924],b:717193,g:3701877,f:56699,m:["Finish","Meadow","Oak","Plinth","Satin","Soft_Light"]},{id:"p038",r:0,l:[215.286,-.232,-140.335],h:[260.023,15.931,-5.578],b:264721,g:1032092,f:14632,m:["Stone"]},{id:"p039",r:1,l:[31.129,0,-106.534],h:[107.051,22.691,-31.426],b:811137,g:2646751,f:45870,m:["Enamel","Interior","White_Light","CafeChair"]},{id:"p040",r:1,l:[101.026,.008,-106.14],h:[105.729,.747,-102.832],b:108705,g:345507,f:6972,m:["CafeTable"]},{id:"p041",r:1,l:[1.593,0,-206.22],h:[108.933,12.542,-106.415],b:450281,g:1431822,f:30247,m:["Ballast","Enamel","Glazing","Interior","Lagoon","Oak","CafeChair","CafeTable","Stone"]},{id:"p042",r:1,l:[143.278,.015,6.854],h:[203.857,4.185,17.115],b:2369,g:18864,f:360,m:["Enamel"]},{id:"p043",r:1,l:[105.462,-.65,-108.414],h:[212.829,27.011,-3.801],b:686269,g:2348964,f:41591,m:["Ballast","Enamel","Finish","Glazing","Interior","Oak","Plinth","Stone","White_Light","CafeChair","CafeTable"]},{id:"p044",r:1,l:[178.295,.008,-15.315],h:[181.344,.882,-13.346],b:344089,g:1022186,f:19656,m:["CafeChair","CafeTable"]},{id:"p045",r:1,l:[193.993,.085,-58.173],h:[213.235,.96,-40.718],b:817509,g:3359348,f:56829,m:["CafeChair"]},{id:"p046",r:1,l:[177.217,0,-81.564],h:[213.288,17.121,-36.114],b:277393,g:1254582,f:25842,m:["CafeTable","Enamel","Oak"]},{id:"p047",r:1,l:[110.004,0,-171.095],h:[192.42,26.316,-116.741],b:42125,g:102951,f:1601,m:["Ballast"]},{id:"p048",r:1,l:[106.302,.008,-115.996],h:[115.065,.882,-107.215],b:1380545,g:4669632,f:80811,m:["CafeChair"]},{id:"p049",r:1,l:[106.169,-.001,-197.045],h:[206.599,33.131,-107.563],b:610593,g:2470630,f:45004,m:["CafeTable","Enamel","Finish","Frost","Glazing","Granite","Interior","Mineral","Oak","Plinth","Satin","Stone","White_Light"]},{id:"p050",r:1,l:[104.504,-.65,-215.318],h:[177.009,38.12,-105.175],b:744549,g:3098845,f:53595,m:["Stone","Enamel","Oak","Plinth"]},{id:"p051",r:1,l:[144.118,.012,-188.497],h:[209.489,14.773,-109.696],b:670809,g:2275594,f:34303,m:["Enamel","Stone","Oak","Plinth"]},{id:"p052",r:1,l:[212.813,.008,-102.472],h:[259.729,14.674,-15.442],b:370909,g:1141986,f:21696,m:["Ballast","CafeChair","CafeTable","Enamel","Glazing","Interior","Oak","Plinth"]},{id:"p053",r:1,l:[212.656,.008,-65.22],h:[241.902,11.91,-37.909],b:705421,g:2288428,f:43871,m:["CafeChair","CafeTable","Enamel"]},{id:"p054",r:1,l:[229.506,.008,-95.044],h:[231.894,.882,-81.196],b:317777,g:1012636,f:19656,m:["CafeChair","CafeTable"]},{id:"p055",r:1,l:[216.824,.015,-169.128],h:[248.449,14.396,-118.253],b:6345,g:30567,f:663,m:["Ballast","Enamel","Plinth"]},{id:"p056",r:2,l:[16.027,.654,-145.953],h:[77.775,14.945,-90.694],b:48201,g:242683,f:3251,m:["Enamel","Mineral","Satin"]},{id:"p057",r:2,l:[13.017,.01,-176.099],h:[77.832,12.605,-131.058],b:257873,g:602559,f:8440,m:["Plinth","Asset_planterbox02diff","Enamel"]},{id:"p058",r:2,l:[39.928,-.001,-168.102],h:[154.594,25.153,-52.171],b:1112257,g:2499377,f:40741,m:["Ballast","Enamel","Finish","Glazing","Identity","Plinth","Satin","Stone","Mineral","Asset_PXParkingBollard02albed","Asset_planterbox02diff","White_Light"]},{id:"p059",r:2,l:[99.684,-.62,-154.416],h:[155.995,25.153,-77.952],b:325961,g:919814,f:14373,m:["Enamel","Satin","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Asset_planterbox02diff","Asset_streetlamp02diff","Stone"]},{id:"p060",r:2,l:[47.523,0,-187.857],h:[156.031,26.343,-99.632],b:724793,g:2843664,f:51937,m:["Satin","Ballast","Finish","Glazing","Identity","Mineral","Oak","Plinth","White_Light","Asset_planterbox02diff","Enamel","Stone","Asset_streetlamp02diff"]},{id:"p061",r:2,l:[103.792,.017,-190.661],h:[131.666,.773,-159.165],b:114825,g:612637,f:10347,m:["Stone","White_Light"]},{id:"p062",r:2,l:[108.186,-3.405,-76.646],h:[207.946,21.144,-.818],b:904373,g:2345881,f:38641,m:["Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Asset_streetlamp02diff","Enamel","Glazing","Oak","White_Light","Ballast","Finish","Identity","Plinth","Satin","Soft_Light","Stone","Asset_planterbox02diff"]},{id:"p063",r:2,l:[108.123,0,-52.488],h:[135.731,22.102,-33.649],b:43449,g:256585,f:3651,m:["Identity","Satin","Stone","Enamel"]},{id:"p064",r:2,l:[104.416,-.315,-130.268],h:[202.868,26.431,-51.286],b:857717,g:2881474,f:48074,m:["Clear","Finish","Glazing","Plinth","Soft_Light","Stone","Enamel","Satin","Oak","Asset_streetlamp02diff","White_Light","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Ballast"]},{id:"p065",r:2,l:[147.934,-.315,-149.201],h:[208.036,26.51,-51.65],b:656317,g:2525936,f:46274,m:["Glazing","Oak","Plinth","Satin","Stone","White_Light","Asset_streetlamp02diff","Ballast","Enamel","Finish"]},{id:"p066",r:2,l:[181.899,-.62,-130.126],h:[207.508,23.716,-77.19],b:508977,g:2239745,f:45553,m:["Enamel","Oak","Plinth","Stone","White_Light"]},{id:"p067",r:2,l:[112.632,0,-177.724],h:[155.78,5.259,-116.791],b:668425,g:2685767,f:62179,m:["Plinth","White_Light","Teak","Asset_streetlamp02diff","Enamel","Finish","Stone","Foam","Oak","Satin"]},{id:"p068",r:2,l:[128.821,-.62,-190.968],h:[199.722,38.299,-103.742],b:588437,g:3813597,f:60170,m:["Stone","White_Light","Enamel","Identity","Satin"]},{id:"p069",r:2,l:[154.285,-.315,-187.087],h:[207.218,15.213,-129.856],b:796229,g:2610666,f:47298,m:["Asset_streetlamp02diff","Enamel","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Finish","Glazing","Identity","Oak","Plinth","Satin","Stone","White_Light"]},{id:"p070",r:2,l:[183.117,0,-68.615],h:[242.24,18.145,-11.011],b:903009,g:2169074,f:33628,m:["Lagoon","Asset_planterbox02diff","Enamel","Asset_streetlamp02diff","Ballast","Finish","Glazing","Identity","Oak","Plinth","Satin","Stone","White_Light"]},{id:"p071",r:2,l:[196.8,.01,-152.882],h:[221.898,14.999,-129.939],b:160541,g:338264,f:4721,m:["Soft_Light","Asset_planterbox02diff","Plinth","White_Light"]},{id:"p072",r:2,l:[204.317,0,-130.049],h:[237.241,15.933,-38.146],b:926317,g:2089274,f:32168,m:["Asset_streetlamp02diff","Asset_planterbox02diff","Enamel","Finish","Glazing","Identity","Oak","Plinth","Stone","White_Light","Satin"]},{id:"p073",r:3,l:[9.23,-.015,-120.178],h:[41.964,4.622,-98.765],b:7573,g:36192,f:720,m:["Enamel","White_Light"]},{id:"p074",r:3,l:[1.445,-.015,-162.199],h:[44.9,13.019,-126.034],b:9769,g:37730,f:684,m:["Enamel","Satin","White_Light"]},{id:"p075",r:3,l:[19.881,-.015,-189.818],h:[31.452,4.299,-186.43],b:3837,g:18096,f:360,m:["Enamel","White_Light"]},{id:"p076",r:3,l:[52.733,-.015,-79.049],h:[83.976,4.299,-49.32],b:4809,g:36192,f:720,m:["Enamel","White_Light"]},{id:"p077",r:3,l:[76.82,0,-126.39],h:[137.992,25.339,-73.866],b:153781,g:512772,f:8097,m:["Plinth","Enamel","Satin","White_Light"]},{id:"p078",r:3,l:[42.589,-.015,-118.522],h:[70.752,5.018,-87.003],b:8029,g:34831,f:660,m:["Enamel","White_Light"]},{id:"p079",r:3,l:[42.815,4.672,-153.833],h:[74.531,5.018,-149.611],b:5861,g:18132,f:240,m:["Enamel","White_Light"]},{id:"p080",r:3,l:[39.368,11.729,-166.66],h:[63.42,12.119,-140.203],b:1625,g:4904,f:84,m:["Satin"]},{id:"p081",r:3,l:[83.858,-.015,-208.713],h:[125.933,4.952,-140.543],b:362493,g:1104054,f:19265,m:["Asset_hangingindustriallampdi","Glazing","Enamel","Finish"]},{id:"p082",r:3,l:[45.062,-.015,-199.22],h:[72.051,4.299,-192.34],b:4293,g:27144,f:540,m:["Enamel","White_Light"]},{id:"p083",r:3,l:[102.312,-.015,-43.045],h:[168.589,22.29,-1.812],b:37649,g:173523,f:3248,m:["Enamel","White_Light","Plinth"]},{id:"p084",r:3,l:[101.475,0,-93.114],h:[168.303,25.827,-35.219],b:719209,g:2627725,f:40925,m:["Plinth","Satin","Finish","White_Light"]},{id:"p085",r:3,l:[81.072,-.015,-86.598],h:[126.04,25.819,-42.168],b:114145,g:416811,f:6519,m:["Enamel","Finish","Plinth","White_Light"]},{id:"p086",r:3,l:[104.163,0,-126.445],h:[168.229,27.815,-68.453],b:1069933,g:3120069,f:46618,m:["Asset_hangingindustriallampdi","Finish","Glazing","Plinth","Enamel","Satin","White_Light"]},{id:"p087",r:3,l:[86.715,0,-148.188],h:[128.447,17.498,-105.043],b:240321,g:610192,f:8682,m:["Plinth"]},{id:"p088",r:3,l:[104.946,-.369,-162.48],h:[169.59,26.015,-108.54],b:633773,g:1951425,f:29839,m:["Glazing","Finish","Satin","Asset_hangingindustriallampdi","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Enamel","Oak","Plinth","White_Light"]},{id:"p089",r:3,l:[103.843,0,-179.962],h:[127.871,5.018,-146.436],b:1024361,g:3850529,f:48213,m:["Identity","Satin","Oak","Enamel","Glazing","Plinth","White_Light"]},{id:"p090",r:3,l:[105.34,0,-189.01],h:[162.154,5.018,-146.834],b:780457,g:2558293,f:31129,m:["Enamel","Plinth","Glazing","Identity"]},{id:"p091",r:3,l:[123.985,0,-187.824],h:[162.785,5.23,-146.416],b:952221,g:3759968,f:59063,m:["Finish","Foam","Lagoon","Oak","Plinth","Satin","White_Light","Enamel","Identity"]},{id:"p092",r:3,l:[124.091,.001,-190.701],h:[164.583,4.077,-167.969],b:265557,g:1393803,f:25377,m:["Lagoon","Oak","Plinth","Satin","White_Light"]},{id:"p093",r:3,l:[85.555,.379,-208.603],h:[123.266,4.915,-171.988],b:5941,g:43535,f:860,m:["White_Light"]},{id:"p094",r:3,l:[143.13,-.015,6.338],h:[164.306,4.299,17.216],b:4437,g:27144,f:540,m:["Enamel","White_Light"]},{id:"p095",r:3,l:[141.294,-.276,-85.734],h:[207.369,26.145,-36.456],b:909901,g:3138257,f:76714,m:["Enamel","Foam","Satin","Stone","Plinth","Glazing","Asset_hangingindustriallampdi","Ballast"]},{id:"p096",r:3,l:[165.157,0,-84.849],h:[205.626,19.305,-38.185],b:963613,g:2551766,f:41524,m:["Finish","Glazing","Identity","Plinth","Satin","Teak","White_Light"]},{id:"p097",r:3,l:[143.03,0,-126.137],h:[206.934,22.521,-69.014],b:1099501,g:2880537,f:46799,m:["Glazing","Asset_hangingindustriallampdi","Finish","Plinth","Enamel"]},{id:"p098",r:3,l:[168.015,0,-132.097],h:[210.544,28.47,-83.264],b:127765,g:390621,f:6241,m:["Plinth","Satin","White_Light"]},{id:"p099",r:3,l:[146.761,.093,-175.446],h:[165.045,3.401,-147.168],b:696721,g:2327766,f:34403,m:["Glazing","Enamel","Finish","Oak"]},{id:"p100",r:3,l:[146.724,0,-185.855],h:[169.59,3.85,-144.944],b:858869,g:3186924,f:45009,m:["Plinth","Enamel","Finish"]},{id:"p101",r:3,l:[146.724,-.015,-197.204],h:[206.747,15.705,-146.936],b:494533,g:1830376,f:25966,m:["Plinth","Finish","Enamel","Satin","White_Light"]},{id:"p102",r:3,l:[127.866,-.015,-215.468],h:[147.28,4.299,-188.228],b:171237,g:629885,f:8145,m:["Enamel","Plinth","White_Light"]},{id:"p103",r:3,l:[146.8,-.339,-44.301],h:[210.015,19.848,-.783],b:242569,g:880123,f:14042,m:["Enamel","Satin","Finish","Plinth","White_Light","Asset_hangingindustriallampdi"]},{id:"p104",r:3,l:[146.697,.014,-170.535],h:[207.436,28.495,-104.87],b:642713,g:1978163,f:33389,m:["Finish","Plinth","Satin","Enamel"]},{id:"p105",r:3,l:[146.839,.001,-193.596],h:[159.135,.014,-187.94],b:25753,g:88751,f:1343,m:["Plinth"]},{id:"p106",r:3,l:[179.182,-.015,14.848],h:[204.185,4.299,17.274],b:4457,g:27144,f:540,m:["Enamel","White_Light"]},{id:"p107",r:3,l:[185.838,0,-44.3],h:[242.358,16.394,-3.2],b:98949,g:341046,f:5778,m:["Ballast","Satin","Enamel","Plinth","White_Light"]},{id:"p108",r:3,l:[187.195,0,-124.868],h:[238.861,21.254,-64.848],b:969485,g:2734204,f:42993,m:["Stone","Finish","Plinth","Satin","Asset_hangingindustriallampdi","Enamel","Glazing","White_Light"]},{id:"p109",r:3,l:[176.951,0,-165.357],h:[232.238,15.705,-102.839],b:570585,g:1935122,f:28442,m:["Plinth","White_Light","Finish","Satin"]},{id:"p110",r:3,l:[188.979,.082,-63.061],h:[210.008,15.741,-37.12],b:1071953,g:3074804,f:49441,m:["Asset_hangingindustriallampdi","Finish","Enamel"]},{id:"p111",r:3,l:[181.996,0,-85.196],h:[242.197,20.381,-36.791],b:905869,g:2788366,f:42339,m:["Plinth","Satin","Enamel","Finish","Glazing","Asset_hangingindustriallampdi"]},{id:"p112",r:3,l:[209.977,0,-88.383],h:[242.125,16.608,-41.346],b:688413,g:1924176,f:30637,m:["Finish","Glazing","Plinth","Satin","White_Light"]},{id:"p113",r:3,l:[210.533,-.015,-160.343],h:[248.597,15.679,-126.671],b:7101,g:37867,f:708,m:["Enamel","White_Light"]},{id:"p114",r:3,l:[216.496,-.015,-169.287],h:[217.145,4.299,-168.438],b:2973,g:9048,f:180,m:["Enamel","White_Light"]},{id:"p115",r:3,l:[259.116,-.015,-73.919],h:[259.887,4.299,-73.142],b:2925,g:9048,f:180,m:["Enamel","White_Light"]},{id:"p116",r:3,l:[258.53,-.015,-86.986],h:[259.264,4.299,-86.172],b:3069,g:9048,f:180,m:["Enamel","White_Light"]},{id:"p117",r:4,l:[32.861,4.729,-128.153],h:[33.05,4.961,-127.945],b:2449,g:4826,f:60,m:["Enamel"]},{id:"p118",r:4,l:[55.239,-.016,-118.439],h:[82.012,14.782,-76.674],b:7461,g:20469,f:300,m:["Enamel","White_Light"]},{id:"p119",r:4,l:[42.931,4.729,-153.675],h:[74.127,4.961,-149.512],b:3553,g:9420,f:120,m:["Enamel"]},{id:"p120",r:4,l:[110.401,-.016,-28.236],h:[110.61,-.002,-28.157],b:1701,g:5904,f:120,m:["Enamel","White_Light"]},{id:"p121",r:4,l:[84.348,-.016,-83.655],h:[125.995,23.811,-42.619],b:25897,g:133551,f:1990,m:["Enamel","Satin","White_Light"]},{id:"p122",r:4,l:[84.849,3.65,-123.575],h:[125.131,23.759,-84.456],b:38293,g:228668,f:3696,m:["Enamel","Satin","White_Light"]},{id:"p123",r:4,l:[105.004,-.401,-167.856],h:[167.341,26.042,-108.582],b:172141,g:851925,f:14034,m:["Finish","Satin","Enamel","Mineral"]},{id:"p124",r:4,l:[84.396,.039,-166.661],h:[125.741,16.261,-108.234],b:29813,g:134320,f:2408,m:["Satin","Enamel"]},{id:"p125",r:4,l:[91.813,.039,-185.436],h:[125.802,4.961,-150.94],b:179001,g:483906,f:9838,m:["Finish","Glazing","Enamel","Satin"]},{id:"p126",r:4,l:[119.353,-.01,-192.262],h:[164.708,3.85,-146.999],b:720789,g:3839589,f:55647,m:["Mineral","Satin","Stone","Enamel","Finish"]},{id:"p127",r:4,l:[131.862,.09,-180.3],h:[154.183,.108,-168.055],b:13101,g:107304,f:2108,m:["Stone"]},{id:"p128",r:4,l:[105.259,.059,-125.911],h:[166.46,26.993,-84.162],b:65489,g:303799,f:4995,m:["Satin","Enamel","Finish","White_Light"]},{id:"p129",r:4,l:[126.504,-.016,-41.646],h:[168.126,21.646,-3.593],b:8309,g:39371,f:714,m:["Enamel","White_Light"]},{id:"p130",r:4,l:[125.994,.416,-83.682],h:[156.246,24.531,-35.784],b:48189,g:280734,f:4914,m:["Satin","White_Light"]},{id:"p131",r:4,l:[141.325,.059,-83.173],h:[188.962,19.331,-42.027],b:22433,g:126132,f:2316,m:["Enamel","Satin"]},{id:"p132",r:4,l:[146.999,-.401,-120.446],h:[199.959,21.293,-77.14],b:152337,g:608285,f:11060,m:["Finish","Plinth","Satin","White_Light"]},{id:"p133",r:4,l:[145.956,-.401,-167.687],h:[204.465,28.522,-105.028],b:566921,g:2147134,f:35385,m:["White_Light","Finish","Plinth","Satin"]},{id:"p134",r:4,l:[130.577,-.01,-192.647],h:[146.844,.265,-188.981],b:45221,g:258409,f:3339,m:["Satin"]},{id:"p135",r:4,l:[147.16,.082,-42.028],h:[209.263,19.848,-3.28],b:51649,g:290489,f:4628,m:["Satin","Enamel","Soft_Light"]},{id:"p136",r:4,l:[146.996,-.01,-189.032],h:[184.081,15.731,-147.066],b:400785,g:2242020,f:31252,m:["Mineral","Satin","Enamel","White_Light"]},{id:"p137",r:4,l:[176.324,.071,-83.995],h:[231.168,20.408,-37.824],b:613309,g:2526768,f:41022,m:["Finish","Enamel","Oak","Soft_Light","Asset_croissantdiff","Satin","White_Light"]},{id:"p138",r:4,l:[189.219,.09,-42.031],h:[228.237,16.421,-4.659],b:31193,g:170048,f:2958,m:["White_Light","Satin","Finish"]},{id:"p139",r:4,l:[176.621,.034,-124.649],h:[232.333,21.28,-77.871],b:521345,g:1470126,f:21881,m:["Stone","White_Light","Enamel","Soft_Light","Finish","Plinth","Satin"]},{id:"p140",r:4,l:[185.57,.302,-146.98],h:[230.088,15.731,-105.026],b:115613,g:417689,f:6442,m:["Enamel","Plinth","Satin"]},{id:"p141",r:4,l:[215.961,1.302,-33.234],h:[242.234,1.325,-19.961],b:873,g:5520,f:120,m:["White_Light"]},{id:"p142",r:9,l:[-222.558,-.438,-451],h:[329.703,27.948,245],b:509217,g:3200583,f:47257,m:["Backplate","Meadow"]},{id:"p143",r:9,l:[140.7,-.437,-446.352],h:[475,27.948,238.314],b:320857,g:2196847,f:32479,m:["Backplate","Meadow"]}],trees:{"0":[[.087558,0,-.89563,0,0,1.068116,0,0,.89563,0,.087558,0,76.407753,14.745746,-104.488266,1],[.087558,0,-.89563,0,0,1.068116,0,0,.89563,0,.087558,0,101.076309,14.745746,-132.064743,1],[.778597,0,-1.127248,0,0,1.495737,0,0,1.127248,0,.778597,0,9.472344,-.062,-183.762833,1],[.989061,0,.947976,0,0,1.620816,0,0,-.947976,0,.989061,0,17.607409,-.062,-185.654892,1],[-1.072961,0,-.851854,0,0,1.482155,0,0,.851854,0,-1.072961,0,25.742472,-.062,-187.546936,1],[-.266711,0,1.343788,0,0,1.616416,0,0,-1.343788,0,-.266711,0,33.877537,-.062,-189.438995,1],[1.360687,0,-.159466,0,0,1.633947,0,0,.159466,0,1.360687,0,42.0126,-.062,-191.331055,1],[1.34034,0,-.28353,0,0,1.473024,0,0,.28353,0,1.34034,0,50.147663,-.062,-193.223114,1],[1.326575,0,-.342197,0,0,1.595294,0,0,.342197,0,1.326575,0,58.282726,-.062,-195.115158,1],[1.002696,0,-.933542,0,0,1.660061,0,0,.933542,0,1.002696,0,66.417793,-.062,-197.007217,1],[-1.243668,0,.574622,0,0,1.540881,0,0,-.574622,0,-1.243668,0,74.552856,-.062,-198.899277,1],[-1.084988,0,-.836482,0,0,1.723617,0,0,.836482,0,-1.084988,0,82.68792,-.062,-200.791336,1],[-.492667,0,-1.27835,0,0,1.517469,0,0,1.27835,0,-.492667,0,90.822983,-.062,-202.683395,1],[-1.078548,0,.844768,0,0,1.703612,0,0,-.844768,0,-1.078548,0,98.958046,-.062,-204.575439,1],[-.743786,0,1.150514,0,0,1.687017,0,0,-1.150514,0,-.743786,0,107.093109,-.062,-206.467499,1],[-.97654,0,.960869,0,0,1.451068,0,0,-.960869,0,-.97654,0,115.228172,-.062,-208.359558,1],[-.214162,0,-1.353157,0,0,1.506081,0,0,1.353157,0,-.214162,0,123.363235,-.062,-210.251617,1],[-.490245,0,1.279281,0,0,1.538402,0,0,-1.279281,0,-.490245,0,131.498306,-.062,-212.143661,1],[-.607035,0,1.228173,0,0,1.478547,0,0,-1.228173,0,-.607035,0,139.633362,-.062,-214.035721,1],[-.346727,0,-1.325398,0,0,1.742385,0,0,1.325398,0,-.346727,0,147.768433,-.062,-215.92778,1],[.108778,0,-1.365675,0,0,1.688175,0,0,1.365675,0,.108778,0,179.888412,-.062,-205.558731,1],[.533545,0,-1.261836,0,0,1.71088,0,0,1.261836,0,.533545,0,186.729263,-.062,-197.992828,1],[.651419,0,1.205219,0,0,1.663011,0,0,-1.205219,0,.651419,0,196.562012,-.062,-185.670975,1],[-.062322,0,-1.368582,0,0,1.673363,0,0,1.368582,0,-.062322,0,202.84668,-.062,-180.22171,1],[1.059256,0,-.868836,0,0,1.505062,0,0,.868836,0,1.059256,0,209.131348,-.062,-174.77243,1],[-1.368291,0,.068417,0,0,1.522555,0,0,-.068417,0,-1.368291,0,215.416,-.062,-169.323151,1],[-.88417,0,1.046491,0,0,1.501508,0,0,-1.046491,0,-.88417,0,221.700668,-.062,-163.873871,1],[-.126627,0,1.364136,0,0,1.661488,0,0,-1.364136,0,-.126627,0,227.985336,-.062,-158.424606,1],[1.110017,0,.802971,0,0,1.766142,0,0,-.802971,0,1.110017,0,234.270004,-.062,-152.975327,1],[-1.204961,0,.651897,0,0,1.568875,0,0,-.651897,0,-1.204961,0,240.554657,-.062,-147.526047,1],[-.743249,0,1.150861,0,0,1.759417,0,0,-1.150861,0,-.743249,0,246.839325,-.062,-142.076782,1],[-1.044048,0,.887054,0,0,1.598985,0,0,-.887054,0,-1.044048,0,255.938324,-.062,-123.579803,1],[-1.25938,0,.539317,0,0,1.610843,0,0,-.539317,0,-1.25938,0,256.381805,-.062,-115.450607,1],[.70361,0,1.175514,0,0,1.524867,0,0,-1.175514,0,.70361,0,256.825317,-.062,-107.321419,1],[-.848409,0,1.075687,0,0,1.66832,0,0,-1.075687,0,-.848409,0,257.268799,-.062,-99.19223,1],[-1.167153,0,-.717394,0,0,1.743187,0,0,.717394,0,-1.167153,0,257.71228,-.062,-91.063034,1],[-.416315,0,1.305213,0,0,1.493135,0,0,-1.305213,0,-.416315,0,258.155762,-.062,-82.933846,1],[-.326362,0,-1.330559,0,0,1.709895,0,0,1.330559,0,-.326362,0,258.599274,-.062,-74.804657,1],[-.923166,0,-1.012257,0,0,1.466516,0,0,1.012257,0,-.923166,0,259.042755,-.062,-66.675461,1],[-.565996,0,-1.247617,0,0,1.511696,0,0,1.247617,0,-.565996,0,259.486237,-.062,-58.546272,1],[-1.327061,0,.340308,0,0,1.717131,0,0,-.340308,0,-1.327061,0,259.929718,-.062,-50.41708,1],[-449e-6,0,-1.37,0,0,1.599404,0,0,1.37,0,-449e-6,0,260.373199,-.062,-42.287888,1],[-.46924,0,1.287134,0,0,1.485762,0,0,-1.287134,0,-.46924,0,260.816711,-.062,-34.158695,1],[1.369998,0,-.002345,0,0,1.751044,0,0,.002345,0,1.369998,0,261.260193,-.062,-26.029505,1],[1.03554,0,.896971,0,0,1.469777,0,0,-.896971,0,1.03554,0,261.703674,-.062,-17.900314,1],[1.036976,0,.89531,0,0,1.474278,0,0,-.89531,0,1.036976,0,262.147156,-.062,-9.771123,1],[1.313912,0,.38799,0,0,1.741279,0,0,-.38799,0,1.313912,0,242.667999,-.062,12.130547,1],[.304537,0,1.335723,0,0,1.485559,0,0,-1.335723,0,.304537,0,234.487045,-.062,12.653218,1],[.635987,0,1.213434,0,0,1.705715,0,0,-1.213434,0,.635987,0,226.306091,-.062,13.175889,1],[-.911666,0,1.022627,0,0,1.480697,0,0,-1.022627,0,-.911666,0,218.125137,-.062,13.69856,1],[-.009534,0,1.369967,0,0,1.51976,0,0,-1.369967,0,-.009534,0,209.944183,-.062,14.221231,1],[-1.117738,0,-.792188,0,0,1.591034,0,0,.792188,0,-1.117738,0,201.763214,-.062,14.743902,1],[.972764,0,.964692,0,0,1.572704,0,0,-.964692,0,.972764,0,193.58226,-.062,15.266573,1],[-.390499,0,1.313168,0,0,1.706692,0,0,-1.313168,0,-.390499,0,185.401306,-.062,15.789245,1],[.399672,0,1.310405,0,0,1.670784,0,0,-1.310405,0,.399672,0,177.220352,-.062,16.311916,1],[-1.207394,0,.647378,0,0,1.556065,0,0,-.647378,0,-1.207394,0,140.57547,-.062,3.291847,1],[-1.266032,0,-.52351,0,0,1.458139,0,0,.52351,0,-1.266032,0,134.722443,-.062,-2.247285,1],[.328223,0,1.330101,0,0,1.525384,0,0,-1.330101,0,.328223,0,128.869415,-.062,-7.786417,1],[1.344838,0,-.261365,0,0,1.752296,0,0,.261365,0,1.344838,0,123.016388,-.062,-13.325548,1],[.46987,0,-1.286904,0,0,1.672521,0,0,1.286904,0,.46987,0,117.163361,-.062,-18.864679,1],[-1.301932,0,-.426466,0,0,1.69356,0,0,.426466,0,-1.301932,0,111.310333,-.062,-24.403811,1],[1.075484,0,.848667,0,0,1.70518,0,0,-.848667,0,1.075484,0,105.457306,-.062,-29.942944,1],[1.289188,0,.463566,0,0,1.673866,0,0,-.463566,0,1.289188,0,99.604279,-.062,-35.482075,1],[-.07018,0,-1.368201,0,0,1.593579,0,0,1.368201,0,-.07018,0,93.751251,-.062,-41.021206,1],[.816894,0,-1.099811,0,0,1.767169,0,0,1.099811,0,.816894,0,87.898224,-.062,-46.560337,1],[.178233,0,1.358357,0,0,1.524073,0,0,-1.358357,0,.178233,0,82.045197,-.062,-52.099468,1],[-1.313392,0,.389745,0,0,1.691405,0,0,-.389745,0,-1.313392,0,76.192169,-.062,-57.638599,1],[-1.353609,0,.211288,0,0,1.579987,0,0,-.211288,0,-1.353609,0,70.339142,-.062,-63.177731,1],[-1.23037,0,-.602568,0,0,1.589147,0,0,.602568,0,-1.23037,0,64.486115,-.062,-68.716866,1],[-1.361134,0,-.15561,0,0,1.573709,0,0,.15561,0,-1.361134,0,58.633091,-.062,-74.255997,1],[-1.067213,0,-.859043,0,0,1.660223,0,0,.859043,0,-1.067213,0,52.780064,-.062,-79.795128,1],[-.699399,0,1.178024,0,0,1.632982,0,0,-1.178024,0,-.699399,0,46.927036,-.062,-85.334259,1],[1.256477,0,.546046,0,0,1.724641,0,0,-.546046,0,1.256477,0,41.074009,-.062,-90.87339,1],[-.259136,0,1.345269,0,0,1.55849,0,0,-1.345269,0,-.259136,0,35.220982,-.062,-96.412521,1],[-1.252036,0,.556153,0,0,1.515996,0,0,-.556153,0,-1.252036,0,29.367954,-.062,-101.951653,1],[1.181028,0,.694315,0,0,1.570306,0,0,-.694315,0,1.181028,0,23.514927,-.062,-107.490784,1],[1.357719,0,-.183027,0,0,1.687713,0,0,.183027,0,1.357719,0,17.6619,-.062,-113.029915,1],[.36441,0,1.320646,0,0,1.762545,0,0,-1.320646,0,.36441,0,11.808871,-.062,-118.569046,1],[-.448784,0,-1.294408,0,0,1.762556,0,0,1.294408,0,-.448784,0,5.955844,-.062,-124.108177,1],[-1.282843,0,.480848,0,0,1.435522,0,0,-.480848,0,-1.282843,0,.102817,-.062,-129.647308,1],[1.185863,0,-.686024,0,0,1.71296,0,0,.686024,0,1.185863,0,-5.75021,-.062,-135.186447,1],[1.405278,0,-.881038,0,0,1.771429,0,0,.786334,0,1.254222,0,161.177597,.228,-61.6572,1],[-.830914,0,-.616035,0,0,1.22772,0,0,.616035,0,-.830914,0,189.91066,-.050407,-75.192177,1],[-.322415,0,-.982835,0,0,1.22772,0,0,.982835,0,-.322415,0,184.362579,-.050407,-70.125137,1],[.905018,0,.500859,0,0,1.22772,0,0,-.500859,0,.905018,0,186.490402,-.050407,-68.20784,1],[-1.031965,0,-.07046,0,0,1.22772,0,0,.07046,0,-1.031965,0,88.48494,.129593,-78.379623,1],[-.635862,0,-.815841,0,0,1.22772,0,0,.815841,0,-.635862,0,159.937927,-.050407,-71.07428,1],[-1.131724,0,-.335208,0,0,1.400959,0,0,.335208,0,-1.131724,0,149.490753,-.046232,-59.64616,1],[.822493,0,-.628348,0,0,1.228521,0,0,.628348,0,.822493,0,153.973022,-.050388,-66.168922,1],[-.41887,0,-1.095954,0,0,1.392589,0,0,1.095954,0,-.41887,0,147.034058,-.046433,-33.403751,1],[-.734387,0,-.787943,0,0,1.278459,0,0,.787943,0,-.734387,0,152.55928,-.049184,-51.097084,1],[.635041,0,.593581,0,0,1.07533,0,0,-.593581,0,.635041,0,181.306198,-.05408,-75.411674,1],[-.790367,0,-.23873,0,0,1.07533,0,0,.23873,0,-.790367,0,93.941277,-.05408,-65.217583,1],[.676424,0,-.516468,0,0,1.07533,0,0,.516468,0,.676424,0,115.496742,-.05408,-44.747547,1],[.435762,0,.736938,0,0,1.07533,0,0,-.736938,0,.435762,0,119.81044,-.05408,-40.659794,1],[-.234796,0,.814841,0,0,1.07533,0,0,-.814841,0,-.234796,0,134.017639,-.05408,-99.357414,1],[-.529571,0,.662307,0,0,1.07533,0,0,-.662307,0,-.529571,0,136.803665,-.05408,-96.626671,1],[.552275,0,-.643497,0,0,1.07533,0,0,.643497,0,.552275,0,152.292236,-.05408,-81.43045,1],[.29324,0,-.991931,0,0,1.22772,0,0,.991931,0,.29324,0,199.990158,-.050407,-84.654457,1],[.99081,0,.073455,0,0,1.179247,0,0,-.073455,0,.99081,0,184.553757,-.051576,-80.725067,1],[.787036,0,.54362,0,0,1.135331,0,0,-.54362,0,.787036,0,203.314743,-.052634,-82.535774,1],[-.709118,0,-.693279,0,0,1.177085,0,0,.693279,0,-.709118,0,200.745483,-.051628,-97.192238,1],[.640379,0,-.740481,0,0,1.161976,0,0,.740481,0,.640379,0,203.924881,-.051992,-85.820992,1],[-.246213,0,1.004637,0,0,1.22772,0,0,-1.004637,0,-.246213,0,204.397797,-.050407,-93.144768,1],[.523163,0,-.662739,0,0,1.07533,0,0,.662739,0,.523163,0,76.847794,-.05408,-81.960381,1],[.987082,0,.309171,0,0,1.22772,0,0,-.309171,0,.987082,0,11.077049,-.050407,-165.349335,1],[-.817481,0,.633752,0,0,1.22772,0,0,-.633752,0,-.817481,0,211.444031,-.050407,-88.221527,1],[.332648,0,.979419,0,0,1.22772,0,0,-.979419,0,.332648,0,212.386978,-.050407,-91.861778,1],[-.807145,0,.646865,0,0,1.22772,0,0,-.646865,0,-.807145,0,216.167953,-.050407,-105.293221,1],[1.031789,0,.07299,0,0,1.22772,0,0,-.07299,0,1.031789,0,225.122009,-.050407,-105.211052,1],[-.885157,0,-.014132,0,0,1.07533,0,0,.014132,0,-.885157,0,171,-.05408,-158.847778,1],[.068541,0,-.882612,0,0,1.07533,0,0,.882612,0,.068541,0,198.391418,-.05408,-105.367668,1],[-.910499,0,-.198394,0,0,1.106054,0,0,.198394,0,-.910499,0,179.304352,-.05334,-113.599022,1],[-.327231,0,1.025878,0,0,1.278088,0,0,-1.025878,0,-.327231,0,204.854889,-.049193,-97.578369,1],[-.781753,0,.5796,0,0,1.155091,0,0,-.5796,0,-.781753,0,175.611786,-.052158,-146.514145,1],[-.556769,0,-.793921,0,0,1.150955,0,0,.793921,0,-.556769,0,186.357071,-.052258,-92.46801,1],[-.575611,0,.730204,0,0,1.103604,0,0,-.730204,0,-.575611,0,201.685577,-.053399,-90.148392,1],[.794159,0,-.131842,0,0,1.07533,0,0,.131842,0,.794159,0,200.415817,-.05408,-112.559326,1],[.972053,0,.683195,0,0,1.410218,0,0,-.683195,0,.972053,0,6.995368,-.046008,-162.003296,1],[1.186047,0,.070242,0,0,1.410218,0,0,-.070242,0,1.186047,0,18.994324,-.046008,-164.737228,1],[.2838,0,-1.153733,0,0,1.410218,0,0,1.153733,0,.2838,0,30.998604,-.046008,-167.46817,1],[.210577,0,-1.169315,0,0,1.410218,0,0,1.169315,0,.210577,0,36.998955,-.046008,-168.836517,1],[.235045,0,1.164644,0,0,1.410218,0,0,-1.164644,0,.235045,0,42.998913,-.046008,-170.21611,1],[.760082,0,.91319,0,0,1.410218,0,0,-.91319,0,.760082,0,11.99639,-.046008,-143.004395,1],[-1.122784,0,.388583,0,0,1.410218,0,0,-.388583,0,-1.122784,0,20.630388,-.046008,-134.814331,1],[1.156005,0,.274396,0,0,1.410218,0,0,-.274396,0,1.156005,0,24.931974,-.046008,-130.720108,1],[-.019328,0,-1.187968,0,0,1.410218,0,0,1.187968,0,-.019328,0,29.250053,-.046008,-126.619308,1],[-.602032,0,.747535,0,0,1.139235,0,0,-.747535,0,-.602032,0,178.202896,-.05254,-85.803566,1],[.048802,0,-.958577,0,0,1.139235,0,0,.958577,0,.048802,0,182.799744,-.05254,-90.015411,1],[.901235,0,.330194,0,0,1.139235,0,0,-.330194,0,.901235,0,192.995697,-.05254,-100.00161,1],[-.841348,0,.461937,0,0,1.139235,0,0,-.461937,0,-.841348,0,189.904037,-.05254,-130.902176,1],[-.180255,0,.942741,0,0,1.139235,0,0,-.942741,0,-.180255,0,186.560898,-.05254,-135.124496,1],[-.45828,0,.779119,0,0,1.07533,0,0,-.779119,0,-.45828,0,106.362221,-.05408,-157.003723,1],[-.811616,0,.397904,0,0,1.07533,0,0,-.397904,0,-.811616,0,115.0839,-.05408,-149.001877,1],[.901085,0,.071363,0,0,1.07533,0,0,-.071363,0,.901085,0,118.17569,-.05408,-145.820374,1],[-.756333,0,.494983,0,0,1.07533,0,0,-.494983,0,-.756333,0,126.003639,-.05408,-138.182343,1],[-.182796,0,-.885231,0,0,1.07533,0,0,.885231,0,-.182796,0,125.820847,-.05408,-132.175751,1],[-.837735,0,.339481,0,0,1.07533,0,0,-.339481,0,-.837735,0,122.184021,-.05408,-127.821602,1],[.834367,0,-.61135,0,0,1.22772,0,0,.61135,0,.834367,0,104.745987,-.050407,-90.697098,1],[-.315885,0,-.570717,0,0,1.07533,0,0,.570717,0,-.315885,0,94.551491,.12592,-85.047256,1],[.773594,0,.159551,0,0,1.07533,0,0,-.159551,0,.773594,0,91.576302,.12592,-82.040787,1],[-.326382,0,-.663628,0,0,1.07533,0,0,.663628,0,-.326382,0,88.193687,-.05408,-91.733582,1],[1.031231,0,-.080491,0,0,1.22772,0,0,.080491,0,1.031231,0,98.165054,.129593,-88.799652,1],[1.023022,0,-.152785,0,0,1.22772,0,0,.152785,0,1.023022,0,239.518265,-.050407,-6.770513,1],[-758e-6,0,-1.034367,0,0,1.22772,0,0,1.034367,0,-758e-6,0,210.736481,-.050407,-59.498013,1],[.179371,0,1.018697,0,0,1.22772,0,0,-1.018697,0,.179371,0,214.626328,-.050407,-53.60651,1],[.293308,0,-.991911,0,0,1.22772,0,0,.991911,0,.293308,0,239.788376,-.050407,-90.022278,1],[.923228,0,-.46644,0,0,1.22772,0,0,.46644,0,.923228,0,242.449402,-.050407,-41.714077,1],[.39775,0,.954836,0,0,1.22772,0,0,-.954836,0,.39775,0,198.115753,-.050407,-3.609107,1],[.111906,0,.847066,0,0,1.07533,0,0,-.847066,0,.111906,0,158.229248,-.05408,-8.915769,1],[1.015829,0,-.194959,0,0,1.22772,0,0,.194959,0,1.015829,0,191.750748,-.050407,-17.125761,1],[-.343121,0,-.976864,0,0,1.228912,0,0,.976864,0,-.343121,0,166.601624,-.050379,-126.095306,1],[.741307,0,.257206,0,0,1.07533,0,0,-.257206,0,.741307,0,108.596458,-.05408,-90.501259,1],[-.939516,0,.648739,0,0,1.355154,0,0,-.648739,0,-.939516,0,232.70163,-.047336,-5.067843,1],[-.664655,0,.635742,0,0,1.091673,0,0,-.635742,0,-.664655,0,154.221649,-.053686,-8.733975,1],[-.21197,0,-1.159029,0,0,1.398501,0,0,1.159029,0,-.21197,0,158.923874,-.046291,-4.585938,1],[-.591826,0,.779182,0,0,1.161361,0,0,-.779182,0,-.591826,0,239.394424,-.052007,-94.704224,1],[-.396157,0,.850286,0,0,1.113391,0,0,-.850286,0,-.396157,0,215.260574,-.053163,-49.738605,1],[-1.053779,0,.021321,0,0,1.251015,0,0,-.021321,0,-1.053779,0,223.228165,-.049846,-21.383667,1],[1.059194,0,-.0185,0,0,1.257379,0,0,.0185,0,1.059194,0,93.205635,-.049692,-168.952377,1],[-.090225,0,-1.019844,0,0,1.215209,0,0,1.019844,0,-.090225,0,182.979965,-.050709,-18.831509,1],[.885461,0,.499009,0,0,1.206383,0,0,-.499009,0,.885461,0,225.52037,-.050921,-12.424431,1],[-.714831,0,-.707652,0,0,1.193883,0,0,.707652,0,-.714831,0,234.260269,-.051223,-51.979256,1],[.391439,0,-1.010795,0,0,1.286561,0,0,1.010795,0,.391439,0,231.832703,-.048989,-98.502274,1],[.834441,0,.534103,0,0,1.175932,0,0,-.534103,0,.834441,0,97.163765,-.051656,-164.960602,1],[.842832,0,.365563,0,0,1.090425,0,0,-.365563,0,.842832,0,111.437523,-.053717,-151.458969,1],[.907189,0,-.305755,0,0,1.136279,0,0,.305755,0,.907189,0,147.235657,-.052611,-104.758568,1],[.95523,0,.018171,0,0,1.133994,0,0,-.018171,0,.95523,0,151.435425,-.052666,-101.230118,1],[-.957427,0,.067718,0,0,1.139235,0,0,-.067718,0,-.957427,0,160.06459,-.05254,-93.980293,1],[.955645,0,-.089414,0,0,1.139235,0,0,.089414,0,.955645,0,163.81543,-.05254,-90.249603,1],[.618175,0,-.734242,0,0,1.139235,0,0,.734242,0,.618175,0,168.197006,-.05254,-86.976509,1],[-.952188,0,-.120786,0,0,1.139235,0,0,.120786,0,-.952188,0,154.884567,-.05254,-137.599396,1],[-.289458,0,-.910244,0,0,1.133705,0,0,.910244,0,-.289458,0,93.803329,-.052673,-97.258553,1],[.671408,0,-.393587,0,0,1.07533,0,0,.393587,0,.671408,0,117.848694,-.05408,-99.647926,1],[.547949,0,-.782357,0,0,1.133705,0,0,.782357,0,.547949,0,135.92514,-.052673,-26.315668,1],[.687797,0,-.662771,0,0,1.133705,0,0,.662771,0,.687797,0,193.293732,-.052673,-69.924232,1],[-.29129,0,-.859076,0,0,1.076683,0,0,.859076,0,-.29129,0,140.502365,-.054048,-47.757175,1],[.864204,0,.406793,0,0,1.133705,0,0,-.406793,0,.864204,0,142.488815,-.052673,-52.588417,1],[.237495,0,.925162,0,0,1.133705,0,0,-.925162,0,.237495,0,130.207809,-.052673,-36.455593,1],[.470857,0,-.68862,0,0,1.07533,0,0,.68862,0,.470857,0,160.655563,-.05408,-41.438633,1],[.935993,0,-.190387,0,0,1.133705,0,0,.190387,0,.935993,0,167.957748,-.052673,-50.743,1],[.03915,0,.954357,0,0,1.133705,0,0,-.954357,0,.03915,0,169.420288,-.052673,-36.757305,1],[.955032,0,-.01559,0,0,1.133705,0,0,.01559,0,.955032,0,165.36998,-.052673,-54.308117,1],[.241636,0,.924089,0,0,1.133705,0,0,-.924089,0,.241636,0,168.184189,-.052673,-47.992638,1],[-.179957,0,-.915309,0,0,1.107204,0,0,.915309,0,-.179957,0,189.876572,-.053312,-40.53503,1],[.751851,0,.58911,0,0,1.133705,0,0,-.58911,0,.751851,0,207.829132,-.052673,-65.862701,1],[-.258739,0,-.862198,0,0,1.07533,0,0,.862198,0,-.258739,0,132.11058,-.05408,-43.72496,1],[.790975,0,.535433,0,0,1.133705,0,0,-.535433,0,.790975,0,173.443954,-.052673,-66.853798,1],[-.459651,0,.599659,0,0,1.07533,0,0,-.599659,0,-.459651,0,160.286621,-.05408,-52.563179,1],[.091802,0,-.82563,0,0,1.07533,0,0,.82563,0,.091802,0,98.249535,-.05408,-61.121048,1],[-.25594,0,.79565,0,0,1.07533,0,0,-.79565,0,-.25594,0,102.563751,-.05408,-57.035053,1],[.300675,0,-.790732,0,0,1.07533,0,0,.790732,0,.300675,0,111.186035,-.05408,-48.839973,1],[-.939387,0,-.172864,0,0,1.133705,0,0,.172864,0,-.939387,0,128.441986,-.052673,-32.467892,1],[-.738135,0,-.724619,0,0,1.22772,0,0,.724619,0,-.738135,0,95.582901,-.050407,-172.679642,1],[-.548669,0,.658044,0,0,1.07533,0,0,-.658044,0,-.548669,0,99.458748,-.05408,-175.942459,1],[.850389,0,-.233734,0,0,1.07533,0,0,.233734,0,.850389,0,105.203606,-.05408,-177.232254,1],[.340813,0,-1.138195,0,0,1.410218,0,0,1.138195,0,.340813,0,54.998333,-.046008,-172.94194,1],[.137991,0,1.180085,0,0,1.410218,0,0,-1.180085,0,.137991,0,60.999378,-.046008,-174.321457,1],[.566767,0,.423737,0,0,1.07533,0,0,-.423737,0,.566767,0,167.854858,-.05408,-174.319,1],[.639653,0,-.812872,0,0,1.22772,0,0,.812872,0,.639653,0,171.805847,-.050407,-179.075317,1],[-.496004,0,-.907687,0,0,1.22772,0,0,.907687,0,-.496004,0,113.769142,-.050407,-175.036346,1],[.770926,0,.68963,0,0,1.22772,0,0,-.68963,0,.770926,0,227.602844,-.050407,-5.309491,1],[-.949314,0,.381207,0,0,1.21422,0,0,-.381207,0,-.949314,0,241.363983,-.050733,-12.958973,1],[.800031,0,-.655642,0,0,1.22772,0,0,.655642,0,.800031,0,240.319107,-.050407,-81.287018,1],[.818294,0,.632702,0,0,1.22772,0,0,-.632702,0,.818294,0,240.959579,-.050407,-73.018295,1],[-.052553,0,1.033032,0,0,1.22772,0,0,-1.033032,0,-.052553,0,241.766525,-.050407,-54.315205,1],[.571747,0,.861987,0,0,1.22772,0,0,-.861987,0,.571747,0,242.849716,-.050407,-34.564625,1],[-1.032818,0,.056607,0,0,1.22772,0,0,-.056607,0,-1.032818,0,171.603912,-.050407,-2.634341,1],[.407179,0,.745025,0,0,1.07533,0,0,-.745025,0,.407179,0,186.395279,-.05408,-3.585741,1],[-.813037,0,.639443,0,0,1.22772,0,0,-.639443,0,-.813037,0,172.661545,-.050407,-15.228485,1],[.875724,0,-.083353,0,0,1.07533,0,0,.083353,0,.875724,0,117.741501,-.05408,-173.965515,1],[.993657,0,-.403164,0,0,1.27278,0,0,.403164,0,.993657,0,223.514664,-.049321,-4.813129,1],[-1.037088,0,-.083452,0,0,1.234927,0,0,.083452,0,-1.037088,0,173.238235,-.050233,-182.88678,1],[-1.057209,0,.536153,0,0,1.406973,0,0,-.536153,0,-1.057209,0,191.749832,-.046087,-3.097272,1],[-.763482,0,.759329,0,0,1.278077,0,0,-.759329,0,-.763482,0,169.188782,-.049193,-17.401674,1],[-.55903,0,-.813707,0,0,1.171776,0,0,.813707,0,-.55903,0,154.417877,-.051756,-22.665684,1],[.192618,0,.969126,0,0,1.172782,0,0,-.969126,0,.192618,0,169.141647,-.051731,-21.686008,1],[1.168771,0,.064633,0,0,1.389366,0,0,-.064633,0,1.168771,0,200.043747,-.046511,-14.032392,1],[-1.089944,0,.347643,0,0,1.357896,0,0,-.347643,0,-1.089944,0,229.651138,-.04727,-21.611956,1],[-.207993,0,.947733,0,0,1.151661,0,0,-.947733,0,-.207993,0,215.797501,-.05224,-19.571404,1],[.911541,0,-.046975,0,0,1.083369,0,0,.046975,0,.911541,0,161.422226,-.053887,-13.154659,1],[.727483,0,-.476759,0,0,1.07533,0,0,.476759,0,.727483,0,243.227005,-.05408,-23.003174,1],[-.031767,0,-.855227,0,0,1.07533,0,0,.855227,0,-.031767,0,210.170258,-.05408,-9.978995,1],[-.959432,0,.205664,0,0,1.164646,0,0,-.205664,0,-.959432,0,232.15831,-.051928,-76.107506,1],[-.782741,0,.499627,0,0,1.10219,0,0,-.499627,0,-.782741,0,236.4021,-.053433,-35.187355,1],[.749405,0,-.768799,0,0,1.274309,0,0,.768799,0,.749405,0,233.292892,-.049284,-64.522438,1]],"1":[[.058808,0,1.053557,0,0,1.642221,0,0,-1.053557,0,.058808,0,158.575104,-.052063,-46.84296,1],[-.821931,0,-.661717,0,0,1.642221,0,0,.661717,0,-.821931,0,209.264481,-.052063,-70.68409,1],[-.739876,0,-.519006,0,0,1.438382,0,0,.519006,0,-.739876,0,145.425232,-.055531,-56.150761,1],[.466337,0,-.766501,0,0,1.438382,0,0,.766501,0,.466337,0,155.138565,-.055531,-40.107014,1],[.21678,0,.936332,0,0,1.495775,0,0,-.936332,0,.21678,0,150.116562,-.054554,-37.125908,1],[.908068,0,-.177132,0,0,1.439878,0,0,.177132,0,.908068,0,124.167679,-.055505,-36.585556,1],[-.281541,0,-.817975,0,0,1.438382,0,0,.817975,0,-.281541,0,155.052628,-.055531,-78.740059,1],[-.118948,0,.835523,0,0,1.438382,0,0,-.835523,0,-.118948,0,186.937729,-.055531,-83.351593,1],[-.094914,0,.829697,0,0,1.438382,0,0,-.829697,0,-.094914,0,198.634155,-.055531,-95.372528,1],[-.782152,0,-.226246,0,0,1.438382,0,0,.226246,0,-.782152,0,200.476151,-.055531,-118.81105,1],[.514553,0,1.097407,0,0,1.886335,0,0,-1.097407,0,.514553,0,25.0429,-.04791,-166.058395,1],[-.960491,0,.739272,0,0,1.886335,0,0,-.739272,0,-.960491,0,16.275982,-.04791,-138.854248,1],[-.532953,0,.821395,0,0,1.523863,0,0,-.821395,0,-.532953,0,171.98616,-.054077,-84.950562,1],[.853065,0,.480633,0,0,1.523863,0,0,-.480633,0,.853065,0,194.950195,-.054077,-126.329269,1],[-.478619,0,-.788168,0,0,1.438382,0,0,.788168,0,-.478619,0,102.503731,-.055531,-159.411972,1],[.778666,0,.493927,0,0,1.438382,0,0,-.493927,0,.778666,0,122.046692,-.055531,-141.987442,1],[.822335,0,-.417194,0,0,1.438382,0,0,.417194,0,.822335,0,118.574638,-.055531,-123.673729,1],[-.94247,0,.474543,0,0,1.642221,0,0,-.474543,0,-.94247,0,188.96936,-.052063,-51.901302,1],[.620564,0,.853429,0,0,1.642221,0,0,-.853429,0,.620564,0,163.908157,-.052063,-4.473898,1],[-.803231,0,-.684295,0,0,1.642221,0,0,.684295,0,-.803231,0,150.722519,-.052063,-12.643147,1],[-.866585,0,-.254192,0,0,1.438382,0,0,.254192,0,-.866585,0,141.048004,-.055531,-123.887848,1],[.159726,0,-.898873,0,0,1.438382,0,0,.898873,0,.159726,0,152.442139,-.055531,-19.102943,1],[.663566,0,.748354,0,0,1.556593,0,0,-.748354,0,.663566,0,141.859238,-.05352,-119.723328,1],[-.047224,0,.978007,0,0,1.523863,0,0,-.978007,0,-.047224,0,155.652924,-.054077,-97.660316,1],[.549613,0,-.804592,0,0,1.516466,0,0,.804592,0,.549613,0,107.940826,-.054202,-92.253487,1],[.661459,0,.715482,0,0,1.516466,0,0,-.715482,0,.661459,0,121.293015,-.054202,-105.301788,1],[-.943647,0,-.242845,0,0,1.516466,0,0,.242845,0,-.943647,0,114.327835,-.054202,-97.453194,1],[-.128938,0,-.905513,0,0,1.438382,0,0,.905513,0,-.128938,0,140.811508,-.055531,-31.116989,1],[.404041,0,-.886676,0,0,1.516466,0,0,.886676,0,.404041,0,201.44986,-.054202,-70.245667,1],[-.92593,0,-.303473,0,0,1.516466,0,0,.303473,0,-.92593,0,133.801102,-.054202,-40.09346,1],[-.36162,0,-.904806,0,0,1.516466,0,0,.904806,0,-.36162,0,208.929764,-.054202,-42.129929,1],[-.858871,0,.436714,0,0,1.499549,0,0,-.436714,0,-.858871,0,165.701233,-.05449,-30.008745,1],[.79432,0,-.323893,0,0,1.438382,0,0,.323893,0,.79432,0,106.909691,-.055531,-52.966122,1],[-.05087,0,-1.05397,0,0,1.642221,0,0,1.05397,0,-.05087,0,109.84523,-.052063,-175.476105,1],[-1.206683,0,.113943,0,0,1.886335,0,0,-.113943,0,-1.206683,0,48.941391,-.04791,-171.554398,1],[-.199841,0,.791273,0,0,1.438382,0,0,-.791273,0,-.199841,0,120.43927,-.055531,-188.025513,1],[-.628844,0,.331077,0,0,1.438382,0,0,-.331077,0,-.628844,0,205.137344,-.055531,-3.499116,1],[.73515,0,-.756964,0,0,1.642221,0,0,.756964,0,.73515,0,241.328369,-.052063,-62.979237,1],[-.765183,0,-.726592,0,0,1.642221,0,0,.726592,0,-.765183,0,209.50798,-.052063,-19.049856,1],[-.75173,0,-.731539,0,0,1.632463,0,0,.731539,0,-.75173,0,116.161476,-.052229,-179.517242,1],[1.016434,0,-.423721,0,0,1.713843,0,0,.423721,0,1.016434,0,182.774231,-.050845,-2.43698,1],[.739588,0,.520948,0,0,1.438382,0,0,-.520948,0,.739588,0,176.181366,-.055531,-1.948874,1],[-.573858,0,.709982,0,0,1.438382,0,0,-.709982,0,-.573858,0,187.154099,-.055531,-8.877187,1],[.995798,0,.242482,0,0,1.595063,0,0,-.242482,0,.995798,0,209.712341,-.052865,-3.630658,1],[-.328886,0,1.006277,0,0,1.647609,0,0,-1.006277,0,-.328886,0,231.589493,-.051971,-87.887138,1],[.376266,0,-1.024664,0,0,1.69882,0,0,1.024664,0,.376266,0,196.057465,-.0511,-19.4041,1],[.745152,0,.556385,0,0,1.447305,0,0,-.556385,0,.745152,0,216.045395,-.055379,-6.87087,1],[-.30153,0,-.496546,0,0,.906181,0,0,.496546,0,-.30153,0,165.050003,.415,-114.599998,1]]},materials:{Plinth:{key:"Plinth",r:.6,m:.035,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Finish:{key:"Finish",r:.428,m:.155,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Satin:{key:"Satin",r:.32,m:.572,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Frost:{key:"Frost",r:.42,m:.064,tex:null,normal:null,orm:null,clip:0,alpha:.42,glow:0,unlit:!1,double:!0},Glazing:{key:"Glazing",r:.19,m:.41,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Clear:{key:"Clear",r:.14,m:.32,tex:null,normal:null,orm:null,clip:0,alpha:.32,glow:0,unlit:!1,double:!0},Lagoon:{key:"Lagoon",r:.2,m:.275,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Foam:{key:"Foam",r:.18,m:.135,tex:null,normal:null,orm:null,clip:0,alpha:.83,glow:.12,unlit:!1,double:!0},White_Light:{key:"White_Light",r:.31,m:.015,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:1.2,unlit:!1,double:!0},Soft_Light:{key:"Soft_Light",r:.414,m:.024,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:.54,unlit:!1,double:!0},Identity:{key:"Identity",r:.41,m:.04,tex:"Identity.png",normal:null,orm:null,clip:.37,alpha:1,glow:.19,unlit:!1,double:!0},Interior:{key:"Interior",r:.267,m:.145,tex:"Room.jpg",normal:null,orm:null,clip:0,alpha:1,glow:.63,unlit:!1,double:!0},Backplate:{key:"Backplate",r:.78,m:.035,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Bark:{key:"Bark",r:.76,m:.01,tex:"Bark.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Canopy:{key:"Canopy",r:.8,m:0,tex:"Canopy.png",normal:null,orm:null,clip:.247,alpha:1,glow:0,unlit:!1,double:!0},Meadow:{key:"Meadow",r:.8,m:0,tex:"Meadow.png",normal:null,orm:null,clip:.326,alpha:1,glow:0,unlit:!1,double:!0},Enamel:{key:"Enamel",r:.545,m:.173,tex:"Enamel.jpg",normal:"Enamel_n.jpg",orm:"Enamel_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Oak:{key:"Oak",r:.57,m:.025,tex:"Oak.jpg",normal:"Oak_n.jpg",orm:"Oak_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Ballast:{key:"Ballast",r:.76,m:.015,tex:"Ballast.jpg",normal:"Ballast_n.jpg",orm:"Ballast_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Tread:{key:"Tread",r:.76,m:.015,tex:"Tread.jpg",normal:"Tread_n.jpg",orm:"Tread_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Stone:{key:"Stone",r:.76,m:.015,tex:"Stone.jpg",normal:"Stone_n.jpg",orm:"Stone_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Mineral:{key:"Mineral",r:.6,m:.101,tex:"Mineral.jpg",normal:"Mineral_n.jpg",orm:"Mineral_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Granite:{key:"Granite",r:.76,m:.015,tex:"Granite.jpg",normal:"Granite_n.jpg",orm:"Granite_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},CanopyCloth:{key:"CanopyCloth",r:.78,m:0,tex:"CanopyClothExact.png",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Teak:{key:"Teak",r:.55,m:.036,tex:"Teak.jpg",normal:"Teak_n.jpg",orm:"Teak_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},CafeChair:{key:"CafeChair",r:.4,m:0,tex:"CafeChair.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},CafeTable:{key:"CafeTable",r:.4,m:0,tex:"CafeTable.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_PXParkingBollard02albed:{key:"Asset_PXParkingBollard02albed",r:.48,m:.075,tex:"Asset_PXParkingBollard02albed.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_bqBarkPinusponderosaDif:{key:"Asset_bqBarkPinusponderosaDif",r:.48,m:.075,tex:"Asset_bqBarkPinusponderosaDif.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_bqLeafPinusponderosaDif:{key:"Asset_bqLeafPinusponderosaDif",r:.742,m:.075,tex:"Asset_bqLeafPinusponderosaDif.png",normal:null,orm:null,clip:.28,alpha:1,glow:0,unlit:!1,double:!0},Asset_croissantdiff:{key:"Asset_croissantdiff",r:.48,m:.075,tex:"Asset_croissantdiff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_hangingindustriallampdi:{key:"Asset_hangingindustriallampdi",r:.48,m:.075,tex:"Asset_hangingindustriallampdi.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_metaltrashcandiff:{key:"Asset_metaltrashcandiff",r:.48,m:.075,tex:"Asset_metaltrashcandiff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_metaltrashcanrustdiff:{key:"Asset_metaltrashcanrustdiff",r:.48,m:.075,tex:"Asset_metaltrashcanrustdiff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_planterbox02diff:{key:"Asset_planterbox02diff",r:.48,m:.075,tex:"Asset_planterbox02diff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_streetlamp02diff:{key:"Asset_streetlamp02diff",r:.48,m:.075,tex:"Asset_streetlamp02diff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0}}};var Br={Identity_texL:{width:1024,height:1024,bytes:132718},Identity_texM:{width:2048,height:2048,bytes:367098},Identity_texH:{width:4096,height:4096,bytes:874534},Interior_texL:{width:1024,height:576,bytes:145974},Interior_texM:{width:2048,height:1152,bytes:554622},Interior_texH:{width:4096,height:2304,bytes:7070842},Bark_tex:{width:512,height:512,bytes:55593},Canopy_texL:{width:1024,height:1024,bytes:662644},Canopy_texM:{width:2048,height:2048,bytes:2196784},Canopy_texH:{width:4096,height:4096,bytes:4069456},Meadow_texL:{width:1024,height:1024,bytes:867228},Meadow_texM:{width:2048,height:2048,bytes:2869960},Meadow_texH:{width:4096,height:4096,bytes:6018400},Enamel_tex:{width:1024,height:1024,bytes:336471},Enamel_normal:{width:768,height:768,bytes:134250},Enamel_orm:{width:512,height:512,bytes:12243},Oak_tex:{width:1024,height:1024,bytes:241308},Oak_normal:{width:1024,height:1024,bytes:55943},Oak_orm:{width:512,height:512,bytes:74288},Ballast_tex:{width:1024,height:1024,bytes:416672},Ballast_normal:{width:768,height:768,bytes:296315},Ballast_orm:{width:512,height:512,bytes:32160},Tread_tex:{width:1024,height:1024,bytes:508942},Tread_normal:{width:1024,height:1024,bytes:260385},Tread_orm:{width:512,height:512,bytes:14630},Stone_tex:{width:1024,height:1024,bytes:533462},Stone_normal:{width:1024,height:1024,bytes:768289},Stone_orm:{width:512,height:512,bytes:21198},Mineral_tex:{width:1024,height:1024,bytes:406448},Mineral_normal:{width:768,height:768,bytes:295535},Mineral_orm:{width:512,height:512,bytes:38928},Granite_tex:{width:2048,height:2048,bytes:3060544},Granite_normal:{width:2048,height:2048,bytes:1676335},Granite_orm:{width:2048,height:2048,bytes:280072},CanopyCloth_tex:{width:2048,height:2048,bytes:120816},Teak_tex:{width:1024,height:1024,bytes:377801},Teak_normal:{width:1024,height:1024,bytes:38172},Teak_orm:{width:512,height:512,bytes:16601},CafeChair_tex:{width:1024,height:1024,bytes:141246},CafeTable_tex:{width:1024,height:1024,bytes:137610},Asset_PXParkingBollard02albed_tex:{width:512,height:512,bytes:41174},Asset_bqBarkPinusponderosaDif_tex:{width:128,height:1024,bytes:59838},Asset_bqLeafPinusponderosaDif_tex:{width:1024,height:1024,bytes:158262},Asset_croissantdiff_tex:{width:512,height:512,bytes:68772},Asset_hangingindustriallampdi_tex:{width:512,height:512,bytes:79022},Asset_metaltrashcandiff_tex:{width:512,height:512,bytes:54264},Asset_metaltrashcanrustdiff_tex:{width:512,height:512,bytes:107516},Asset_planterbox02diff_tex:{width:512,height:512,bytes:67887},Asset_streetlamp02diff_tex:{width:512,height:512,bytes:29167},summer768:{width:768,height:384,bytes:859122,sky:"kloofendal_48d_partly_cloudy_puresky.hdr"},summer1536:{width:1536,height:768,bytes:2985791,sky:"kloofendal_48d_partly_cloudy_puresky.hdr"},blue768:{width:768,height:384,bytes:437784,sky:"qwantani_dusk_1_puresky_2k.hdr"},blue1536:{width:1536,height:768,bytes:1462121,sky:"qwantani_dusk_1_puresky_2k.hdr"}};var Pi={side:48,border:4,pitch:56,cols:32,rows:20,width:1792,height:1120,active:622,tiles:622,sampleCount:722152,raw:10182656,packet:2550722,radiance:[.0041,.1325,.3058,.4706,.9102,2.6125,8.8951],ambient:[.1441,.6519,.9604,1,1]};var go=[],x1=0,Hn=new Map,po=window.__skyPacketListeners||(window.__skyPacketListeners=new Map),v1=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)>>2)),Ii={packets:0,bytes:0,geometry:0,texture:0,queue:0};function y1(){if(go.length)return;let i=URL.createObjectURL(new Blob([`(()=>{var N=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",b=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(b)?m(e):m(a),h,u=WebAssembly.instantiate(o,{}).then(function(t){h=t.instance,h.exports.__wasm_call_ctors()});function m(t){for(var r=new Uint8Array(t.length),i=0;i<t.length;++i){var f=t.charCodeAt(i);r[i]=f>96?f-97:f>64?f-39:f+4}for(var g=0,i=0;i<t.length;++i)r[g++]=r[i]<60?n[r[i]]:(r[i]-60)*64+r[++i];return r.buffer.slice(0,g)}function l(t,r,i,f,g,k,y){var R=t.exports.sbrk,A=f+3&-4,G=R(A*g),w=R(k.length),T=new Uint8Array(t.exports.memory.buffer);T.set(k,w);var L=r(G,f,g,w,k.length);if(L==0&&y&&y(G,A,g),i.set(T.subarray(G,G+f*g)),R(G-R(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var j={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},c=[],p=0;function F(t){var r={object:new Worker(t),pending:0,requests:{}};return r.object.onmessage=function(i){var f=i.data;r.pending-=f.count,r.requests[f.id][f.action](f.value),delete r.requests[f.id]},r}function P(t){for(var r="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+l.toString()+v.toString(),i=new Blob([r],{type:"text/javascript"}),f=URL.createObjectURL(i),g=c.length;g<t;++g)c[g]=F(f);for(var g=t;g<c.length;++g)c[g].object.postMessage({});c.length=t,URL.revokeObjectURL(f)}function x(t,r,i,f,g){for(var k=c[0],y=1;y<c.length;++y)c[y].pending<k.pending&&(k=c[y]);return new Promise(function(R,A){var G=new Uint8Array(i),w=++p;k.pending+=t,k.requests[w]={resolve:R,reject:A},k.object.postMessage({id:w,count:t,size:r,source:G,mode:f,filter:g},[G.buffer])})}function v(t){var r=t.data;self.ready.then(function(i){if(!r.id)return self.close();try{var f=new Uint8Array(r.count*r.size);l(i,i.exports[r.mode],f,r.count,r.size,r.source,i.exports[r.filter]),self.postMessage({id:r.id,count:r.count,action:"resolve",value:f},[f.buffer])}catch(g){self.postMessage({id:r.id,count:r.count,action:"reject",value:g})}})}return{ready:u,supported:!0,useWorkers:function(t){P(t)},decodeVertexBuffer:function(t,r,i,f,g){l(h,h.exports.meshopt_decodeVertexBuffer,t,r,i,f,h.exports[j[g]])},decodeIndexBuffer:function(t,r,i,f){l(h,h.exports.meshopt_decodeIndexBuffer,t,r,i,f)},decodeIndexSequence:function(t,r,i,f){l(h,h.exports.meshopt_decodeIndexSequence,t,r,i,f)},decodeGltfBuffer:function(t,r,i,f,g,k){l(h,h.exports[d[g]],t,r,i,f,h.exports[j[k]])},decodeGltfBufferAsync:function(t,r,i,f,g){return c.length>0?x(t,r,i,d[f],j[g]):u.then(function(){var k=new Uint8Array(t*r);return l(h,h.exports[d[f]],k,t,r,i,h.exports[j[g]]),k})}}})();/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var q=Uint8Array,S=Uint16Array,ua=Int32Array,ia=new q([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ca=new q([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ma=new q([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),na=function(a,e){for(var b=new S(31),n=0;n<31;++n)b[n]=e+=1<<a[n-1];for(var o=new ua(b[30]),n=1;n<30;++n)for(var h=b[n];h<b[n+1];++h)o[h]=h-b[n]<<5|n;return{b,r:o}},ta=na(ia,2),fa=ta.b,ka=ta.r;fa[28]=258,ka[258]=28;var oa=na(ca,0),wa=oa.b,Ja=oa.r,Y=new S(32768);for(s=0;s<32768;++s)E=(s&43690)>>1|(s&21845)<<1,E=(E&52428)>>2|(E&13107)<<2,E=(E&61680)>>4|(E&3855)<<4,Y[s]=((E&65280)>>8|(E&255)<<8)>>1;var E,s,O=(function(a,e,b){for(var n=a.length,o=0,h=new S(e);o<n;++o)a[o]&&++h[a[o]-1];var u=new S(e);for(o=1;o<e;++o)u[o]=u[o-1]+h[o-1]<<1;var m;if(b){m=new S(1<<e);var l=15-e;for(o=0;o<n;++o)if(a[o])for(var j=o<<4|a[o],d=e-a[o],c=u[a[o]-1]++<<d,p=c|(1<<d)-1;c<=p;++c)m[Y[c]>>l]=j}else for(m=new S(n),o=0;o<n;++o)a[o]&&(m[o]=Y[u[a[o]-1]++]>>15-a[o]);return m}),M=new q(288);for(s=0;s<144;++s)M[s]=8;var s;for(s=144;s<256;++s)M[s]=9;var s;for(s=256;s<280;++s)M[s]=7;var s;for(s=280;s<288;++s)M[s]=8;var s,ha=new q(32);for(s=0;s<32;++s)ha[s]=5;var s;var xa=O(M,9,1);var ja=O(ha,5,1),X=function(a){for(var e=a[0],b=1;b<a.length;++b)a[b]>e&&(e=a[b]);return e},K=function(a,e,b){var n=e/8|0;return(a[n]|a[n+1]<<8)>>(e&7)&b},Q=function(a,e){var b=e/8|0;return(a[b]|a[b+1]<<8|a[b+2]<<16)>>(e&7)},qa=function(a){return(a+7)/8|0},Ga=function(a,e,b){return(e==null||e<0)&&(e=0),(b==null||b>a.length)&&(b=a.length),new q(a.subarray(e,b))};var Ka=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],z=function(a,e,b){var n=new Error(e||Ka[a]);if(n.code=a,Error.captureStackTrace&&Error.captureStackTrace(n,z),!b)throw n;return n},za=function(a,e,b,n){var o=a.length,h=n?n.length:0;if(!o||e.f&&!e.l)return b||new q(0);var u=!b,m=u||e.i!=2,l=e.i;u&&(b=new q(o*3));var j=function(ea){var ba=b.length;if(ea>ba){var ra=new q(Math.max(ba*2,ea));ra.set(b),b=ra}},d=e.f||0,c=e.p||0,p=e.b||0,F=e.l,P=e.d,x=e.m,v=e.n,t=o*8;do{if(!F){d=K(a,c,1);var r=K(a,c+1,3);if(c+=3,r)if(r==1)F=xa,P=ja,x=9,v=5;else if(r==2){var k=K(a,c,31)+257,y=K(a,c+10,15)+4,R=k+K(a,c+5,31)+1;c+=14;for(var A=new q(R),G=new q(19),w=0;w<y;++w)G[ma[w]]=K(a,c+w*3,7);c+=y*3;for(var T=X(G),L=(1<<T)-1,pa=O(G,T,1),w=0;w<R;){var I=pa[K(a,c,L)];c+=I&15;var i=I>>4;if(i<16)A[w++]=i;else{var J=0,H=0;for(i==16?(H=3+K(a,c,3),c+=2,J=A[w-1]):i==17?(H=3+K(a,c,7),c+=3):i==18&&(H=11+K(a,c,127),c+=7);H--;)A[w++]=J}}var Z=A.subarray(0,k),D=A.subarray(k);x=X(Z),v=X(D),F=O(Z,x,1),P=O(D,v,1)}else z(1);else{var i=qa(c)+4,f=a[i-4]|a[i-3]<<8,g=i+f;if(g>o){l&&z(0);break}m&&j(p+f),b.set(a.subarray(i,g),p),e.b=p+=f,e.p=c=g*8,e.f=d;continue}if(c>t){l&&z(0);break}}m&&j(p+131072);for(var ga=(1<<x)-1,da=(1<<v)-1,B=c;;B=c){var J=F[Q(a,c)&ga],W=J>>4;if(c+=J&15,c>t){l&&z(0);break}if(J||z(2),W<256)b[p++]=W;else if(W==256){B=c,F=null;break}else{var $=W-254;if(W>264){var w=W-257,U=ia[w];$=K(a,c,(1<<U)-1)+fa[w],c+=U}var V=P[Q(a,c)&da],C=V>>4;V||z(3),c+=V&15;var D=wa[C];if(C>3){var U=ca[C];D+=Q(a,c)&(1<<U)-1,c+=U}if(c>t){l&&z(0);break}m&&j(p+131072);var _=p+$;if(p<D){var aa=h-D,va=Math.min(D,_);for(aa+p<0&&z(3);p<va;++p)b[p]=n[aa+p]}for(;p<_;++p)b[p]=b[p-D]}}e.l=F,e.p=B,e.b=p,e.f=d,F&&(d=1,e.m=x,e.d=P,e.n=v)}while(!d);return p!=b.length&&u?Ga(b,0,p):b.subarray(0,p)};var Fa=new q(0);var ya=function(a){(a[0]!=31||a[1]!=139||a[2]!=8)&&z(6,"invalid gzip data");var e=a[3],b=10;e&4&&(b+=(a[10]|a[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!a[b++]);return b+(e&2)},Aa=function(a){var e=a.length;return(a[e-4]|a[e-3]<<8|a[e-2]<<16|a[e-1]<<24)>>>0};function sa(a,e){var b=ya(a);return b+8>a.length&&z(6,"invalid gzip data"),za(a.subarray(b,-8),{i:2},e&&e.out||new q(Aa(a)),e&&e.dictionary)}var Ra=typeof TextDecoder<"u"&&new TextDecoder,Ea=0;try{Ra.decode(Fa,{stream:!0}),Ea=1}catch{}function Pa(a,e){let{v:b,f:n,s:o,u:h,a:u,z:m}=a,l=(x,v,t=!1)=>{let r=t?3*n:b,i=new Uint8Array(r*v);return N.decodeGltfBuffer(i,r,v,e[x],t?"TRIANGLES":"ATTRIBUTES"),i.buffer};function j(x,v){let t=new x(v),r=new x(3*b);for(let i=0,f=0;i<t.length;i+=4)r[f++]=t[i],r[f++]=t[i+1],r[f++]=t[i+2];return r}let d=o?j(Int16Array,l(0,8)):new Float32Array(l(0,12)),c=j(Int8Array,l(1,4)),p=new Float32Array(2*b);if(h){let x=new Uint16Array(l(2,4));for(let v=0;v<x.length;v+=2)p[v]=h[0]+x[v]*(h[2]/65535),p[v+1]=h[1]+x[v+1]*(h[3]/65535)}else p=new Float32Array(l(2,8));let P=b<=65535?new Uint16Array(l(m.length-1,2,!0)):new Uint32Array(l(m.length-1,4,!0));return{pos:d,norm:c,uv:p,idx:P,color:new Uint8Array(l(3,4)),light:new Uint8Array(l(4,4)),tan:u?new Int8Array(l(5,4)):null}}var la=a=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(a);let e=atob(a),b=new Uint8Array(e.length);for(let n=0;n<b.length;n++)b[n]=e.charCodeAt(n);return b};self.onmessage=async({data:{key:a,s:e,type:b}})=>{try{let n=b==="image"?la(e):sa(la(e));if(e=null,b!=="mesh"){postMessage({key:a,buf:n},[n.buffer]);return}await N.ready;let o=new DataView(n.buffer,n.byteOffset,4).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(n.subarray(4,o+4))),u=4+o,m=[];for(let l of h){let j=l.z.map(d=>{let c=n.subarray(u,u+d);return u+=d,c});l.data=Pa(l,j);for(let d of Object.values(l.data))d&&m.push(d.buffer)}if(u!==n.length)throw Error("packet length");postMessage({key:a,header:h},m)}catch(n){postMessage({key:a,error:n.message})}};})();
`],{type:"text/javascript"}));for(let e=0;e<v1;e++){let t=new Worker(i);t.onmessage=({data:{key:n,error:s,buf:r,header:a}})=>{let o=Hn.get(n);o&&(s?o.fail(new Error(n+" · "+s)):o.done(a||r))},t.onerror=n=>{for(let s of Hn.values())s.worker===t&&s.fail(new Error(n.message||"解码失败"))},go.push(t)}URL.revokeObjectURL(i)}window.spAsset=(i,e)=>{let t=po.get(i);if(t)for(let n of[...t])n(e)};function Wn(i,e="image"){let t=e==="mesh"?"parts":i==="foot"?"data":"mats";if(Hn.has(i))return Hn.get(i).promise;y1();let n={type:e},s=a=>{!Hn.has(i)||n.worker||(Ii.packets++,Ii.bytes+=a.length,Ii[n.type==="mesh"?"geometry":"texture"]+=a.length,n.worker=go[x1++%go.length],n.worker.postMessage({key:i,s:a,type:n.type}))},r=po.get(i)||new Set;return r.add(s),po.set(i,r),n.promise=new Promise((a,o)=>{let l=()=>{Hn.delete(i),r.delete(s),r.size||po.delete(i),Ii.queue=Hn.size};n.done=c=>{l(),a(c)},n.fail=c=>{l(),o(c)}}),Hn.set(i,n),Ii.queue=Hn.size,ws("./site/"+t+"/"+i+".js?v=geometry-review-14").catch(n.fail),n.promise}async function mo(i,e,t){let n=0;await Promise.all(Array.from({length:Math.min(i.length,e)},async()=>{for(;n<i.length;)await t(i[n++])}))}var oc=O;function b1(){let i=new Uint8Array(262144);for(let s=0;s<65536;s++){let r=s%256*Math.PI/128,a=(s>>8)*Math.PI/128;i.set([128+31*Math.sin(9*r+2.1*Math.sin(a*5))+16*Math.sin(23*a+r*9),128+29*Math.cos(13*a+2.8*Math.cos(r*6))+17*Math.sin(9*r+27*a),250,255],4*s)}let e=new Ht(i,256,256);e.wrapS=e.wrapT=wi,e.magFilter=bt,e.minFilter=Wt,e.generateMipmaps=!0,e.needsUpdate=!0;let t=new fo(new xi(63,56),{textureWidth:896,textureHeight:576,waterNormals:e,waterColor:2250587,sunColor:16770501,sunDirection:new oc(-1,1,.6).normalize(),distortionScale:.29,side:$t});t.rotation.x=-Math.PI/2,t.position.set(171,-.329,-118),t.updateMatrixWorld(!0);let n=t.material.uniforms;return{m:t,uniform:{spMirror:n.mirrorSampler,spMirrorMat:n.textureMatrix,spRipples:{value:e},spReflect:{value:0}}}}var M1=new Set(["Paving","Plinth","Stone","Tread","Teak","Granite","Finish","Oak","Ballast","Enamel","Satin","Mineral"]);function S1(i,e,t){let n=M1.has(e),s=e==="Lagoon",r=e==="Foam",a=oi.materials[e].glow,o=e==="Canopy"||e==="Meadow"||e.startsWith("Asset_bqLeaf"),l=[n,s,r,!!a,o,e==="Glazing",e==="Frost"].map(Number).join("");i.customProgramCacheKey=()=>l,i.onBeforeCompile=c=>{Object.assign(c.uniforms,t);let h=`
   attribute vec4 baked; attribute vec4 giDay; attribute vec4 giNight; varying vec4 spGIDay; varying vec4 spGINight; uniform vec2 spGIScale;
   varying vec4 spIrradiance;
   varying vec3 spPosition;
   uniform float spTime;
  `;c.vertexShader=h+c.vertexShader.replace("#include <project_vertex>",`
    spIrradiance=baked; spGIDay=vec4(giDay.rgb*giDay.rgb*spGIScale.x*giDay.a,giDay.a); spGINight=vec4(giNight.rgb*giNight.rgb*spGIScale.y*giNight.a,giNight.a);
    vec4 spWP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     spWP=instanceMatrix*spWP;
    #endif
    spPosition=(modelMatrix*spWP).xyz;
    #include <project_vertex>`),c.fragmentShader=`
    varying vec4 spIrradiance;
    varying vec3 spPosition;
    uniform float spNight; uniform float spDaySunBoost; uniform float spGI; uniform float spGIDayTotal,spGIProjDayTotal; uniform vec2 spGIScale,spGIProjScale; uniform sampler2D spGIGroundD,spGIGroundN,spGIUpperD,spGIUpperN; varying vec4 spGIDay; varying vec4 spGINight;
    uniform float spTime;
    uniform sampler2D spGround;
    ${n?"uniform sampler2D spDeck; uniform sampler2D spPage; uniform sampler2D spElevation; uniform float spUpper;":""}
    ${s?"uniform sampler2D spMirror; uniform mat4 spMirrorMat; uniform sampler2D spRipples; uniform float spReflect;":""}
  `+c.fragmentShader,s&&(c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 st=spPosition.xz;
    vec2 wave=(texture2D(spRipples,st*vec2(.088,.15)+spTime*vec2(.005,-.012)).xy-.5);
    wave+=.45*(texture2D(spRipples,st.yx*.234+spTime*vec2(.008,.012)).xy-.5);
    wave*=mix(.82,.28,smoothstep(3.,58.,distance(spPosition,cameraPosition)));
    // Disturbed market surface: authored center and the 3.5m / 1.54m nozzle rings.
    vec2 fd=st-vec2(143.0256,-169.14);float rr=length(fd);
    if(spPosition.y>.27&&rr<5.96){
     vec2 radial=fd/max(.035,rr);float rings=exp(-pow((rr-3.5)*3.5,2.))+exp(-pow((rr-1.54)*3.5,2.))+.72*exp(-pow(rr*.93,2.));
     float disturbed=sin(rr*22.-spTime*9.+3.*sin(fd.x*1.9+fd.y*2.2))+.43*sin(rr*38.+spTime*7.-fd.y*3.);
     wave+=.064*min(rings,1.2)*radial*disturbed;
    }
    vec3 lakeN=normalize(vec3(wave.x*.105,1.,wave.y*.125));
    bool spWaterSurface=abs((vec4(normal,0.)*viewMatrix).y)>.68;
    if(spWaterSurface)normal=normalize(mat3(viewMatrix)*lakeN);
  `)),c.fragmentShader=c.fragmentShader.replace("#include <lights_physical_fragment>",`
   #if defined(USE_NORMALMAP) || defined(USE_BUMPMAP)
    vec3 spNormalWidth=max(abs(dFdx(normal)),abs(dFdy(normal)));
    float spNormalVariance=max(max(spNormalWidth.x,spNormalWidth.y),spNormalWidth.z);
    roughnessFactor=clamp(roughnessFactor+min(.16,spNormalVariance*.20),0.,1.);
   #endif
   #include <lights_physical_fragment>`),c.fragmentShader=c.fragmentShader.replace("#include <lights_fragment_end>",`
   #include <lights_fragment_end>
   vec4 field=spIrradiance; vec4 giProjD=vec4(0.),giProjN=vec4(0.); float giHorizontal=0.;
   ${n?`if(spPosition.y<.25&&spPosition.y>-.09){
    vec2 gUV=spPosition.xz/vec2(248.,-205.);
    if(all(greaterThan(gUV,vec2(0.)))&&all(lessThan(gUV,vec2(1.)))){
     vec4 gr=texture2D(spGround,gUV);
     float k=(1.-smoothstep(.09,.23,spPosition.y))*smoothstep(.26,.9,abs((vec4(normal,0.)*viewMatrix).y));
     field=mix(field,gr,k); giProjD=texture2D(spGIGroundD,gUV);giProjN=texture2D(spGIGroundN,gUV);giProjD.a*=k;giProjN.a*=k; giHorizontal=max(giHorizontal,k);
    }
   }
   if(spUpper>.5 && spPosition.y>.24 && spPosition.y<35.24){
    vec3 deck=vec3(spPosition.x*.25,-spPosition.z*.25,spPosition.y*.5);
    vec3 cell=floor(deck);
    vec2 addr=vec2(cell.x,cell.y+64.*cell.z);
    if(all(greaterThanEqual(cell.xy,vec2(0.)))&&all(lessThan(cell.xy,vec2(64.)))){
     vec2 page=floor(texture2D(spPage,(addr+.5)/vec2(64.,1152.)).rg*255.+.5)-1.;
     if(page.x>=0.){
      vec2 uv=(page*56.+4.+48.*fract(deck.xy))/vec2(${Pi.width}.,${Pi.height}.);
      float h=texture2D(spElevation,uv).r;
      float dz=abs(h*2.5-.25-2.*fract(deck.z));
      vec4 upper=texture2DLodEXT(spDeck,uv,clamp(log2(max(.001,length(cameraPosition-spPosition)*.017)),0.,1.97));
      float amount=(1.-smoothstep(.053,.19,dz))*smoothstep(.28,.84,(vec4(normal,0.)*viewMatrix).y);
      if(h>0.){field=mix(field,upper,.94*amount);giProjD=texture2D(spGIUpperD,uv);giProjN=texture2D(spGIUpperN,uv);giProjD.a*=amount;giProjN.a*=amount; giHorizontal=max(giHorizontal,amount);}
     }
    }
   }`:""}
   float access=mix(.18,1.,pow(clamp(field.a,0.,1.),1.16));
   reflectedLight.indirectDiffuse*=access;
   reflectedLight.indirectSpecular*=mix(.22,1.,access);
   reflectedLight.directDiffuse*=mix(.68,1.,access);
   // Only the renderer's real shadow-tested directional sun is preserved here.
   // Retain it before mixing total projected GI, which otherwise attenuates
   // live direct light on the ground/decks together with indirect light.
   vec3 spDaySunDirect=reflectedLight.directDiffuse;
   vec3 splitLight=field.rgb*field.rgb*20.;
   splitLight=splitLight/(1.+splitLight*.14);
   reflectedLight.indirectDiffuse+=splitLight*diffuseColor.rgb*vec3(1.,.945,.875)*spNight*2.49;
   float validDay=clamp(spGIDay.a,0.,1.)*spGI*(1.-spGIDayTotal*smoothstep(.15,.7,giHorizontal)),validNight=clamp(spGINight.a,0.,1.)*spGI*(1.-smoothstep(.15,.7,giHorizontal));
   vec3 giD=spGIDay.rgb/max(spGIDay.a,.001),giN=spGINight.rgb/max(spGINight.a,.001);
   float projDay=clamp(giProjD.a,0.,1.)*spGI,projNight=clamp(giProjN.a,0.,1.)*spGI;
   vec3 daySurface=giProjD.rgb*giProjD.rgb*spGIProjScale.x;float indirectProj=projDay*(1.-spGIProjDayTotal);giD=(giD*validDay*(1.-indirectProj)+daySurface*indirectProj)/max(.001,validDay*(1.-indirectProj)+indirectProj);giN=(giN*validNight*(1.-projNight)+giProjN.rgb*giProjN.rgb*spGIProjScale.y*projNight)/max(.001,validNight*(1.-projNight)+projNight);
   validDay=max(validDay,indirectProj);validNight=max(validNight,projNight)*.88;
   float dayFull=validDay*spGIDayTotal*(1.-spNight)*mix(.65,.90,projDay);
   reflectedLight.indirectDiffuse+=giD*diffuseColor.rgb*validDay*(1.-spNight)*(1.-spGIDayTotal);
   reflectedLight.directDiffuse*=1.-dayFull;
   reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,giD*diffuseColor.rgb,dayFull);
   float surfaceDay=projDay*spGIProjDayTotal*(1.-spNight)*.68;reflectedLight.directDiffuse*=1.-surfaceDay;reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,daySurface*diffuseColor.rgb,surfaceDay);
   reflectedLight.directDiffuse*=1.-validNight*spNight;
   reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,giN*diffuseColor.rgb,spNight*validNight);
   // Day-only positive sun contrast. No global exposure/ambient modification,
   // no change to GI data, no new direction, and no light added into shadows.
   if(spNight<.5 && spDaySunBoost>0.){
    vec3 spExtraSun=spDaySunDirect*vec3(1.02,.95,.84)*spDaySunBoost;
    reflectedLight.directDiffuse+=spExtraSun;
   }
   ${a?"totalEmissiveRadiance*=vColor.rgb;":""}
   ${o?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(.094,.025,spNight);":""}
  `),s&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
   if(spWaterSurface){
    vec4 projectedP=spMirrorMat*vec4(spPosition,1.);
    vec2 uvM=projectedP.xy/max(.001,projectedP.w)+wave*vec2(.010,.024);
    float mask=smoothstep(.003,.028,min(min(uvM.x,1.-uvM.x),min(uvM.y,1.-uvM.y)));
    vec3 viewDir=normalize(cameraPosition-spPosition);
    float fresnel=pow(1.-max(dot(lakeN,viewDir),.0),4.0);
    vec3 reflected=texture2D(spMirror,clamp(uvM,.001,.999)).rgb;
    vec3 bed=mix(vec3(.013,.105,.145),vec3(.0035,.026,.040),spNight);
    outgoingLight=mix(outgoingLight*.63,bed,.63);
    outgoingLight=mix(outgoingLight,reflected*.99,(.12+fresnel*.72)*spReflect*mask);
   }
   #include <opaque_fragment>`)),c.fragmentShader=c.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
    vec2 spOutside=max(max(vec2(0.,-220.)-spPosition.xz,spPosition.xz-vec2(260.,20.)),vec2(0.));
    float spContextFade=mix(.32,.23,spNight)*smoothstep(5.,110.,length(spOutside));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,spContextFade);
   #endif`),r&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=.94+.22*sin(spPosition.y*19.-spTime*8.+spPosition.x*8.)*sin(spPosition.z*10.);
   #include <opaque_fragment>`))}}async function E1(i,e){let t=await Wn(i),n=await createImageBitmap(new Blob([t]),{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new Pt(n);return s.name=i,s.colorSpace=i.includes("_tex")?Ct:tn,s.flipY=!1,s.wrapS=s.wrapT=wi,s.anisotropy=e,s.needsUpdate=!0,s}async function T1(){let{width:i,height:e,raw:t}=Pi,n=await Wn("Upper","bake");if(t!==n.byteLength)throw new Error("上层光照贴图不完整");let s=4096*18*2,r=i*e,a=new Ht(n.subarray(0,s),64,1152,ar),o=new Ht(n.subarray(s,s+r),i,e,hs),l=new Ht(n.subarray(s+r),i,e);o.magFilter=o.minFilter=l.magFilter=bt,l.generateMipmaps=!0,l.minFilter=Wt;for(let c of[a,o,l])c.needsUpdate=!0;return{page:a,elevation:o,light:l}}async function R1(i){let e=i?"LightHigh":"LightLow",t=await Wn(e,"bake"),n=new Ht(t,i?2048:1024,i?1700:850);return n.minFilter=Wt,n.magFilter=bt,n.generateMipmaps=!0,n.name=e,n.needsUpdate=!0,n}async function C1(i){let e=await Wn(i,"sky"),t=Br[i],n=new Uint16Array(e.length),s=Array.from({length:256},(a,o)=>Math.pow(2,o-136));for(let a=0;a<n.length;a+=4){let o=s[e[a+3]],l=i.startsWith("blue"),c=l?1:Math.min(1,3.3/(Math.max(e[a],e[a+1],e[a+2])*o+1e-6));o*=c,n[a]=_i.toHalfFloat(Math.min(63e3,o*e[a]*(l?.66:1))),n[a+1]=_i.toHalfFloat(Math.min(63e3,o*e[a+1]*(l?.85:1))),n[a+2]=_i.toHalfFloat(Math.min(63e3,o*e[a+2]*(l?1.29:1))),n[a+3]=15360}let r=new Ht(n,t.width,t.height,It,ai);return r.mapping=as,r.colorSpace=Fn,r.name=i,r.flipY=!0,r.magFilter=r.minFilter=bt,r.needsUpdate=!0,r}function Vu(i,e,t){let n={},s=b1(),r=new oc(-.75,1.109,.669).normalize(),a=new URLSearchParams(location.search).get("sun"),o=a==="original"?0:a==="strong"?.5:.34,l={...s.uniform,spDaySunBoost:{value:o},spTime:{value:0},spGround:{value:null},spDeck:{value:null},spPage:{value:null},spUpper:{value:0},spElevation:{value:null},spNight:{value:0}};Fu(l,t),window.skyDaySunCompare={set:R=>{let V=Number(R);return Number.isFinite(V)&&(l.spDaySunBoost.value=Math.max(0,Math.min(.7,V)),t("light")),l.spDaySunBoost.value},get:()=>l.spDaySunBoost.value};let c=zu(i,e,l.spNight),h=new er(16772311,3.16),u=new js(15529215,14997184,.55);h.position.copy(r).multiplyScalar(315).add(new oc(140,6,-103)),h.target.position.set(140,6,-103),i.add(h,h.target,u),e.outputColorSpace=Ct,e.toneMapping=xa,e.transmissionResolutionScale=.8,e.shadowMap.enabled=!0,e.shadowMap.type=ir,e.shadowMap.autoUpdate=!1,h.shadow.bias=-18e-5,h.shadow.normalBias=.026,h.shadow.radius=1.55,Object.assign(h.shadow.camera,{left:-164,right:164,top:158,bottom:-158,near:90,far:580}),h.shadow.camera.updateProjectionMatrix(),i.fog=new ks(14279659,.00145),i.backgroundRotation.y=1.268,i.environmentRotation.y=1.268;let d=1,g=!1,m=0,B=-100,p=new Map,f=null;for(let[R,V]of Object.entries(oi.materials)){let L={vertexColors:!0,roughness:V.r,metalness:V.m,alphaTest:V.clip,side:$t,opacity:V.alpha,transparent:V.alpha<1,depthWrite:V.alpha===1,forceSinglePass:!0},D=R==="Frost"?new Ys({...L,roughness:.325,metalness:0,opacity:1,transparent:!1,depthWrite:!0,forceSinglePass:!1,transmission:.96,thickness:.024,ior:1.45,attenuationColor:new ze().setRGB(.99,.985,.965),attenuationDistance:.5,specularIntensity:.45,envMapIntensity:.32}):new ss(L);(R==="Canopy"||R==="Meadow"||R.startsWith("Asset_bqLeaf"))&&V.clip>0&&(D.roughness=Math.max(.82,V.r),D.metalness=0),R==="Glazing"&&(D.metalness=.58,D.roughness=.215),R==="Clear"&&(D.roughness=.128,D.opacity=.245),R==="Lagoon"&&(D.roughness=.228,D.metalness=.28),V.glow&&D.emissive.setRGB(1,1,1),D.name=R,D.defaultAttributeValues={giDay:[0,0,0,0],giNight:[0,0,0,0]},S1(D,R,l),n[R]=D}let b=R=>{R&&(R.dispose(),R.image?.close?.())};function M(){let R=g;l.spNight.value=R?1:0,h.position.set(...R?[-.733763,.640856,.225598]:[-.75,1.109,.669]).normalize().multiplyScalar(315).add(h.target.position),h.intensity=R?.165:3.16,h.color.set(R?12964324:16772311),u.intensity=R?.245:.55,u.color.set(R?13030117:15529215),u.groundColor.set(R?7827556:14997184),e.toneMappingExposure=R?1.24:1.36,i.environmentIntensity=R?.174:.68,i.backgroundIntensity=R?.062:1.36,i.backgroundRotation.y=i.environmentRotation.y=R?3.74:1.268,i.fog.color.set(R?2438735:14279659),i.fog.density=R?.00155:.00145;for(let[V,L]of Object.entries(oi.materials)){let D=n[V];L.glow&&(D.emissiveIntensity=L.glow*(R?V==="Interior"?2.57:V==="White_Light"?2.95:1.96:V==="Interior"?.45:.17))}B=-100,t("light")}async function _(R,V=d){let L=++m,D=(R?"blue":"summer")+(V>0?1536:768);p.has(D)||p.set(D,C1(D).catch(T=>{throw p.delete(D),T}));let F=await p.get(D);if(L===m){i.background=i.environment=F,f=D,g=R;for(let[T,I]of p)T!==D&&T.endsWith("1536")!==D.endsWith("1536")&&(I.then(b),p.delete(T));M()}}async function P(R,V,L=()=>{}){d=R;let D=[1536,3072,4096][d];h.castShadow=!0,h.shadow.mapSize.x!==D&&(h.shadow.mapSize.set(D,D),h.shadow.map&&(h.shadow.map.dispose(),h.shadow.map=null));let F=[()=>_(V,R)];if(R>0&&!l.spDeck.value&&F.push(async()=>{let{light:W,elevation:te,page:ne}=await T1();l.spDeck.value=W,l.spElevation.value=te,l.spPage.value=ne}),!R&&l.spDeck.value)for(let W of["spDeck","spElevation","spPage"])b(l[W].value),l[W].value=null;l.spUpper.value=+!!R;let T=l.spGround;T.value?.name!==(R?"LightHigh":"LightLow")&&F.push(async()=>{let W=await R1(R>0);b(T.value),T.value=W});let I=Math.min([2,8,16][R],e.capabilities.getMaxAnisotropy());for(let[W,te]of Object.entries(oi.materials))for(let[ne,Te]of Object.entries({tex:"map",normal:"normalMap",orm:"roughnessMap"})){let Pe=n[W],Fe=te[ne]&&(R>0||ne==="tex"||ne==="normal"&&["Paving","Enamel","Oak","Stone"].includes(W)),Z=W+"_"+ne;if(Br[Z]||(Z+=["L","M","H"][R]),!Fe){Pe[Te]&&(b(Pe[Te]),Pe[Te]=null,ne==="orm"&&(Pe.roughness=te.r),Pe.needsUpdate=!0);continue}if(Pe[Te]?.name===Z){Pe[Te].anisotropy=I;continue}F.push(async()=>{let J=await E1(Z,I);b(Pe[Te]),Pe[Te]=J,ne==="tex"&&te.glow&&(Pe.emissiveMap=J),ne==="orm"&&(Pe.roughness=.98),ne==="normal"&&Pe.normalScale.setScalar({Enamel:.28,Paving:.42,Teak:.4,Oak:.44,Stone:.52,Mineral:.52,Tread:.55}[W]??.63),Pe.needsUpdate=!0})}let G=0;await mo(F,5,async W=>{await W(),L(++G/F.length)}),M()}let E=new yn,N=new Xe,Q=null;function v(R,V,L=!1){l.spTime.value=V,c.update(R,V,d);let D=d>0?Qu(R,E.setFromProjectionMatrix(N.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),Q):null;if(l.spReflect.value=+!!D,!D||(D!==Q&&(Q=D,s.m.position.y=D.y,s.m.updateMatrixWorld(!0),B=-100),!L&&V-B<(d===2?.07:.135)))return!1;B=V;let F=[];for(let I of i.children)if(I.isGroup)for(let G of I.children)G.visible&&(G.material.name==="Lagoon"||G.userData.level>=(d===2?3:2)&&G.userData.level!==9)&&(G.visible=!1,F.push(G));let T=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;try{s.m.onBeforeRender(e,i,R)}finally{for(let I of F)I.visible=!0;e.shadowMap.needsUpdate=T}return!0}function x(){let R=new Set,V=0;for(let F of Object.values(n))for(let T of["map","normalMap","roughnessMap"])F[T]&&R.add(F[T]);C()&&R.add(C());for(let F of R)V+=F.image.width*F.image.height*4*4/3;let L=l.spDeck.value?Math.round(Pi.raw+Pi.width*Pi.height*4/3):0;V+=L;let D=0;for(let F of p.keys())D+=Br[F].width*Br[F].height*8;return{textureBytes:Math.round(V),upperBytes:L,skySourceBytes:D,shadowSize:h.shadow.mapSize.x}}let C=()=>l.spGround.value;return{uniforms:l,materials:n,configure:P,setSky:_,reflect:v,memory:x,sun:h,hemi:u,fountain:c,needsAnimation:R=>c.needsAnimation(R),get night(){return g},get quality(){return d},get waterPlane(){return Q?.name??null}}}var wr=i=>new O().fromArray(i),lc=i=>new kt(wr(i.l),wr(i.h)),P1=[[0,125,62,19,0],[0,1/0,1/0,44,16],[0,1/0,1/0,76,32]],ku=[123,190,238];function I1(i){let e=i.data,t=new Jt,n=(r,a,o,l=!1)=>t.setAttribute(r,new Bt(a,o,l));n("position",e.pos,3),n("normal",e.norm,3,!0),n("uv",e.uv,2),n("color",e.color,4,!0),n("baked",e.light,4,!0),e.tan&&n("tangent",e.tan,4,!0),t.setIndex(new Bt(e.idx,1));let s=i.s||1;return t.boundingBox=lc(i),t.boundingBox.min.sub(wr(i.o)).divideScalar(s),t.boundingBox.max.sub(wr(i.o)).divideScalar(s),t.boundingSphere=t.boundingBox.getBoundingSphere(new Kt),t}var N1=new Set(["Lagoon","Foam","Frost","Clear","Soft_Light","White_Light","Identity","Interior","Meadow","Backplate","Paving","Tread"]),cc=class{constructor(e){this.type=Object.entries(oi.trees).map(([t,n])=>({type:+t,places:n.map(s=>({mat:new Xe().fromArray(s),centre:wr(s.slice(12,15)),l:-1})),sets:[[],[],[]]})),this.group=e}add(e,t,n){let s=this.type[e.t],r=new Gs(t,n,s.places.length);r.count=0,r.name=n.name+" "+e.t+" · LOD "+e.d,r.frustumCulled=!1,r.castShadow=e.d<2,r.receiveShadow=!0,r.instanceMatrix.setUsage(Cl),s.sets[e.d].push(r),this.group.add(r)}update(e,t,n=!1){let s=[0,0,0],r=[13,32,55][t],a=[45,95,174][t];for(let{places:o,sets:l}of this.type){let c=n;for(let h of o){let u=e.distanceTo(h.centre),d=u<r+(h.l===0?2:0)?0:u<a+(h.l===1?4:0)?1:2;d!==h.l&&(c=!0,h.l=d),s[d]++}if(c){for(let h of l)for(let u of h)u.count=0;for(let h of o)for(let u of l[h.l])u.setMatrixAt(u.count++,h.mat);for(let h of l)for(let u of h)u.visible=u.count>0,u.instanceMatrix.needsUpdate=!0}}this.lods=s}};function Hu(i,e,t){let n=new Dn;n.name="Alloy 11R · 67",i.add(n);let s=new cc(n),r=oi.chunks.map(T=>({...T,bounds:lc(T),items:[],live:!1,busy:null,stamp:0,distance:1/0})),a={ready:0,pending:0,batches:0,bytes:0,active:0,tri:0,trees:[]},o=0,l=!0,c=!1,h=[],u=1,d=!1,g,m=r.filter(T=>T.r===1||T.r===2),B=T=>u>0&&(T.r===1||T.r===2),p=!1,f=new O(9999,9999,9999);function b(T,I,G){if(ac(I))return;let W=I1(I),te=e.materials[I.k];if(Lu(W,G,I),I.t>=0){s.add(I,W,te);return}let ne=new Mt(W,te);ne.name=T.id+" · "+I.k,ne.position.fromArray(I.o),ne.scale.setScalar(I.s||1),ne.matrixAutoUpdate=!1,ne.updateMatrix(),ne.castShadow=!N1.has(I.k)&&I.d<4,ne.receiveShadow=!["White_Light","Soft_Light","Interior","Backplate"].includes(I.k),ne.userData={level:I.d,bounds:lc(I),kind:I.k,gpu:I.g},ne.visible=!1,I.k==="Clear"&&(ne.renderOrder=2),n.add(ne),T.items.push(ne)}async function M(T){if(!T.live)return T.busy||(a.pending++,T.busy=(async()=>{try{let[I,G]=await Promise.all([Wn(T.id,"mesh"),Du(T.id)]);for(let W=0;W<I.length;W++)b(T,I[W],G.get(W));T.live=!0,T.stamp=performance.now(),a.ready++,a.batches+=I.filter(W=>!ac(W)).length,a.bytes+=T.g,T.r===-1&&s.update(g.position,u,!0),Q(T,g.position),B(T)&&N(),E(),t("geometry")}finally{a.pending--,T.busy=null}})()),T.busy}function _(T){if(!(!T.live||T.r<1||T.r===9||B(T))){a.batches-=T.items.length,a.bytes-=T.g,a.ready--;for(let I of T.items)n.remove(I),I.geometry.dispose();T.items.length=0,T.live=!1,Uu(T.id)}}function P(T){return T===9?l?1e5:0:T<=0?1e5:P1[u][T]}function E(){let T=ku[u]*1048576;if(a.bytes<=T)return;let I=r.filter(G=>G.live&&G.r>0&&G.r!==9&&!B(G)&&!G.items.some(W=>W.visible)).sort((G,W)=>G.stamp-W.stamp);for(let G of I){if(a.bytes<=T)break;_(G)}}function N(){if(!(u===0||p||!m.every(T=>T.live||T.error))){p=!0;for(let T of m)T.live&&Q(T,g.position);t("geometry")}}function Q(T,I){let G=P(T.r);for(let W of T.items){let te=B(T)?p:G>0&&W.userData.bounds.distanceToPoint(I)<G+(W.visible?2:0);te!==W.visible&&(W.visible=te,W.castShadow&&t("shadow"))}}function v(){if(!(!c||!d))for(;o<3&&h.length;){let T=h.shift();T.live||T.busy||(o++,M(T).catch(I=>{console.error(I),T.error=String(I)}).finally(()=>{o--,B(T)&&N(),v()}))}}function x(T=!1){if(!g)return;let I=g.position;if(!T&&f.distanceToSquared(I)<2.25)return;f.copy(I);let G=performance.now();h=[];for(let W of r){let te=W.bounds.distanceToPoint(I),ne=P(W.r);W.distance=te,W.live?(ne&&te<ne+6&&(W.stamp=G),Q(W,I),W.r>0&&te>ne+22&&(G-W.stamp>5e3||a.bytes>ku[u]*1048576)&&_(W)):W.r>0&&ne>0&&te<ne+5&&!W.busy&&!W.error&&h.push(W)}h.sort((W,te)=>Number(B(te))-Number(B(W))||W.distance+W.r*6-te.distance-te.r*6),N(),E(),s.update(I,u,T),a.trees=s.lods,v()}async function C(T,I,G){g=T,u=I,d=!0;let W=r.filter(ne=>ne.r<=0||ne.r===9||B(ne)),te=0;await mo(W,4,async ne=>{await M(ne),G(++te/W.length)}),N(),c=!0,x(!0)}function R(){a.active=a.tri=0;for(let T of n.children)T.visible&&(a.active++,a.tri+=T.geometry.index.count/3*(T.isInstancedMesh?T.count:1));return{...a,queue:h.length,readyForView:!o&&!h.length&&!a.pending,essentialReady:u===0||p,errors:r.filter(T=>T.error).map(T=>T.id)}}let V=new tr,L=new O,D=[];function F(T,I){let G=T.distanceTo(I);if(G<1)return!0;V.set(T,L.subVectors(I,T).normalize()),V.near=.18,V.far=G-.5;for(let W of r)if(!(!W.live||W.r<0||W.r>1||!V.ray.intersectsBox(W.bounds))){for(let te of W.items)if(!(!te.visible||!te.castShadow||!V.ray.intersectsBox(te.userData.bounds))&&(D.length=0,te.raycast(V,D),D.length))return!1}return!0}return{root:n,boot:C,refresh:x,status:R,visible:F,quality(T){T!==u&&(p=!1),u=T,x(!0)},setting(T){l=T,x(!0)},pause(T){d=!T,d&&x(!0)}}}var hn={stops:{"01":{p:[158.15,144.45,0],d:[.53953,-.82876,.14854],ref:"W01"},"02":{p:[144.15,179.95,0],d:[-.43456,-.89902,-.05399],ref:"07"},"03":{p:[112.65,158.55,0],d:[-.69402,.70964,-.12145],ref:"W03"},"04":{p:[141.05,89.45,0],d:[.82889,.55366,.08001],ref:"W04"},"05":{p:[203.85,75.25,0],d:[-.99177,.11817,.0492],ref:"09"},"06":{p:[195.65,40.75,0],d:[-.58579,.80424,.10029],ref:"08"},"07":{p:[144.15,135.65,0],d:[.61222,-.78862,-.05707],ref:"W07"},"08":{p:[140.15,108.55,0],d:[.79979,.59576,-.07345],ref:"W08"},"09":{p:[160.95,93.95,0],d:[-.23259,.97046,-.06416],ref:"W09"},"10":{p:[173.85,84.05,0],d:[.15301,.98761,-.03478],ref:"W10"},"11":{p:[205.45,120.95,0],d:[-.73491,-.67794,-.01709],ref:"W11"},"12":{p:[147.85,18.95,0],d:[.54301,.83035,-.12516],ref:"W12"},t01:{p:[178.55,123.25,8.716],d:[.8365,.54752,.02205],ref:"WT01"},v01:{p:[165.75,120.55,11.48],d:[-.41332,.87905,-.23755],ref:"V01_B"},p01:{p:[181.35,119.35,25.583],d:[.20669,-.8141,-.5427],ref:"WP01"},v04:{p:[182.15,122.35,35],d:[.03631,.90315,-.42779],ref:"V04_A"},a:{p:[176.35,173.15,14.76],d:[.39209,-.90741,-.15123],ref:"03"},b:{p:[219.15,32.95,15.45],d:[.89618,.44009,.05641],ref:"04"},c:{p:[116.95,92.15,22.852],d:[.99164,-.109,-.06912],ref:"WC"},west:{p:[102.65,127.45,14.25],d:[-.68268,-.73041,.02106],ref:"12"},bridge:{p:[181.55,104.65,20.339],d:[.98365,-.17304,-.04989],ref:"02"},landing:{p:[168.05,128.45,.11],d:[.57445,-.80657,.13947],ref:null},hall:{p:[171.65,124.95,.12],d:[.43669,-.89952,-.01306],ref:null},pa:{p:[181.35,125.15,9.069],d:[.83062,.55681,-.0056],ref:null},pb:{p:[179.15,112.45,19.981],d:[.55919,-.82902,-.00536],ref:null},pc:{p:[166.85,115.65,27.073],d:[-.84253,-.53862,-.00595],ref:null}},photos:{"01":[52,-42,265,.240487,.477724,-.844953,50,0],LAGOON:[118,147,20.45,.897745,-.439614,-.02818,26,.006],ENTRY:[159.21,143.29,1.62,.51628,-.856351,.010849,34,.053],"06":[137.6,133.6,3.85,.873642,-.321957,.36482,22,.164],V01_B:[165.7636,120.5867,13.13,-.413324,.879052,-.237551,28,0],V04_A:[182.1126,122.3969,36.73,.036312,.903151,-.427786,40,0],"07":[144.129,179.9914,2.03,-.43456,-.899023,-.053994,21,0],"09":[203.85,75.27,1.58,-.992976,.118316,0,19,.026],"08":[195.7,40.76,1.74,-.588755,.808311,0,20,.056],TABLE:[193.3,42.075,1.74,-.648645,.75215,-.116322,36,.046],"13":[148.11,124.87,1.36,.984317,-.176409,0,22,.279],"03":[176.3,173.1,16.41,.392091,-.90741,-.151235,29,0],"04":[219.2,32.95,17.116,.89722,.440598,.02948,24,.018],"05":[108.5,91,37,.596461,-.650685,-.469939,34,0],"02":[181.565,104.6124,21.87,.98365,-.173044,-.049892,25,0],"12":[102.6979,127.4458,15.87,-.682684,-.730411,.021059,26,0],"14":[124,144,24,.894427,-.429325,-.12522,23,0],CITY:[233,189,55.5,-.669472,-.620817,-.407915,34,.028],W03:[112.65,158.55,1.65,-.694019,.709639,-.12145,24,0],W04:[141.05,89.45,1.65,.82889,.55366,.08001,24,0],W07:[144.15,135.65,1.65,.612223,-.788623,-.05707,22,0],W08:[140.15,108.55,1.65,.799794,.595763,-.07345,26,0],W09:[160.95,93.95,1.65,-.232589,.970456,-.06416,24,0],W10:[173.85,84.05,1.65,.15301,.987612,-.03478,23,0],W11:[205.45,120.95,1.65,-.734915,-.677944,-.01709,25,0],W12:[147.85,18.95,1.65,.543008,.830348,-.12516,23,0],WT01:[178.55,123.25,10.366,.836501,.547521,.02205,23,0],WP01:[181.35,119.35,27.233,.20669,-.814099,-.542699,25,0],WC:[116.95,92.15,24.502,.991636,-.109,-.06912,24,0],W01:[158.15,144.45,1.65,.53953,-.82876,.14854,22,0]}};var hc=O;function Wu(i,e,t,n){let s=i.querySelector("#stage3d"),r=new lo({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),a=new Hs,o=new yt(58,1,.06,1550);o.rotation.order="YXZ",o.matrixAutoUpdate=!0;let l=!0,c=!0,h=e,u=0,d=0,g=0,m=0,B=performance.now(),p={times:[],cpu:[],draws:0,tri:0,quality:e,night:t};r.info.autoReset=!1;function f(L){l=!0,["geometry","light","shadow"].includes(L)&&(c=!0)}let b=Vu(a,r,f),M=Hu(a,b,f),_={id:"all",mode:"orbit",shot:null,focal:0,shift:0,focus:new hc(148,7,-111)};function P(){let L=o.aspect,D=_.focal?2*Math.atan(18/_.focal/Math.max(1.07,L))*180/Math.PI:_.mode==="orbit"?L>1.21?47:63:L<1?72:62;o.fov=D,o.updateProjectionMatrix(),_.shift&&(o.projectionMatrix.elements[9]=2*_.shift*Math.max(1.07,L),o.projectionMatrixInverse.copy(o.projectionMatrix).invert())}function E(){let L=i.clientWidth,D=i.clientHeight;if(!L||!D)return;let F=Math.sqrt([1e6,225e4,45e5][h]/(L*D));r.setPixelRatio(Math.min(Math.max(devicePixelRatio,h===2?1.32:1),[.78,1.12,1.68][h],F)),r.setSize(L,D,!1),o.aspect=L/D,P(),f("resize")}function N(L,D=null){_.id=L,_.focal=0,_.shift=0,_.shot=D;let F=hn.stops[L];if(D&&hn.photos[D]){let[T,I,G,W,te,ne,Te,Pe]=hn.photos[D];_.mode="photo",_.focal=Te,_.shift=Pe,o.position.set(T,G,-I),o.lookAt(T+W,G+ne,-I-te)}else if(F){_.mode="walk";let[T,I,G]=F.p,[W,te,ne]=F.d;o.position.set(T,G+1.65,-I),o.lookAt(T+W,G+1.65+ne,-I-te)}else{_.mode="orbit",_.id="all",_.focus.set(130,6,-89);let T=o.aspect<.64?1.57:o.aspect<.9?1.27:1;o.position.copy(_.focus).add(new hc(76,160,167).multiplyScalar(T)),o.lookAt(_.focus)}P(),o.updateMatrixWorld(!0),M.refresh(!0),f("aim")}async function Q(L){E(),N(L.id,L.shot);let D=[0,0],F=(T,I)=>{D[T]=I,n(.04+.94*(D[0]*.66+D[1]*.34))};await Promise.all([M.boot(o,e,T=>F(0,T)),b.configure(e,t,T=>F(1,T))]),p.load=performance.now()-B,M.refresh(!0),n(.99),f("light"),v(performance.now(),!0),p.firstFrame=performance.now()-B}function v(L,D=!1){m=performance.now(),o.updateMatrixWorld(!0),M.refresh();let F=c&&(D||L-d>760);F&&(r.shadowMap.needsUpdate=!0,c=!1,d=L),r.info.reset(),F&&r.info.render.frame===0&&(r.render(a,o),r.info.reset());let T=b.reflect(o,L*.001,D);r.render(a,o);let I=r.info.render;p.draws=I.calls,p.tri=I.triangles,p.reflect=T,p.frames=++g,p.cpu.push(performance.now()-m),p.times.push(L),p.times.length>600&&(p.times.shift(),p.cpu.shift()),l=!1}function x(){let{times:L,cpu:D,...F}=p;return{...F,width:s.width,height:s.height,mode:_.mode,id:_.id,shot:_.shot,pos:o.position.toArray(),look:o.getWorldDirection(new hc).toArray(),cpu:D.at(-1),exposure:r.toneMappingExposure,geometries:r.info.memory.geometries,textures:r.info.memory.textures,programs:r.info.programs.length,lighting:b.memory(),fountain:b.fountain.report(),waterPlane:b.waterPlane,lod:M.status(),transfer:{...Ii}}}async function C(L){await b.configure(L,b.night),h=L,p.quality=L,M.quality(L),E()}async function R(L){await b.setSky(L),p.night=L}function V(){_.shot=null,_.focal=_.shift=0,P(),f("aim")}return{stats:p,report:x,canvas:s,container:i,renderer:r,camera:o,scene:a,state:_,world:M,lights:b,init:Q,aim:N,resetView:V,draw:v,invalidate:f,resize:E,setQuality:C,setNight:R,get dirty(){return l||c}}}var Ao=["湖心塔","流动集市","涟漪水庭","望塔剧场","光影棚架","林荫咖啡","亲水阶庭","西岸弧凳","林下坐阶","南岸小台","东岸树湾","车库入口"],Bo=i=>String(i).padStart(2,"0");var wo=[["01","街区全景","all"],["LAGOON","湖心塔与连桥","01"],["ENTRY","从北岸看向塔心","01"],["06","折板与塔身","01"],["V01_B","临水停留","v01"],["V04_A","冠部观景","v04"],["07","环形集市","02"],["09","木构廊架","05"],["08","商业外摆","06"],["TABLE","林荫桌席","06"],["13","从岸边仰望塔身","07"],["03","连续休憩花园","a"],["04","空中观景客厅","b"],["05","生态花园","c"],["02","桥上看屋顶","bridge"],["12","西侧露台","west"],["14","三向连桥","01"],["CITY","东侧鸟瞰","all"]],_o=[["T01","东桥接驳","8.72","连桥进入塔身，橘红色铺面在室内折转。沿外缘看去，步道与对岸屋顶相接。"],["V01","临水停留","11.48","转角处的平台探向水面。透过栏杆，可以把北侧圆形广场和近处的树冠放在同一视野里。"],["P01","南侧框景","25.58","南侧开口把视线引到下方的桥面。站在折返处，回看橘红步道绕过厂房的路径。"],["V04","冠部观景","35.00","在最高的公共平台回望街区。屋顶花园、连桥和地面巷道在这里显出各自的走向。"]],xo=[["A","连续休憩花园","14.76","沿狭长屋面展开的步道在种植池边放宽。座椅嵌入池沿，为经过的人留出通行带。"],["B","空中观景客厅","15.45","步道在屋角转弯，弧形遮棚向外挑出。靠近栏杆能看街区，退回棚下便有一段遮阴的坐席。"],["C","生态花园","22.84","上层步道围合成环，将起伏的种植面留在中间。沿环路可以从不同方向观察花园和老厂房。"]],L1=[["03","水景庭院","water","深浅水面围绕庭院中央展开。沿水缘走动，圆弧形铺地把人引向一侧的弧形坐凳。"],["04","望塔剧场","theatre","看台从街边向中心一层层落下，留下小型表演的位置。面向湖心，塔身成为舞台背后的景物。"],["05","木结构廊架","shade","梁从中心向外放射，分片的木格栅在铺地上投下扇形阴影。树池和坐凳在廊架外缘围出休息区。"],["06","商业外摆","cafe","从店面往树荫下走，门前桌椅和沿街步道交错展开。桌席之间留有走向水边的空隙。"],["08","沿湖漫步","walk","五处岸边停留点沿湖展开。石阶、木座、平台和树池让人以不同的距离靠近水面。"]],U1=["石阶向湖心逐层降低。木座沿着折线间隔布置，方便从座席之间走向低处。","一排小乔木沿岸排列，长凳在转弯处向内退让，在树荫下留出看水的位置。","三段木座沿着树荫布置，台阶穿过座席之间，通往靠近水面的步行带。","一侧有顶棚的窄台沿水面展开。站在檐下，可以顺着岸线望向湖心的塔与连桥。","树池位于弧形岸线两端。两段弧凳面向湖心，凳后留下连续的绕行通道。"];var Gu={plan:{book:1,no:"01",name:"总平面与节点",en:"SITE PLAN",box:[29,55,1109,941],view:"all"},origin:{book:1,no:"02",name:"工业遗存与街区",en:"INDUSTRIAL FABRIC",box:[30,416,341,873],view:"all"},analysis:{book:1,no:"03",name:"六项场地分析",en:"SITE ANALYSIS",box:[33,946,1514,1226],view:"all"},tower:{book:1,no:"04",name:"湖心塔与空中游线",en:"THE BEACON",box:[34,1238,1532,1927],view:"01"},sections:{book:1,no:"05",name:"穿过湖面与屋顶",en:"SECTIONS",box:[35,1936,1529,2144],view:"01"},roof:{book:2,no:"A",name:"空中走道花园",en:"ROOF GARDENS",box:[12,23,747,1020],view:"a"},market:{book:2,no:"B",name:"流动集市",en:"MOVING MARKET",box:[755,16,1539,1023],view:"02"},street:{book:2,no:"C",name:"街巷公共空间",en:"PUBLIC SPACES",box:[12,1030,1527,1252],view:"03"},shore:{book:2,no:"D",name:"五处滨水节点",en:"LAKEFRONT",box:[21,1269,1534,1801],view:"07"},lighting:{book:2,no:"E",name:"夜间照明",en:"LIGHTING",box:[20,1807,1535,2185],view:"01"},pairs:{book:2,no:"F",name:"日夜对照",en:"MATCHED VIEWS",box:[20,1807,1535,2185],view:"all",extra:!0}};function uc(i){let e=Number(i),t;return e===1?["tower",0]:e===2?["market",0]:e>=3&&e<=6?["street",e-3]:e>=7&&e<=11?["shore",e-7]:e===12?["analysis",3]:(t=_o.findIndex(n=>n[0].toLowerCase()===i))>=0?["tower",t+1]:(t=xo.findIndex(n=>n[0].toLowerCase()===i))>=0?["roof",t]:i==="bridge"||i==="west"?["analysis",4]:["plan",0]}var Sn=i=>Ao[Number(i)-1]||_o.find(e=>e[0].toLowerCase()===i)?.[1]||xo.find(e=>e[0].toLowerCase()===i)?.[1]||{all:"街区全景",bridge:"空中连桥",west:"西侧露台"}[i]||"湖心塔",dc=[["tower","一座白色折板塔立在湖心岛上，三条连桥在不同高度接入。沿塔内的橘红色楼梯可以一直走到 35 米的平台。"],["market","轻型单元沿环形轨道分合，在圆形广场内排出市集、展览、演出等六种布置。"],...L1.slice(0,4).map(i=>i.slice(2)),...U1.map((i,e)=>["water"+(e+7),i]),["analysis3","车行从场地东南侧单独接入。沿入口外的步行带可以继续前往林荫咖啡和湖岸。"]],F1={origin:[[25,420,341,872],[1109,63,1534,689],[1109,702,1534,924]],analysis:[44,302,567,791,1033,1263].map(i=>[i-7,952,i+240,1224]),tower:[[33,1237,584,1931],...[601,840,1069,1308].map(i=>[i-5,1270,i+220,1895])],sections:[[778,1938,1530,2141],[32,1938,780,2141]],roof:[[12,414,744,609],[12,617,744,814],[12,817,744,1021]],market:[[755,26,1539,785],[766,550,1527,1026],[1016,332,1348,575]],street:[[14,1068,378,1253],[378,1068,732,1253],[732,1068,1085,1253],[1085,1068,1339,1253],[1339,1068,1529,1253]],shore:[1245,945,645,346,52].map(i=>[i-6,1519,i+278,1805]),lighting:[[20,1809,573,2184],[578,1813,1222,2067],[1222,1809,1532,2186]]};var vo=[{title:"沿桥入塔",start:"01",end:"hall",count:200,length:25.37,climb:.12,descent:-0,step:.11,low:0,top:.12,data:"LQakBQABLgajBQABLwaiBQABMAahBQABMQagBQABMgafBQABMwaeBQABNAadBQABNQacBQABNgabBQABNwaaBQABOAaZBQABOQaYBQABOgaXBQABOwaWBQABPAaVBQABPQaUBQABPgaTBQABPwaSBQABQAaRBQABQQaQBQABQgaPBQABQwaOBQABRAaNBQABRQaMBQABRgaLBQABRwaKBQABSAaJBQABSQaIBQABSgaHBQABSwaGBQABTAaFBQABTQaEBQABTgaDBQABTwaCBQABUAaBBQABUQaABQABUgZ/BQABUwZ+BQABUwZ9BQABUwZ8BQABUwZ7BQABUwZ6BQABUwZ5BQABUwZ4BQABUwZ3BQABUwZ2BQABUwZ1BQABUwZ0BQABUwZzBQABUwZyBQABUwZxBQABUwZwBQABUwZvBQABUwZuBW4BUwZtBW4BUwZsBW4BUwZrBW4BUwZqBW4BUwZpBW4BUwZoBW4BUwZnBW4BUwZmBW4BUwZlBW4BUwZkBW4BUwZjBW4BUwZiBW4BUwZhBW4BUwZgBW4BVAZfBW4BVQZeBW4BVQZdBW4BVgZcBW4BVwZbBW4BWAZaBW4BWAZZBW4BWQZYBW4BWgZXBW4BWwZWBW4BWwZVBW4BWwZUBW4BWwZTBW4BXAZSBW4BXQZRBW4BXQZQBW4BXgZPBW4BXgZOBW4BXwZNBW4BYAZMBW4BYAZLBW4BYQZKBW4BYQZJBW4BYgZIBW4BYgZHBW4BYwZGBW4BZAZFBW4BZAZEBW4BZQZDBW4BZQZCBW4BZgZBBW4BZwZABW4BZwY/BW4BaAY+BW4BaAY9BW4BaQY8BW4BaQY7BW4BagY6BW4BawY5BW4BawY4BW4BbAY3BW4BbAY2BW4BbQY1BW4BbgY0BW4BbgYzBW4BbwYyBW4BbwYxBW4BcAYwBW4BcAYvBW4BcQYuBW4BcgYtBW4BcgYsBW4BcwYrBW4BcwYqBW4BdAYpBW4BdQYoBW4BdgYnBW4BdwYmBW4BeAYlBW4BeQYkBW4BegYjBW4BewYiBW4BfAYhBW4BfQYgBW4BfgYfBW4BfwYeBW4BgAYdBW4BgQYcBW4BggYbBW4BgwYaBW4BhAYZBW4BhQYYBW4BhgYXBW4BhwYWBW4BiAYVBW4BiQYUBW4BigYTBW4BiwYSBW4BjAYRBW4BjQYQBW4BjgYPBW4BjwYOBW4BkAYNBW4BkQYMBW4BkgYLBW4BkwYKBW4BlAYJBW4BlQYIBW4BlQYHBW4BlQYGBW4BlQYFBW8BlgYEBXMBlgYDBXYBlgYCBXgBlgYBBXgBlwYABXgBlwb/BHgBlwb+BHgBmAb9BHgBmAb8BHgBmAb7BHgBmQb6BHgBmQb5BHgBmgb4BHgBmwb3BHgBmwb2BHgBnAb1BHgBnQb0BHgBngbzBHgBnwbyBHgBoAbxBHgBoQbwBHgBogbvBHgBowbuBHgBpAbtBHgBpQbsBHgBpgbrBHgBpwbqBHgBqAbpBHgBqQboBHgBqgbnBHgBqwbmBHgBrAblBHgBrQbkBHgBrgbjBHgBrwbiBHgBsAbiBHgBsQbiBHgBsgbiBHgBswbiBHgBtAbhBHgB"},{title:"沿梯登顶",start:"hall",end:"v04",count:1169,length:159.12,climb:34.9,descent:.02,step:.166,low:.12,top:35,data:"tAbhBHgBtQbhBHgBtgbhBHgBtwbhBHgBuAbhBHgBuQbgBHgBugbfBHgBuwbeBHgBvAbdBHgBvQbcBHgBvgbcBHgBvwbcBHgBwAbcBHgBwQbcBHgBwgbcBHgBwwbcBHgBxAbcBHgBxQbcBHgBxgbcBHgBxwbcBHgByAbcBHgByQbcBHgBygbcBHgBywbcBHgBzAbcBHgBzQbcBHgBzgbcBHgBzwbcBHgB0AbcBHgB0QbcBHgB0gbcBHgB0wbbBHgB1AbaBHgB1QbZBHgB1gbYBHgB1wbXBHgB2AbWBB0C2QbVBB0C2gbUBB0C2wbTBMMC3AbSBMMC3QbRBGgD3gbQBGgD3wbPBGgD4AbOBA0E4QbNBA0E4gbMBLME4gbLBLME4wbKBLME5AbJBFgF5AbIBFgF5QbHBFgF5gbGBP0F5gbFBP0F5wbEBP0F6AbDBKIG6AbCBKIG6QbBBKIG6gbABEgH6ga/BEgH6wa+BEgH7Aa9BO0H7Aa8BO0H7Qa7BO0H7ga6BJII7ga5BJII7ga4BJII7wa3BDgJ7wa2BDgJ7wa1BDgJ7wa0BDgJ8AazBN0J8AayBN0J8AaxBN0J8AawBN0J8AavBNwJ8AauBNwJ8AatBNwJ8AasBNwJ8AarBNwJ8AaqBNwJ8AapBNwJ8AaoBNwJ8AanBNwJ8AamBNwJ7walBNwJ7gakBIIK7QajBIIK7AaiBCgL6wahBCgL6gagBCgL6QafBM0L6AaeBM0L5wadBHIM5gacBHIM5QabBHIM5AaaBBgN4waZBBgN4gaYBBgN4QaXBL0N4AaWBL0N3waVBGIO3gaVBGIO3QaUBGIO3AaTBAcP2waTBAcP2gaSBAcP2QaRBK0P2AaRBK0P1waQBK0P1gaPBFIQ1QaPBFIQ1AaPBFIQ0waOBPcQ0gaOBPcQ0QaOBPcQ0AaOBPcQzwaNBJ0RzgaNBJ0RzQaNBJ0RzAaMBEISywaMBEISygaMBEISyQaMBEISyAaMBEISxwaMBEESxgaMBEESxQaMBEESxAaMBEESwwaMBEESwgaMBEESwQaMBEESwAaMBEESvwaNBEESvgaOBOcSvQaPBOcSvAaQBOcSuwaRBI0TugaSBI0TuQaTBDIUuQaUBDIUuAaVBDIUuAaWBDIUtwaXBNcUtgaYBNcUtQaZBH0VtQaaBH0VtAabBH0VswacBCIWsgadBCIWsgaeBCIWsQafBMcWsAagBMcWsAahBMcWrwaiBGwXrwajBGwXrgakBGwXrQalBBIYrAamBBIYrAanBBIYqwaoBLcYqwapBLcYqgaqBLcYqQarBFwZqQasBFwZqAatBFwZpwauBAIapgavBAIapgawBAIapQaxBKcapQayBKcapQazBKcapQa0BKcapQa1BKYapQa2BKYapQa3BKYapQa4BKYapQa5BKYapQa6BKYapQa7BKYapQa8BKYapga9BKYapwa+BEwbqAa/BEwbqQbABEwbqgbBBPIbqwbCBPIbrAbDBJccrQbEBJccrgbEBJccrwbFBDwdsAbGBDwdsQbGBDwdsgbHBOIdswbIBOIdtAbIBOIdtQbJBIcetgbKBIcetwbLBIceuAbMBCwfuQbMBCwfugbNBCwfuwbOBNEfvAbOBNEfvQbOBNEfvgbPBHcgvwbPBHcgwAbQBHcgwQbRBBwhwgbSBBwhwwbTBBwhxAbUBMEhxQbVBMEhxgbWBGcixwbWBGciyAbWBGciyQbXBAwjygbXBAwjywbXBAwjzAbXBAwjzQbXBAwjzgbXBAsjzwbXBAsj0AbXBAsj0QbXBAsj0gbXBAsj0wbXBAsj1AbXBAsj1QbXBAsj1gbWBAsj1wbVBAwj2AbUBAwj2QbTBAwj2gbSBAwj2wbRBAwj3AbQBAwj3QbPBAwj3gbOBAwj3wbNBAwj3wbMBAwj4AbLBAwj4QbKBAwj4QbJBAwj4gbIBAwj4wbHBAwj4wbGBAwj5AbFBAwj5QbEBAwj5gbDBAwj5wbCBAwj6AbBBAwj6QbABAwj6Qa/BAwj6ga+BAwj6ga9BAwj6wa8BAwj6wa7BAwj7Aa6BAwj7Aa5BAwj7Aa4BAwj7Qa3BAwj7ga2BAwj7ga1BAwj7ga0BAwj7wazBAwj7wayBAwj7waxBAwj7wawBAwj7wavBAwj7wauBAsj7watBAsj7wasBAsj7warBAsj7waqBAsj7wapBAsj7waoBAsj7wanBAsj7wamBAsj7galBKYj7QakBKYj7AajBKYj6waiBKYj6gahBD8k6QagBD8k6AafBD8k5waeBNkk5gadBNkk5QacBNkk5AabBNkk4waaBHIl4gaZBHIl4QaYBHIl4AaXBHIl3waWBAwm3gaWBAwm3QaVBAwm3AaVBAwm2waUBKYm2gaTBKYm2QaTBKYm2AaSBKYm1waRBD8n1gaRBD8n1QaQBD8n1AaPBD8n0waPBD8n0gaOBNkn0QaOBNkn0AaOBNknzwaOBNknzgaOBNknzQaNBHIozAaNBHIoywaMBHIoygaMBHIoyQaMBHIoyAaMBHIoxwaMBHIoxgaMBHIoxQaMBHIoxAaMBHIowwaMBHIowgaMBHIowQaMBHIowAaMBHIovwaMBHIovgaNBHIovQaOBAwpvAaPBAwpuwaQBAwpugaRBAwpuQaSBKYpuAaTBKYptwaUBKYptgaVBD8qtQaWBD8qtAaXBD8qswaYBD8qsgaZBNkqsQaaBNkqsQabBNkqsAacBNkqrwadBHMrrwaeBHMrrwafBHMrrwagBHMrrwahBHMrrwaiBHMrrgajBAwsrgakBAwsrQalBAwsrQamBAwsrAanBKYsqwaoBKYsqwapBKYsqgaqBKYsqgarBKYsqQasBD8tqAatBD8tpwauBD8tpgavBD8tpQawBNktpQaxBNktpQayBNktpQazBNktpQa0BNktpQa1BNgtpQa2BNgtpQa3BNgtpQa4BNgtpQa5BNgtpQa6BNgtpQa7BNgtpQa8BNgtpga9BNgtpwa+BHMuqAa/BHMuqQbABHMuqgbBBHMuqwbCBAwvrAbDBAwvrQbEBAwvrgbFBKYvrwbFBKYvsAbGBKYvsQbHBKYvsgbHBKYvswbIBD8wtAbJBD8wtQbKBD8wtgbLBD8wtwbMBNkwuAbMBNkwuQbMBNkwugbNBNkwuwbNBNkwvAbOBHMxvQbOBHMxvgbPBHMxvwbPBHMxwAbQBAwywQbRBAwywgbSBAwywwbSBAwyxAbTBKYyxQbUBKYyxgbVBKYyxwbWBKYyyAbXBEAzyQbXBEAzygbXBEAzywbXBEAzzAbXBEAzzQbXBEAzzgbXBD8zzwbXBD8z0AbXBD8z0QbXBD8z0gbXBD8z0wbXBD8z1AbXBD8z1QbXBD8z1gbXBD8z1wbWBNkz2AbVBNkz2QbUBNkz2gbTBNkz2wbSBHM03AbRBHM03QbQBHM03gbPBHM03wbOBAw14AbNBAw14QbMBAw14gbLBAw14wbKBKY15AbJBKY15AbIBKY15QbHBKY15gbGBEA25gbFBEA25wbEBEA25wbDBEA26AbCBNk26QbBBNk26gbABNk26ga/BNk26wa+BHM37Aa9BHM37Aa8BHM37Qa7BHM37ga6BAw47ga5BAw47wa4BAw47wa3BAw47wa2BAw47wa1BAw48Aa0BKY48AazBKY48AayBKY48AaxBKY48AawBKY48AavBKU48AauBKU48AatBKU48AasBKU48AarBKU48AaqBKU48AapBKU48AaoBKU48AanBKU47wamBKU47galBEA57QakBEA57AajBEA56waiBEA56gahBNk56QagBNk56AafBNk55waeBHM65gadBHM65QacBHM65AabBHM64waaBAw74gaZBAw74QaYBAw74AaXBAw73waWBKY73gaWBKY73QaVBKY73AaVBKY72waUBEA82gaTBEA82QaTBEA82AaSBEA81waRBNk81gaRBNk81QaQBNk81AaPBNk80waPBNk80gaOBHM90QaOBHM90AaOBHM9zwaOBHM9zgaOBHM9zQaNBAw+zAaNBAw+ywaMBAw+ygaMBAw+yQaMBAw+yAaMBAw+xwaMBAw+xgaMBAw+xQaMBAw+xAaMBAw+wwaMBAw+wgaMBAw+wQaMBAw+wAaMBAw+vwaMBAw+vgaNBAw+vQaOBKY+vAaPBKY+uwaQBKY+ugaRBKY+uQaSBEA/uAaTBEA/twaUBEA/tgaVBNk/tQaWBNk/tAaXBNk/swaYBNk/sgaZBHNAsgaaBHNAsgabBHNAsQacBHNAsQadBHNAsAaeBA1BsAafBA1BsAagBA1BsAahBA1BsAaiBA1BrwajBKZBrgakBKZBrgalBKZBrQamBKZBrAanBEBCqwaoBEBCqwapBEBCqgaqBEBCqQarBNlCqQasBNlCqAatBNlCqAauBNlCpwavBNlCpgawBHNDpQaxBHNDpQayBHNDpQazBHNDpQa0BHNDpQa1BHJDpQa2BHJDpQa3BHJDpQa4BHJDpQa5BHJDpQa6BHJDpQa7BHJDpQa8BHJDpga9BHJDpwa+BA1EqAa/BA1EqQbABA1EqgbBBA1EqwbCBKZErAbDBKZErQbEBKZErgbFBEBFrwbFBEBFsAbGBEBFsQbGBEBFsgbHBEBFswbIBNlFtAbIBNlFtQbJBNlFtgbKBNlFtwbLBHNGuAbLBHNGuQbMBHNGugbNBHNGuwbOBA1HvAbPBA1HvQbQBA1HvgbQBA1HvwbQBA1HwAbRBKZHwQbRBKZHwgbSBKZHwwbSBKZHxAbTBEBIxQbUBEBIxgbUBEBIxwbVBEBIyAbWBNpIyQbWBNpIygbXBNpIywbXBNpIzAbXBNpIzQbXBNpIzgbXBNlIzwbXBNlI0AbXBNlI0QbXBNlI0gbXBNlI0wbXBNlI1AbXBNlI1QbWBNlI1gbVBHNJ1wbUBHNJ2AbTBHNJ2QbSBHNJ2gbRBA1K2wbQBA1K3AbPBA1K3QbOBA1K3gbNBKZK3gbMBKZK3wbLBKZK3wbKBKZK4AbJBEBL4QbIBEBL4gbHBEBL4wbGBEBL5AbFBNpL5QbEBNpL5QbDBNpL5gbCBNpL5wbBBHNM6AbABHNM6Qa/BHNM6ga+BHNM6wa9BA1N7Aa8BA1N7Qa7BA1N7ga6BKZN7ga5BKZN7wa4BKZN7wa3BKZN7wa2BKZN7wa1BKZN8Aa0BEBO8AazBEBO8AayBEBO8AaxBEBO8AawBEBO8AavBD9O8AauBD9O8AatBD9O8AasBD9O8AarBD9O8AaqBD9O8AapBD9O8AaoBD9O7wanBD9O7gamBEBO7QalBEBO7AakBEBO6wajBEBO6gaiBEBO6QahBEBO6AagBEBO5wafBEBO5gaeBEBO5QadBEBO5AacBEBO4wabBEBO4gaaBEBO4QaZBEBO4AaZBEBO3waYBEBO3gaYBEBO3QaXBEBO3AaWBEBO2waWBEBO2gaVBEBO2QaUBEBO2AaTBEBO1waSBEBO1gaRBEBO1QaQBEBO1AaPBEBO0waPBEBO0gaPBEBO0QaPBEBO0AaOBEBOzwaOBEBOzgaNBEBOzQaMBEBOzAaMBEBOywaMBEBOygaMBEBOyQaMBEBOyAaMBEBOxwaMBD9OxgaMBD9OxQaMBD9OxAaMBD9OwwaMBD9OwgaMBD9OwQaMBD9OwAaMBD9OvwaMBD9OvgaNBD9OvQaOBOFOvAaPBOFOuwaQBOFOugaRBINPuQaSBINPuAaTBINPtwaUBCRQtgaVBCRQtQaWBMVQtAaXBMVQswaYBMVQsgaZBGdRsgaaBGdRsgabBGdRsgacBGdRsQadBAhSsQaeBAhSsQafBAhSsAagBAhSrwahBKlSrwaiBKlSrwajBKlSrgakBEtTrgalBEtTrQamBEtTrAanBOxTqwaoBOxTqwapBOxTqgaqBOxTqQarBI1UqQasBI1UqAatBI1UpwauBC9VpwavBC9VpgawBC9VpQaxBNBVpQayBNBVpQazBNBVpQa0BNBVpQa1BM9VpQa2BM9VpQa3BM9VpQa4BM9VpQa5BM9VpQa6BM9VpQa7BM9VpQa8BM9Vpga9BM9Vpwa+BHFWqAa/BHFWqQbABHFWqgbBBBNXqwbCBBNXrAbDBBNXrQbEBLRXrgbEBLRXrwbFBLRXsAbGBFVYsQbHBFVYsgbHBFVYswbIBPdYtAbIBPdYtQbJBPdYtgbKBJhZtwbLBJhZuAbMBJhZuQbNBDlaugbOBDlauwbPBDlavAbQBNtavQbRBNtavgbSBHxbvwbTBHxbwAbUBHxbwQbUBHxbwgbVBB1cwwbVBB1cxAbVBB1cxQbWBL9cxgbWBL9cxwbXBL9cyAbXBL9cyQbYBGBdygbYBGBdywbYBGBdzAbYBGBdzQbYBF9dzgbYBF9dzwbYBF9d0AbYBF9d0QbYBF9d0gbYBF9d0wbYBF9d1AbYBF9d1QbYBF9d1gbXBF9d1wbWBAFe2AbVBAFe2QbUBAFe2gbTBKNe2wbSBKNe3AbRBKNe3QbQBERf3gbPBERf3gbOBERf3wbNBOVf4AbMBOVf4AbLBOVf4QbKBIdg4gbJBIdg4gbIBIdg4gbHBIdg4wbGBChh5AbFBChh5AbEBChh5QbDBMlh5QbCBMlh5gbBBMlh5gbABMlh5wa/BGti6Aa+BGti6Aa9BGti6Qa8BAxj6Qa7BAxj6ga6BAxj6wa5BK1j7Aa4BK1j7Aa3BK1j7Qa2BE9k7ga1BE9k7wa0BE9k8AazBPBk8AayBPBk8AaxBPBk8AawBPBk8AavBO9k8AauBO9k8AatBO9k8AasBO9k8AarBO9k8AaqBO9k8AapBO9k8AaoBO9k7wanBO9k7gamBJFl7QalBJFl7AakBJFl6wajBDNm6gaiBDNm6QahBDNm6AagBNRm5wagBNRm5gafBNRm5QaeBHVn5AadBHVn4wacBHVn4gabBBdo4QaaBBdo4AaZBBdo3waYBLho3gaXBLho3QaWBLho3AaVBFlp2waUBFlp2gaTBPtp2QaTBPtp2AaSBPtp1waRBJxq1gaRBJxq1QaQBJxq1AaQBJxq0waPBD1r0gaPBD1r0QaPBD1r0AaPBD1rzwaOBN9rzgaOBN9rzQaNBN9rzAaNBN9rywaMBIBsygaMBIBsyQaMBIBsyAaMBIBsxwaMBH9sxgaMBH9sxQaMBH9sxAaMBH9swwaMBH9swgaMBH9swQaMBH9swAaMBH9svwaNBH9svgaOBIBsvQaPBIBsvAaQBIBsuwaRBIBsugaSBIBsuQaTBIBsuAaUBIBstwaVBIBstgaWBIBstQaXBIBstAaYBIJsswaZBIJssgaaBIJssQabBIJssAacBIJsrwadBIJsrwaeBIJsrgafBIJsrgagBIJsrgahBIJsrQaiBIJsrAajBIJsrAakBIJsqwalBIJsqwamBIBsqwanBIBsqgaoBIBsqgapBIBsqQaqBIBsqQarBIBsqAasBIBsqAatBIBspwauBIBspwavBIBspgawBIBspQaxBIBspQayBIBspQazBIBspQa0BIBspQa1BIBspQa2BIBspQa3BIBspQa4BIBspQa5BIBspQa6BIBspQa7BIBspQa8BIBspga9BIBspwa+BBBtqAa/BBBtqQbABBBtqgbBBKBtqwbCBKBtrAbDBDBurQbEBDBurgbEBDBurwbFBL9usAbGBL9usQbGBL9usgbHBE9vswbIBE9vtAbIBE9vtQbJBN9vtgbKBN9vtwbKBN9vuAbLBG9wuQbLBG9wugbMBG9wuwbNBP9wvAbNBP9wvQbOBP9wvgbPBI9xvwbPBI9xwAbQBI9xwQbRBB5ywgbRBB5ywwbSBB5yxAbTBK5yxQbUBK5yxgbVBK5yxwbWBD5zyAbWBD5zyQbXBM5zygbXBM5zywbXBM5zzAbXBM5zzQbXBM5zzgbXBM5zzwbXBM5z0AbXBM5z0QbXBM5z0gbXBM5z0wbXBM5z1AbXBM5z1QbXBM5z1gbWBM5z1wbVBF502AbUBF502QbTBO502gbSBO502wbRBO503AbQBH513AbPBH513QbOBH513gbNBA123gbMBA123wbLBA124AbKBJ124QbJBJ124QbIBJ124gbHBC134gbGBC134wbFBC135AbEBL135AbDBL135QbCBL135gbBBE145gbABE145wa/BE146Aa+BN146Aa9BN146Aa8BN146Qa7BGx56ga6BGx56wa5BGx57Aa4BPx57Qa3BPx57ga2BIx67wa1BIx68Aa0BIx68QazBBx78gayBBx78waxBBx79AawBBx79QavBBx79gauBBx79wauBBx7+AauBBx7+QauBBx7+gauBBx7+wauBBx7/AauBBx7/QauBBx7/gauBBx7/wavBBx7AAewBBx7AQexBBx7AgeyBBx7AwezBBx7Awe0BBx7Awe1BBx7Awe2BBx7Awe3BBx7Awe4BBx7Awe5BBx7Awe6BBx7Awe7BBx7Awe8BKx7Age9BKx7AQe+BKx7AQe/BDx8AAfABDx8/wbBBDx8/gbCBMx8/gbDBMx8/QbEBMx8/AbFBFt9/AbGBFt9/AbHBFt9+wbIBOt9+gbJBOt9+QbKBOt9+AbLBHt++AbMBHt++AbNBHt+9wbOBAt/9gbPBAt/9QbQBAt/9AbRBJt/9AbSBJt/8wbTBJt/8gbUBCuA8gbVBCuA8QbWBCuA8AbXBLqA8AbYBLqA7wbZBLqA7gbaBEqB7gbbBEqB7QbcBEqB7AbdBNqB7AbeBNqB6wbfBNqB6wbgBGqC6gbhBGqC6QbiBGqC6QbjBGqC6QbkBGqC6QblBGqC6QbmBGqC6QbnBGqC6QboBGqC6QbpBGqC6QbqBGqC6gbrBGqC6wbsBGqC7AbtBGqC7QbuBGqC7gbvBGqC7wbvBGqC8AbvBGqC8QbvBGqC8gbvBGqC8wbvBGqC9AbvBGqC9QbvBGqC9gbvBGqC9wbuBGqC+AbtBGqC+QbsBPqC+gbrBPqC+wbqBPqC/AbpBIqD/QboBIqD/QbnBIqD/gbmBBqE/wblBBqE/wbkBBqEAAfjBKmEAAfiBKmEAQfhBDmFAgfgBDmFAwffBDmFAwfeBMmFBAfdBMmFBQfcBMmFBgfbBFmGBgfaBFmGBwfZBFmGCAfYBOmGCAfXBOmGCAfWBOmGCQfVBHmHCgfUBHmHCwfTBHmHDAfSBAiIDAfRBAiIDAfQBAiIDQfPBJiIDgfOBJiIDwfNBJiIEAfMBCiJEQfLBCiJEgfKBLiJEwfJBLiJFAfIBLiJFQfHBLiJFgfGBLiJFwfGBLiJGAfGBLiJGQfGBLiJGgfGBLiJGwfGBLiJHAfGBLiJHQfHBLiJ"},{title:"从集市到湖边",start:"02",end:"01",count:363,length:41.71,climb:0,descent:-0,step:0,low:0,top:0,data:"oQUHBwABogUHBwABowUHBwABpAUHBwABpQUHBwABpgUHBwABpwUHBwABqAUHBwABqQUGBwABqgUFBwABqwUEBwABrAUDBwABrQUCBwABrgUBBwABrwUABwABsAX/BgABsQX+BgABsgX9BgABswX8BgABtAX7BgABtQX6BgABtgX5BgABtwX4BgABuAX3BgABuQX2BgABugX1BgABuwX0BgABvAXzBgABvQXyBgABvgXxBgABvwXwBgABwAXvBgABwQXuBgABwgXtBgABwwXsBgABxAXrBgABxQXqBgABxgXpBgABxwXoBgAByAXnBgAByQXmBgABygXlBgABywXkBgABzAXjBgABzQXiBgABzgXhBgABzwXgBgAB0AXfBgAB0QXeBgAB0gXdBgAB0wXcBgAB1AXbBgAB1QXaBgAB1gXZBgAB1wXYBgAB2AXXBgAB2QXWBgAB2gXVBgAB2wXUBgAB3AXTBgAB3QXSBgAB3gXRBgAB3wXQBgAB4AXPBgAB4QXOBgAB4gXNBgAB4wXMBgAB5AXLBgAB5QXKBgAB5gXJBgAB5wXIBgAB6AXHBgAB6QXGBgAB6gXFBgAB6wXEBgAB7AXDBgAB7QXCBgAB7QXBBgAB7gXABgAB7gW/BgAB7wW+BgAB7wW9BgAB8AW8BgAB8AW7BgAB8AW6BgAB8QW5BgAB8QW4BgAB8QW3BgAB8QW2BgAB8QW1BgAB8gW0BgAB8gWzBgAB8gWyBgAB8wWxBgAB8wWwBgAB8wWvBgAB8wWuBgAB8wWtBgAB8wWsBgAB8wWrBgAB8wWqBgAB8wWpBgAB8wWoBgAB8wWnBgAB8wWmBgAB8wWlBgAB8wWkBgAB8wWjBgAB8wWiBgAB8wWhBgAB8wWgBgAB8wWfBgAB8wWeBgAB8wWdBgAB8wWcBgAB8wWbBgAB8wWaBgAB8wWZBgAB8wWYBgAB8wWXBgAB8wWWBgAB8wWVBgAB8wWUBgAB8wWTBgAB8wWSBgAB8wWRBgAB8wWQBgAB8wWPBgAB8wWOBgAB8wWNBgAB8wWMBgAB8wWLBgAB8wWKBgAB8wWJBgAB8wWIBgAB8wWHBgAB8wWGBgAB8wWFBgAB8wWEBgAB8wWDBgAB8wWCBgAB8wWBBgAB8wWABgAB8wV/BgAB8wV+BgAB8wV9BgAB8wV8BgAB8wV7BgAB8wV6BgAB8wV5BgAB8wV4BgAB8wV3BgAB8wV2BgAB8wV1BgAB8wV0BgAB8wVzBgAB8wVyBgAB8wVxBgAB8wVwBgAB8wVvBgAB8wVuBgAB8wVtBgAB8wVsBgAB8wVrBgAB8wVqBgAB8wVpBgAB8wVoBgAB8wVnBgAB8wVmBgAB8wVlBgAB8wVkBgAB8wVjBgAB8wViBgAB8wVhBgAB8wVgBgAB8wVfBgAB8wVeBgAB8wVdBgAB8wVcBgAB8wVbBgAB8wVaBgAB9AVZBgAB9QVYBgAB9gVXBgAB9wVWBgAB+AVVBgAB+QVUBgAB+gVTBgAB+wVSBgAB+wVRBgAB/AVQBgAB/QVPBgAB/QVOBgAB/gVNBgAB/gVMBgAB/gVLBgAB/wVKBgAB/wVJBgAB/wVIBgAB/wVHBgAB/wVGBgAB/wVFBgAB/wVEBgAB/wVDBgAB/wVCBgAB/wVBBgAB/wVABgAB/wU/BgAB/wU+BgAB/wU9BgAB/wU8BgAB/wU7BgAB/wU6BgAB/wU5BgAB/wU4BgAB/wU3BgAB/wU2BgAB/wU1BgAB/wU0BgAB/wUzBgAB/wUyBgAB/wUxBgAB/wUwBgAB/wUvBgAB/wUuBgAB/wUtBgAB/wUsBgAB/wUrBgAB/wUqBgAB/wUpBgAB/wUoBgAB/wUnBgAB/wUmBgAB/wUlBgAB/wUkBgAB/wUjBgAB/wUiBgAB/wUhBgAB/wUgBgAB/wUfBgAB/wUeBgAB/wUdBgAB/wUcBgAB/wUbBgAB/wUaBgAB/wUZBgAB/wUYBgAB/wUXBgAB/wUWBgAB/wUVBgAB/wUUBgAB/wUTBgAB/wUSBgAB/wURBgAB/wUQBgAB/wUPBgAB/wUOBgAB/wUNBgAB/wUMBgAB/wULBgAB/wUKBgAB/wUJBgAB/wUIBgAB/wUHBgABAAYGBgABAQYFBgABAgYEBgABAwYDBgABBAYCBgABBQYBBgABBgYABgABBwb/BQABCAb+BQABCQb9BQABCgb8BQABCwb7BQABDAb6BQABDQb5BQABDgb4BQABDwb3BQABEAb2BQABEQb1BQABEgb0BQABEgbzBQABEwbyBQABFAbxBQABFAbwBQABFQbvBQABFQbuBQABFgbtBQABFgbsBQABFgbrBQABFwbqBQABGAbpBQABGQboBQABGQbnBQABGgbmBQABGwblBQABGwbkBQABHAbjBQABHAbiBQABHQbhBQABHQbgBQABHQbfBQABHgbeBQABHgbdBQABHgbcBQABHgbbBQABHgbaBQABHgbZBQABHgbYBQABHgbXBQABHgbWBQABHgbVBQABHgbUBQABHgbTBQABHgbSBQABHgbRBQABHgbQBQABHgbPBQABHgbOBQABHgbNBQABHgbMBQABHgbLBQABHgbKBQABHgbJBQABHgbIBQABHgbHBQABHgbGBQABHgbFBQABHgbEBQABHgbDBQABHgbCBQABHgbBBQABHgbABQABHga/BQABHga+BQABHga9BQABHga8BQABHga7BQABHga6BQABHga5BQABHga4BQABHga3BQABHga2BQABHga1BQABHga0BQABHgazBQABHwayBQABIAaxBQABIQawBQABIgavBQABIwauBQABJAatBQABJQasBQABJgarBQABJwaqBQABKAapBQABKQaoBQABKganBQABKwamBQABLAalBQABLQakBQAB"},{title:"水庭与广场",start:"03",end:"02",count:334,length:41.42,climb:0,descent:-0,step:0,low:0,top:0,data:"ZgQxBgABZgQyBgABZgQzBgABZgQ0BgABZgQ1BgABZgQ2BgABZgQ3BgABZgQ4BgABZgQ5BgABZgQ6BgABZgQ7BgABZgQ8BgABZgQ9BgABZgQ+BgABZgQ/BgABZgRABgABZgRBBgABZgRCBgABZgRDBgABZwREBgABaARFBgABaQRGBgABagRHBgABawRIBgABbARJBgABbQRKBgABbgRLBgABbwRMBgABcARNBgABcQROBgABcgRPBgABcwRQBgABdARRBgABdQRSBgABdgRTBgABdwRUBgABeARVBgABeQRWBgABegRXBgABewRYBgABfARZBgABfQRaBgABfgRbBgABfwRcBgABgARdBgABgQReBgABggRfBgABgwRgBgABhARhBgABhQRiBgABhgRjBgABhwRkBgABiARlBgABiQRmBgABigRnBgABiwRoBgABjARpBgABjQRqBgABjgRrBgABjwRsBgABkARtBgABkQRuBgABkgRvBgABkwRwBgABlARxBgABlQRyBgABlgRzBgABlwR0BgABmAR1BgABmQR2BgABmgR3BgABmwR4BgABnAR5BgABnQR6BgABngR7BgABnwR8BgABoAR9BgABoQR+BgABogR/BgABowSABgABpASBBgABpQSCBgABpgSDBgABpwSEBgABqASFBgABqQSGBgABqgSHBgABqwSIBgABrASJBgABrQSKBgABrgSLBgABrwSMBgABsASNBgABsQSOBgABsgSPBgABswSQBgABtASRBgABtQSSBgABtgSTBgABtwSUBgABuASVBgABuQSVBgABugSVBgABuwSVBgABvASVBgABvQSVBgABvgSVBgABvwSVBgABwASVBgABwQSWBgABwgSWBgABwwSXBgABxASXBgABxQSXBgABxgSYBgABxwSYBgAByASYBgAByQSYBgABygSYBgABywSYBgABzASYBgABzQSYBgABzgSYBgABzwSYBgAB0ASYBgAB0QSYBgAB0gSYBgAB0wSYBgAB1ASYBgAB1QSYBgAB1gSYBgAB1wSYBgAB2ASYBgAB2QSYBgAB2gSYBgAB2wSYBgAB3ASYBgAB3QSYBgAB3gSYBgAB3wSYBgAB4ASYBgAB4QSYBgAB4gSYBgAB4wSYBgAB5ASYBgAB5QSYBgAB5gSYBgAB5wSYBgAB6ASYBgAB6QSYBgAB6gSYBgAB6wSYBgAB7ASYBgAB7QSYBgAB7gSYBgAB7wSYBgAB8ASYBgAB8QSYBgAB8gSYBgAB8wSYBgAB9ASYBgAB9QSYBgAB9gSYBgAB9wSYBgAB+ASYBgAB+QSYBgAB+gSYBgAB+wSYBgAB/ASYBgAB/QSYBgAB/gSYBgAB/wSYBgABAAWYBgABAQWYBgABAgWYBgABAwWYBgABBAWYBgABBQWYBgABBgWYBgABBwWYBgABCAWYBgABCQWYBgABCgWYBgABCwWYBgABDAWYBgABDQWYBgABDgWYBgABDwWYBgABEAWZBgABEQWaBgABEgWbBgABEwWcBgABFAWdBgABFQWeBgABFgWfBgABFwWgBgABGAWhBgABGQWiBgABGgWjBgABGwWkBgABHAWlBgABHQWmBgABHgWnBgABHwWoBgABIAWpBgABIQWqBgABIgWrBgABIwWsBgABJAWtBgABJQWuBgABJgWvBgABJwWwBgABKAWxBgABKQWyBgABKgWzBgABKwW0BgABLAW1BgABLQW2BgABLgW3BgABLwW4BgABMAW5BgABMQW6BgABMgW7BgABMwW8BgABNAW9BgABNQW+BgABNgW/BgABNwXABgABOAXBBgABOQXCBgABOgXDBgABOwXEBgABPAXFBgABPQXGBgABPgXHBgABPwXIBgABQAXJBgABQQXKBgABQgXLBgABQwXMBgABRAXNBgABRQXOBgABRgXPBgABRwXQBgABSAXRBgABSQXSBgABSgXTBgABSwXUBgABTAXVBgABTQXWBgABTgXXBgABTwXYBgABUAXZBgABUQXaBgABUgXbBgABUwXcBgABVAXdBgABVQXeBgABVgXfBgABVwXgBgABWAXhBgABWQXiBgABWgXjBgABWwXkBgABXAXlBgABXQXmBgABXgXnBgABXwXoBgABYAXpBgABYQXqBgABYgXrBgABYwXrBgABZAXsBgABZQXtBgABZgXtBgABZwXuBgABaAXuBgABaQXvBgABagXvBgABawXwBgABbAXwBgABbQXxBgABbgXxBgABbwXyBgABcAXyBgABcQXyBgABcgXzBgABcwXzBgABdAXzBgABdQX0BgABdgX0BgABdwX1BgABeAX1BgABeQX2BgABegX2BgABewX2BgABfAX3BgABfQX3BgABfgX3BgABfwX3BgABgAX3BgABgQX3BgABggX3BgABgwX3BgABhAX3BgABhQX4BgABhgX4BgABhwX4BgABiAX5BgABiQX5BgABigX5BgABiwX5BgABjAX5BgABjQX5BgABjgX5BgABjwX5BgABkAX5BgABkQX5BgABkgX5BgABkwX5BgABlAX6BgABlQX7BgABlgX8BgABlwX9BgABmAX+BgABmQX/BgABmgUABwABmwUBBwABnAUCBwABnQUDBwABngUEBwABnwUFBwABoAUGBwABoQUHBwAB"},{title:"沿西岸漫步",start:"07",end:"04",count:463,length:52.7,climb:0,descent:-0,step:0,low:0,top:0,data:"oQVMBQABoAVLBQABnwVKBQABngVJBQABnQVIBQABnAVHBQABmwVGBQABmgVFBQABmQVEBQABmAVDBQABlwVCBQABlgVBBQABlQVABQABlAU/BQABkwU+BQABkgU9BQABkQU8BQABkAU7BQABjwU6BQABjgU5BQABjQU4BQABjAU3BQABiwU2BQABigU1BQABiQU0BQABiAUzBQABhwUyBQABhgUxBQABhQUwBQABhAUvBQABgwUuBQABggUtBQABgQUsBQABgAUrBQABfwUqBQABfgUpBQABfQUoBQABfAUnBQABewUmBQABegUlBQABeQUkBQABeAUjBQABdwUiBQABdgUhBQABdQUgBQABdAUfBQABcwUeBQABcgUdBQABcQUcBQABcAUbBQABbwUaBQABbgUZBQABbQUYBQABbAUXBQABbAUWBQABbAUVBQABbAUUBQABbAUTBQABbAUSBQABbAURBQABbAUQBQABbAUPBQABbAUOBQABawUNBQABagUMBQABaQULBQABaAUKBQABZwUJBQABZgUIBQABZgUHBQABZgUGBQABZgUFBQABZgUEBQABZgUDBQABZgUCBQABZgUBBQABZgUABQABZgX/BAABZgX+BAABZgX9BAABZgX8BAABZgX7BAABZgX6BAABZgX5BAABZgX4BAABZgX3BAABZgX2BAABZgX1BAABZgX0BAABZgXzBAABZgXyBAABZgXxBAABZgXwBAABZgXvBAABZgXuBAABZgXtBAABZgXsBAABZgXrBAABZgXqBAABZgXpBAABZgXoBAABZgXnBAABZgXmBAABZgXlBAABZgXkBAABZgXjBAABZgXiBAABZgXhBAABZgXgBAABZgXfBAABZgXeBAABZgXdBAABZgXcBAABZgXbBAABZgXaBAABZgXZBAABZgXYBAABZgXXBAABZgXWBAABZgXVBAABZgXUBAABZgXTBAABZgXSBAABZgXRBAABZgXQBAABZgXPBAABZgXOBAABZgXNBAABZgXMBAABZgXLBAABZgXKBAABZgXJBAABZgXIBAABZgXHBAABZgXGBAABZgXFBAABZgXEBAABZgXDBAABZgXCBAABZgXBBAABZgXABAABZgW/BAABZgW+BAABZgW9BAABZgW8BAABZgW7BAABZgW6BAABZgW5BAABZgW4BAABZgW3BAABZgW2BAABZgW1BAABZgW0BAABZwWzBAABaAWyBAABaQWxBAABagWwBAABawWvBAABbAWuBAABbQWtBAABbgWsBAABbwWrBAABcAWqBAABcQWpBAABcgWoBAABcwWnBAABdAWmBAABdQWlBAABdgWkBAABdwWjBAABeAWiBAABeQWhBAABegWgBAABewWfBAABfAWeBAABfQWdBAABfgWcBAABfwWbBAABgAWaBAABgQWZBAABggWYBAABgwWXBAABhAWWBAABhQWVBAABhgWUBAABhgWTBAABhgWSBAABhgWRBAABhgWQBAABhgWPBAABhgWOBAABhgWNBAABhgWMBAABhgWLBAABhgWKBAABhgWJBAABhgWIBAABhgWHBAABhgWGBAABhgWFBAABhgWEBAABhgWDBAABhgWCBAABhgWBBAABhgWABAABhgV/BAABhgV+BAABhgV9BAABhgV8BAABhgV7BAABhgV6BAABhgV5BAABhgV4BAABhgV3BAABhgV2BAABhgV1BAABhgV0BAABhgVzBAABhgVyBAABhgVxBAABhgVwBAABhgVvBAABhgVuBAABhgVtBAABhgVsBAABhgVrBAABhgVqBAABhgVpBAABhgVoBAABhgVnBAABhgVmBAABhgVlBAABhgVkBAABhgVjBAABhgViBAABhgVhBAABhgVgBAABhgVfBAABhgVeBAABhgVdBAABhgVcBAABhgVbBAABhgVaBAABhgVZBAABhgVYBAABhgVXBAABhgVWBAABhgVVBAABhgVUBAABhgVTBAABhgVSBAABhgVRBAABhgVQBAABhgVPBAABhgVOBAABhgVNBAABhgVMBAABhgVLBAABhgVKBAABhgVJBAABhgVIBAABhgVHBAABhgVGBAABhgVFBAABhgVEBAABhgVDBAABhgVCBAABhgVBBAABhgVABAABhgU/BAABhgU+BAABhgU9BAABhgU8BAABhgU7BAABhgU6BAABhgU5BAABhgU4BAABhgU3BAABhgU2BAABhgU1BAABhgU0BAABhgUzBAABhgUyBAABhgUxBAABhgUwBAABhgUvBAABhgUuBAABhgUtBAABhgUsBAABhgUrBAABhgUqBAABhgUpBAABhgUoBAABhgUnBAABhgUmBAABhgUlBAABhgUkBAABhgUjBAABhgUiBAABhgUhBAABhgUgBAABhgUfBAABhgUeBAABhgUdBAABhgUcBAABhgUbBAABhgUaBAABhgUZBAABhgUYBAABhgUXBAABhgUWBAABhgUVBAABhgUUBAABhgUTBAABhgUSBAABhgURBAABhgUQBAABhgUPBAABhgUOBAABhgUNBAABhgUMBAABhgULBAABhgUKBAABhgUJBAABhgUIBAABhgUHBAABhgUGBAABhgUFBAABhgUEBAABhgUDBAABhgUCBAABhgUBBAABhgUABAABhgX/AwABhgX+AwABhgX9AwABhgX8AwABhgX7AwABhgX6AwABhgX5AwABhgX4AwABhwX3AwABiAX2AwABiQX1AwABigX0AwABiwXzAwABjAXyAwABjQXxAwABjgXwAwABjwXvAwABkAXuAwABkQXtAwABkgXsAwABkwXrAwABlAXqAwABlQXpAwABlgXoAwABlwXnAwABmAXmAwABmQXlAwABmgXkAwABmwXjAwABnAXiAwABnAXhAwABnAXgAwABnAXfAwABnAXeAwABnAXdAwABnAXcAwABnAXbAwABnAXaAwABnAXZAwABnAXYAwABnAXXAwABnAXWAwABnAXVAwABnAXUAwABnAXTAwABnAXSAwABnAXRAwABnAXQAwABnAXPAwABnAXOAwABnAXNAwABnAXMAwABnAXLAwABnAXKAwABnAXJAwABnAXIAwABnAXHAwABnAXGAwABnAXFAwABnAXEAwABmwXDAwABmgXCAwABmQXBAwABmAXAAwABlwW/AwABlgW+AwABlQW9AwABlAW8AwABkwW7AwABkgW6AwABkQW5AwABkAW4AwABjwW3AwABjgW2AwABjQW1AwABjAW0AwABiwWzAwABigWyAwABiQWxAwABiAWwAwABhwWvAwABhgWuAwABhQWtAwABhAWsAwABgwWrAwABggWqAwABgQWpAwABgAWoAwABfwWnAwABfgWmAwABfQWlAwABfAWkAwABewWjAwABegWiAwABeQWhAwABeQWgAwABeQWfAwABeQWeAwABeQWdAwABeQWcAwABeQWbAwABeQWaAwABeQWZAwABeQWYAwABeQWXAwABeQWWAwABeQWVAwABeQWUAwABeQWTAwABeQWSAwABeQWRAwABeQWQAwABeQWPAwABeQWOAwABegWNAwABewWMAwABfAWLAwABfQWKAwABfQWJAwABfgWIAwABfgWHAwABfgWGAwABfgWFAwABfgWEAwABfwWDAwABgAWCAwABgQWBAwABggWAAwABggV/AwABggV+AwAB"},{title:"从树下到廊架",start:"06",end:"05",count:346,length:38.31,climb:0,descent:-0,step:0,low:0,top:0,data:"pAeXAQABpAeYAQABpAeZAQABpAeaAQABpAebAQABpAecAQABpAedAQABpAeeAQABpAefAQABpAegAQABpQehAQABpgeiAQABpgejAQABpwekAQABpwelAQABqAemAQABqAenAQABqAeoAQABqQepAQABqQeqAQABqQerAQABqQesAQABqQetAQABqQeuAQABqQevAQABqQewAQABqQexAQABqQeyAQABqQezAQABqQe0AQABqQe1AQABqQe2AQABqQe3AQABqQe4AQABqQe5AQABqQe6AQABqQe7AQABqQe8AQABqQe9AQABqQe+AQABqQe/AQABqQfAAQABqQfBAQABqQfCAQABqQfDAQABqQfEAQABqQfFAQABqQfGAQABqQfHAQABqQfIAQABqQfJAQABqQfKAQABqQfLAQABqQfMAQABqQfNAQABqQfOAQABqQfPAQABqQfQAQABqQfRAQABqQfSAQABqQfTAQABqQfUAQABqQfVAQABqQfWAQABqQfXAQABqQfYAQABqQfZAQABqQfaAQABqQfbAQABqQfcAQABqgfdAQABqwfeAQABqwffAQABrAfgAQABrAfhAQABrQfiAQABrgfjAQABrgfkAQABrwflAQABrwfmAQABsAfnAQABsAfoAQABsQfpAQABsQfqAQABsgfrAQABswfsAQABswftAQABswfuAQABswfvAQABswfwAQABswfxAQABswfyAQABswfzAQABswf0AQABswf1AQABswf2AQABswf3AQABswf4AQABswf5AQABswf6AQABswf7AQABswf8AQABswf9AQABswf+AQABtAf/AQABtQcAAgABtgcBAgABtwcCAgABuAcDAgABuQcEAgABugcFAgABuwcGAgABvAcHAgABvQcIAgABvgcJAgABvwcKAgABwAcLAgABwQcMAgABwgcNAgABwwcOAgABxAcPAgABxQcQAgABxgcRAgABxwcSAgAByAcTAgAByQcUAgABygcVAgABywcWAgABzAcXAgABzQcYAgABzgcZAgABzwcaAgAB0AcbAgAB0QccAgAB0gcdAgAB0gceAgAB0wcfAgAB1AcgAgAB1AchAgAB1QciAgAB1QcjAgAB1gckAgAB1gclAgAB1gcmAgAB1wcnAgAB1wcoAgAB1wcpAgAB1wcqAgAB2AcrAgAB2QcsAgAB2QctAgAB2gcuAgAB2wcvAgAB2wcwAgAB3AcxAgAB3AcyAgAB3AczAgAB3Qc0AgAB3Qc1AgAB3Qc2AgAB3Qc3AgAB3Qc4AgAB3Qc5AgAB3Qc6AgAB3Qc7AgAB3Qc8AgAB3Qc9AgAB3Qc+AgAB3Qc/AgAB3QdAAgAB3QdBAgAB3QdCAgAB3QdDAgAB3QdEAgAB3gdFAgAB3wdGAgAB4AdHAgAB4QdIAgAB4gdJAgAB4wdKAgAB5AdLAgAB5QdMAgAB5gdNAgAB5wdOAgAB6AdPAgAB6QdQAgAB6gdRAgAB6wdSAgAB7AdTAgAB7QdUAgAB7gdVAgAB7gdWAgAB7wdXAgAB8AdYAgAB8AdZAgAB8QdaAgAB8QdbAgAB8QdcAgAB8gddAgAB8gdeAgAB8gdfAgAB8gdgAgAB8gdhAgAB8gdiAgAB8gdjAgAB8gdkAgAB8gdlAgAB8gdmAgAB8gdnAgAB8gdoAgAB8gdpAgAB8gdqAgAB8gdrAgAB8gdsAgAB8gdtAgAB8gduAgAB8gdvAgAB8gdwAgAB8gdxAgAB8wdyAgAB9AdzAgAB9Qd0AgAB9gd1AgAB9wd2AgAB+Ad3AgAB+Qd4AgAB+gd5AgAB+gd6AgAB+wd7AgAB+wd8AgAB+wd9AgAB+wd+AgAB+wd/AgAB+weAAgAB+weBAgAB+weCAgAB+weDAgAB+weEAgAB+weFAgAB+weGAgAB+weHAgAB+weIAgAB+weJAgAB+weKAgAB+weLAgAB+weMAgAB+weNAgAB+weOAgAB+wePAgAB+weQAgAB+weRAgAB+weSAgAB+weTAgAB+weUAgAB+weVAgAB+weWAgAB+weXAgAB+weYAgAB+weZAgAB+weaAgAB+webAgAB+wecAgAB+wedAgAB+weeAgAB+wefAgAB+wegAgAB+wehAgAB+weiAgAB+wejAgAB+wekAgAB+welAgAB+wemAgAB+wenAgAB+weoAgAB+wepAgAB+weqAgAB+werAgAB+wesAgAB+wetAgAB+weuAgAB+wevAgAB+wewAgAB+wexAgAB+weyAgAB+wezAgAB+we0AgAB+we1AgAB+we2AgAB+we3AgAB+we4AgAB+we5AgAB+we6AgAB+we7AgAB+we8AgAB+we9AgAB+we+AgAB+we/AgAB+wfAAgAB+wfBAgAB+wfCAgAB+wfDAgAB+wfEAgAB+wfFAgAB+wfGAgAB+wfHAgAB+wfIAgAB+wfJAgAB+wfKAgAB+wfLAgAB+wfMAgAB+wfNAgAB+wfOAgAB+wfPAgAB+wfQAgAB+wfRAgAB+wfSAgAB+wfTAgAB+wfUAgAB+wfVAgAB+wfWAgAB+wfXAgAB+wfYAgAB+wfZAgAB+wfaAgAB+wfbAgAB+wfcAgAB+wfdAgAB+wfeAgAB+wffAgAB+wfgAgAB+wfhAgAB+wfiAgAB+wfjAgAB+wfkAgAB+wflAgAB+wfmAgAB+wfnAgAB+wfoAgAB+gfpAgAB+QfqAgAB+AfrAgAB9wfsAgAB9gftAgAB9gfuAgAB9gfvAgAB9gfwAgAB"},{title:"东桥与休憩花园",start:"t01",end:"a",count:521,length:68.57,climb:6.05,descent:0,step:.089,low:8.716,top:14.76,data:"+QbQBAwj+gbRBAwj+wbSBAwj/AbTBAwj/QbUBAwj/gbVBAwj/wbWBAwjAAfXBAwjAQfYBA0jAgfZBA0jAwfaBA4jBAfbBBAjBQfcBBQjBgfdBBsjBwfeBCUjCAffBDUjCQfgBFIjCgfhBHUjCwfiBKwjDAfjBPgjDQfkBD8kDgflBF0kDgfmBHIkDgfnBIckDwfoBKkkDwfpBMEkEAfqBOMkEAfrBP4kEQfsBCMlEQftBD4lEQfuBFslEgfvBIMlEgfwBKElEwfxBMolEwfyBOklFAfzBBUmFAf0BDQmFAf1BFQmFAf2BHUmFAf3BJUmFQf4BMMmFQf5BOUmFQf6BAYnFgf7BDUnFgf8BFcnFgf9BHonFwf+BKonFwf/BMwnFwcABe8nGAcBBSAoGAcCBUMoGAcDBWYoGQcEBZcoGQcFBbooGQcGBd4oGgcHBQ8pGgcIBTMpGgcJBVYpGwcKBYgpGwcLBawpHAcMBd0pHAcNBQEqHAcOBSUqHQcPBVYqHQcQBXoqHgcRBawqHgcSBdAqHgcTBfMqHgcUBRcrHwcVBUkrHwcWBW0rIAcXBZ4rIAcYBcIrIAcZBeYrIQcaBRcsIQcbBTwsIgccBW0sIgcdBZAsIgceBbUsIgcfBdksIwcgBQotIwchBS4tJAciBV8tJAcjBYMtJAckBactJQclBdktJQcmBf0tJQcnBSAuJgcoBVIuJgcpBXYuJgcqBZouJwcrBcwuJwcsBfEuKActBSIvKAcuBUYvKAcvBWsvKQcwBZwvKQcxBcAvKQcyBeUvKgczBRYwKgc0BTowKwc1BWwwKwc2BY8wKwc3BbMwKwc4BdYwLAc5BQcxLAc6BSkxLQc7BVgxLQc8BXoxLQc9BZwxLgc+BckxLgc/BeoxLwdABRYyLwdBBTQyLwdCBVMyMAdDBX0yMAdEBZkyMAdFBbUyMQdGBdwyMQdHBfYyMQdIBQ8zMgdJBTEzMgdKBUkzMgdLBV8zMgdMBXUzMwdNBaszNAdOBQQ0NAdPBTk0NQdQBX40NgdRBas0NwdSBd40OAdTBQc1OQdUBSw1OgdVBVI1OwdWBXQ1PAdXBZA1PQdYBbo1PgdZBck1PwdaBdU1QAdbBeM1QQdcBfE1QgddBf81QwdeBQ42RAdfBR42RQdgBS42RgdhBT42RwdiBU82SAdjBWA2SQdkBXI2SgdlBYM2SwdmBZU2TAdnBac2TQdoBbk2TgdpBcw2TwdqBd42UAdrBfA2UQdsBQM3UgdtBRU3UwduBSg3VAdvBTs3VQdwBU03VgdxBWA3VwdyBXM3WAdzBYU3WQd0BZg3Wgd1Bas3Wwd2Bb43XAd3BdE3XQd4BeM3Xgd5BfY3Xwd6BQk4YAd7BRs4YQd8BS44Ygd9BUA4Ywd+BVM4ZAd/BWY4ZQeABXg4ZgeBBYs4ZweCBZ04aAeDBbA4aQeEBcI4ageFBdU4aweGBec4bAeHBfo4bQeIBQw5bgeJBR85bweKBTE5cAeLBUQ5cQeMBVY5cgeNBWk5cweOBXs5dAePBY05dQeQBaA5dgeRBbI5dweSBcQ5eAeTBdY5eQeUBek5egeVBfs5eweWBQ06fAeXBR86fQeYBTE6fgeZBUQ6fweaBVc6gAebBWw6gQecBYI6ggedBZI6gweeBZ86hAefBZ86hQegBaA6hgehBaE6hweiBaI6iAejBaM6iQekBaU6igelBaY6iwemBac6jAenBag6jQeoBag6jgepBag6jweqBag6kAerBag6kQesBag6kgetBag6kweuBag6lAevBag6lAewBag6lQexBag6lgeyBag6lwezBag6mAe0Bag6mQe1Bag6mge2Bag6mwe3Bag6nAe4Bag6nQe5Bag6nge6Bag6nwe7Bag6oAe8Bag6oQe9Bag6oge+Bag6owe/Bag6pAfABag6pQfBBag6pgfCBag6pwfDBag6qAfEBag6qQfFBag6qgfGBag6qwfHBag6rAfIBag6rQfJBag6rgfKBag6rwfLBag6sAfMBag6sQfNBag6sgfOBag6swfPBag6tAfQBag6tQfRBag6tgfSBag6tgfTBag6tgfUBag6tgfVBag6tgfWBag6tgfXBag6tgfYBag6tgfZBag6tgfaBag6tgfbBag6tgfcBag6tgfdBag6tgfeBag6tgffBag6tgfgBag6tgfhBag6tgfiBag6tgfjBag6tgfkBag6tgflBag6tgfmBag6tgfnBag6tgfoBag6tgfpBag6tgfqBag6tgfrBag6tgfsBag6tgftBag6tgfuBag6tgfvBag6tgfwBag6tgfxBag6tgfyBag6tgfzBag6tgf0Bag6tQf1Bag6tQf2Bag6tAf3Bag6swf4Bag6sgf5Bag6sQf6Bag6sAf7Bag6rwf8Bag6rgf9Bag6rQf+Bag6rAf/Bag6qwcABqg6qgcBBqg6qQcCBqg6qAcDBqg6pwcEBqg6pgcFBqg6pQcGBqg6pAcHBqg6owcIBqg6ogcJBqg6oQcKBqg6oAcLBqg6nwcMBqg6ngcNBqg6nQcOBqg6nAcPBqg6mwcQBqg6mgcRBqg6mQcSBqg6mAcTBqg6lwcUBqg6lgcVBqg6lQcWBqg6lAcXBqg6kwcYBqg6kgcZBqg6kQcaBqg6kAcbBqg6jwccBqg6jgcdBqg6jQceBqc6jAcfBqc6iwcgBqc6igchBqc6iQciBqc6iAcjBqc6hwckBqc6hgclBqg6hQcmBqg6hAcnBqg6gwcoBqg6ggcpBqg6gQcqBqg6gAcrBqg6fwcsBqg6fgctBqg6fQcuBqg6fAcvBqg6ewcwBqg6egcxBqg6eQcyBqg6eAczBqg6dwc0Bqg6dgc0Bqg6dQc1Bqg6dAc1Bqg6cwc2Bqg6cgc3Bqg6cQc3Bqg6cAc4Bqg6bwc4Bqg6bgc4Bqg6bQc4Bqg6bAc4Bqg6awc5Bqg6agc5Bqg6aQc5Bqg6aAc6Bqg6Zwc6Bqg6Zgc7Bqg6ZQc7Bqg6ZAc7Bqg6Ywc8Bqg6Ygc8Bqg6YQc9Bqg6YAc9Bqg6Xwc9Bqg6Xgc+Bqg6XQc+Bqg6XAc+Bqg6Wwc/Bqg6Wgc/Bqg6WQc/Bqg6WAdABqg6VwdABqg6VgdABqg6VQdBBqg6VAdCBqg6UwdDBqg6UgdEBqg6UQdFBqg6UAdGBqg6TwdHBqg6TgdIBqg6TQdJBqg6TAdKBqg6SwdLBqg6SgdMBqg6SQdNBqg6SAdOBqg6RwdPBqg6RgdQBqg6RQdRBqg6RAdSBqg6QwdTBqg6QgdUBqg6QQdVBqg6QAdWBqg6PwdXBqg6PgdYBqg6PQdZBqg6PAdaBqg6OwdbBqg6OgdcBqg6OQddBqg6OAdeBqg6NwdfBqg6NgdgBqg6NQdhBqg6NAdiBqg6MwdjBqg6MgdkBqg6MQdlBqg6MAdmBqg6LwdnBqg6LgdoBqg6LQdpBqg6LAdqBqg6KwdrBqg6KgdsBqg6KQdtBqg6KAduBqg6JwdvBqg6JgdwBqg6JgdxBqg6JgdyBqg6JQdzBqg6JQd0Bqg6JAd1Bqg6Iwd2Bqg6Igd3Bqg6IQd4Bqg6IAd5Bqg6Hwd6Bqg6Hgd7Bqg6HQd8Bqg6HAd9Bqg6Gwd+Bqg6Ggd/Bqg6GQeABqg6GAeBBqg6FweCBqg6FgeDBqg6FgeEBqg6FQeFBqg6FAeGBqg6EweHBqg6EgeIBqg6EQeJBqg6EAeKBqg6DweLBqg6DgeMBqg6DQeNBqg6DAeOBqg6CwePBqg6CgeQBqg6CQeRBqg6CAeSBqg6BweTBqg6BgeUBqg6BQeVBqg6BAeWBqg6AweXBqg6AgeYBqg6AQeZBqg6AAeaBqg6/wabBqg6/gacBqg6/QadBqg6/AaeBqg6+wafBqg6+gagBqg6+QahBqg6+AaiBqg69wajBqg69gakBqg69QalBqg69AamBqg68wanBqg68gaoBqg68QapBqg68AaqBqg67warBqg67gasBqg67QatBqg67AauBqg66wavBqg66gawBqg66QaxBqg66AayBqg65wazBqg65ga0Bqg65Qa1Bqg65Aa2Bqg64wa3Bqg64wa4Bqg64wa5Bqg64wa6Bqg64wa7Bqg64wa8Bqg64wa9Bqg64wa+Bqg64wa/Bqg64wbABqg64wbBBqg64wbCBqg64wbDBqg6"},{title:"南桥与观景客厅",start:"pb",end:"b",count:981,length:116.38,climb:2.27,descent:6.8,step:.109,low:13.556,top:20.343,data:"/wZkBA1P/gZjBA9P/QZiBBBP/QZhBBRP/QZgBBlP/QZfBB1P/QZeBCFP/QZdBCVP/QZcBClP/QZbBC1P/QZaBDJP/QZZBDZP/QZYBDpP/QZXBD5P/QZWBEJP/QZVBEdP/QZUBEtP/QZTBE9P/QZSBFNP/QZRBFdP/QZQBFtP/QZPBGBP/QZOBGRP/QZNBGhP/QZMBGxP/QZLBHBP/QZKBHRP/QZJBHhP/QZIBH1P/QZHBIFP/QZGBIVP/QZFBIlP/QZEBI1P/gZDBJRP/gZCBJhP/wZBBJ9PAAdABKZPAAc/BKpPAQc+BLBPAQc9BLVPAgc8BLtPAwc7BMJPAwc6BMZPBAc5BM1PBQc4BNRPBQc3BNhPBgc2BN5PBgc1BOJPBwc0BOlPBwczBO1PCAcyBPNPCAcxBPdPCQcwBP5PCQcvBAJQCgcuBAhQCwctBA5QDAcsBBRQDQcrBBpQDgcqBCBQDwcpBCVQEAcoBCtQEQcnBDBQEgcmBDVQEwclBDpQFAckBD9QFQcjBENQFgciBEhQFwchBExQGAcgBFBQGQcfBFNQGgceBFZQGwcdBFpQHAccBGVQHQcbBHJQHgcaBHZQHwcZBHdQIAcYBHZQIQcXBHVQIgcWBHRQIwcVBHNQJAcUBHNQJQcTBHNQJgcSBHNQJwcRBHNQKAcQBHJQKQcPBHJQKgcOBHJQKwcNBHFQLAcMBHFQLQcLBHFQLgcKBHBQLwcJBHBQMAcIBHBQMQcHBG9QMgcGBG9QMwcFBG9QNAcEBG5QNQcDBG5QNgcCBG5QNwcBBG1QOAcABG1QOQf/A2xQOgf+A2xQOwf9A2xQPAf8A2tQPQf7A2tQPgf6A2pQPwf5A2pQQAf4A2pQQQf3A2lQQgf2A2lQQwf1A2hQRAf0A2hQRQfzA2hQRgfyA2dQRwfxA2dQSAfwA2ZQSQfvA2ZQSgfuA2ZQSwftA2VQTAfsA2VQTQfrA2RQTgfqA2RQTwfpA2RQUAfoA2NQUQfnA2NQUgfmA2JQUwflA2JQVAfkA2FQVQfjA2FQVgfiA2FQVwfhA2BQWAfgA2BQWQffA19QWgfeA19QWwfdA19QXAfcA15QXQfbA15QXgfaA11QXwfZA11QYAfYA11QYQfXA1xQYgfWA1xQYwfVA1tQZAfUA1tQZQfTA1tQZgfSA1pQZwfSA1pQaAfRA1lQaQfQA1lQagfPA1lQawfOA1hQbAfOA1hQbQfNA1hQbgfMA1dQbwfLA1dQcAfKA1ZQcQfJA1ZQcgfJA1ZQcwfIA1VQdAfHA1VQdQfGA1VQdgfFA1RQdwfEA1RQeAfEA1RQeQfDA1NQegfCA1NQewfBA1JQfAfAA1JQfQe/A1FQfge+A1FQfwe9A1FQgAe8A1BQgQe7A1BQgge6A09Qgwe5A09QhAe4A09QhQe3A05Qhge2A05Qhwe1A01QiAe0A01QiQezA01QigeyA0xQiwexA0xQjAewA0tQjQevA0tQjgeuA0tQjwetA0pQkAesA0pQkQerA0lQkgeqA0lQkwepA0lQlAeoA0hQlQenA0hQlgemA0dQlwelA0dQmAekA0dQmQejA0ZQmgeiA0ZQmwehA0VQnAegA0VQnQefA0RQngeeA0RQnwedA0RQoAecA0NQoQebA0NQogeaA0JQoweZA0JQpAeYA0FQpQeXA0FQpgeWA0BQpweVA0BQqAeUAz9QqQeTAz5QqgeSAz1QqweRAz1QrAeQAzpQrQePAzlQrgeOAzRQrweNAzJQsAeMAyxQsQeLAyhQsgeKAx9QsgeJAx1QsgeIAxJQsgeHAw9QsgeGAwxQsgeFA/1PsgeEA/lPsgeDA+9PsgeCA+NPsgeBA91PsgeAA8hPsgd/A8JPsgd+A6xPsgd9A6NPsgd8A5NPsgd7A4NPsgd6A3hPsgd5A2NPsgd4A1xPsgd3A0JPsgd2AztPsgd1AyJPsgd0AxtPsgdzAwdPsgdyA/xOsgdxA/NOsgdwA9xOsgdvA9ZOsgduA8BOsgdtA7ZOsgdsA7BOsgdrA5dOsgdqA5FOsgdpA4pOsgdoA3JOsgdnA2xOsgdmA2ZOsgdlA19OsgdkA1dOsQdjA0hOsAdiAzlOrwdhAypOrgdgAxtOrQdfAwxOrAdeA/1NrAddA/RNqwdcA+VNqgdbA9VNqQdaA8ZNqQdZA71NqAdYA65NpwdXA55NpgdWA49NpQdVA39NpAdUA3BNowdTA2BNogdSA1FNoQdRA0JNoAdQAzJNoAdPAypNnwdOAxpNngdNAwtNnQdMA/xMnQdLA/NMnAdKA+NMmwdJA9RMmgdIA8RMmQdHA7VMmAdGA6ZMlwdFA5ZMlgdEA4ZMlQdDA3dMlQdCA25MlAdBA15MkwdAA09Mkgc/Az9MkQc+AzBMkAc9AyBMjwc8AxFMjwc7AwhMjgc6A/lLjQc5A+lLjAc4A9lLiwc3A8pLigc2A7pLiQc1A6tLiAc0A5xLiAczA5NLhwcyA4NLhgcxA3RLhgcwA2tLhQcvA1xLhAcuA0xLgwctAz1LggcsAy1LgQcrAx5LgAcqAw5LfwcpA/5KfgcoA+9KfQcnA99KfQcmA9ZKfAclA8dKewckA7dKegcjA6hKeQciA5lKeAchA4lKdwcgA3pKdgcfA2pKdgceA2FKdQcdA1JKdAccA0NKcwcbAzNKcwcaAypKcgcZAxtKcQcYAwxKcAcXA/1JbwcWA+1JbgcVA95JbQcUA89JbQcTA8dJbAcSA7hJawcRA6lJagcQA5tJaQcPA4xJaAcOA39JZwcNA3FJZgcMA2NJZQcLA1ZJZAcKA0lJZAcJA0JJYwcIAzZJYwcHAy9JYwcGAyhJYwcFAyFJYwcEAxtJYwcDAwxJYwcCAwBJYwcBA/pIYwcAA+ZIYwf/AuBIYwf+AsxIYwf9AsZIYwf8ArJIYwf7AqtIYwf6ApZIYwf5Ao9IYwf4AnlIYwf3AmxIYwf2AllIYwf1AkNIYwf0AjhIYwfzAh5IYwfyAhZIYwfxAvxHYwfwAutHYwfvAttHYwfuAsNHYwftArxHYwfsAqRHYwfrAp1HYwfqAoVHYwfpAn1HYwfoAmRHYwfnAltHYwfmAj1HYwflAjJHYwfkAg9HYwfjAgNHYwfiAt9GYwfhAtBGYwfgAshGYwffAr9GYwfeArZGYwfdAq5GYwfcAqVGYwfbApxGZAfaAo1GZAfZAoNGZAfYAnlGZQfXAmhGZQfWAl1GZgfVAkxGZwfUAjpGZwfTAi5GaAfSAhtGaAfRAg9GaQfQAvtFagfPAudFawfOAtJFawfNAsVFawfMArhFbAfLAqJFbQfKAoxFbgfJAnZFbgfIAmhFbgfHAlpFbwfGAkJFcAfFAipFcQfEAhJFcgfDAvpEcgfCAutEcgfBAtxEcgfAAs1Ecwe/ArREdAe+AptEdQe9AoFEdge8AmdEdwe7Ak1Edwe6Aj1EeAe5AiNEeQe4AglEeQe3AvlDeQe2AulDeQe1AtlDeQe0AslDegezAq5DeweyApNDfAexAnhDfAewAmhDfQevAk1DfgeuAjJDfgetAiFDfgesAhFDfwerAvZCfweqAuVCgAepAspCgAeoArlCgQenAp5CgQemAo1CggelAnJCggekAmFCggejAlFCggeiAkBCgwehAiRChAegAglChAefAvhBhQeeAtxBhgedAsBBhgecArBBhwebApRBiAeaAnhBiAeZAmdBiQeYAktBigeXAi9BigeWAh5BiweVAgJBjAeUAuZAjAeTAtVAjQeSArlAjgeRAp1AjweQAoFAjwePAnBAkAeOAlRAkQeNAjhAkgeMAhxAkgeLAgtAkweKAu8/kweJAt4/lAeIAsI/lQeHAqY/lQeGApU/lgeFAnk/lweEAl0/lweDAkw/mAeCAjA/mAeBAh8/mQeAAgM/mgd/Auc+mgd+AtY+mwd9Aro+mwd8Aqk+nAd7Ao0+nQd6AnE+nQd5AmA+ngd4AkQ+ngd3AjM+nwd2Ahc+oAd1Avs9oAd0Auo9oQdzAs49oQdyAr09ogdxAqE9ogdwApA9owdvAnQ9pAduAlg9pAdtAkc9pQdsAis9pQdrAho9pgdqAv48pwdpAuI8pwdoAtE8qAdnArU8qQdmApk8qQdlAog8qgdkAmw8qwdjAlA8qwdiAj88qwdhAi88rAdgAhM8rAdfAgI8rQdeAuY7rgddAso7rgdcArk7rwdbAp07sAdaAoE7sQdZAmU7sgdYAkk7swdXAi07swdWAhw7tAdVAgA7tQdUAuU6tQdTAtQ6tgdSArk6tgdRAqg6tgdQApg6tgdPAog6twdOAmw6twdNAlw6uAdMAkE6uAdLAjE6uQdKAhU6ugdJAvo5ugdIAuo5uwdHAs85vAdGArQ5vQdFApk5vgdEAn45vwdDAmQ5wAdCAko5wQdBAjE5wQdAAiE5wQc/AhI5wQc+AgM5wgc9Auo4wwc8AtI4wwc7AsM4xAc6Aqs4xAc5Apw4xQc4AoQ4xgc3Am04xgc2AmA4xwc1Akk4xwc0Ajw4xwczAi44yAcyAhg4yQcxAgM4yQcwAvc3ygcvAuM3ygcuAtc3ywctAsI3zAcsAq83zAcrAqQ3zQcqApI3zgcpAoA3zwcoAm430AcnAjQ30QcmAt820QclArA20gckAnY20wcjAlc20wciAkU20wchAjY20wcgAik21AcfAhc21AceAg421AcdAgc21AccAgA21AcbAvw11QcaAvg11QcZAvY11QcYAvU11QcXAvU11gcWAvU11gcVAvU11gcUAvU11gcTAvQ11gcSAvQ11gcRAvQ11gcQAvQ11gcPAvQ11gcOAvQ11gcNAvQ11gcMAvQ11gcLAvQ11gcKAvQ11gcJAvQ11gcIAvQ11gcHAvQ11gcGAvQ11gcFAvQ11gcEAvQ11gcDAvQ11gcCAvQ11gcBAvQ11gcAAvQ11wf/AfQ11wf+AfQ11wf9AfQ11wf8AfQ11wf7AfQ11wf6AfQ12Af5AfQ12Af4AfQ12Af3AfQ12Af2AfQ12Af1AfQ12Af0AfQ12AfzAfQ12AfyAfQ12AfxAfQ12AfwAfQ12AfvAfQ12AfuAfQ12AftAfQ12AfsAfQ12AfrAfQ12AfqAfQ12AfpAfQ12AfoAfQ12AfnAfQ12AfmAfQ12AflAfQ12AfkAfQ12AfjAfQ12AfiAfQ12QfhAfQ12QfgAfQ12QffAfQ12QfeAfQ12QfdAfQ12QfcAfQ12QfbAfQ12QfaAfQ12QfZAfQ12QfYAfQ12QfXAfQ12gfWAfQ12gfVAfQ12gfUAfQ12gfTAfQ12gfSAfQ12gfRAfQ12gfQAfQ12gfPAfQ12gfOAfQ12gfNAfQ12gfMAfQ12gfLAfQ12gfKAfQ12gfJARY22gfIATo22gfHAWc22gfGAZo22gfFAdM22gfEAR432gfDAYc32gfCAc032gfBAQM42gfAATk42ge/AW842ge+AaQ42ge9AaU42ge8AaU42ge7Aec42ge6ASc52ge5AVE52ge4AVE52ge3AZE52we2Af453Ae1AWs63Qe0AcE63QezAfc63QeyASw73gexAWM73gewAZk73gevAc873geuAQU83getATo83gesAXA83gerAaY83geqAdw83gepARI93geoAUg93genAWY93gemAWY93gelAWY93gekAWY93gejAWY93geiAWY93gehAWY93gegAWY93QefAWY93QeeAWY93QedAWY93QecAWY93QebAWY93QeaAWY93QeZAWY93QeYAWY93AeXAWY93AeWAWY92weVAWY92weUAWY92weTAWY92geSAWY92geRAWY92geQAVo92gePAVo92geOAVo92geNAVo92geMAVo92geLAVo92geKAVo92geJAVo92geIAVo92geHAVo92geGAVo92geFAVo92geEAVo92geDAVo92geCAVo92geBAVo92geAAVo92gd/AVo92gd+AVo92gd9AVo92gd8AVo92gd7AVo92gd6AVo92gd5AVo92gd4AVo92gd3AVo92gd2AVo92gd1AVo92gd0AVo92gdzAVo92gdyAVo92gdxAVo92gdwAVo92gdvAVo92gduAVo92gdtAVo92gdsAVo92gdrAVo92gdqAVo92gdpAVo92gdoAVo92gdnAVo92gdmAVo92gdlAVo92gdkAVo92gdjAVo92gdiAVo92gdhAVo92gdgAVo92gdfAVo92gdeAVo92gddAVo92gdcAVo92gdbAVo92gdaAVo92gdZAVo92gdYAVo92gdXAVo92gdWAVo92gdVAVo92gdUAVo92gdTAVo92gdSAVo92gdRAVo92gdQAVo92gdPAVo92gdOAVo92gdNAVo92gdMAVo92gdLAVo92gdKAVo92gdJAVo92wdIAVo93AdHAVo93QdGAVo93gdFAVo93wdEAVo94AdDAVo94QdCAVo94gdBAVo94wdAAVo95Ac/AVo95Qc+AVo95gc9AVo95wc9AVo96Ac9AVo96Qc9AVo96gc9AVo96wc9AVo97Ac9AVo97Qc9AVo97gc9AVo97wc9AVo98Ac9AVo98Qc9AVo98gc9AVo98wc9AVo99Ac9AVo99Qc9AVo99gc9AVo99wc9AVo9+Ac9AVo9+Qc9AVo9+gc+AVo9+wc+AVo9/Ac+AVo9/Qc/AVo9/gdAAVo9/wdAAVo9AAhBAVo9AQhCAVo9AghDAVo9AwhDAVo9BAhEAVo9BQhEAVo9BghFAVo9BwhGAVo9CAhGAVo9CQhHAVo9CghHAVo9CwhIAVo9DAhIAVo9DQhIAVo9DghIAVo9DwhJAVo9EAhJAVo9EQhJAVo9EghJAVo9EwhJAVo9FAhJAVo9FQhJAVo9FghJAVo9FwhJAVo9GAhJAVo9GQhJAVo9GghJAVo9GwhJAVo9HAhJAVo9HQhJAVo9HghJAVo9HwhKAVo9IAhKAVo9IQhKAVo9IghKAVo9IwhKAVo9JAhKAVo9JQhKAVo9JghKAVo9JwhKAVo9KAhKAVo9KQhKAVo9KghKAVo9KwhKAVo9LAhKAVo9LQhKAVo9LghKAVo9LwhKAVo9MAhKAVo9MQhKAVo9MghKAVo9MwhKAVo9NAhKAVo9NQhKAVo9NghKAVo9NwhKAVo9OAhKAVo9OQhKAVo9OghLAVo9OwhLAVo9PAhLAVo9PQhLAVo9PghLAVo9PwhLAVo9QAhLAVo9QQhLAVo9QghLAVo9QwhLAVo9RAhMAVo9RQhMAVo9RghMAVo9RwhMAVo9SAhMAVo9SQhMAVo9SghMAVo9SwhNAVo9TAhNAVo9TQhNAVo9TghNAVo9TwhNAVo9UAhNAVo9UQhNAVo9UghNAVo9UwhNAVo9VAhNAVo9VQhNAVo9VghNAVo9VwhNAVo9WAhNAVo9WQhNAVo9WghNAVo9WwhNAVo9XAhNAVo9XQhNAVo9XghNAVo9XwhNAVo9YAhNAVo9YQhNAVo9YghNAVo9YwhNAVo9ZAhNAVo9ZQhNAVo9ZghNAVo9ZwhNAVo9aAhNAVo9aQhNAVo9aghNAVo9awhNAVo9bAhNAVo9bQhNAVo9bghNAVo9bwhNAVo9cAhNAVo9cQhNAVo9cghNAVo9cwhNAVo9dAhNAVo9dQhNAVo9dghNAVo9dwhNAVo9eAhNAVo9eQhNAVo9eghNAVo9ewhNAVo9fAhNAVo9fQhNAVo9fghNAVo9fwhNAVo9gAhNAVo9gQhNAVo9gghNAVo9gwhNAVo9hAhNAVo9hQhNAVo9hghNAVo9hwhNAVo9iAhNAVo9iQhNAVo9ighNAVo9iwhNAVo9jAhMAVo9jQhLAVo9jghKAVo9jwhJAVo9"},{title:"西桥与生态花园",start:"pc",end:"c",count:1258,length:164.22,climb:10.6,descent:14.82,step:.167,low:14.25,top:27.073,data:"hAaEBMFqgwaDBLRqggaCBKdqgQaBBJtqgAaABI5qfwZ/BIFqfgZ+BHVqfQZ9BGhqfAZ8BFxqewZ7BE9qegZ6BENqeQZ5BDZqeAZ4BCpqdwZ4BCJqdgZ3BBZqdQZ2BAlqdAZ2BAFqcwZ1BPVpcgZ0BOhpcQZ0BOBpcAZzBNNpbwZyBMZpbgZxBLlpbQZxBLFpbAZwBKRpawZwBJxpagZvBI9paQZuBIJpaAZtBHVpZwZtBG1pZgZsBGBpZQZsBFhpZAZsBFBpYwZsBEhpYgZsBEBpYQZsBDhpYAZsBDBpXwZsBClpXgZsBCNpXQZsBBZpXAZsBAtpWwZsBANpWgZsBPJoWQZsBO1oWAZsBNpoVwZsBNVoVgZsBMNoVQZsBLtoVAZsBKtoUwZsBKFoUgZsBJRoUQZsBIVoUAZsBHxoTwZsBGpoTgZsBGVoTQZsBFJoTAZsBExoSwZsBDpoSgZsBDBoSQZsBCJoSAZsBBdoRwZsBAtoRgZsBABoRQZsBPZnRAZsBO1nQwZsBOFnQgZsBNxnQQZsBM5nQAZsBMlnPwZsBLxnPgZsBLdnPQZsBLNnPAZsBKZnOwZsBKJnOgZsBJ5nOQZsBJJnOAZtBIxnNwZuBIVnNgZvBH5nNQZwBHhnNAZxBHFnMwZyBGpnMgZzBGNnMQZ0BFxnMAZ1BFZnLwZ2BE9nLgZ3BEhnLQZ4BEFnLAZ5BDpnKwZ6BDNnKgZ7BCxnKQZ8BCVnKAZ9BB5nJwZ+BBhnJgZ/BBFnJQaABApnJAaBBANnIwaCBPxmIgaDBPVmIQaEBO9mIAaFBOhmHwaGBOFmHgaHBNpmHQaIBNRmHAaJBM1mGwaKBMZmGgaLBMBmGQaMBLlmGAaMBLVmFwaNBK9mFgaOBKhmFQaPBKJmFAaQBJtmEwaRBJVmEgaRBJJmEQaSBItmEAaTBIVmDwaUBH9mDgaUBHtmDQaVBHVmDAaWBG9mCwaXBGlmCgaYBGNmCQaZBF1mCAaZBFlmBwaaBFNmBgabBE1mBQacBEdmBAadBEJmAwaeBDxmAgafBDZmAQafBDNmAAagBC1m/wWhBCdm/gWiBCFm/QWjBBtm/AWkBBVm+wWlBA9m+gWmBApm+QWmBAZm+AWnBABm9wWoBPpl9gWpBPVl9QWqBO5l9AWrBOhl8wWsBOJl8gWtBNxl8QWuBNZl8AWvBNBl7wWvBM1l7gWwBMdl7QWxBMBl7AWyBLpl6wWzBLRl6gW0BK5l6QW0BKpl6AW1BKRl5wW2BJ5l5gW3BJhl5QW3BJRl5AW4BI5l4wW4BItl4gW4BIhl4QW5BIJl4AW5BH5l3wW6BHhl3gW7BHJl3QW7BG9l3AW8BGll2wW9BGNl2gW+BF5l2QW+BFtl2AW/BFVl1wXABFBl1gXBBEpl1QXCBEVl1AXCBEJl0wXDBD1l0gXEBDll0QXEBDZl0AXFBDFlzwXGBCRlzgXGBBplzQXGBBJlzAXHBAdlywXHBAFlygXIBPlkyQXJBPJkyAXJBO5kxwXKBOhkxgXLBOJkxQXLBN5kxAXMBNdkwwXMBM9kwgXMBMVkwQXNBLVkwAXNBKRkvwXNBI5kvgXNBHNkvQXNBGVkvAXNBF5kuwXNBFdkugXNBFBkuQXNBElkuAXNBEJktwXNBDpktgXNBDJktQXNBCpktAXNBCJkswXOBBlksgXOBBBksQXOBAdksAXOBP5jrwXOBPVjrgXOBOxjrQXOBONjrAXOBNljqwXOBM9jqgXOBMZjqQXPBLtjqAXPBLFjpwXPBKdjpgXPBJ1jpQXPBJNjpAXPBIljowXPBH9jogXPBHRjoQXPBGpjoAXQBF5jnwXQBFRjngXQBEljnQXQBD9jnAXQBDRjmwXQBCljmgXQBB9jmQXQBBRjmAXQBAljlwXRBP1ilgXRBPNilQXRBOhilAXRBN1ikwXRBNNikgXRBMhikQXSBLxikAXSBLFijwXSBKZijgXSBJtijQXSBJFijAXSBIZiiwXSBHtiigXSBHBiiQXSBGViiAXSBFtihwXSBFBihgXSBEVihQXSBDpihAXSBC9igwXSBCRiggXSBBligQXTBA1igAXTBAJifwXTBPhhfgXTBO1hfQXTBOJhfAXTBNdhewXTBMxhegXTBMFheQXUBLVheAXUBKphdwXUBJ9hdgXUBJRhdQXUBIlhdAXUBH5hcwXUBHNhcgXUBGhhcQXVBFxhcAXVBFFhbwXVBEZhbgXVBDthbQXVBDBhbAXVBCVhawXVBBphagXWBA5haQXWBANhaAXWBPhgZwXWBO1gZgXWBOJgZQXWBNdgZAXWBMxgYwXWBMFgYgXWBLZgYQXXBKpgYAXXBJ9gXwXXBJRgXgXXBIlgXQXXBH5gXAXXBHNgWwXXBGhgWgXXBF1gWQXXBFJgWAXXBEdgVwXXBDxgVgXXBDFgVQXXBCZgVAXXBBtgUwXXBBBgUgXXBAVgUQXXBPpfUAXXBO9fTwXXBORfTgXXBNlfTQXXBM5fTAXXBMNfSwXXBLhfSgXXBK5fSQXXBKNfSAXXBJhfRwXXBI1fRgXXBINfRQXXBHhfRAXXBG1fQwXXBGNfQgXXBFhfQQXXBE5fQAXXBENfPwXXBDlfPgXXBC5fPQXXBCRfPAXXBBpfOwXXBBBfOgXXBAZfOQXXBPxeOAXXBPJeNwXXBOheNgXXBN5eNQXXBNVeNAXXBMteMwXXBMJeMgXXBLleMQXXBLBeMAXXBKdeLwXXBJ5eLgXXBJZeLQXXBI1eLAXXBIVeKwXXBH1eKgXXBHReKQXXBGxeKAXXBGVeJwXXBF1eJgXXBFZeJQXXBE5eJAXXBEdeIwXXBEBeIgXXBDleIQXXBDJeIAXXBCxeHwXXBCVeHgXXBB9eHQXXBBheHAXXBBJeGwXXBAxeGgXXBPpdGQXXBOxdGAXXBNNdFwXXBLpdFgXXBK9dFQXXBJddFAXXBHtdEwXXBGZdEgXXBFJdEQXXBDNdEAXXBBddDwXXBARdDgXXBOBcDQXXBMlcDAXXBK5cCwXXBIlcCgXXBHtcCQXXBFhcCAXWBC5cBwXVBAZcBgXUBORbBQXTBL5bBAXSBIpbAwXRBE5bAgXQBAdbAQXPBOpaAAXOBNBa/wTNBLZa/gTMBJta/QTLBHxa/ATKBF5a+wTJBEBa+gTIBB5a+QTHBPpZ+ATGBNhZ9wTFBLRZ9gTEBI1Z9QTDBGZZ9ATCBD9Z8wTBBBdZ8gTABO1Y8QS/BMNY8AS+BJlY7wS9BG1Y7gS8BEFY7QS7BBZY7AS6BOlX6wS5BLxX6gS4BJBX6QS3BGNX6AS2BDVX5wS1BAhX5gS0BNtW5QSzBK1W5ASyBH9W4wSxBFJW4gSwBCRW4QSvBPZV4ASuBMlV3wStBJtV3gSsBG1V3QSrBEBV3ASqBBJV2wSpBOVU2gSoBLdU2QSnBIpU2ASmBF1U1wSlBC9U1gSkBAJU1QSjBNVT1ASiBKhT0wShBHpT0gSgBE1T0QSfBCBT0ASeBPNSzwSdBMZSzgScBJlSzQSbBGxSzASaBD9SywSZBBJSygSYBOVRyQSXBLhRyASWBIpRxwSVBF1RxgSUBDBRxQSTBANRxASSBNVQwwSRBKhQwgSQBHtQwQSPBE5QwASOBCFQvwSNBPRPvgSMBMZPvQSLBJlPvASKBG1PuwSJBEBPugSIBBNPuQSHBOZOuASGBLpOtwSFBI1OtgSEBGBOtQSDBDROtASCBAhOswSBBNtNsgSABK9NsQR/BINNsAR+BFdNrwR9BCpNrgR8BP5MrQR7BNJMrAR6BKZMqwR5BHpMqgR4BE5MqQR3BCFMqAR2BPVLpwR1BMlLpgR0BJ1LpQRzBHBLpARyBEVLowRxBBlLogRwBO1KoQRvBMJKoARuBJdKnwRtBGxKngRsBEFKnQRrBBdKnARqBO1JmwRpBMVJmgRoBJxJmQRnBHRJmARmBExJlwRlBCZJlgRkBABJlQRjBNpIlARiBLZIkwRhBJJIkgRgBG9IkQRfBExIkAReBClIjwRdBNNHjgRcBKhHjQRbBGNHjARaBCtHiwRZBPpGigRYBLtGiQRYBJ9GiARYBI1GhwRYBFRGhgRYBDhGhQRYBCNGhARYBNtFgwRYBMRFggRYBJ1FgQRYBFtFgARYBEFFfwRYBOZEfgRYBMhEfQRYBIVEfARYBEREewRYBCREegRYBLZDeQRYBJRDeARYBCJDdwRYBP1CdgRYBMBCdQRYBGRCdARYBEFCcwRYBMxBcgRYBKlBcQRYBHlBcARYBBRBbwRYBPNAbgRYBKlAbQRYBGVAbARYBEVAawRYBARAagRZBK8/aQRaBFU/aARbBAc/ZwRcBJo+ZgRcBGA+ZQRcBC0+ZARdBM89YwReBHI9YgRfBE09YQRgBEA9YARhBDM9XwRiBCY9XgRjBBk9XQRkBAw9XARlBP88WwRmBPI8WgRnBOY8WQRoBNk8WARpBMw8VwRqBL88VgRrBLI8VQRsBKU8VARtBJg8UwRuBIs8UgRvBH48UQRwBHE8UARxBGQ8TwRyBFg8TgRzBEs8TQR0BD48TAR1BDE8SwR2BCQ8SgR3BBc8SQR4BAo8SAR5BP07RwR6BPA7RgR7BOM7RQR8BNc7RAR9BMo7QwR+BL07QgR/BLA7QQSABKM7QASBBJY7PwSCBIk7PgSDBHw7PQSEBG87PASFBGI7OwSGBFY7OgSHBEk7OQSIBDw7OASJBC47NwSKBCA7NgSLBBI7NQSMBAQ7NASNBPY6MwSOBOc6MgSPBNk6MQSQBMs6MASRBL06LwSSBK86LgSTBKE6LQSUBJM6LASVBIU6LASWBH86KwSXBHE6KgSYBGM6KQSZBFU6KQSaBE46KASbBEA6JwScBDI6JgSdBCQ6JQSeBBY6JASfBAg6JASgBAE6IwShBPM5IgSiBOU5IQSjBNc5IASkBMk5IASlBMI5HwSmBLU5HgSnBKY5HQSoBJg5HQSpBJI5HASqBIQ5GwSrBHY5GgSsBGg5GQStBFo5GASuBEw5FwSvBD45FgSwBDA5FgSxBCk5FQSyBBs5FASzBA05FAS0BAY5EwS1BPg4EgS2BOo4EgS3BOM4EQS4BNM4EQS5BMs4EAS6BLs4DwS7BLA4DgS8BKo4DQS9BKo4DAS+BKo4CwS/BKo4CgTABKo4CQTBBKo4CATCBKo4BwTDBKo4BgTEBKo4BQTFBKo4BATGBKo4AwTHBKo4AgTIBKo4AQTJBKo4AATKBKo4/wPLBKo4/gPMBKo4/QPNBKo4/APOBKo4+wPPBKo4+gPQBKo4+QPRBKo4+APSBKo49wPTBKo49gPUBKo49QPVBKo49APWBKo48wPXBKo48gPYBKo48QPZBKo48APaBKo47wPaBKo47gPaBKo47QPaBKo47APaBKo46wPaBKo46gPaBKo46QPaBKo46APaBKo45wPaBKo45gPaBKo45QPaBKo45APaBKo44wPaBKo44gPaBKo44QPaBKo44APaBKo43wPaBKo43gPZBKo43QPYBKo43APXBFE52wPWBFE52gPVBFE52QPUBPc52APTBPc51wPSBJ461gPRBJ461QPQBEU71APPBEU70wPOBEU70gPNBOs70QPMBOs70APLBJI8zwPKBJI8zgPJBDk9zQPIBDk9zAPHBDk9ywPGBN89ygPFBN89yQPEBIY+yAPDBIY+xwPCBC0/xgPBBC0/xgPABC0/xQO/BNM/xAO+BNM/wwO9BNM/wgO8BHpAwQO7BHpAwQO6BHpAwQO5BHpAwQO4BHpAwQO3BHpAwQO2BHpAwQO1BHpAwQO0BHpAwQOzBHpAwQOyBHpAwQOxBHpAwAOwBHpAwAOvBHpAvwOuBHpAvgOtBHpAvQOsBHpAvAOrBHpAuwOqBHpAugOpBHpAuQOoBHpAuAOnBHpAtwOnBHpAtgOmBHpAtQOmBHpAtAOmBHpAswOlBHpAsgOkBHpAsQOjBHpAsAOiBHpArwOhBHpArgOgBHpArQOfBHpArAOeBHpAqwOdBHpAqgOcBHpAqQObBHpAqAOaBHpApwOZBHpApgOYBHpApgOXBHpApgOWBHpApQOVBHpApQOUBHpApAOTBHpApAOSBHpAowORBHpAogOQBHpAoQOPBHpAoAOOBHpAnwONBHpAngOMBHpAnQOLBHpAnAOKBHpAmwOJBHpAmgOIBHpAmQOHBHpAmAOGBHpAlwOFBHpAlgOEBHpAlQODBHpAlAOCBHpAkwOBBHpAkgOABHpAkQN/BHpAkAN+BHpAjwN9BHpAjgN8BHpAjQN7BHpAjAN6BHpAiwN5BHpAigN4BHpAiQN3BHpAiAN2BHpAhwN1BHpAhgN0BHpAhQNzBHpAhANyBHpAhANxBHpAhANwBHpAgwNvBHpAgwNuBHpAgwNtBHpAggNsBHpAggNrBHpAggNqBHpAgQNpBHpAgQNoBHpAgANnBHpAfwNmBHpAfgNlBHpAfQNkBHpAfANjBHpAewNjBHpAegNiBHpAeQNiBHpAeANhBHpAdwNhBHpAdgNhBHpAdQNgBHpAdANgBHpAcwNgBHpAcgNgBHpAcQNgBHpAcANfBHpAbwNeBHpAbgNdBNM/bQNcBNM/bANbBC0/awNaBC0/agNZBIY+aQNYBIY+aANXBIY+ZwNWBN89ZgNVBN89ZQNUBDk9ZANTBDk9YwNSBJI8YgNRBJI8YQNQBJI8YANPBOs7YANOBOs7XwNNBOs7XgNMBEU7XQNLBEU7XANKBJ46WwNJBJ46WgNIBPc5WQNHBPc5WANGBPc5VwNFBFE5VwNEBFE5VgNDBKo4VQNCBKo4VANBBKo4UwNABKo4UwM/BKo4UgM+BKo4UQM9BKo4UAM8BKo4TwM7BKo4TgM6BKo4TQM5BKo4TAM4BKo4SwM3BKo4SwM2BKo4SwM1BKo4SwM0BKo4SwMzBKo4SwMyBKo4SwMxBKo4SwMwBKo4SwMvBKo4SwMuBKo4SwMtBKo4SgMsBKo4SgMrBKo4SQMqBKo4SAMpBKo4RwMoBKo4RgMnBKo4RQMmBKo4RQMlBKo4RQMkBKo4RQMjBKo4RQMiBKo4RQMhBKo4RQMgBKo4RQMfBKo4RQMeBKo4RQMdBKo4RQMcBKo4RQMbBKo4RQMaBKo4RQMZBKo4RQMYBKo4RQMXBKo4RQMWBKo4RQMVBKo4RQMUBKo4RQMTBKo4RQMSBKo4RQMRBKo4RQMQBKo4RQMPBKo4RQMOBKo4RQMNBKo4RQMMBKo4RgMLBKo4RwMKBKo4SAMJBKo4SQMIBKo4SgMHBKo4SwMGBKo4TAMFBKo4TQMEBKo4TgMDBKo4TwMCBKo4UAMBBKo4UQMABKo4UgP/A6o4UwP+A6o4VAP9A6o4VQP8A6o4VgP7A6o4VwP6A6o4WAP5A6o4WQP4A6o4WgP3A6o4WwP3A6o4XAP2A6o4XQP1A6o4XgP0A6o4XwPzA6o4YAPyA6o4YQPxA6o4YgPwA6o4YwPvA6o4ZAPuA6o4ZQPtA6o4ZgPsA6o4ZwPrA6o4aAPrA6o4aQPqA6o4agPpA6o4awPoA6o4bAPnA6o4bQPmA6o4bgPlA6o4bwPkA6o4cAPjA6o4cQPiA6o4cgPhA6o4cwPgA744dAPgA9c4dQPfAxA5dgPeA1k5dwPdA6M5eAPcA+k5eQPcAws6egPbA0s6ewPaA4s6fAPZA8w6fQPYAww7fgPXA0w7fwPWA407gAPVA807gQPUAw08ggPTA008gwPTA288hAPSA7A8hQPRA/A8hgPQAzA9hwPPA3A9iAPOA7E9iQPNA/E9igPMAzE+iwPLA3E+jAPKA7I+jQPKA9Q+jgPJAxQ/jwPIA1Q/kAPHA5Q/kQPGA9U/kgPFAxVAkwPEA1VAlAPDA5VAlQPCA9ZAlgPBAxZBlwPAA1ZBmAPAA3hBmQO/A7lBmgO+A/lBmwO9AzlCnAO8A3lCnQO7A7lCngO6A/pCnwO5AzpDoAO4A3pDoQO4A5xDogO3A91DowO2Ax1EpAO1A11EpQO0A51EpgOzA91EpwOyAx5FqAOxA15FqQOwA55FqgOwA8FFqwOvAwFGrAOuA0FGrQOtA4FGrgOsA8FGrwOrAwFHsAOqAzxHsQOpA3NHsgOpA4xHswOoA7pHtAOnA+BHtQOmAwBItgOlAxxItwOkAy9IuAOjAz5IuQOiA0dIugOhA0lIuwOgA0pIvAOgA0pIvQOfA0pIvgOeA0pIvwOdA0pIwAOcA0pIwQObA0pIwgOaA0pIwwOZA0pIxAOZA0pIxQOYA0pIxgOXA0pIxwOWA0tIyAOVA01IyQOUA1lIygOTA2lIywOSA35IzAORA5xIzQORA61IzgOQA9VIzwOPAwFJ0AOOAzRJ0QONA25J0gOMA61J0wOLA/BJ1AOKAzRK1QOJA3dK1gOJA5xK1wOIA99K2AOHAyNL2QOGA2dL2gOFA6pL2wOEA+5L3AODAzJM3QOCA3VM3gOBA7lM3wOAA/xM4AN/A0BN4QN/A2VN4gN+A6hN4wN9A+xN5AN8AzBO5QN7A3NO5gN6A7dO5wN5A/pO6AN4Az5P6QN3A4JP6gN2A8VP6wN2A+pP7AN1Ay5Q7QN0A3FQ7gNzA7VQ7wNyA/hQ8ANxAzxR8QNwA4BR8gNwA6RR8wNvA+hR9ANuAyxS9QNtA29S9gNsA7NS9wNrA/ZS+ANqAzpT+QNpA35T+gNoA8FT+wNoA+ZT/ANnAypU/QNmA21U/gNlA7FU/wNkA/RUAARjAzhVAQRiA3xVAgRhA79VAwRgAwNWBARgAyhWBQRfA2tWBgReA69WBwRdA/JWCARcAzZXCQRbA3pXCgRaA71XCwRZAwFYDARYA0RYDQRYA2lYDgRXA61YDwRWA/BYEARVAzRZEQRUA3hZEgRTA7dZEwRSA/BZFARRA/ZZFQRRA/ZZFgRQA/ZZFwRPA/ZZGAROA/ZZGQRNA/ZZGgRMA/ZZGwRMA/ZZHARLA/ZZHQRKA/ZZHgRJA/ZZHwRIA/ZZIARHAwFaIQRGAw1aIgRFAxhaIwREAyNaJARDAy5aJQRCAzhaJgRBAzhaJwRAAzhaKAQ/AzhaKQQ+AzhaKgQ+AzhaKwQ+AzhaLAQ+AzhaLQQ+AzhaLgQ+AzhaLwQ+AzhaMAQ+AzhaMQQ+AzhaMgQ+AzhaMwQ+AzhaNAQ+AzhaNQQ+AzhaNgQ+AzhaNwQ+AzhaOAQ+AzhaOQQ+AzhaOgQ+AzhaOwQ+AzhaPAQ+AzhaPQQ+AzhaPgQ+AzhaPwQ+AzhaQAQ+AzhaQQQ+AzhaQgQ+AzhaQwQ+AzhaRAQ+AzhaRQQ+AzhaRgQ+AzhaRwQ+AzhaSAQ+AzhaSQQ+AzhaSgQ+AzhaSwQ+AzhaTAQ+AzhaTQQ/AzhaTgRAAzhaTwRBAzhaUARCAzhaUQRDAzhaUgREAzhaUwRFAzhaVARGAzhaVQRHAzhaVgRIAzhaVwRJAzhaWARKAzhaWQRLAzhaWgRMAzhaWwRNAzhaXAROAzhaXQRPAzhaXgRQAzhaXwRRAzhaYARSAzhaYQRTAzhaYgRUAzhaYwRVAzhaZARWAzhaZQRXAzhaZgRYAzhaZwRZAzhaaARaAzhaaQRbAzhaagRcAzhaawRdAzhabAReAzhabARfAzhabQRgAzhabQRhAzhabgRiAzhabgRjAzhabgRkAzhabgRlAzhabgRmAzhabgRnAzhabgRoAzhabgRpAzhabwRqAzhacARrAzhacARsAzhacQRtAzhacgRuAzhacwRvAzhadARwAzhadQRxAzhadgRyAzhadwRzAzhaeAR0AzhaeQR1AzhaegR2AzhaewR3AzhafAR4AzhafQR5AzhafgR6AzhafwR7AzhagAR8AzhagQR9AzhaggR+AzhagwR/AzhahASAAzhahASBAzhahQSCAzhahgSDAzhahwSEAzhaiASFAzhaiQSGAzhaigSHAzhaiwSIAzhajASJAzhajQSKAzhajQSLAzhajgSMAzhajwSNAzhakASOAzhakQSPAzhakQSQAzhakQSRAzhakQSSAzhakQSTAzhakQSUA0RakQSVA0RakQSWA0RakQSXA0RakQSYA0RakQSZA0Ra"},{title:"林荫下的湖湾",start:"10",end:"11",count:435,length:53.8,climb:0,descent:-0,step:0,low:0,top:0,data:"ygZIAwABywZJAwABzAZKAwABzQZLAwABzgZMAwABzwZNAwAB0AZOAwAB0QZPAwAB0gZQAwAB0wZRAwAB1AZSAwAB1QZTAwAB1gZUAwAB1wZVAwAB2AZWAwAB2QZXAwAB2gZYAwAB2wZZAwAB3AZaAwAB3QZbAwAB3gZcAwAB3wZdAwAB4AZeAwAB4QZfAwAB4gZgAwAB4wZhAwAB5AZiAwAB5QZjAwAB5gZkAwAB5wZlAwAB6AZmAwAB6QZnAwAB6gZoAwAB6wZpAwAB7AZqAwAB7QZrAwAB7gZsAwAB7wZsAwAB8AZsAwAB8QZsAwAB8gZsAwAB8wZsAwAB9AZsAwAB9QZsAwAB9gZsAwAB9wZsAwAB+AZsAwAB+QZsAwAB+gZsAwAB+wZsAwAB/AZsAwAB/QZsAwAB/gZsAwAB/wZsAwABAAdsAwABAQdsAwABAgdsAwABAwdsAwABBAdsAwABBQdsAwABBgdsAwABBwdsAwABCAdsAwABCQdsAwABCgdsAwABCwdsAwABDAdsAwABDQdsAwABDgdsAwABDwdsAwABEAdsAwABEQdsAwABEgdsAwABEwdsAwABFAdsAwABFQdsAwABFgdsAwABFwdsAwABGAdsAwABGQdsAwABGgdsAwABGwdsAwABHAdsAwABHQdsAwABHgdsAwABHwdsAwABIAdsAwABIQdsAwABIgdsAwABIwdsAwABJAdsAwABJQdsAwABJgdsAwABJwdsAwABKAdsAwABKQdsAwABKgdsAwABKwdsAwABLAdsAwABLQdsAwABLgdsAwABLwdsAwABMAdtAwABMQduAwABMgdvAwABMwdwAwABNAdxAwABNQdyAwABNgdzAwABNwd0AwABOAd1AwABOQd2AwABOgd3AwABOwd4AwABPAd5AwABPQd6AwABPgd7AwABPwd8AwABQAd9AwABQQd+AwABQgd/AwABQweAAwABRAeBAwABRQeCAwABRgeDAwABRweEAwABSAeFAwABSQeGAwABSgeHAwABSweIAwABTAeJAwABTQeKAwABTgeLAwABTweMAwABUAeNAwABUQeOAwABUgePAwABUweQAwABVAeRAwABVQeSAwABVgeTAwABVweUAwABWAeVAwABWQeWAwABWgeXAwABWweYAwABXAeZAwABXQeaAwABXgebAwABXwecAwABYAedAwABYQeeAwABYgefAwABYwegAwABZAehAwABZQeiAwABZgejAwABZwekAwABaAelAwABaQemAwABagenAwABaweoAwABbAepAwABbQeqAwABbgerAwABbwesAwABcAetAwABcQeuAwABcgevAwABcwewAwABdAexAwABdQeyAwABdgezAwABdwe0AwABeAe1AwABeQe2AwABege3AwABewe4AwABfAe5AwABfQe6AwABfge7AwABfwe8AwABgAe9AwABgQe+AwABgge/AwABgwfAAwABhAfBAwABhQfCAwABhgfDAwABhwfEAwABiAfFAwABiQfGAwABigfHAwABiwfIAwABjAfJAwABjQfKAwABjgfLAwABjwfMAwABkAfNAwABkQfOAwABkgfPAwABkwfQAwABlAfRAwABlQfSAwABlgfTAwABlwfUAwABmAfVAwABmQfWAwABmgfXAwABmwfYAwABnAfZAwABnQfaAwABngfbAwABnwfcAwABoAfdAwABoQfeAwABogffAwABowfgAwABpAfhAwABpQfiAwABpgfjAwABpwfkAwABqAflAwABqQfmAwABqgfnAwABqwfoAwABrAfpAwABrQfqAwABrgfrAwABrwfsAwABsAftAwABsQfuAwABsgfvAwABswfwAwABtAfxAwABtQfyAwABtgfzAwABtwf0AwABuAf1AwABuQf2AwABugf3AwABuwf4AwABvAf5AwABvQf6AwABvgf7AwABvwf8AwABwAf9AwABwQf+AwABwgf/AwABwwcABAABxAcBBAABxQcCBAABxgcDBAABxwcEBAAByAcFBAAByQcGBAABygcHBAABywcIBAABzAcJBAABzQcKBAABzgcLBAABzwcMBAAB0AcNBAAB0QcOBAAB0gcPBAAB0wcQBAAB1AcRBAAB1QcSBAAB1gcTBAAB1gcUBAAB1gcVBAAB1wcWBAAB1wcXBAAB1wcYBAAB1wcZBAAB1wcaBAAB1wcbBAAB1wccBAAB1wcdBAAB1wceBAAB1wcfBAAB1wcgBAAB1wchBAAB1wciBAAB1wcjBAAB1wckBAAB1wclBAAB1wcmBAAB1wcnBAAB1wcoBAAB1wcpBAAB1wcqBAAB1wcrBAAB1wcsBAAB1wctBAAB1wcuBAAB1wcvBAAB1wcwBAAB1wcxBAAB1wcyBAAB1wczBAAB1wc0BAAB1wc1BAAB1wc2BAAB1wc3BAAB1wc4BAAB2Ac5BAAB2Qc6BAAB2gc7BAAB2wc8BAAB3Ac9BAAB3Qc+BAAB3gc/BAAB3wdABAAB4AdBBAAB4AdCBAAB4QdDBAAB4gdEBAAB4gdFBAAB4wdGBAAB4wdHBAAB4wdIBAAB5AdJBAAB5AdKBAAB5AdLBAAB5AdMBAAB5AdNBAAB5AdOBAAB5AdPBAAB5QdQBAAB5gdRBAAB5wdSBAAB6AdTBAAB6QdUBAAB6gdVBAAB6wdWBAAB7AdXBAAB7QdYBAAB7gdZBAAB7wdaBAAB8AdbBAAB8AdcBAAB8QddBAAB8gdeBAAB8gdfBAAB8wdgBAAB9AdhBAAB9AdiBAAB9QdjBAAB9QdkBAAB9gdlBAAB9wdmBAAB9wdnBAAB9wdoBAAB9wdpBAAB9wdqBAAB9wdrBAAB9wdsBAAB9wdtBAAB+AduBAAB+AdvBAAB+AdwBAAB+AdxBAAB+QdyBAAB+QdzBAAB+Qd0BAAB+gd1BAAB+gd2BAAB+gd3BAAB+wd4BAAB+wd5BAAB/Ad6BAAB/Ad7BAAB/Ad8BAAB/Ad9BAAB/Ad+BAAB/Ad/BAAB/AeABAAB/AeBBAAB/AeCBAAB/AeDBAAB/AeEBAAB/AeFBAAB/AeGBAAB/AeHBAAB/AeIBAAB/AeJBAAB/AeKBAAB/AeLBAAB/AeMBAAB/AeNBAAB/AeOBAAB/AePBAAB/AeQBAAB/AeRBAAB/AeSBAAB/AeTBAAB/AeUBAAB/AeVBAAB/AeWBAAB/AeXBAAB/AeYBAAB/AeZBAAB/AeaBAAB/AebBAAB/AecBAAB/AedBAAB/AeeBAAB/AefBAAB/AegBAAB/AehBAAB/AeiBAAB/AejBAAB/AekBAAB/AelBAAB/AemBAAB/AenBAAB/AeoBAAB/AepBAAB/AeqBAAB/AerBAAB/AesBAAB/AetBAAB/AeuBAAB/AevBAAB/QewBAAB/gexBAAB/weyBAABAAizBAABAQi0BAABAgi1BAABAwi2BAABBAi3BAABBQi4BAABBgi5BAAB"}];var Q1=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]),yo=2560,fc=2140,pc=.2181;async function Xu(){let i=await Wn("foot","nav"),e=new Uint16Array(i.buffer,i.byteOffset,yo*fc),t=new Uint32Array(i.buffer,i.byteOffset+2*yo*fc),n=new Uint32Array((yo*fc>>>6)+1);for(let o=0,l=0;o<n.length;o++){for(;l<t.length&&t[l]<o*64;)l+=2;n[o]=l}function s(o,l,c=pc){let h=e[o],u=h?(h-256)*.001:1/0,d=Math.abs(u-l),g=o>>>6,m=n[g],B=n[g+1];for(;m<B;){let p=(m+B>>>2)*2;t[p]<o?m=p+2:B=p}for(let p=m;t[p]===o;p+=2){let f=(t[p+1]-256)*.001,b=Math.abs(f-l);b<d&&(u=f,d=b)}return d<=c?u:null}function r(o,l,c,h){return o<0||o>=256||l<0||l>=214?null:s(Math.floor(o*10)+yo*Math.floor(l*10),c,h)}function a(o,l,c,h,u){let d=r(c,h,u);if(d==null)return null;if(Math.floor(o*10)!==Math.floor(c*10)&&Math.floor(l*10)!==Math.floor(h*10)){let g=r(o,h,u),m=r(c,l,u);if(g==null||m==null||Math.abs(g-d)>pc||Math.abs(m-d)>pc)return null}return d}return{at:s,floorAt:r,permit:a,bytes:i.byteLength+n.byteLength}}function qu(i,e=!1){let t=vo[i],n=atob(t.data),s=new Uint8Array(n.length);for(let h=0;h<n.length;h++)s[h]=n.charCodeAt(h);let r=new Uint16Array(s.buffer),a=[];for(let h=0;h<r.length;h+=3)a.push([(r[h]+.5)*.1,(r[h+1]+.5)*.1,(r[h+2]-256)*.001]);e&&a.reverse();let o=[0];for(let h=1;h<a.length;h++)o.push(o[h-1]+Q1(a[h-1],a[h]));let l=o.at(-1);function c(h){if(h<=0)return a[0];if(h>=l)return a.at(-1);let u=0,d=o.length-1;for(;u+1<d;){let p=u+d>>1;o[p]<h?u=p:d=p}let g=a[u],m=a[d],B=(h-o[u])/(o[d]-o[u]);return[g[0]+(m[0]-g[0])*B,g[1]+(m[1]-g[1])*B,g[2]+(m[2]-g[2])*B]}return{points:a,lengths:o,total:l,sample:c,route:t,rev:e,index:i,from:e?t.end:t.start,to:e?t.start:t.end}}var Zu={type:"change"},mc={type:"start"},Ku={type:"end"},bo=new ei,Yu=new Qt,z1=Math.cos(70*ds.DEG2RAD),xt=new O,Gt=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gc=1e-6,Mo=class extends nr{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Vt,this._lastTargetPosition=new O,this._quat=new Vt().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rs,this._sphericalDelta=new rs,this._scale=1,this._panOffset=new O,this._rotateStart=new Ue,this._rotateEnd=new Ue,this._rotateDelta=new Ue,this._panStart=new Ue,this._panEnd=new Ue,this._panDelta=new Ue,this._dollyStart=new Ue,this._dollyEnd=new Ue,this._dollyDelta=new Ue,this._dollyDirection=new O,this._mouse=new Ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k1.bind(this),this._onPointerDown=V1.bind(this),this._onPointerUp=H1.bind(this),this._onContextMenu=K1.bind(this),this._onMouseWheel=X1.bind(this),this._onKeyDown=q1.bind(this),this._onTouchStart=Z1.bind(this),this._onTouchMove=Y1.bind(this),this._onMouseDown=W1.bind(this),this._onMouseMove=G1.bind(this),this._interceptControlDown=J1.bind(this),this._interceptControlUp=j1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zu),this.update(),this.state=st.NONE}update(e=null){let t=this.object.position;xt.copy(t).sub(this.target),xt.applyQuaternion(this._quat),this._spherical.setFromVector3(xt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gt:n>Math.PI&&(n-=Gt),s<-Math.PI?s+=Gt:s>Math.PI&&(s-=Gt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xt.setFromSpherical(this._spherical),xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=xt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bo.origin.copy(this.object.position),bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bo.direction))<z1?this.object.lookAt(this.target):(Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),bo.intersectPlane(Yu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gc||this._lastTargetPosition.distanceToSquared(this.target)>gc?(this.dispatchEvent(Zu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gt/60*this.autoRotateSpeed*e:Gt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){xt.setFromMatrixColumn(t,0),xt.multiplyScalar(-e),this._panOffset.add(xt)}_panUp(e,t){this.screenSpacePanning===!0?xt.setFromMatrixColumn(t,1):(xt.setFromMatrixColumn(t,0),xt.crossVectors(this.object.up,xt)),xt.multiplyScalar(e),this._panOffset.add(xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xt.copy(s).sub(this.target);let r=xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function V1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function k1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function H1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ku),this.state=st.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function W1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=st.DOLLY;break;case ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}break;case ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(mc)}function G1(i){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function X1(i){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(i.preventDefault(),this.dispatchEvent(mc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ku))}function q1(i){this.enabled!==!1&&this._handleKeyDown(i)}function Z1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case si.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=st.TOUCH_ROTATE;break;case si.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=st.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(mc)}function Y1(i){switch(this._trackPointer(i),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=st.NONE}}function K1(i){this.enabled!==!1&&i.preventDefault()}function J1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function j1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ac(i,e){return Number.isFinite(i)&&i>0||(i=2.55),Number.isFinite(e)&&e>0?Math.max(.75,Math.min(Number.MAX_VALUE,i*e)):i}var Ju=(i,e)=>e?Ac(i,1.55):i;function ju(i,e){let t=Number.isFinite(i)?Math.min(.06,Math.max(0,i)):0;return Math.min(470.1,t*e)}function $u(i){return Number.isFinite(i)?Math.exp(Math.max(-1.5,Math.min(1.5,-i*.0017))):1}var Ni=O,_n=ds.clamp,eA=([i,e,t])=>new Ni(i,t,-e),tA=new Set(["KeyA","KeyD","KeyS","KeyW","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function ed(i,e,t){let{camera:n,state:s,canvas:r,container:a}=i,o=new Set,l=new Mo(n,r);l.enableDamping=!0,l.dampingFactor=.11,l.autoRotateSpeed=.67,l.minPolarAngle=.025,l.maxPolarAngle=1.42,l.screenSpacePanning=!1,l.rotateSpeed=.55,l.zoomSpeed=.8,l.maxDistance=628,l.minDistance=52,l.enabled=!1;let c=()=>new Ni(135,6,-105),h=1.65,u=!1,d=!1,g=0,m=null,B=null,p=[0,0],f=!0,b=!1,M=1,_=2.55,P=null,E=et(".joystick",a),N=et(".joystick i",a),Q=new AbortController,v=($,y,Re,me={})=>$.addEventListener(y,Re,{...me,signal:Q.signal});function x(){u=s.mode==="walk",d=s.mode==="fly",l.enabled=s.mode==="orbit",a.dataset.view=s.mode,o.clear(),Ae(),l.enabled&&(l.target.copy(s.focus),l.update()),u&&(g=e.floorAt(n.position.x,-n.position.z,n.position.y-h)??n.position.y-h),t.change()}function C(){m&&(m=null,t.change())}function R($,y=null){m=null,l.autoRotate=!1,i.aim($,y),x()}function V(){R("all")}function L(){s.mode!=="orbit"&&V(),l.autoRotate=!l.autoRotate,t.change()}function D($){if($==="orbit"){V();return}if($==="fly"){if(d)return;C(),l.autoRotate=!1;let y=n.position;if(s.mode!=="orbit"){let Re=n.getWorldDirection(new Ni);Re.y=0,Re.normalize();let me=y.clone();y.addScaledVector(Re,-34),y.y=Math.max(48,y.y+23),n.lookAt(me)}s.mode="fly",i.resetView(),x(),i.world.refresh(!0)}else if($==="walk"){if(u){C();return}let y=hn.stops[s.id]?s.id:"01";R(y)}}function F($,y){let Re=n.position,me=!1,Be=Math.max(1,Math.ceil(Math.hypot($,y)/.042));$/=Be,y/=Be;for(let de=0;de<Be;de++){let qe=!1;for(let[ue,Ie]of[[$,y],[$,0],[0,y]]){if(!ue&&!Ie)continue;let ut=e.permit(Re.x,-Re.z,Re.x+ue,-Re.z-Ie,g);if(ut!=null){Re.x+=ue,Re.z+=Ie,g=ut,qe=me=!0;break}}if(!qe)break}return me}function T($,y=!1,Re=0){let me=qu($,y);s.mode="walk",s.id=me.from,l.autoRotate=!1,i.resetView(),m={...me,pos:me.total*Re,paused:!1};let[Be,de,qe]=me.sample(m.pos);g=qe,n.position.set(Be,qe+h,-de),x(),Pe(0,!0),i.world.refresh(!0)}function I($){m&&(m.pos=_n($,0,1)*m.total,Pe(0,!0),i.world.refresh(!0),i.invalidate("guide"))}let G=n.up.clone(),W=new Vt,te=new Ni,ne=new Ni,Te=new Xe;function Pe($,y=!1){if(!m||m.paused&&!y)return!1;let Re=n.position,{sample:me,total:Be,index:de}=m,qe=(de===1?1.43:de===0?1.95:2.46)*M;m.pos=Math.min(m.pos+$*qe,Be);let ue=m.pos,[Ie,ut,dt]=me(ue),S=de===1?1.19:2.36,A=me(ue-S*.29),H=me(ue+S*.76),K=e.floorAt(Ie,ut,dt);if(K==null)return m.paused=!0,t.change(),Bs("此处踏面中断，导览已暂停"),!1;g=K,Re.x=Ie,Re.z=-ut,Re.y=y?g+h:ds.lerp(Re.y,h+(me(ue-.14)[2]+me(ue+.14)[2]+2*dt)*.25,1-Math.exp(-$*16));let ee=Math.max(.095,Math.hypot(H[0]-A[0],H[1]-A[1]));if(te.set((H[0]-A[0])/ee,_n((H[2]-A[2])/ee*.67-.026,-.49,.39),-(H[1]-A[1])/ee),W.setFromRotationMatrix(Te.lookAt(ne,te.normalize(),G)),n.quaternion.slerp(W,y?1:1-Math.exp(-$*6.8)),t.progress(ue/Be),ue>=Be&&!y){let Y=m.to,be=de===0&&!m.rev;if(m=null,be)return T(1),!0;if(hn.stops[Y]){s.id=Y;let oe=eA(hn.stops[Y].d);n.lookAt(Re.clone().add(oe))}t.change(),Bs("已走完这段路线")}return!0}function Fe(){m&&(m.paused=!m.paused,t.change())}let Z=new Ni,J=new Ni;function ce($){if(!f)return!1;let y=n.position;if(m)return Pe($);if(l.enabled)return l.update($)||y.y<42.49?(l.target.x=_n(l.target.x,33,237),l.target.z=_n(l.target.z,-188,-15),l.target.y=6,y.y<42.5&&(y.y=42.5,n.lookAt(l.target)),!0):!1;if(!u&&!d)return!1;let Re=+o.has("KeyW")-o.has("KeyS")-p[1],me=+o.has("KeyD")-o.has("KeyA")+p[0],Be=+o.has("ArrowLeft")-o.has("ArrowRight"),de=+o.has("KeyE")-o.has("KeyQ"),qe=+o.has("ArrowUp")-o.has("ArrowDown"),ue=!1;if((Be||qe)&&(n.rotation.y+=Be*$*1.55,n.rotation.x=_n(n.rotation.x+$*qe*.96,-1.49,1.46),ue=!0),Re||me||d&&de){n.getWorldDirection(Z),Z.y=0,Z.normalize();let Ie=o.has("ShiftLeft")||o.has("ShiftRight");J.crossVectors(Z,G).multiplyScalar(me).addScaledVector(Z,Re),d&&(J.y=de),J.clampLength(0,1).multiplyScalar(d?$*(Ie?60:22):ju($,Ju(_,Ie))),u?F(J.x,J.z)&&(ue=!0):(y.add(J),y.x=_n(y.x,-112,394),y.z=_n(y.z,-320,119),y.y=_n(y.y,42.5,345),ue=!0)}return u&&Math.abs(g+h-y.y)>2e-4&&(y.y+=(g+h-y.y)*(1-Math.exp(-$*16)),ue=!0),ue}function Ae(){p=[0,0],N.style.transform=""}function _e(){o.clear(),Ae(),B=null}function Oe($){if(!E.hasPointerCapture($.pointerId))return;let y=E.getBoundingClientRect(),Re=($.clientX-y.x)/y.width*2-1,me=($.clientY-y.y)/y.height*2-1,Be=Math.max(Math.hypot(Re,me),1);p=[Re/Be,me/Be],N.style.transform=`translate(${p[0]*78}%,${p[1]*78}%)`}return v(E,"pointerdown",$=>{C(),E.setPointerCapture($.pointerId),Oe($)}),v(E,"pointermove",Oe),v(E,"lostpointercapture",Ae),v(r,"pointerdown",$=>{!f||l.enabled||$.button!==0||!a.classList.contains("clean")&&t.dismiss()||(C(),r.setPointerCapture($.pointerId),B=[$.pointerId,$.clientX,$.clientY])}),v(r,"pointermove",$=>{if(!f||!B||B[0]!==$.pointerId||l.enabled)return;let y=$.pointerType==="touch"?.0052:.0033;n.rotation.y-=($.clientX-B[1])*y,n.rotation.x=_n(n.rotation.x-($.clientY-B[2])*y,-1.49,1.46),B[1]=$.clientX,B[2]=$.clientY,i.invalidate("turn")}),v(r,"lostpointercapture",()=>B=null),v(r,"wheel",$=>{if(!(!f||l.enabled)){if($.preventDefault(),u&&!m){let y=$.deltaY*($.deltaMode===1?16:$.deltaMode===2?r.clientHeight:1);_=Ac(_,$u(y));return}d&&(n.position.y=_n(n.position.y+$.deltaY*.105,42.5,345),i.invalidate("alt")),s.mode==="photo"&&(s.focal=_n(s.focal*Math.exp(-.0015*$.deltaY),12,94),i.resize())}},{passive:!1}),v(window,"keydown",$=>{if(!(!f||$.ctrlKey||$.metaKey||$.altKey||/INPUT|SELECT|TEXTAREA/.test($.target.tagName))){if($.code==="Escape"){t.dismiss()||(m?C():t.exit());return}if($.code==="Space"&&m&&$.target.tagName!=="BUTTON"){$.preventDefault(),Fe();return}tA.has($.code)&&(l.enabled&&!["KeyW","KeyS","KeyA","KeyD"].includes($.code)||((s.mode==="photo"||l.enabled)&&D("walk"),$.preventDefault(),C(),o.add($.code)))}}),v(window,"keyup",$=>o.delete($.code)),v(window,"blur",_e),v(document,"visibilitychange",_e),{sync:x,move:ce,motion:F,launch:T,pause:Fe,seek:I,jump:R,spin:L,mode:D,overview:V,cancelGuide:C,reset:_e,speed($){M=$},get guide(){return m},get foot(){return g},get spinOn(){return l.autoRotate},get working(){return!!(B||m&&!m.paused||o.size||p.some($=>$))},enabled($){f=$,l.enabled=$&&s.mode==="orbit",$||_e()},destroy(){Q.abort(),l.dispose()}}}var So={paths:["M31.376,76.272 33.027,75.586 34.743,75.086 360.145,-0.596 361.971,-0.912 363.820,-1.018 371.533,-1.018 373.020,-0.949 374.494,-0.745 375.944,-0.406 377.357,0.064 378.720,0.661 389.811,6.142 391.147,6.883 392.407,7.745 393.580,8.723 394.657,9.806 425.060,43.432 426.070,44.665 426.954,45.992 427.703,47.398 428.310,48.872 428.770,50.398 429.079,51.961 429.232,53.548 429.231,53.872 559.830,167.111 561.004,168.236 562.058,169.473 562.984,170.809 563.771,172.231 564.412,173.725 564.901,175.275 565.231,176.867 565.401,178.484 580.184,449.457 580.193,451.039 580.048,452.615 579.750,454.169 579.302,455.687 578.708,457.154 577.974,458.556 577.107,459.880 576.115,461.113 575.008,462.244 573.795,463.261 572.490,464.155 571.103,464.918 569.649,465.542 568.141,466.022 566.593,466.352 565.020,466.530 401.401,476.983 400.367,477.016 389.060,477.016 387.489,476.940 385.933,476.712 384.407,476.335 368.130,471.461 366.640,470.935 365.209,470.266 363.849,469.461 362.574,468.528 352.194,460.123 351.252,459.298 13.077,139.259 12.017,138.157 11.065,136.959 10.231,135.678 9.520,134.323 4.970,124.547 4.313,122.908 3.838,121.207 3.550,119.465 3.454,117.701 3.454,106.601 3.535,104.980 3.778,103.375 4.180,101.803 4.737,100.279 5.443,98.818 6.292,97.435 13.125,87.458 14.152,86.115 15.313,84.886 16.595,83.784 17.985,82.822 19.468,82.010 31.376,76.272Z","M33.643,80.977 34.762,80.512 35.926,80.173 361.328,4.491 362.566,4.276 363.820,4.205 371.533,4.205 372.541,4.251 373.541,4.389 374.524,4.619 375.482,4.938 376.406,5.343 387.497,10.824 388.403,11.326 389.257,11.911 390.053,12.574 390.783,13.308 421.187,46.934 421.871,47.771 422.471,48.670 422.979,49.624 423.391,50.623 423.703,51.658 423.911,52.718 424.015,53.794 424.013,54.874 423.905,55.950 423.868,56.133 556.409,171.056 557.205,171.819 557.920,172.658 558.548,173.564 559.082,174.528 559.516,175.541 559.847,176.593 560.072,177.672 560.187,178.768 574.970,449.741 574.976,450.814 574.877,451.883 574.675,452.937 574.371,453.966 573.969,454.961 573.471,455.911 572.883,456.809 572.210,457.645 571.460,458.412 570.637,459.102 569.752,459.708 568.812,460.225 567.826,460.648 566.803,460.974 565.754,461.197 564.687,461.318 401.068,471.771 400.367,471.794 389.060,471.794 387.995,471.742 386.940,471.588 385.905,471.332 369.628,466.458 368.618,466.102 367.647,465.648 366.725,465.102 365.861,464.470 355.480,456.064 354.841,455.505 16.666,135.466 15.947,134.719 15.302,133.907 14.736,133.038 14.255,132.119 9.704,122.343 9.259,121.232 8.936,120.078 8.742,118.897 8.676,117.701 8.676,106.601 8.732,105.502 8.896,104.414 9.169,103.348 9.546,102.314 10.025,101.323 10.601,100.385 17.434,90.409 18.130,89.498 18.917,88.665 19.787,87.918 20.729,87.265 21.735,86.714 33.643,80.977Z","M35.765,85.381 36.387,85.123 37.033,84.935 362.436,9.252 363.123,9.133 363.820,9.093 371.533,9.093 372.093,9.119 372.649,9.196 373.195,9.324 373.727,9.501 374.240,9.726 385.331,15.207 385.834,15.486 386.309,15.811 386.751,16.179 387.157,16.587 417.560,50.213 417.941,50.678 418.274,51.178 418.556,51.707 418.785,52.262 418.958,52.837 419.074,53.426 419.132,54.024 419.131,54.624 419.071,55.222 418.952,55.810 418.776,56.384 418.545,56.939 418.261,57.467 418.195,57.565 418.692,58.116 553.206,174.750 553.648,175.174 554.046,175.640 554.395,176.143 554.691,176.679 554.933,177.242 555.117,177.826 555.241,178.425 555.305,179.034 570.088,450.008 570.091,450.604 570.037,451.197 569.924,451.783 569.756,452.355 569.532,452.907 569.255,453.435 568.929,453.934 568.555,454.399 568.138,454.825 567.681,455.208 567.189,455.545 566.667,455.832 566.119,456.067 565.551,456.248 564.968,456.372 564.376,456.439 400.757,466.893 400.367,466.905 389.060,466.905 388.468,466.876 387.882,466.790 387.307,466.648 371.030,461.775 370.469,461.577 369.930,461.325 369.417,461.022 368.937,460.670 358.556,452.265 358.202,451.954 20.027,131.915 19.627,131.500 19.269,131.049 18.954,130.566 18.687,130.056 14.136,120.280 13.889,119.663 13.710,119.022 13.602,118.365 13.565,117.701 13.565,106.601 13.596,105.990 13.687,105.386 13.839,104.794 14.049,104.219 14.315,103.669 14.634,103.148 21.467,93.171 21.854,92.665 22.291,92.202 22.774,91.787 23.298,91.425 23.857,91.119 35.765,85.381Z","M37.742,89.485 37.901,89.420 38.065,89.372 363.468,13.689 363.643,13.659 363.820,13.649 371.533,13.649 371.675,13.656 371.817,13.675 371.956,13.708 372.091,13.753 372.222,13.810 383.313,19.291 383.441,19.362 383.562,19.445 383.674,19.538 383.778,19.642 414.181,53.269 414.278,53.387 414.363,53.514 414.435,53.649 414.493,53.790 414.537,53.937 414.567,54.086 414.581,54.239 414.581,54.391 414.566,54.543 414.536,54.693 414.491,54.839 414.432,54.980 414.360,55.115 414.274,55.242 414.177,55.360 414.069,55.468 411.919,57.405 415.495,61.374 550.222,178.192 550.335,178.300 550.436,178.419 550.525,178.547 550.600,178.683 550.661,178.826 550.708,178.975 550.740,179.128 550.756,179.283 565.539,450.256 565.540,450.407 565.526,450.559 565.498,450.708 565.455,450.853 565.398,450.994 565.327,451.128 565.244,451.255 565.149,451.373 565.043,451.482 564.927,451.579 564.801,451.665 564.668,451.738 564.529,451.798 564.384,451.844 564.236,451.876 564.085,451.893 400.466,462.346 400.367,462.349 389.060,462.349 388.909,462.342 388.760,462.320 388.614,462.284 372.337,457.411 372.194,457.360 372.056,457.296 371.926,457.219 371.804,457.130 361.423,448.724 361.333,448.645 23.158,128.607 23.056,128.501 22.965,128.386 22.885,128.263 22.817,128.133 18.266,118.358 18.203,118.200 18.158,118.037 18.130,117.870 18.121,117.701 18.121,106.601 18.129,106.446 18.152,106.292 18.191,106.141 18.244,105.995 18.312,105.855 18.393,105.722 25.226,95.745 25.324,95.616 25.436,95.499 25.559,95.393 25.692,95.301 25.834,95.223 37.742,89.485Z","M37.752,89.505 37.908,89.441 38.070,89.393 363.473,13.711 363.645,13.681 363.820,13.671 371.533,13.671 371.673,13.678 371.813,13.697 371.950,13.729 372.083,13.773 372.212,13.830 383.303,19.311 383.429,19.381 383.548,19.462 383.659,19.555 383.761,19.657 414.165,53.284 414.260,53.400 414.344,53.525 414.415,53.658 414.472,53.798 414.516,53.942 414.545,54.090 414.559,54.240 414.559,54.390 414.544,54.540 414.514,54.688 414.470,54.832 414.412,54.971 414.341,55.104 414.257,55.229 414.161,55.345 414.054,55.451 411.887,57.403 415.479,61.390 550.208,178.209 550.318,178.315 550.418,178.432 550.506,178.558 550.580,178.693 550.641,178.834 550.687,178.981 550.718,179.131 550.734,179.284 565.517,450.257 565.518,450.406 565.504,450.555 565.476,450.702 565.434,450.846 565.378,450.984 565.308,451.117 565.226,451.242 565.132,451.359 565.028,451.466 564.913,451.562 564.790,451.646 564.659,451.718 564.521,451.777 564.379,451.823 564.232,451.854 564.084,451.871 400.465,462.324 400.367,462.327 389.060,462.327 388.911,462.320 388.764,462.298 388.620,462.263 372.343,457.390 372.202,457.340 372.067,457.277 371.938,457.201 371.818,457.112 361.437,448.707 361.348,448.629 23.173,128.590 23.073,128.486 22.983,128.373 22.904,128.252 22.837,128.124 18.286,118.348 18.224,118.193 18.179,118.032 18.152,117.868 18.143,117.701 18.143,106.601 18.151,106.448 18.174,106.296 18.212,106.147 18.264,106.003 18.331,105.865 18.411,105.735 25.244,95.758 25.341,95.631 25.451,95.515 25.572,95.411 25.703,95.320 25.844,95.243 37.752,89.505Z"],nodes:[{origin:[404.4,193.822],label:[424.844,172.489],xyz:[173.98,120.71],board:[812.53,396.69]},{origin:[335.778,85.444],label:[364.667,67.667],xyz:[143.1,169.48],board:[706.39,211.78]},{origin:[250.444,91.667],label:[265.111,78.778],xyz:[104.7,166.68],board:[530.8,231.38]},{origin:[344.667,257.222],label:[324.667,246.111],xyz:[147.1,92.18],board:[635.84,526.57]},{origin:[455.778,289.444],label:[473.556,276.111],xyz:[197.1,77.68],board:[898.44,579.49]},{origin:[488.489,344.778],label:[504.933,329.889],xyz:[211.82,52.78],board:[953.78,674.36]},{origin:[342.778,171.489],label:[355.667,186.156],xyz:[146.25,130.76],board:[690.52,420.8]},{origin:[338.667,211.667],label:[321.778,202.778],xyz:[144.4,112.68],board:[630.75,450.13]},{origin:[366.889,233.444],label:[371.667,216.222],xyz:[157.1,102.88],board:[718.74,473.84]},{origin:[406.889,261.267],label:[397.111,247.267],xyz:[175.1,90.36],board:[763.61,528.61]},{origin:[466.222,204.111],label:[451.244,215.222],xyz:[201.8,116.08],board:[859.09,472.08]},{origin:[355.333,396.556],label:[375.778,387.444],xyz:[151.9,29.48],board:[725.99,775.9]}]};function Bc(i="plan"){let[e,t,n,s,r]=So.paths;return`<svg class="site-plan" viewBox="0 -4 583 484" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs><clipPath id="${i}clip"><path d="${s}"/></clipPath></defs>
 <path d="${e}" fill="#eae8e2" stroke="#191915" stroke-width="1.25"/>
 <path d="${t}" stroke="#c6c4be" stroke-width=".6" stroke-dasharray="3 2" fill="none"/>
 <path d="${n}" fill="#fffcf7"/>
 <image href="${ic("plan")}" x="-6.4444" y="-10.1111" width="595.5556" height="497.7778" preserveAspectRatio="none" clip-path="url(#${i}clip)"/>
 <path d="${r}" stroke="#6a6660" stroke-width=".42" fill="none"/>
 </svg>`}var wc=(i,e)=>[((i+10.9)/.45-6.4444)*100/583,((212.476-e)/.45-10.1111+4)*100/484];var Uw={1:[[1300,818,"origin",2],[248,491,"origin",0],[1422,109,"origin",1],...[161,416,673,907,1148,1383].map((i,e)=>[i,1090,"analysis",e]),[420,1310,"tower",0],...[706,940,1171,1413].map((i,e)=>[i,1670,"tower",e+1]),[574,1986,"sections",1],[1117,1986,"sections",0]],2:[[489,54,"roof",0],[419,357,"roof",1],[135,117,"roof",2],[1227,231,"market",0],[851,634,"market",1],[1191,419,"market",2],...[151,465,890,1208,1417].map((i,e)=>[i,1137,"street",e]),...[1382,1074,786,480,181].map((i,e)=>[i,1590,"shore",e]),[342,2017,"lighting",0],[950,1887,"lighting",1],[1390,1991,"lighting",2]]},td=(i,e)=>"paper/"+Gu[i].book+"/"+i+(e!=null?"/"+e:"");var _r=["01","02","03","04","05","06","07","08","09","10","11","12","t01","v01","p01","v04","a","b","c","bridge","west"],xc=i=>({hall:"01",landing:"01",pa:"t01",pb:"bridge",pc:"bridge"})[i]||i,li=(i,e,t,n="")=>`<button data-op="${i}" class="${n}" title="${t}" aria-label="${t}">${St(e)}<span>${t}</span></button>`,ci=(i,e,t,n="")=>`<button data-op="${i}" class="ib ${n}" title="${t}" aria-label="${t}">${St(e)}</button>`,_c=(i,e)=>`<button data-${i}="${e}" class="dropRow"><small>${+e?e:{bridge:"↗",west:"W"}[e]||e.toUpperCase()}</small><span>${Sn(e)}</span>${St("right")}</button>`,_s=i=>`<div class="panelTitle"><b>${i}</b>${ci("dismiss","close","关闭面板")}</div>`,iA=["流畅","标准","精细"];function id(){return`<canvas id="stage3d" tabindex="0" aria-label="天空渡口实时三维场景"></canvas>
 <div id="marks"></div>
 <div class="worldBar"><div class="viewTitle">${li("exit","back","返回展板","exitBtn")}<i></i><div class="worldName"><strong></strong><small></small></div></div>
 <div class="actions">
 ${li("nodes","point","空间节点")}${li("lines","route","导览")}${li("light","night","夜景")}${ci("options","tune","画质与显示")}${ci("help","help","操作帮助")}
 </div></div>
 <div class="worldFooter">
 <div class="miniWrap"><button class="mini" data-op="bigmap" title="展开总平面" aria-label="展开总平面">${Bc("mini")}<span class="bearing"></span><b>N</b>${St("out")}</button>
 <button data-op="read" class="readNode">${St("board")}<span>设计说明</span>${St("out")}</button></div>
 <div class="modes">${li("walk","walk","步行")}${li("orbit","orbit","环视")}${li("fly","fly","航拍")}</div>
 <div class="utilities">${ci("spin","rotate","旋转总览")}${ci("pin","point","节点标记")}${ci("clear","fit","隐藏界面")}</div>
 </div>
 <div class="restore">${ci("clear","fit","显示界面")}</div>
 <div class="how"></div><div class="joystick" aria-label="拖动行走"><i></i></div>
 <div class="climb" hidden>
 <button class="pause" data-op="pause" title="暂停或继续"></button>
 <div><div class="climbtitle"></div><input aria-label="导览进度" type="range" min="0" max="1000" value="0"></div>
 <button data-op="speed" class="speed">1×</button>${ci("cancel","close","退出导览")}</div>
 <aside class="panel" hidden></aside>
 <div class="liveStats" hidden></div>
 <div class="loading"><div class="loadName"><img src="./site/mark.svg" alt="">SKYPORT</div><strong>正在打开三维场景</strong><div class="loadMeter"><i></i></div><output>0%</output>${li("exit","back","返回展板")}</div>`}function sA(i){let[e,t]=uc(i),n=wo.findIndex(o=>o[2]===i),[s,r]=dc[+i-1]||{bridge:["d-02","三条空中连桥从湖心塔连接到不同高度的屋面，途中可以走上露台或在花园里停留。"],west:["d-12","阶梯将西侧露台分成不同标高，穿过廊架，可以继续走向屋顶花园。"],all:["d-01","从厂房间的长巷穿过湖面，沿三条空中连桥进入三座屋顶花园。"]}[i]||[i,(e==="tower"?_o[t-1]:xo[t])?.[3]],a=i==="01"?1:n;return _s(Sn(i))+`<div class="spotStory">
 ${sc(s,Sn(i))}
 <p>${r}</p>
 <button data-stop="${i}" class="solid dark">${St("walk")}${i==="all"?"返回总览":"在此步行"}</button>
 ${mr(e+"/"+t,"设计说明"+St("out"),"dropRow","layers")}
 ${mr(td(e,t),"原展板定位"+St("out"),"dropRow","board")}
 ${a>=0?mr("pairs/"+a,"日夜渲染对照"+St("out"),"dropRow","stack"):""}
 </div>`}function sd(){return _s("空间节点")+`<div class="panelScroll">
 <h3>湖心塔</h3>${["01","t01","v01","p01","v04"].map(i=>_c("stop",i)).join("")}
 <h3>屋顶与步道</h3>${_r.slice(16).map(i=>_c("stop",i)).join("")}
 <h3>地面与湖岸</h3>${_r.slice(1,12).map(i=>_c("stop",i)).join("")}</div>`}function rd(){return _s("步行导览")+`<div class="panelScroll">
 <p>选择起点自动行走。可拖动进度，或用方向键接手。</p>
 ${vo.map(({title:i,length:e},t)=>`${[0,2,6,9].includes(t)?"<h3>"+{0:"塔内",2:"街区",6:"屋顶",9:"东岸"}[t]+"</h3>":""}
 <div class="routeRow"><button data-line="${t}" class="dropRow">${St("play")}<span>${i}</span><small>${Math.round(e)} m</small></button>
 <button data-rev="${t}" aria-label="反向走 · ${i}" class="ib" title="反向走">${St("back")}</button></div>`).join("")}</div>`}function ad(){return _s("总平面")+`<div class="locator">${Bc("loc")}
 ${So.nodes.map((i,e)=>{let[t,n]=wc(...i.xyz);return`<button data-stop="${Bo(e+1)}" style="left:${t}%;top:${n}%" title="${Ao[e]}">${Bo(e+1)}</button>`}).join("")}
 <span class="bearing"></span></div><p>选择编号前往对应空间。</p>`}function od(i){return _s("画质与显示")+`<div class="panelScroll"><h3>实时画质</h3>
 <div class="qualityRow">${iA.map((e,t)=>`<button class="${i.q===t?"active":""}" data-quality="${t}">${e}</button>`).join("")}</div>
 <p>${["较低分辨率、简化阴影与静态环境反射。","按距离载入细部，水面使用间歇更新的倒影。","提高材质、环境贴图和阴影分辨率，延长细节显示距离。"][i.q]}</p>
 ${[["pins","空间标记"],["town","周边示意建筑"],["meter","帧率与绘制统计"],["map","小地图"]].map(([e,t])=>`<button class="dropRow" data-option="${e}"><span>${t}</span><em>${i[e]?"开启":"关闭"}</em></button>`).join("")}
 <p>周边建筑为场景衬景。模型内的店面陈设按橱窗尺度制作。</p></div>`}var ld=()=>_s("操作帮助")+`<div class="panelScroll">
 <h3>步行</h3><p>按住鼠标拖动视线。W A S D 移动，Shift 加快，方向键转头。触屏拖动左侧摇杆行走，右侧看向四周。</p>
 <h3>环视与航拍</h3><p>环视时左键旋转，右键平移，滚轮缩放。航拍时拖动视线，W A S D 移动，Q、E 或滚轮升降。</p>
 <h3>与展板联动</h3><p>点选场景编号或“设计说明”，可回到相应专题和展板原图。设计图标高与当前步行高度分开显示。</p>
 <h3>自动导览</h3><p>导览列表内的箭头可反向行走。按 Esc 关闭面板或退出导览，再按返回展板。</p>
 </div>`,cd=sA,nd=([i,e,t])=>new O(i,t,-e),rA=[[173.9,120.2,28],[143.1,169.48,4.45],[104.7,166.68,1.8],[147.1,92.18,2.1],[197.1,77.68,5],[211.8,52.78,2.6],[146.2,130.7,2.2],[144.4,112.7,2.2],[157.1,102.9,2.3],[175.1,90.3,3.2],[201.8,116.1,2.8],[151.9,29.48,3]];function hd(i){let{container:e,camera:t,state:n}=i,s=et("#marks",e),r=new O,a=_r.map((c,h)=>{let u=h<12?nd(rA[h]):nd(hn.stops[c].p).add(new O(0,1.42,0)),d=document.createElement("button"),g=c==="bridge"?"↗":c==="west"?"W":c.toUpperCase();return d.innerHTML=`<b>${g}</b><span>${Sn(c)}</span>`,d.dataset.story=c,d.className="tag3d",d.title=Sn(c),d.hidden=!0,d.setAttribute("aria-label",Sn(c)+" · 阅读设计"),s.append(d),{k:c,i:h,p:u,el:d,ok:!1,last:0,d:0}}),o=0;function l(c,h=!1){let u=e.clientWidth,d=e.clientHeight,g=t.position;for(let b of gr(".bearing",e)){let[M,_]=wc(g.x,-g.z);b.style.left=M+"%",b.style.top=_+"%",b.style.transform=`translate(-50%,-50%) rotate(${-t.rotation.y}rad)`,b.hidden=M<0||M>100||_<0||_>100}if(s.hidden)return;let m=n.mode==="orbit"||n.mode==="fly",B=[],p=[];for(let b of a){let{k:M,i:_,el:P}=b;if(b.el.hidden=!0,m&&_>=12&&_<16||!m&&_>=12&&_<16&&Math.abs(g.y-b.p.y)>4.6||!m&&_<12&&_!==0&&g.y>13)continue;let E=g.distanceTo(b.p);E<2.9||!m&&E>67||(r.copy(b.p).project(t),!(Math.abs(r.x)>.93||r.y>.81||r.y<-.71||r.z>=1||r.z<=-1)&&(b.x=(r.x+1)*.5*u,b.y=(1-r.y)*.5*d,b.d=E,!(u<=700&&(b.y<112||b.y>d-159))&&(b.y>d-231&&b.x<210||B.push(b))))}let f=B.sort((b,M)=>b.d-M.d);for(let b of f){if(p.length>=(m?u<650?6:10:4))break;if(p.some(_=>Math.abs(b.x-_.x)<48&&Math.abs(b.y-_.y)<37)||!m&&((h||c-b.last>800)&&c>=o&&(b.ok=i.world.visible(g,b.p),b.last=c,o=c+135),!b.ok))continue;let M=b.el;M.style.transform="translate("+Math.round(b.x)+"px,"+Math.round(b.y)+"px) translate(-50%,-50%)",M.hidden=!1,p.push(b)}}return{run:l}}var Ro=matchMedia("(max-width:700px), (pointer:coarse)").matches,ht={q:Ro?0:1,pins:!0,town:!0,meter:!1,map:!0},je=null,gt=null,vc=null,Di=!1,bc=null,Do=0,Ye=null,Mc=null,Eo=null,xs=!1,hi="",Co=0,xr=1,Po=0;var yc=0,Io=0,ud=0,No=0,dd=null,aA="",fd=!1,md=!1;function oA(i){let e=et(".loadMeter i",Ye);e&&(e.style.width=(i*100).toFixed(2)+"%",et(".loading output",Ye).textContent=Math.floor(i*100)+"%")}function vs(){let i=et(".panel",Ye);return i.hidden?Ye.classList.contains("clean")?(Ye.classList.remove("clean"),!0):!1:(i.hidden=!0,hi="",i.replaceChildren(),!0)}function To(i){let e=et(".panel",Ye);if(!e.hidden&&hi===i){vs();return}hi=i;let t=i.split(":");e.hidden=!1,e.dataset.kind=t[0],e.innerHTML={options:()=>od(ht),nodes:sd,lines:rd,help:ld,bigmap:ad,read:()=>cd(t[1]||Ad())}[t[0]](),e.scrollTop=0,i==="bigmap"&&bc.run(performance.now())}function Ad(){let{id:i,mode:e}=je.state;if(e==="orbit")return"all";if(e!=="walk"||gt.guide)return xc(i);let t=je.camera.position,n=xc(i),s=1/0;for(let r of _r){let[a,o,l]=hn.stops[r].p,c=Math.abs(gt.foot-l);if(c>3.3)continue;let h=Math.hypot(a-t.x,o+t.z,c*3);h<s&&h<19&&(n=r,s=h)}return Math.hypot(t.x-173.936,t.z+120.18)<10&&s>6&&(n="01"),n}function Bd(){if(!Di||!gt)return;let i=je.state,e=Ad(),t=gt.guide,n=t?t.route.title:i.shot?wo.find(l=>l[0]===i.shot)?.[1]||Sn(e):Sn(e),s=i.mode==="walk"?gt.foot:je.camera.position.y,r=(t?"步行导览":{walk:"步行",orbit:"环视",fly:"自由航拍",photo:"实时机位"}[i.mode])+"　 /　"+(s>=0?"+":"")+s.toFixed(2)+" m",a=et(".worldName strong",Ye),o=et(".worldName small",Ye);a.textContent!==n&&(a.textContent=n),o.textContent!==r&&(o.textContent=r),aA=e}function pd(i){clearTimeout(dd);let e=et(".how",Ye);e.textContent=i,e.hidden=!i,i&&(dd=setTimeout(()=>e.hidden=!0,4800))}function Lo(){if(!gt)return;let i=je.state,e=gt.guide;for(let s of gr(".modes button",Ye))s.classList.toggle("on",s.dataset.op===i.mode);let t=et("[data-op=light]",Ye);t.innerHTML=St(ht.night?"sun":"night")+"<span>"+(ht.night?"日景":"夜景")+"</span>",t.title=ht.night?"切到日景":"切到夜景",t.setAttribute("aria-label",t.title);let n=et(".climb",Ye);n.hidden=!e,Ye.classList.toggle("following",!!e),e&&(et(".climbtitle",n).textContent=e.route.title+"　·　"+(e.rev?"反向 ":"")+Math.round(e.route.length)+" m",et(".pause",n).innerHTML=St(e.paused?"play":"pause"),et(".speed",n).innerText=xr+"×"),et("[data-op=spin]",Ye).classList.toggle("on",gt.spinOn),et("[data-op=pin]",Ye).classList.toggle("on",ht.pins),et("#marks",Ye).hidden=!ht.pins||i.mode==="photo"||!!e,et(".liveStats",Ye).hidden=!ht.meter,et(".mini",Ye).hidden=!ht.map,Ye.classList.toggle("evening",!!ht.night),Bd(),pd(e?"":{walk:Ro?"左侧摇杆行走　·　拖动画面转向":"W A S D 行走　·　拖动看向四周　·　Shift 加速",fly:Ro?"拖动转向，摇杆平移":"W A S D 平移　·　滚轮升降",orbit:Ro?"单指旋转　·　双指缩放":"拖动旋转　·　滚轮缩放　·　右键平移",photo:"实时三维机位　·　拖动转向　·　选择步行落地"}[i.mode]),Io=0,je.invalidate("sync")}function lA(i){et(".climb input",Ye).value=String(Math.round(i*1e3))}function wd(i){if(!Di||(Do=requestAnimationFrame(wd),document.hidden||xs))return;let e=Math.min(.06,Math.max(0,(i-yc)*.001));yc=i;let t=gt.move(e),n=i-ud,s=je.state.mode!=="photo"&&je.camera.position.y<57,r=n>=(ht.q===0?50:33)&&je.lights.needsAnimation(je.camera);if((je.dirty||t||fd||r||s&&n>=(ht.q===0?145:88))&&(je.draw(i),ud=i,No++,fd=!1),(i-Io>125||t&&i-Io>42)&&(Bd(),(!et("#marks",Ye).hidden||ht.map||hi==="bigmap")&&bc.run(i),Io=i),i-Po>1e3){if(ht.meter){let a=je.report(),o=Math.round(No*1e3/(i-Po));et(".liveStats",Ye).textContent=o+" FPS　"+a.draws+" 次绘制　"+(a.tri/1e4).toFixed(1)+" 万三角形　"+(a.lod.bytes/1048576).toFixed(0)+" MiB 几何"}Po=i,No=0}}async function gd(i){if(!xs){xs=!0,Ye.classList.add("working");try{await i(),Lo(),je.draw(performance.now(),!0)}catch(e){console.error(e),Bs(e.message)}finally{Ye.classList.remove("working"),xs=!1}}}function cA(){let i=[1,1.5,2,3,.65];Ye.onclick=async e=>{let t=e.target.closest("button");if(!t||t.dataset.go)return;let{op:n,stop:s,line:r,rev:a,quality:o,story:l,option:c}=t.dataset;if(n==="exit"){Mc.back();return}if(!(!Di||!gt||xs)){if(l){To("read:"+l);return}if(n==="dismiss"){vs();return}if(n==="clear"){hi&&vs(),Ye.classList.toggle("clean");return}if(["options","help","nodes","lines","bigmap","read"].includes(n)){To(n);return}if(n==="light"){await gd(async()=>{await je.setNight(!ht.night),ht.night=je.lights.night});return}if(o!=null){if(ht.q===+o)return;await gd(async()=>{await je.setQuality(+o),ht.q=+o}),hi==="options"&&(hi="",To("options"));return}if(c){ht[c]=!ht[c],c==="town"&&je.world.setting(ht.town),Lo(),hi="",To("options");return}if(vs(),s){gt.jump(s);return}if(n==="pin"){ht.pins=!ht.pins,Lo();return}if(["walk","orbit","fly"].includes(n)){gt.mode(n);return}if(n==="spin"){gt.spin();return}if(r!=null||a!=null){gt.launch(Number(r??a),a!=null);return}if(n==="pause"){gt.pause();return}if(n==="cancel"){gt.cancelGuide();return}n==="speed"&&(xr=i[(i.indexOf(xr)+1)%i.length],gt.speed(xr),et(".speed",Ye).innerText=xr+"×")}},et(".climb input",Ye).oninput=e=>gt?.seek(+e.target.value/1e3)}async function hA(i){Ye=i.container,Ye.innerHTML=id(),cA(),je=Wu(Ye,ht.q,i.night,oA),ht.night=i.night;let e=Xu();await je.init(i),vc=await e,gt=ed(je,vc,{dismiss:vs,change:Lo,progress:lA,exit:()=>Mc.back()}),bc=hd(je),Ye.querySelector("canvas").addEventListener("webglcontextlost",t=>{t.preventDefault(),Bs("图形设备已重置，请刷新页面重新进入。")}),window.addEventListener("resize",()=>{Di&&je.resize()}),md=!0}async function uA(i){Mc=i;let e=++Co;Eo||(Eo=hA(i));try{await Eo}catch(t){throw Eo=null,t}e===Co&&(je.lights.night!==i.night&&await je.setNight(i.night),e===Co&&(ht.night=je.lights.night,Ye.classList.remove("clean"),Di=!0,je.resize(),je.world.pause(!1),gt.enabled(!0),gt.jump(i.id,i.shot),je.draw(performance.now(),!0),et(".loading",Ye).hidden=!0,Ye.dataset.ready="true",cancelAnimationFrame(Do),Po=yc=performance.now(),No=0,Do=requestAnimationFrame(wd)))}function dA(){Co++,Di=!1,cancelAnimationFrame(Do),md&&(vs(),gt.enabled(!1),je.world.pause(!0),Ye.dataset.ready="false")}window.skyVisit={open:uA,close:dA,report:()=>je?.report(),get rt(){return je},get control(){return gt},get nav(){return vc},get ready(){return Di&&!xs}};})();
