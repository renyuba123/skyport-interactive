(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qc=0,hl=1,Zc=2;var er=1,Yc=2,vn=3,un=0,Ue=1,Je=2,Ln=0,gi=1,ul=2,dl=3,fl=4,Kc=5,Zn=100,Jc=101,jc=102,$c=103,th=104,eh=200,nh=201,ih=202,sh=203,kr=204,Hr=205,rh=206,ah=207,oh=208,lh=209,ch=210,hh=211,uh=212,dh=213,fh=214,ca=0,ha=1,ua=2,mi=3,da=4,fa=5,pa=6,ga=7,pl=0,ph=1,gh=2,Un=0,mh=1,Ah=2,Bh=3,_h=4,wh=5,ma=6,xh=7;var gl=300,vi=301,yi=302,ss=303,Aa=304,nr=306,Ai=1e3,qn=1001,Wr=1002,Qe=1003,vh=1004;var ir=1005;var be=1006,Ba=1007;var He=1008;var je=1009,ml=1010,Al=1011,rs=1012,_a=1013,ei=1014,fn=1015,ni=1016,wa=1017,xa=1018,as=1020,Bl=35902,_l=35899,wl=1021,xl=1022,Ie=1023,Yi=1026,os=1027,ls=1028,va=1029,sr=1030,ya=1031;var ba=1033,rr=33776,ar=33777,or=33778,lr=33779,Ma=35840,Sa=35841,Ea=35842,Ta=35843,Ra=36196,Ca=37492,Pa=37496,Ia=37808,Na=37809,Da=37810,La=37811,Ua=37812,Fa=37813,Oa=37814,Qa=37815,za=37816,Va=37817,ka=37818,Ha=37819,Wa=37820,Ga=37821,Xa=36492,qa=36494,Za=36495,Ya=36283,Ka=36284,Ja=36285,ja=36286;var Ps=2300,Gr=2301,Vr=2302,el=2400,nl=2401,il=2402;var yh=3200,bh=3201;var vl=0,Mh=1,$e="",Re="srgb",Dn="srgb-linear",Is="linear",ne="srgb";var pi=7680;var sl=519,Sh=512,Eh=513,Th=514,yl=515,Rh=516,Ch=517,Ph=518,Ih=519,rl=35044,bl=35048;var Ml="300 es",hn=2e3,Ns=2001;var _n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,Rs=Math.PI/180,Ki=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Sl(i,t){return(i%t+t)%t}function od(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ld(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function cd(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function hd(i,t=1){return t-Math.abs(Sl(i,t*2)-t)}function ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pd(i,t){return i+Math.random()*(t-i)}function gd(i){return i*(.5-Math.random())}function md(i){i!==void 0&&(yc=i);let t=yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ad(i){return i*Rs}function Bd(i){return i*Ki}function _d(i){return(i&i-1)===0&&i!==0}function wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hs={DEG2RAD:Rs,RAD2DEG:Ki,generateUUID:cs,clamp:Wt,euclideanModulo:Sl,mapLinear:od,inverseLerp:ld,lerp:Cs,damp:cd,pingpong:hd,smoothstep:ud,smootherstep:dd,randInt:fd,randFloat:pd,randFloatSpread:gd,seededRandom:md,degToRad:Ad,radToDeg:Bd,isPowerOfTwo:_d,ceilPowerOfTwo:wd,floorPowerOfTwo:xd,setQuaternionFromProperEuler:vd,normalize:Le,denormalize:qi},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],w=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=w;return}if(u!==w||l!==d||c!==p||h!==m){let g=1-o,f=l*d+c*p+h*m+u*w,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let C=Math.sqrt(M),R=Math.atan2(C,f*b);g=Math.sin(g*R)/C,o=Math.sin(o*R)/C}let v=o*b;if(l=l*g+d*v,c=c*g+p*v,h=h*g+m*v,u=u*g+w*v,g===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},No=new F,bc=new ze,kt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],w=s[0],g=s[3],f=s[6],b=s[1],M=s[4],v=s[7],C=s[2],R=s[5],P=s[8];return r[0]=a*w+o*b+l*C,r[3]=a*g+o*M+l*R,r[6]=a*f+o*v+l*P,r[1]=c*w+h*b+u*C,r[4]=c*g+h*M+u*R,r[7]=c*f+h*v+u*P,r[2]=d*w+p*b+m*C,r[5]=d*g+p*M+m*R,r[8]=d*f+p*v+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return t[0]=u*w,t[1]=(s*c-h*n)*w,t[2]=(o*n-s*a)*w,t[3]=d*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=p*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Do.makeScale(t,e)),this}rotate(t){return this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Do=new kt;function El(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nh(){let i=Ds("canvas");return i.style.display="block",i}var Mc={};function Ji(i){i in Mc||(Mc[i]=!0,console.warn(i))}function Dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$e?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:Sc,fromXYZ:Ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Sc,fromXYZ:Ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var Kt=yd();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,Xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Di===void 0&&(Di=Ds("canvas")),Di.width=t.width,Di.height=t.height;let s=Di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Md=0,Uo=new F,Ce=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=be,a=He,o=Ie,l=je,c=i.DEFAULT_ANISOTROPY,h=$e){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=cs(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=gl;Ce.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],w=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-w)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+w)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(p+1)/2,C=(f+1)/2,R=(h+d)/4,P=(u+w)/4,U=(m+g)/4;return M>v&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=P/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=U/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=U/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-w)*(u-w)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-w)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ji(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zr=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),yr.subVectors(this.max,ys),Li.subVectors(t.a,ys),Ui.subVectors(t.b,ys),Fi.subVectors(t.c,ys),zn.subVectors(Ui,Li),Vn.subVectors(Fi,Ui),hi.subVectors(Li,Fi);let e=[0,-zn.z,zn.y,0,-Vn.z,Vn.y,0,-hi.z,hi.y,zn.z,0,-zn.x,Vn.z,0,-Vn.x,hi.z,0,-hi.x,-zn.y,zn.x,0,-Vn.y,Vn.x,0,-hi.y,hi.x,0];return!Fo(e,Li,Ui,Fi,yr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,Li,Ui,Fi,yr))?!1:(br.crossVectors(zn,Vn),e=[br.x,br.y,br.z],Fo(e,Li,Ui,Fi,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new F,new F,new F,new F,new F,new F,new F,new F],on=new F,vr=new Ve,Li=new F,Ui=new F,Fi=new F,zn=new F,Vn=new F,hi=new F,ys=new F,yr=new F,br=new F,ui=new F;function Fo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sd=new Ve,bs=new F,Oo=new F,wn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Oo)),this.expandByPoint(bs.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},En=new F,Qo=new F,Mr=new F,kn=new F,zo=new F,Sr=new F,Vo=new F,Bi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mr),o=kn.dot(this.direction),l=-kn.dot(Mr),c=kn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let w=1/h;u*=w,d*=w,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qo).addScaledVector(Mr,d),p}intersectSphere(t,e){En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){zo.subVectors(e,t),Sr.subVectors(n,t),Vo.crossVectors(zo,Sr);let a=this.direction.dot(Vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);let l=o*this.direction.dot(Sr.crossVectors(kn,Sr));if(l<0)return null;let c=o*this.direction.dot(zo.cross(kn));if(c<0||l+c>a)return null;let h=-o*kn.dot(Vo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,m,w,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,m,w,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,m,w,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=w,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,w=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-w*c,e[9]=-o*l,e[2]=w-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,w=c*u;e[0]=d+w*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=w+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,w=c*u;e[0]=d-w*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=w-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,w=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+w,e[1]=l*u,e[5]=w*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,w=o*c;e[0]=l*h,e[4]=w-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-w*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,w=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+w,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=w*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Td)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Hn.crossVectors(n,qe),Hn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Hn.crossVectors(n,qe)),Hn.normalize(),Er.crossVectors(qe,Hn),s[0]=Hn.x,s[4]=Er.x,s[8]=qe.x,s[1]=Hn.y,s[5]=Er.y,s[9]=qe.y,s[2]=Hn.z,s[6]=Er.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],w=n[6],g=n[10],f=n[14],b=n[3],M=n[7],v=n[11],C=n[15],R=s[0],P=s[4],U=s[8],B=s[12],_=s[1],E=s[5],D=s[9],k=s[13],Q=s[2],T=s[6],I=s[10],W=s[14],N=s[3],X=s[7],J=s[11],ot=s[15];return r[0]=a*R+o*_+l*Q+c*N,r[4]=a*P+o*E+l*T+c*X,r[8]=a*U+o*D+l*I+c*J,r[12]=a*B+o*k+l*W+c*ot,r[1]=h*R+u*_+d*Q+p*N,r[5]=h*P+u*E+d*T+p*X,r[9]=h*U+u*D+d*I+p*J,r[13]=h*B+u*k+d*W+p*ot,r[2]=m*R+w*_+g*Q+f*N,r[6]=m*P+w*E+g*T+f*X,r[10]=m*U+w*D+g*I+f*J,r[14]=m*B+w*k+g*W+f*ot,r[3]=b*R+M*_+v*Q+C*N,r[7]=b*P+M*E+v*T+C*X,r[11]=b*U+M*D+v*I+C*J,r[15]=b*B+M*k+v*W+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],w=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+w*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],w=t[13],g=t[14],f=t[15],b=u*g*c-w*d*c+w*l*p-o*g*p-u*l*f+o*d*f,M=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,v=h*w*c-m*u*c+m*o*p-a*w*p-h*o*f+a*u*f,C=m*u*l-h*w*l-m*o*d+a*w*d+h*o*g-a*u*g,R=e*b+n*M+s*v+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=b*P,t[1]=(w*d*r-u*g*r-w*s*p+n*g*p+u*s*f-n*d*f)*P,t[2]=(o*g*r-w*l*r+w*s*c-n*g*c-o*s*f+n*l*f)*P,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*P,t[4]=M*P,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*P,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*f-e*l*f)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*P,t[8]=v*P,t[9]=(m*u*r-h*w*r-m*n*p+e*w*p+h*n*f-e*u*f)*P,t[10]=(a*w*r-m*o*r+m*n*c-e*w*c-a*n*f+e*o*f)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*P,t[12]=C*P,t[13]=(h*w*s-m*u*s+m*n*d-e*w*d-h*n*g+e*u*g)*P,t[14]=(m*o*s-a*w*s-m*n*l+e*w*l+a*n*g-e*o*g)*P,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,w=a*h,g=a*u,f=o*u,b=l*c,M=l*h,v=l*u,C=n.x,R=n.y,P=n.z;return s[0]=(1-(w+f))*C,s[1]=(p+v)*C,s[2]=(m-M)*C,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(d+f))*R,s[6]=(g+b)*R,s[7]=0,s[8]=(m+M)*P,s[9]=(g-b)*P,s[10]=(1-(d+w))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);let c=1/r,h=1/a,u=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,w;if(l)m=r/(a-r),w=a*r/(a-r);else if(o===hn)m=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Ns)m=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,w;if(l)m=1/(a-r),w=a/(a-r);else if(o===hn)m=-2/(a-r),w=-(a+r)/(a-r);else if(o===Ns)m=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new F,ln=new Yt,Ed=new F(0,0,0),Td=new F(1,1,1),Hn=new F,Er=new F,qe=new F,Tc=new Yt,Rc=new ze,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var $i=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rd=0,Cc=new F,Qi=new ze,Tn=new Yt,Tr=new F,Ms=new F,Cd=new F,Pd=new ze,Pc=new F(1,0,0),Ic=new F(0,1,0),Nc=new F(0,0,1),Dc={type:"added"},Id={type:"removed"},zi={type:"childadded",child:null},ko={type:"childremoved",child:null},Pe=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new dn,n=new ze,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new kt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Ms,Tr,this.up):Tn.lookAt(Tr,Ms,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new F(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new F,Rn=new F,Ho=new F,Cn=new F,Vi=new F,ki=new F,Lc=new F,Wo=new F,Go=new F,Xo=new F,qo=new oe,Zo=new oe,Yo=new oe,Xn=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Rn.subVectors(n,e),Ho.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Rn),l=cn.dot(Ho),c=Rn.dot(Rn),h=Rn.dot(Ho),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return qo.setScalar(0),Zo.setScalar(0),Yo.setScalar(0),qo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Rn.subVectors(t,e),cn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),cn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),ki.subVectors(r,n),Wo.subVectors(t,n);let l=Vi.dot(Wo),c=ki.dot(Wo);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,s);let h=Vi.dot(Go),u=ki.dot(Go);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vi,a);Xo.subVectors(t,r);let p=Vi.dot(Xo),m=ki.dot(Xo);if(m>=0&&p<=m)return e.copy(r);let w=p*c-l*m;if(w<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ki,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Lc.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Lc,o);let f=1/(g+w+d);return a=w*f,o=d*f,e.copy(n).addScaledVector(Vi,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Sl(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ko(a,r,t+1/3),this.g=Ko(a,r,t),this.b=Ko(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Kt.workingToColorSpace(Te.copy(this),t),Math.round(Wt(Te.r*255,0,255))*65536+Math.round(Wt(Te.g*255,0,255))*256+Math.round(Wt(Te.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Re){Kt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Rr);let n=Cs(Wn.h,Rr.h,e),s=Cs(Wn.s,Rr.s,e),r=Cs(Wn.l,Rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Ot;Ot.NAMES=Lh;var Nd=0,Yn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=gi,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=Hr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Hr&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Us=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pn=Dd();function Dd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ld(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Wt(i,-65504,65504),Pn.floatView[0]=i;let t=Pn.uint32View[0],e=t>>23&511;return Pn.baseTable[e]+((t&8388607)>>Pn.shiftTable[e])}function Ud(i){let t=i>>10;return Pn.uint32View[0]=Pn.mantissaTable[Pn.offsetTable[t]+(i&1023)]+Pn.exponentTable[t],Pn.floatView[0]}var _i=class{static toHalfFloat(t){return Ld(t)}static fromHalfFloat(t){return Ud(t)}},Ae=new F,Cr=new Dt,Fd=0,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var Fs=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bn=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Od=0,sn=new Yt,Jo=new Pe,Hi=new F,Ze=new Ve,Ss=new Ve,ve=new F,xn=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(El(t)?Os:Fs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Ze.min,Ss.min),Ze.expandByPoint(ve),ve.addVectors(Ze.max,Ss.max),Ze.expandByPoint(ve)):(Ze.expandByPoint(Ss.min),Ze.expandByPoint(Ss.max))}Ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ve.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),ve.add(Hi)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new F,l[U]=new F;let c=new F,h=new F,u=new F,d=new Dt,p=new Dt,m=new Dt,w=new F,g=new F;function f(U,B,_){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let E=1/(p.x*m.y-m.x*p.y);isFinite(E)&&(w.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(E),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(E),o[U].add(w),o[B].add(w),o[_].add(w),l[U].add(g),l[B].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,B=b.length;U<B;++U){let _=b[U],E=_.start,D=_.count;for(let k=E,Q=E+D;k<Q;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new F,v=new F,C=new F,R=new F;function P(U){C.fromBufferAttribute(s,U),R.copy(C);let B=o[U];M.copy(B),M.sub(C.multiplyScalar(C.dot(B))).normalize(),v.crossVectors(R,B);let E=v.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,E)}for(let U=0,B=b.length;U<B;++U){let _=b[U],E=_.start,D=_.count;for(let k=E,Q=E+D;k<Q;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),w=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let w=0,g=l.length;w<g;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new Yt,di=new Bi,Pr=new wn,Fc=new F,Ir=new F,Nr=new F,Dr=new F,jo=new F,Lr=new F,Oc=new F,Ur=new F,Me=class extends Pe{constructor(t=new xn,e=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(jo.fromBufferAttribute(u,t),a?Lr.addScaledVector(jo,h):Lr.addScaledVector(jo.sub(e),h))}e.add(Lr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(Pr.containsPoint(di.origin)===!1&&(di.intersectSphere(Pr,Fc)===null||di.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Uc.copy(r).invert(),di.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,w=d.length;m<w;m++){let g=d[m],f=a[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=b,C=M;v<C;v+=3){let R=o.getX(v),P=o.getX(v+1),U=o.getX(v+2);s=Fr(this,f,t,n,c,h,u,R,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let g=m,f=w;g<f;g+=3){let b=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=Fr(this,a,t,n,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,w=d.length;m<w;m++){let g=d[m],f=a[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=b,C=M;v<C;v+=3){let R=v,P=v+1,U=v+2;s=Fr(this,f,t,n,c,h,u,R,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let g=m,f=w;g<f;g+=3){let b=g,M=g+1,v=g+2;s=Fr(this,a,t,n,c,h,u,b,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let l;if(t.side===Ue?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===un,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ur);return c<e.near||c>e.far?null:{distance:c,point:Ur.clone(),object:i}}function Fr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ir),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Dr);let h=Qd(i,t,e,n,Ir,Nr,Dr,Oc);if(h){let u=new F;Xn.getBarycoord(Oc,Ir,Nr,Dr,u),s&&(h.uv=Xn.getInterpolatedAttribute(s,o,l,c,u,new Dt)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,l,c,u,new Dt)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Xn.getNormal(Ir,Nr,Dr,d.normal),h.face=d,h.barycoord=u}return h}var ts=class i extends xn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(u,2));function m(w,g,f,b,M,v,C,R,P,U,B){let _=v/P,E=C/U,D=v/2,k=C/2,Q=R/2,T=P+1,I=U+1,W=0,N=0,X=new F;for(let J=0;J<I;J++){let ot=J*E-k;for(let Rt=0;Rt<T;Rt++){let Lt=Rt*_-D;X[w]=Lt*b,X[g]=ot*M,X[f]=Q,c.push(X.x,X.y,X.z),X[w]=0,X[g]=0,X[f]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(Rt/P),u.push(1-J/U),W+=1}}for(let J=0;J<U;J++)for(let ot=0;ot<P;ot++){let Rt=d+ot+T*J,Lt=d+ot+T*(J+1),Zt=d+(ot+1)+T*(J+1),zt=d+(ot+1)+T*J;l.push(Rt,Lt,zt),l.push(Lt,Zt,zt),N+=6}o.addGroup(p,N,B),p+=N,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=bi(i[e]);for(let s in n)t[s]=n[s]}return t}function zd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var cr={clone:bi,merge:Ne},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qs=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new F,Qc=new Dt,zc=new Dt,ye=class extends Qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,zc),e.subVectors(zc,Qc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wi=-90,Gi=1,Yr=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Wi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new ye(Wi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new ye(Wi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new ye(Wi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new ye(Wi,Gi,t,e);l.layers=this.layers,this.add(l);let c=new ye(Wi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zs=class extends Ce{constructor(t=[],e=vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Ln});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===He&&(e.minFilter=be),new Yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},In=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),f=this._getHandJoint(c,w);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ke=class extends Ce{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xi=new Yt,Vc=new Yt,Or=[],kc=new Ve,Wd=new Yt,Es=new Me,Ts=new wn,Ws=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),kc.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(kc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),Ts.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),t.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Vc.multiplyMatrices(n,Xi),Es.matrixWorld=Vc,Es.raycast(t,Or);for(let a=0,o=Or.length;a<o;a++){let l=Or[a];l.instanceId=r,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ke(new Float32Array(s*this.count),s,this.count,ls,fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$o=new F,Gd=new F,Xd=new kt,Oe=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xd.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new wn,qd=new Dt(.5,.5),Qr=new F,Kn=class{constructor(t=new Oe,e=new Oe,n=new Oe,s=new Oe,r=new Oe,a=new Oe){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],w=r[9],g=r[10],f=r[11],b=r[12],M=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,f-m,C-b).normalize(),s[1].setComponents(c+a,p+h,f+m,C+b).normalize(),s[2].setComponents(c+o,p+u,f+w,C+M).normalize(),s[3].setComponents(c-o,p-u,f-w,C-M).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,p-d,f-g,C-v).normalize();else if(s[4].setComponents(c-l,p-d,f-g,C-v).normalize(),e===hn)s[5].setComponents(c+l,p+d,f+g,C+v).normalize();else if(e===Ns)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);let e=qd.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Ce{constructor(t,e,n=ei,s,r,a,o=Qe,l=Qe,c,h=Yi,u=1){if(h!==Yi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xs=class extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wi=class i extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],w=[],g=[];for(let f=0;f<h;f++){let b=f*d-a;for(let M=0;M<c;M++){let v=M*u-r;m.push(v,-b,0),w.push(0,0,1),g.push(M/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let M=b+c*f,v=b+c*(f+1),C=b+1+c*(f+1),R=b+1+c*f;p.push(M,v,R),p.push(v,C,R)}this.setIndex(p),this.setAttribute("position",new Bn(m,3)),this.setAttribute("normal",new Bn(w,3)),this.setAttribute("uv",new Bn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ns=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qs=class extends ns{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Jr=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jr=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$r=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=t,o=2*e-n;break;case il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:a=t,l=2*n-e;break;case il:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),w=m*m,g=w*m,f=-d*g+2*d*w-d*m,b=(1+d)*g+(-1.5-2*d)*w+(-.5+d)*m+1,M=(-1-p)*g+(1.5+p)*w+.5*m,v=p*g-p*w;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+b*a[c+C]+M*a[l+C]+v*a[u+C];return r}},ta=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ea=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $r(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case Gr:e=this.InterpolantFactoryMethodLinear;break;case Vr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Vr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let w=e[u+m];if(w!==e[d+m]||w!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Gr;var Jn=class extends Ke{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ps;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="color";var ia=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="number";var sa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zs=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Ke{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Ps;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uh=new aa,oa=class{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ks=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tl=new Yt,Hc=new F,Wc=new F,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kn,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Js=class extends Qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ol=class extends al{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var la=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rl="\\[\\]\\.:\\/",Yd=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",Kd="[^"+Rl.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Cl),jd=/(WCOD+)?/.source.replace("WCOD",Kd),$d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),ef=new RegExp("^"+Jd+jd+$d+tf+"$"),nf=["material","materials","bones","map"],ll=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(t){let e=ef.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=ll;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XA=new Float32Array(1);var Gc=new Yt,$s=class{constructor(t,e,n=0,s=1/0){this.ray=new Bi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $i,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gc),this}intersectObject(t,e=!0,n=[]){return cl(t,this,n,e),n.sort(Xc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cl(t[s],this,n,e);return n.sort(Xc),n}};function Xc(i,t){return i.distance-t.distance}function cl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cl(r[a],t,e,!0)}}var is=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var tr=class extends _n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Pl(i,t,e,n){let s=sf(n);switch(e){case wl:return i*t;case ls:return i*t/s.components*s.byteLength;case va:return i*t/s.components*s.byteLength;case sr:return i*t*2/s.components*s.byteLength;case ya:return i*t*2/s.components*s.byteLength;case xl:return i*t*3/s.components*s.byteLength;case Ie:return i*t*4/s.components*s.byteLength;case ba:return i*t*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case qa:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ya:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sf(i){switch(i){case je:case ml:return{byteLength:1,components:1};case rs:case Al:case ni:return{byteLength:2,components:1};case wa:case xa:return{byteLength:2,components:4};case ei:case _a:case fn:return{byteLength:4,components:1};case Bl:case _l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function au(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function af(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],w=u[p];w.start<=m.start+m.count+1?m.count=Math.max(m.count,w.start+w.count-m.start):(++d,u[d]=w)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let w=u[p];i.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cf=`#define PI 3.141592653589793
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,ap=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,p0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,N0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:df,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:gf,batching_vertex:mf,begin_vertex:Af,beginnormal_vertex:Bf,bsdfs:_f,iridescence_fragment:wf,bumpmap_pars_fragment:xf,clipping_planes_fragment:vf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:Ef,color_pars_vertex:Tf,color_vertex:Rf,common:Cf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:If,displacementmap_pars_vertex:Nf,displacementmap_vertex:Df,emissivemap_fragment:Lf,emissivemap_pars_fragment:Uf,colorspace_fragment:Ff,colorspace_pars_fragment:Of,envmap_fragment:Qf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Vf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:$f,envmap_vertex:Hf,fog_vertex:Wf,fog_pars_vertex:Gf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:Jf,lights_pars_begin:jf,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:gp,map_particle_pars_fragment:mp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Bp,morphinstance_vertex:_p,morphcolor_vertex:wp,morphnormal_vertex:xp,morphtarget_pars_vertex:vp,morphtarget_vertex:yp,normal_fragment_begin:bp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:Ep,normal_vertex:Tp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Np,opaque_fragment:Dp,packing:Lp,premultiplied_alpha_fragment:Up,project_vertex:Fp,dithering_fragment:Op,dithering_pars_fragment:Qp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Gp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Zp,skinnormal_vertex:Yp,specularmap_fragment:Kp,specularmap_pars_fragment:Jp,tonemapping_fragment:jp,tonemapping_pars_fragment:$p,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:a0,background_frag:o0,backgroundCube_vert:l0,backgroundCube_frag:c0,cube_vert:h0,cube_frag:u0,depth_vert:d0,depth_frag:f0,distanceRGBA_vert:p0,distanceRGBA_frag:g0,equirect_vert:m0,equirect_frag:A0,linedashed_vert:B0,linedashed_frag:_0,meshbasic_vert:w0,meshbasic_frag:x0,meshlambert_vert:v0,meshlambert_frag:y0,meshmatcap_vert:b0,meshmatcap_frag:M0,meshnormal_vert:S0,meshnormal_frag:E0,meshphong_vert:T0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:P0,meshtoon_vert:I0,meshtoon_frag:N0,points_vert:D0,points_frag:L0,shadow_vert:U0,shadow_frag:F0,sprite_vert:O0,sprite_frag:Q0},lt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},yn={basic:{uniforms:Ne([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ne([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ne([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ne([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ne([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ne([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ne([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ne([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ne([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ne([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ne([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ne([lt.common,lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ne([lt.lights,lt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};yn.physical={uniforms:Ne([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var $a={r:0,b:0,g:0},Mi=new dn,z0=new Yt;function V0(i,t,e,n,s,r,a){let o=new Ot(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function w(M){let v=!1,C=m(M);C===null?f(o,l):C&&C.isColor&&(f(C,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let C=m(v);C&&(C.isCubeTexture||C.mapping===nr)?(h===void 0&&(h=new Me(new ts(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:bi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(v.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Mi)),h.material.toneMapped=Kt.getTransfer(C.colorSpace)!==ne,(u!==C||d!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Me(new wi(2,2),new Ye({name:"BackgroundMaterial",uniforms:bi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(C.colorSpace)!==ne,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,v){M.getRGB($a,Tl(i)),n.buffers.color.setClear($a.r,$a.g,$a.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:w,addToRenderList:g,dispose:b}}function k0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,E,D,k,Q){let T=!1,I=u(k,D,E);r!==I&&(r=I,c(r.object)),T=p(_,k,D,Q),T&&m(_,k,D,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,v(_,E,D,k),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,E,D){let k=D.wireframe===!0,Q=n[_.id];Q===void 0&&(Q={},n[_.id]=Q);let T=Q[E.id];T===void 0&&(T={},Q[E.id]=T);let I=T[k];return I===void 0&&(I=d(l()),T[k]=I),I}function d(_){let E=[],D=[],k=[];for(let Q=0;Q<e;Q++)E[Q]=0,D[Q]=0,k[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:k,object:_,attributes:{},index:null}}function p(_,E,D,k){let Q=r.attributes,T=E.attributes,I=0,W=D.getAttributes();for(let N in W)if(W[N].location>=0){let J=Q[N],ot=T[N];if(ot===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor)),J===void 0||J.attribute!==ot||ot&&J.data!==ot.data)return!0;I++}return r.attributesNum!==I||r.index!==k}function m(_,E,D,k){let Q={},T=E.attributes,I=0,W=D.getAttributes();for(let N in W)if(W[N].location>=0){let J=T[N];J===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(J=_.instanceColor));let ot={};ot.attribute=J,J&&J.data&&(ot.data=J.data),Q[N]=ot,I++}r.attributes=Q,r.attributesNum=I,r.index=k}function w(){let _=r.newAttributes;for(let E=0,D=_.length;E<D;E++)_[E]=0}function g(_){f(_,0)}function f(_,E){let D=r.newAttributes,k=r.enabledAttributes,Q=r.attributeDivisors;D[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),Q[_]!==E&&(i.vertexAttribDivisor(_,E),Q[_]=E)}function b(){let _=r.newAttributes,E=r.enabledAttributes;for(let D=0,k=E.length;D<k;D++)E[D]!==_[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function M(_,E,D,k,Q,T,I){I===!0?i.vertexAttribIPointer(_,E,D,Q,T):i.vertexAttribPointer(_,E,D,k,Q,T)}function v(_,E,D,k){w();let Q=k.attributes,T=D.getAttributes(),I=E.defaultAttributeValues;for(let W in T){let N=T[W];if(N.location>=0){let X=Q[W];if(X===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){let J=X.normalized,ot=X.itemSize,Rt=t.get(X);if(Rt===void 0)continue;let Lt=Rt.buffer,Zt=Rt.type,zt=Rt.bytesPerElement,Z=Zt===i.INT||Zt===i.UNSIGNED_INT||X.gpuType===_a;if(X.isInterleavedBufferAttribute){let $=X.data,pt=$.stride,Et=X.offset;if($.isInstancedInterleavedBuffer){for(let _t=0;_t<N.locationSize;_t++)f(N.location+_t,$.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _t=0;_t<N.locationSize;_t++)g(N.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let _t=0;_t<N.locationSize;_t++)M(N.location+_t,ot/N.locationSize,Zt,J,pt*zt,(Et+ot/N.locationSize*_t)*zt,Z)}else{if(X.isInstancedBufferAttribute){for(let $=0;$<N.locationSize;$++)f(N.location+$,X.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let $=0;$<N.locationSize;$++)g(N.location+$);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let $=0;$<N.locationSize;$++)M(N.location+$,ot/N.locationSize,Zt,J,ot*zt,ot/N.locationSize*$*zt,Z)}}else if(I!==void 0){let J=I[W];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}b()}function C(){U();for(let _ in n){let E=n[_];for(let D in E){let k=E[D];for(let Q in k)h(k[Q].object),delete k[Q];delete E[D]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let D in E){let k=E[D];for(let Q in k)h(k[Q].object),delete k[Q];delete E[D]}delete n[_.id]}function P(_){for(let E in n){let D=n[E];if(D[_.id]===void 0)continue;let k=D[_.id];for(let Q in k)h(k[Q].object),delete k[Q];delete D[_.id]}}function U(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:B,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:g,disableUnusedAttributes:b}}function H0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let w=0;w<u;w++)m+=h[w]*d[w];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Ie&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let U=P===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==je&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==fn&&!U)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:R}}function G0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Oe,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,w=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,v=f.clippingState||null;l.value=v,v=h(m,d,M,p);for(let C=0;C!==M;++C)v[C]=e[C];f.clippingState=v,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let w=u!==null?u.length:0,g=null;if(w!==0){if(g=l.value,m!==!0||g===null){let f=p+w*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,v=p;M!==w;++M,v+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}function X0(i){let t=new WeakMap;function e(a,o){return o===ss?a.mapping=vi:o===Aa&&(a.mapping=yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ss||o===Aa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Kr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ds=4,Fh=[.125,.215,.35,.446,.526,.582],Ti=20,Il=new Js,Oh=new Ot,Nl=null,Dl=0,Ll=0,Ul=!1,Ei=(1+Math.sqrt(5))/2,us=1/Ei,Qh=[new F(-Ei,us,0),new F(Ei,us,0),new F(-us,0,Ei),new F(us,0,Ei),new F(0,Ei,-us),new F(0,Ei,us),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],q0=new F,no=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=q0}=r;Nl=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Dl,Ll),this._renderer.xr.enabled=Ul,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nl=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:be,minFilter:be,generateMipmaps:!1,type:ni,format:Ie,colorSpace:Dn,depthBuffer:!1},s=zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z0(r)),this._blurMaterial=Y0(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,n,s,r){let l=new ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Oh),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let w=new Us({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new Me(new ts,w),f=!1,b=t.background;b?b.isColor&&(w.color.copy(b),t.background=null,f=!0):(w.color.copy(Oh),f=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let C=this._cubeSize;to(s,v*C,M>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vi||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;to(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Il)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),w=r/m,g=isFinite(r)?1+Math.floor(h*w):Ti;g>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ti}`);let f=[],b=0;for(let P=0;P<Ti;++P){let U=P/w,B=Math.exp(-U*U/2);f.push(B),P===0?b+=B:P<g&&(b+=2*B)}for(let P=0;P<f.length;P++)f[P]=f[P]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],C=3*v*(s>M-ds?s-M+ds:0),R=4*(this._cubeSize-v);to(e,C,R,3*v,2*v),l.setRenderTarget(e),l.render(u,Il)}};function Z0(i){let t=[],e=[],n=[],s=i,r=i-ds+1+Fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ds?l=Fh[a-i+ds-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,w=3,g=2,f=1,b=new Float32Array(w*m*p),M=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let R=0;R<p;R++){let P=R%3*2/3-1,U=R>2?0:-1,B=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];b.set(B,w*m*R),M.set(d,g*m*R);let _=[R,R,R,R,R,R];v.set(_,f*m*R)}let C=new xn;C.setAttribute("position",new Be(b,w)),C.setAttribute("uv",new Be(M,g)),C.setAttribute("faceIndex",new Be(v,f)),t.push(C),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zh(i,t,e){let n=new rn(i,t,e);return n.texture.mapping=nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y0(i,t,e){let n=new Float32Array(Ti),s=new F(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Vh(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function kh(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function K0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ss||l===Aa,h=l===vi||l===yi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new no(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new no(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function j0(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,m=u.attributes.position,w=0;if(p!==null){let b=p.array;w=p.version;for(let M=0,v=b.length;M<v;M+=3){let C=b[M+0],R=b[M+1],P=b[M+2];d.push(C,R,R,P,P,C)}}else if(m!==void 0){let b=m.array;w=m.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let C=M+0,R=M+1,P=M+2;d.push(C,R,R,P,P,C)}}else return;let g=new(El(d)?Os:Fs)(d,1);g.version=w;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*a,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,w){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],w[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,w,0,m);let f=0;for(let b=0;b<m;b++)f+=p[b]*w[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let B=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),w===!0&&(M=3);let v=o.attributes.position.count*M,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*C*4*u),P=new Ls(R,v,C,u);P.type=fn,P.needsUpdate=!0;let U=M*4;for(let _=0;_<u;_++){let E=g[_],D=f[_],k=b[_],Q=v*C*4*_;for(let T=0;T<E.count;T++){let I=T*U;p===!0&&(s.fromBufferAttribute(E,T),R[Q+I+0]=s.x,R[Q+I+1]=s.y,R[Q+I+2]=s.z,R[Q+I+3]=0),m===!0&&(s.fromBufferAttribute(D,T),R[Q+I+4]=s.x,R[Q+I+5]=s.y,R[Q+I+6]=s.z,R[Q+I+7]=0),w===!0&&(s.fromBufferAttribute(k,T),R[Q+I+8]=s.x,R[Q+I+9]=s.y,R[Q+I+10]=s.z,R[Q+I+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Dt(v,C)},n.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ng(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ou=new Ce,Hh=new Gs(1,1),lu=new Ls,cu=new Zr,hu=new zs,Wh=[],Gh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Zh=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(_e(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),we(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(_e(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),we(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(_e(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),we(e,n)}}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=yl,r=Hh):r=ou,e.setTexture2D(t||r,s)}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hu,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lu,s)}function vg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return gg;case 36295:return mg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(i,t){i.uniform1fv(this.addr,t)}function bg(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function Mg(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function Sg(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Eg(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tg(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rg(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cg(i,t){i.uniform1iv(this.addr,t)}function Pg(i,t){i.uniform2iv(this.addr,t)}function Ig(i,t){i.uniform3iv(this.addr,t)}function Ng(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function Ug(i,t){i.uniform3uiv(this.addr,t)}function Fg(i,t){i.uniform4uiv(this.addr,t)}function Og(i,t,e){let n=this.cache,s=t.length,r=so(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ou,r[a])}function Qg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cu,r[a])}function zg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hu,r[a])}function Vg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lu,r[a])}function kg(i){switch(i){case 5126:return yg;case 35664:return bg;case 35665:return Mg;case 35666:return Sg;case 35674:return Eg;case 35675:return Tg;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Ng;case 5125:return Dg;case 36294:return Lg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Vg}}var Ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}},Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}},zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Yh(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),a=Fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yh(e,c===void 0?new Ol(o,i,t):new Ql(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new zl(o),Yh(e,u)),e=u}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wg=37297,Gg=0;function Xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jh=new kt;function qg(i){Kt._getMatrix(Jh,Kt.workingColorSpace,i);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(t),o)}else return r}function Zg(i,t){let e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yg(i,t){let e;switch(t){case mh:e="Linear";break;case Ah:e="Reinhard";break;case Bh:e="Cineon";break;case _h:e="ACESFilmic";break;case ma:e="AgX";break;case xh:e="Neutral";break;case wh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eo=new F;function Kg(){Kt.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function hr(i){return i!==""}function $h(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(tm,nm)}var em=new Map;function nm(i,t){let e=Gt[t];if(e===void 0){let n=em.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}var im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(im,sm)}function sm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function rm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===er?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function am(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vi:case yi:t="ENVMAP_TYPE_CUBE";break;case nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function om(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yi&&(t="ENVMAP_MODE_REFRACTION"),t}function lm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case ph:t="ENVMAP_BLENDING_MIX";break;case gh:t="ENVMAP_BLENDING_ADD";break}return t}function cm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rm(e),c=am(e),h=om(e),u=lm(e),d=cm(e),p=Jg(e),m=jg(r),w=s.createProgram(),g,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),f.length>0&&(f+=`
`)):(g=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),f=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Un?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=Vl(a),a=$h(a,e),a=tu(a,e),o=Vl(o),o=$h(o,e),o=tu(o,e),a=eu(a),o=eu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+g+a,v=b+f+o,C=Kh(s,s.VERTEX_SHADER,M),R=Kh(s,s.FRAGMENT_SHADER,v);s.attachShader(w,C),s.attachShader(w,R),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function P(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(w)||"",k=s.getShaderInfoLog(C)||"",Q=s.getShaderInfoLog(R)||"",T=D.trim(),I=k.trim(),W=Q.trim(),N=!0,X=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,C,R);else{let J=jh(s,C,"vertex"),ot=jh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+T+`
`+J+`
`+ot)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(I===""||W==="")&&(X=!1);X&&(E.diagnostics={runnable:N,programLog:T,vertexShader:{log:I,prefix:g},fragmentShader:{log:W,prefix:f}})}s.deleteShader(C),s.deleteShader(R),U=new fs(s,w),B=$g(s,w)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let B;this.getAttributes=function(){return B===void 0&&P(this),B};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(w,Wg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=C,this.fragmentShader=R,this}var um=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hl(t),e.set(t,n)),n}},Hl=class{constructor(t){this.id=um++,this.code=t,this.usedTimes=0}};function dm(i,t,e,n,s,r,a){let o=new $i,l=new kl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(B){return c.add(B),B===0?"uv":`uv${B}`}function g(B,_,E,D,k){let Q=D.fog,T=k.geometry,I=B.isMeshStandardMaterial?D.environment:null,W=(B.isMeshStandardMaterial?e:t).get(B.envMap||I),N=W&&W.mapping===nr?W.image.height:null,X=m[B.type];B.precision!==null&&(p=s.getMaxPrecision(B.precision),p!==B.precision&&console.warn("THREE.WebGLProgram.getParameters:",B.precision,"not supported, using",p,"instead."));let J=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ot=J!==void 0?J.length:0,Rt=0;T.morphAttributes.position!==void 0&&(Rt=1),T.morphAttributes.normal!==void 0&&(Rt=2),T.morphAttributes.color!==void 0&&(Rt=3);let Lt,Zt,zt,Z;if(X){let te=yn[X];Lt=te.vertexShader,Zt=te.fragmentShader}else Lt=B.vertexShader,Zt=B.fragmentShader,l.update(B),zt=l.getVertexShaderID(B),Z=l.getFragmentShaderID(B);let $=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Et=k.isInstancedMesh===!0,_t=k.isBatchedMesh===!0,K=!!B.map,mt=!!B.matcap,S=!!W,It=!!B.aoMap,vt=!!B.lightMap,wt=!!B.bumpMap,dt=!!B.normalMap,Vt=!!B.displacementMap,ft=!!B.emissiveMap,Ft=!!B.metalnessMap,me=!!B.roughnessMap,he=B.anisotropy>0,y=B.clearcoat>0,A=B.dispersion>0,V=B.iridescence>0,Y=B.sheen>0,tt=B.transmission>0,q=he&&!!B.anisotropyMap,yt=y&&!!B.clearcoatMap,rt=y&&!!B.clearcoatNormalMap,bt=y&&!!B.clearcoatRoughnessMap,Mt=V&&!!B.iridescenceMap,it=V&&!!B.iridescenceThicknessMap,ut=Y&&!!B.sheenColorMap,Nt=Y&&!!B.sheenRoughnessMap,St=!!B.specularMap,ct=!!B.specularColorMap,Ht=!!B.specularIntensityMap,L=tt&&!!B.transmissionMap,st=tt&&!!B.thicknessMap,at=!!B.gradientMap,At=!!B.alphaMap,et=B.alphaTest>0,j=!!B.alphaHash,xt=!!B.extensions,Qt=Un;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let ae={shaderID:X,shaderType:B.type,shaderName:B.name,vertexShader:Lt,fragmentShader:Zt,defines:B.defines,customVertexShaderID:zt,customFragmentShaderID:Z,isRawShaderMaterial:B.isRawShaderMaterial===!0,glslVersion:B.glslVersion,precision:p,batching:_t,batchingColor:_t&&k._colorsTexture!==null,instancing:Et,instancingColor:Et&&k.instanceColor!==null,instancingMorph:Et&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Dn,alphaToCoverage:!!B.alphaToCoverage,map:K,matcap:mt,envMap:S,envMapMode:S&&W.mapping,envMapCubeUVHeight:N,aoMap:It,lightMap:vt,bumpMap:wt,normalMap:dt,displacementMap:d&&Vt,emissiveMap:ft,normalMapObjectSpace:dt&&B.normalMapType===Mh,normalMapTangentSpace:dt&&B.normalMapType===vl,metalnessMap:Ft,roughnessMap:me,anisotropy:he,anisotropyMap:q,clearcoat:y,clearcoatMap:yt,clearcoatNormalMap:rt,clearcoatRoughnessMap:bt,dispersion:A,iridescence:V,iridescenceMap:Mt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:ut,sheenRoughnessMap:Nt,specularMap:St,specularColorMap:ct,specularIntensityMap:Ht,transmission:tt,transmissionMap:L,thicknessMap:st,gradientMap:at,opaque:B.transparent===!1&&B.blending===gi&&B.alphaToCoverage===!1,alphaMap:At,alphaTest:et,alphaHash:j,combine:B.combine,mapUv:K&&w(B.map.channel),aoMapUv:It&&w(B.aoMap.channel),lightMapUv:vt&&w(B.lightMap.channel),bumpMapUv:wt&&w(B.bumpMap.channel),normalMapUv:dt&&w(B.normalMap.channel),displacementMapUv:Vt&&w(B.displacementMap.channel),emissiveMapUv:ft&&w(B.emissiveMap.channel),metalnessMapUv:Ft&&w(B.metalnessMap.channel),roughnessMapUv:me&&w(B.roughnessMap.channel),anisotropyMapUv:q&&w(B.anisotropyMap.channel),clearcoatMapUv:yt&&w(B.clearcoatMap.channel),clearcoatNormalMapUv:rt&&w(B.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&w(B.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&w(B.iridescenceMap.channel),iridescenceThicknessMapUv:it&&w(B.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&w(B.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&w(B.sheenRoughnessMap.channel),specularMapUv:St&&w(B.specularMap.channel),specularColorMapUv:ct&&w(B.specularColorMap.channel),specularIntensityMapUv:Ht&&w(B.specularIntensityMap.channel),transmissionMapUv:L&&w(B.transmissionMap.channel),thicknessMapUv:st&&w(B.thicknessMap.channel),alphaMapUv:At&&w(B.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(dt||he),vertexColors:B.vertexColors,vertexAlphas:B.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!T.attributes.uv&&(K||At),fog:!!Q,useFog:B.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:B.flatShading===!0&&B.wireframe===!1,sizeAttenuation:B.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:k.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:B.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:K&&B.map.isVideoTexture===!0&&Kt.getTransfer(B.map.colorSpace)===ne,decodeVideoTextureEmissive:ft&&B.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(B.emissiveMap.colorSpace)===ne,premultipliedAlpha:B.premultipliedAlpha,doubleSided:B.side===Je,flipSided:B.side===Ue,useDepthPacking:B.depthPacking>=0,depthPacking:B.depthPacking||0,index0AttributeName:B.index0AttributeName,extensionClipCullDistance:xt&&B.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&B.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:B.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function f(B){let _=[];if(B.shaderID?_.push(B.shaderID):(_.push(B.customVertexShaderID),_.push(B.customFragmentShaderID)),B.defines!==void 0)for(let E in B.defines)_.push(E),_.push(B.defines[E]);return B.isRawShaderMaterial===!1&&(b(_,B),M(_,B),_.push(i.outputColorSpace)),_.push(B.customProgramCacheKey),_.join()}function b(B,_){B.push(_.precision),B.push(_.outputColorSpace),B.push(_.envMapMode),B.push(_.envMapCubeUVHeight),B.push(_.mapUv),B.push(_.alphaMapUv),B.push(_.lightMapUv),B.push(_.aoMapUv),B.push(_.bumpMapUv),B.push(_.normalMapUv),B.push(_.displacementMapUv),B.push(_.emissiveMapUv),B.push(_.metalnessMapUv),B.push(_.roughnessMapUv),B.push(_.anisotropyMapUv),B.push(_.clearcoatMapUv),B.push(_.clearcoatNormalMapUv),B.push(_.clearcoatRoughnessMapUv),B.push(_.iridescenceMapUv),B.push(_.iridescenceThicknessMapUv),B.push(_.sheenColorMapUv),B.push(_.sheenRoughnessMapUv),B.push(_.specularMapUv),B.push(_.specularColorMapUv),B.push(_.specularIntensityMapUv),B.push(_.transmissionMapUv),B.push(_.thicknessMapUv),B.push(_.combine),B.push(_.fogExp2),B.push(_.sizeAttenuation),B.push(_.morphTargetsCount),B.push(_.morphAttributeCount),B.push(_.numDirLights),B.push(_.numPointLights),B.push(_.numSpotLights),B.push(_.numSpotLightMaps),B.push(_.numHemiLights),B.push(_.numRectAreaLights),B.push(_.numDirLightShadows),B.push(_.numPointLightShadows),B.push(_.numSpotLightShadows),B.push(_.numSpotLightShadowsWithMaps),B.push(_.numLightProbes),B.push(_.shadowMapType),B.push(_.toneMapping),B.push(_.numClippingPlanes),B.push(_.numClipIntersection),B.push(_.depthPacking)}function M(B,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),B.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),B.push(o.mask)}function v(B){let _=m[B.type],E;if(_){let D=yn[_];E=cr.clone(D.uniforms)}else E=B.uniforms;return E}function C(B,_){let E;for(let D=0,k=h.length;D<k;D++){let Q=h[D];if(Q.cacheKey===_){E=Q,++E.usedTimes;break}}return E===void 0&&(E=new hm(i,_,B,r),h.push(E)),E}function R(B){if(--B.usedTimes===0){let _=h.indexOf(B);h[_]=h[h.length-1],h.pop(),B.destroy()}}function P(B){l.remove(B)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:U}}function fm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,m,w,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:w,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=w,f.group=g),t++,f}function o(u,d,p,m,w,g){let f=a(u,d,p,m,w,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,w,g){let f=a(u,d,p,m,w,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||pm),n.length>1&&n.sort(d||iu),s.length>1&&s.sort(d||iu)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function gm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new su,i.set(n,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ot};break;case"SpotLight":e={position:new F,direction:new F,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Am(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bm=0;function _m(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wm(i){let t=new mm,e=Am(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Yt,a=new Yt;function o(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,m=0,w=0,g=0,f=0,b=0,M=0,v=0,C=0,R=0,P=0;c.sort(_m);for(let B=0,_=c.length;B<_;B++){let E=c[B],D=E.color,k=E.intensity,Q=E.distance,T=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*k,u+=D.g*k,d+=D.b*k;else if(E.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(E.sh.coefficients[I],k);P++}else if(E.isDirectionalLight){let I=t.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,N=e.get(E);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=T,n.directionalShadowMatrix[p]=E.shadow.matrix,b++}n.directional[p]=I,p++}else if(E.isSpotLight){let I=t.get(E);I.position.setFromMatrixPosition(E.matrixWorld),I.color.copy(D).multiplyScalar(k),I.distance=Q,I.coneCos=Math.cos(E.angle),I.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),I.decay=E.decay,n.spot[w]=I;let W=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,W.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[w]=W.matrix,E.castShadow){let N=e.get(E);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,n.spotShadow[w]=N,n.spotShadowMap[w]=T,v++}w++}else if(E.isRectAreaLight){let I=t.get(E);I.color.copy(D).multiplyScalar(k),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=I,g++}else if(E.isPointLight){let I=t.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),I.distance=E.distance,I.decay=E.decay,E.castShadow){let W=E.shadow,N=e.get(E);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=T,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=I,m++}else if(E.isHemisphereLight){let I=t.get(E);I.skyColor.copy(E.color).multiplyScalar(k),I.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[f]=I,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==p||U.pointLength!==m||U.spotLength!==w||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==b||U.numPointShadows!==M||U.numSpotShadows!==v||U.numSpotMaps!==C||U.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=w,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,U.directionalLength=p,U.pointLength=m,U.spotLength=w,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=b,U.numPointShadows=M,U.numSpotShadows=v,U.numSpotMaps=C,U.numLightProbes=P,n.version=Bm++)}function l(c,h){let u=0,d=0,p=0,m=0,w=0,g=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[w];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),w++}}}return{setup:o,setupView:l,state:n}}function ru(i){let t=new wm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ru(i),t.set(s,[o])):r>=a.length?(o=new ru(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ym=`uniform sampler2D shadow_pass;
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
}`;function bm(i,t,e){let n=new Kn,s=new Dt,r=new Dt,a=new oe,o=new Jr({depthPacking:bh}),l=new jr,c={},h=e.maxTextureSize,u={[un]:Ue,[Ue]:un,[Je]:Je},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:vm,fragmentShader:ym}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new xn;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Me(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let f=this.type;this.render=function(R,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let B=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ln),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=f!==vn&&this.type===vn,Q=f===vn&&this.type!==vn;for(let T=0,I=R.length;T<I;T++){let W=R[T],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let X=N.getFrameExtents();if(s.multiply(X),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,N.mapSize.y=r.y)),N.map===null||k===!0||Q===!0){let ot=this.type!==vn?{minFilter:Qe,magFilter:Qe}:{};N.map!==null&&N.map.dispose(),N.map=new rn(s.x,s.y,ot),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let J=N.getViewportCount();for(let ot=0;ot<J;ot++){let Rt=N.getViewport(ot);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),D.viewport(a),N.updateMatrices(W,ot),n=N.getFrustum(),v(P,U,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===vn&&b(N,U),N.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(B,_,E)};function b(R,P){let U=t.update(w);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new rn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,w,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,U,p,w,null)}function M(R,P,U,B){let _=null,E=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)_=E;else if(_=U.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=_.uuid,k=P.uuid,Q=c[D];Q===void 0&&(Q={},c[D]=Q);let T=Q[k];T===void 0&&(T=_.clone(),Q[k]=T,P.addEventListener("dispose",C)),_=T}if(_.visible=P.visible,_.wireframe=P.wireframe,B===vn?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=U}return _}function v(R,P,U,B,_){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===vn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let k=t.update(R),Q=R.material;if(Array.isArray(Q)){let T=k.groups;for(let I=0,W=T.length;I<W;I++){let N=T[I],X=Q[N.materialIndex];if(X&&X.visible){let J=M(R,X,B,_);R.onBeforeShadow(i,R,P,U,k,J,N),i.renderBufferDirect(U,null,k,J,R,N),R.onAfterShadow(i,R,P,U,k,J,N)}}}else if(Q.visible){let T=M(R,Q,B,_);R.onBeforeShadow(i,R,P,U,k,T,null),i.renderBufferDirect(U,null,k,T,R,null),R.onAfterShadow(i,R,P,U,k,T,null)}}let D=R.children;for(let k=0,Q=D.length;k<Q;k++)v(D[k],P,U,B,_)}function C(R){R.target.removeEventListener("dispose",C);for(let U in c){let B=c[U],_=R.target.uuid;_ in B&&(B[_].dispose(),delete B[_])}}}var Mm={[ca]:ha,[ua]:pa,[da]:ga,[mi]:fa,[ha]:ca,[pa]:ua,[ga]:da,[fa]:mi};function Sm(i,t){function e(){let L=!1,st=new oe,at=null,At=new oe(0,0,0,0);return{setMask:function(et){at!==et&&!L&&(i.colorMask(et,et,et,et),at=et)},setLocked:function(et){L=et},setClear:function(et,j,xt,Qt,ae){ae===!0&&(et*=Qt,j*=Qt,xt*=Qt),st.set(et,j,xt,Qt),At.equals(st)===!1&&(i.clearColor(et,j,xt,Qt),At.copy(st))},reset:function(){L=!1,at=null,At.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,at=null,At=null,et=null;return{setReversed:function(j){if(st!==j){let xt=t.get("EXT_clip_control");j?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),st=j;let Qt=et;et=null,this.setClear(Qt)}},getReversed:function(){return st},setTest:function(j){j?$(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(j){at!==j&&!L&&(i.depthMask(j),at=j)},setFunc:function(j){if(st&&(j=Mm[j]),At!==j){switch(j){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=j}},setLocked:function(j){L=j},setClear:function(j){et!==j&&(st&&(j=1-j),i.clearDepth(j),et=j)},reset:function(){L=!1,at=null,At=null,et=null,st=!1}}}function s(){let L=!1,st=null,at=null,At=null,et=null,j=null,xt=null,Qt=null,ae=null;return{setTest:function(te){L||(te?$(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(te){st!==te&&!L&&(i.stencilMask(te),st=te)},setFunc:function(te,Mn,An){(at!==te||At!==Mn||et!==An)&&(i.stencilFunc(te,Mn,An),at=te,At=Mn,et=An)},setOp:function(te,Mn,An){(j!==te||xt!==Mn||Qt!==An)&&(i.stencilOp(te,Mn,An),j=te,xt=Mn,Qt=An)},setLocked:function(te){L=te},setClear:function(te){ae!==te&&(i.clearStencil(te),ae=te)},reset:function(){L=!1,st=null,at=null,At=null,et=null,j=null,xt=null,Qt=null,ae=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,w=!1,g=null,f=null,b=null,M=null,v=null,C=null,R=null,P=new Ot(0,0,0),U=0,B=!1,_=null,E=null,D=null,k=null,Q=null,T=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,W=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=W>=2);let X=null,J={},ot=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Lt=new oe().fromArray(ot),Zt=new oe().fromArray(Rt);function zt(L,st,at,At){let et=new Uint8Array(4),j=i.createTexture();i.bindTexture(L,j),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<at;xt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(st+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return j}let Z={};Z[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(mi),wt(!1),dt(hl),$(i.CULL_FACE),It(Ln);function $(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function pt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Et(L,st){return u[L]!==st?(i.bindFramebuffer(L,st),u[L]=st,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function _t(L,st){let at=p,At=!1;if(L){at=d.get(st),at===void 0&&(at=[],d.set(st,at));let et=L.textures;if(at.length!==et.length||at[0]!==i.COLOR_ATTACHMENT0){for(let j=0,xt=et.length;j<xt;j++)at[j]=i.COLOR_ATTACHMENT0+j;at.length=et.length,At=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,At=!0);At&&i.drawBuffers(at)}function K(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let mt={[Zn]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};mt[$c]=i.MIN,mt[th]=i.MAX;let S={[eh]:i.ZERO,[nh]:i.ONE,[ih]:i.SRC_COLOR,[kr]:i.SRC_ALPHA,[ch]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[rh]:i.DST_ALPHA,[sh]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[ah]:i.ONE_MINUS_DST_ALPHA,[hh]:i.CONSTANT_COLOR,[uh]:i.ONE_MINUS_CONSTANT_COLOR,[dh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function It(L,st,at,At,et,j,xt,Qt,ae,te){if(L===Ln){w===!0&&(pt(i.BLEND),w=!1);return}if(w===!1&&($(i.BLEND),w=!0),L!==Kc){if(L!==g||te!==B){if((f!==Zn||v!==Zn)&&(i.blendEquation(i.FUNC_ADD),f=Zn,v=Zn),te)switch(L){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,M=null,C=null,R=null,P.set(0,0,0),U=0,g=L,B=te}return}et=et||st,j=j||at,xt=xt||At,(st!==f||et!==v)&&(i.blendEquationSeparate(mt[st],mt[et]),f=st,v=et),(at!==b||At!==M||j!==C||xt!==R)&&(i.blendFuncSeparate(S[at],S[At],S[j],S[xt]),b=at,M=At,C=j,R=xt),(Qt.equals(P)===!1||ae!==U)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ae),P.copy(Qt),U=ae),g=L,B=!1}function vt(L,st){L.side===Je?pt(i.CULL_FACE):$(i.CULL_FACE);let at=L.side===Ue;st&&(at=!at),wt(at),L.blending===gi&&L.transparent===!1?It(Ln):It(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let At=L.stencilWrite;o.setTest(At),At&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function dt(L){L!==qc?($(i.CULL_FACE),L!==E&&(L===hl?i.cullFace(i.BACK):L===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),E=L}function Vt(L){L!==D&&(I&&i.lineWidth(L),D=L)}function ft(L,st,at){L?($(i.POLYGON_OFFSET_FILL),(k!==st||Q!==at)&&(i.polygonOffset(st,at),k=st,Q=at)):pt(i.POLYGON_OFFSET_FILL)}function Ft(L){L?$(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function me(L){L===void 0&&(L=i.TEXTURE0+T-1),X!==L&&(i.activeTexture(L),X=L)}function he(L,st,at){at===void 0&&(X===null?at=i.TEXTURE0+T-1:at=X);let At=J[at];At===void 0&&(At={type:void 0,texture:void 0},J[at]=At),(At.type!==L||At.texture!==st)&&(X!==at&&(i.activeTexture(at),X=at),i.bindTexture(L,st||Z[L]),At.type=L,At.texture=st)}function y(){let L=J[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(L){Lt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Lt.copy(L))}function Nt(L){Zt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Zt.copy(L))}function St(L,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let At=at.get(L);At===void 0&&(At=i.getUniformBlockIndex(st,L.name),at.set(L,At))}function ct(L,st){let At=c.get(st).get(L);l.get(st)!==At&&(i.uniformBlockBinding(st,At,L.__bindingPointIndex),l.set(st,At))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,J={},u={},d=new WeakMap,p=[],m=null,w=!1,g=null,f=null,b=null,M=null,v=null,C=null,R=null,P=new Ot(0,0,0),U=0,B=!1,_=null,E=null,D=null,k=null,Q=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:pt,bindFramebuffer:Et,drawBuffers:_t,useProgram:K,setBlending:It,setMaterial:vt,setFlipSided:wt,setCullFace:dt,setLineWidth:Vt,setPolygonOffset:ft,setScissorTest:Ft,activeTexture:me,bindTexture:he,unbindTexture:y,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:Mt,texImage3D:it,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:bt,texSubImage2D:Y,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:yt,scissor:ut,viewport:Nt,reset:Ht}}function Em(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,A){return p?new OffscreenCanvas(y,A):Ds("canvas")}function w(y,A,V){let Y=1,tt=he(y);if((tt.width>V||tt.height>V)&&(Y=V/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let q=Math.floor(Y*tt.width),yt=Math.floor(Y*tt.height);u===void 0&&(u=m(q,yt));let rt=A?m(q,yt):u;return rt.width=q,rt.height=yt,rt.getContext("2d").drawImage(y,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+yt+")."),rt}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),y;return y}function g(y){return y.generateMipmaps}function f(y){i.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(y,A,V,Y,tt=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let q=A;if(A===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),A===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),A===i.RGBA){let yt=tt?Is:Kt.getTransfer(Y);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=yt===ne?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(y,A){let V;return y?A===null||A===ei||A===as?V=i.DEPTH24_STENCIL8:A===fn?V=i.DEPTH32F_STENCIL8:A===rs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ei||A===as?V=i.DEPTH_COMPONENT24:A===fn?V=i.DEPTH_COMPONENT32F:A===rs&&(V=i.DEPTH_COMPONENT16),V}function C(y,A){return g(y)===!0||y.isFramebufferTexture&&y.minFilter!==Qe&&y.minFilter!==be?Math.log2(Math.max(A.width,A.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?A.mipmaps.length:1}function R(y){let A=y.target;A.removeEventListener("dispose",R),U(A),A.isVideoTexture&&h.delete(A)}function P(y){let A=y.target;A.removeEventListener("dispose",P),_(A)}function U(y){let A=n.get(y);if(A.__webglInit===void 0)return;let V=y.source,Y=d.get(V);if(Y){let tt=Y[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(y),Object.keys(Y).length===0&&d.delete(V)}n.remove(y)}function B(y){let A=n.get(y);i.deleteTexture(A.__webglTexture);let V=y.source,Y=d.get(V);delete Y[A.__cacheKey],a.memory.textures--}function _(y){let A=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let tt=0;tt<A.__webglFramebuffer[Y].length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[Y][tt]);else i.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)i.deleteFramebuffer(A.__webglFramebuffer[Y]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=y.textures;for(let Y=0,tt=V.length;Y<tt;Y++){let q=n.get(V[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(y)}let E=0;function D(){E=0}function k(){let y=E;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),E+=1,y}function Q(y){let A=[];return A.push(y.wrapS),A.push(y.wrapT),A.push(y.wrapR||0),A.push(y.magFilter),A.push(y.minFilter),A.push(y.anisotropy),A.push(y.internalFormat),A.push(y.format),A.push(y.type),A.push(y.generateMipmaps),A.push(y.premultiplyAlpha),A.push(y.flipY),A.push(y.unpackAlignment),A.push(y.colorSpace),A.join()}function T(y,A){let V=n.get(y);if(y.isVideoTexture&&Ft(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&V.__version!==y.version){let Y=y.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,y,A);return}}else y.isExternalTexture&&(V.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function I(y,A){let V=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&V.__version!==y.version){Z(V,y,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function W(y,A){let V=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&V.__version!==y.version){Z(V,y,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function N(y,A){let V=n.get(y);if(y.version>0&&V.__version!==y.version){$(V,y,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let X={[Ai]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},J={[Qe]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[He]:i.LINEAR_MIPMAP_LINEAR},ot={[Sh]:i.NEVER,[Ih]:i.ALWAYS,[Eh]:i.LESS,[yl]:i.LEQUAL,[Th]:i.EQUAL,[Ph]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function Rt(y,A){if(A.type===fn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===be||A.magFilter===Ba||A.magFilter===ir||A.magFilter===He||A.minFilter===be||A.minFilter===Ba||A.minFilter===ir||A.minFilter===He)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,X[A.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,J[A.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,J[A.minFilter]),A.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qe||A.minFilter!==ir&&A.minFilter!==He||A.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(y,A){let V=!1;y.__webglInit===void 0&&(y.__webglInit=!0,A.addEventListener("dispose",R));let Y=A.source,tt=d.get(Y);tt===void 0&&(tt={},d.set(Y,tt));let q=Q(A);if(q!==y.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[q].usedTimes++;let yt=tt[y.__cacheKey];yt!==void 0&&(tt[y.__cacheKey].usedTimes--,yt.usedTimes===0&&B(A)),y.__cacheKey=q,y.__webglTexture=tt[q].texture}return V}function Zt(y,A,V){return Math.floor(Math.floor(y/V)/A)}function zt(y,A,V,Y){let q=y.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,Y,A.data);else{q.sort((it,ut)=>it.start-ut.start);let yt=0;for(let it=1;it<q.length;it++){let ut=q[yt],Nt=q[it],St=ut.start+ut.count,ct=Zt(Nt.start,A.width,4),Ht=Zt(ut.start,A.width,4);Nt.start<=St+1&&ct===Ht&&Zt(Nt.start+Nt.count-1,A.width,4)===ct?ut.count=Math.max(ut.count,Nt.start+Nt.count-ut.start):(++yt,q[yt]=Nt)}q.length=yt+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),bt=i.getParameter(i.UNPACK_SKIP_PIXELS),Mt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let it=0,ut=q.length;it<ut;it++){let Nt=q[it],St=Math.floor(Nt.start/4),ct=Math.ceil(Nt.count/4),Ht=St%A.width,L=Math.floor(St/A.width),st=ct,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Ht,L,st,at,V,Y,A.data)}y.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function Z(y,A,V){let Y=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=i.TEXTURE_3D);let tt=Lt(y,A),q=A.source;e.bindTexture(Y,y.__webglTexture,i.TEXTURE0+V);let yt=n.get(q);if(q.version!==yt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let rt=Kt.getPrimaries(Kt.workingColorSpace),bt=A.colorSpace===$e?null:Kt.getPrimaries(A.colorSpace),Mt=A.colorSpace===$e||rt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let it=w(A.image,!1,s.maxTextureSize);it=me(A,it);let ut=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),St=M(A.internalFormat,ut,Nt,A.colorSpace,A.isVideoTexture);Rt(Y,A);let ct,Ht=A.mipmaps,L=A.isVideoTexture!==!0,st=yt.__version===void 0||tt===!0,at=q.dataReady,At=C(A,it);if(A.isDepthTexture)St=v(A.format===os,A.type),st&&(L?e.texStorage2D(i.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,St,it.width,it.height,0,ut,Nt,null));else if(A.isDataTexture)if(Ht.length>0){L&&st&&e.texStorage2D(i.TEXTURE_2D,At,St,Ht[0].width,Ht[0].height);for(let et=0,j=Ht.length;et<j;et++)ct=Ht[et],L?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,Nt,ct.data):e.texImage2D(i.TEXTURE_2D,et,St,ct.width,ct.height,0,ut,Nt,ct.data);A.generateMipmaps=!1}else L?(st&&e.texStorage2D(i.TEXTURE_2D,At,St,it.width,it.height),at&&zt(A,it,ut,Nt)):e.texImage2D(i.TEXTURE_2D,0,St,it.width,it.height,0,ut,Nt,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){L&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,Ht[0].width,Ht[0].height,it.depth);for(let et=0,j=Ht.length;et<j;et++)if(ct=Ht[et],A.format!==Ie)if(ut!==null)if(L){if(at)if(A.layerUpdates.size>0){let xt=Pl(ct.width,ct.height,A.format,A.type);for(let Qt of A.layerUpdates){let ae=ct.data.subarray(Qt*xt/ct.data.BYTES_PER_ELEMENT,(Qt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Qt,ct.width,ct.height,1,ut,ae)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,St,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,ut,Nt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,St,ct.width,ct.height,it.depth,0,ut,Nt,ct.data)}else{L&&st&&e.texStorage2D(i.TEXTURE_2D,At,St,Ht[0].width,Ht[0].height);for(let et=0,j=Ht.length;et<j;et++)ct=Ht[et],A.format!==Ie?ut!==null?L?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,et,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,Nt,ct.data):e.texImage2D(i.TEXTURE_2D,et,St,ct.width,ct.height,0,ut,Nt,ct.data)}else if(A.isDataArrayTexture)if(L){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,it.width,it.height,it.depth),at)if(A.layerUpdates.size>0){let et=Pl(it.width,it.height,A.format,A.type);for(let j of A.layerUpdates){let xt=it.data.subarray(j*et/it.data.BYTES_PER_ELEMENT,(j+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ut,Nt,xt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Nt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,ut,Nt,it.data);else if(A.isData3DTexture)L?(st&&e.texStorage3D(i.TEXTURE_3D,At,St,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Nt,it.data)):e.texImage3D(i.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,ut,Nt,it.data);else if(A.isFramebufferTexture){if(st)if(L)e.texStorage2D(i.TEXTURE_2D,At,St,it.width,it.height);else{let et=it.width,j=it.height;for(let xt=0;xt<At;xt++)e.texImage2D(i.TEXTURE_2D,xt,St,et,j,0,ut,Nt,null),et>>=1,j>>=1}}else if(Ht.length>0){if(L&&st){let et=he(Ht[0]);e.texStorage2D(i.TEXTURE_2D,At,St,et.width,et.height)}for(let et=0,j=Ht.length;et<j;et++)ct=Ht[et],L?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut,Nt,ct):e.texImage2D(i.TEXTURE_2D,et,St,ut,Nt,ct);A.generateMipmaps=!1}else if(L){if(st){let et=he(it);e.texStorage2D(i.TEXTURE_2D,At,St,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Nt,it)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,Nt,it);g(A)&&f(Y),yt.__version=q.version,A.onUpdate&&A.onUpdate(A)}y.__version=A.version}function $(y,A,V){if(A.image.length!==6)return;let Y=Lt(y,A),tt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+V);let q=n.get(tt);if(tt.version!==q.__version||Y===!0){e.activeTexture(i.TEXTURE0+V);let yt=Kt.getPrimaries(Kt.workingColorSpace),rt=A.colorSpace===$e?null:Kt.getPrimaries(A.colorSpace),bt=A.colorSpace===$e||yt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,it=A.image[0]&&A.image[0].isDataTexture,ut=[];for(let j=0;j<6;j++)!Mt&&!it?ut[j]=w(A.image[j],!0,s.maxCubemapSize):ut[j]=it?A.image[j].image:A.image[j],ut[j]=me(A,ut[j]);let Nt=ut[0],St=r.convert(A.format,A.colorSpace),ct=r.convert(A.type),Ht=M(A.internalFormat,St,ct,A.colorSpace),L=A.isVideoTexture!==!0,st=q.__version===void 0||Y===!0,at=tt.dataReady,At=C(A,Nt);Rt(i.TEXTURE_CUBE_MAP,A);let et;if(Mt){L&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ht,Nt.width,Nt.height);for(let j=0;j<6;j++){et=ut[j].mipmaps;for(let xt=0;xt<et.length;xt++){let Qt=et[xt];A.format!==Ie?St!==null?L?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,Qt.width,Qt.height,St,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,Ht,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,Qt.width,Qt.height,St,ct,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,Ht,Qt.width,Qt.height,0,St,ct,Qt.data)}}}else{if(et=A.mipmaps,L&&st){et.length>0&&At++;let j=he(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(it){L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ut[j].width,ut[j].height,St,ct,ut[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,ut[j].width,ut[j].height,0,St,ct,ut[j].data);for(let xt=0;xt<et.length;xt++){let ae=et[xt].image[j].image;L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,ae.width,ae.height,St,ct,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,Ht,ae.width,ae.height,0,St,ct,ae.data)}}else{L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,ct,ut[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,St,ct,ut[j]);for(let xt=0;xt<et.length;xt++){let Qt=et[xt];L?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,St,ct,Qt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,Ht,St,ct,Qt.image[j])}}}g(A)&&f(i.TEXTURE_CUBE_MAP),q.__version=tt.version,A.onUpdate&&A.onUpdate(A)}y.__version=A.version}function pt(y,A,V,Y,tt,q){let yt=r.convert(V.format,V.colorSpace),rt=r.convert(V.type),bt=M(V.internalFormat,yt,rt,V.colorSpace),Mt=n.get(A),it=n.get(V);if(it.__renderTarget=A,!Mt.__hasExternalTextures){let ut=Math.max(1,A.width>>q),Nt=Math.max(1,A.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,bt,ut,Nt,A.depth,0,yt,rt,null):e.texImage2D(tt,q,bt,ut,Nt,0,yt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),ft(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,tt,it.__webglTexture,0,Vt(A)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,tt,it.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(y,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,y),A.depthBuffer){let Y=A.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,q=v(A.stencilBuffer,tt),yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Vt(A);ft(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,q,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,y)}else{let Y=A.textures;for(let tt=0;tt<Y.length;tt++){let q=Y[tt],yt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),bt=M(q.internalFormat,yt,rt,q.colorSpace),Mt=Vt(A);V&&ft(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,bt,A.width,A.height):ft(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,bt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,bt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(y,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),T(A.depthTexture,0);let tt=Y.__webglTexture,q=Vt(A);if(A.depthTexture.format===Yi)ft(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(A.depthTexture.format===os)ft(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function K(y){let A=n.get(y),V=y.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==y.depthTexture){let Y=y.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=Y}if(y.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=y.texture.mipmaps;Y&&Y.length>0?_t(A.__webglFramebuffer[0],y):_t(A.__webglFramebuffer,y)}else if(V){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=i.createRenderbuffer(),Et(A.__webglDepthbuffer[Y],y,!1);else{let tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{let Y=y.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Et(A.__webglDepthbuffer,y,!1);else{let tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(y,A,V){let Y=n.get(y);A!==void 0&&pt(Y.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&K(y)}function S(y){let A=y.texture,V=n.get(y),Y=n.get(A);y.addEventListener("dispose",P);let tt=y.textures,q=y.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=A.version,a.memory.textures++),q){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)V.__webglFramebuffer[rt][bt]=i.createFramebuffer()}else V.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<A.mipmaps.length;rt++)V.__webglFramebuffer[rt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let rt=0,bt=tt.length;rt<bt;rt++){let Mt=n.get(tt[rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ft(y)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<tt.length;rt++){let bt=tt[rt];V.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);let Mt=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),ut=M(bt.internalFormat,Mt,it,bt.colorSpace,y.isXRRenderTarget===!0),Nt=Vt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,ut,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(V.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,A);for(let rt=0;rt<6;rt++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)pt(V.__webglFramebuffer[rt][bt],y,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt);else pt(V.__webglFramebuffer[rt],y,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let rt=0,bt=tt.length;rt<bt;rt++){let Mt=tt[rt],it=n.get(Mt),ut=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ut=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Rt(ut,Mt),pt(V.__webglFramebuffer,y,Mt,i.COLOR_ATTACHMENT0+rt,ut,0),g(Mt)&&f(ut)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(rt=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Rt(rt,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)pt(V.__webglFramebuffer[bt],y,A,i.COLOR_ATTACHMENT0,rt,bt);else pt(V.__webglFramebuffer,y,A,i.COLOR_ATTACHMENT0,rt,0);g(A)&&f(rt),e.unbindTexture()}y.depthBuffer&&K(y)}function It(y){let A=y.textures;for(let V=0,Y=A.length;V<Y;V++){let tt=A[V];if(g(tt)){let q=b(y),yt=n.get(tt).__webglTexture;e.bindTexture(q,yt),f(q),e.unbindTexture()}}}let vt=[],wt=[];function dt(y){if(y.samples>0){if(ft(y)===!1){let A=y.textures,V=y.width,Y=y.height,tt=i.COLOR_BUFFER_BIT,q=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(y),rt=A.length>1;if(rt)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let bt=y.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let it=n.get(A[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,tt,i.NEAREST),l===!0&&(vt.length=0,wt.length=0,vt.push(i.COLOR_ATTACHMENT0+Mt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(vt.push(q),wt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let it=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let A=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Vt(y){return Math.min(s.maxSamples,y.samples)}function ft(y){let A=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ft(y){let A=a.render.frame;h.get(y)!==A&&(h.set(y,A),y.update())}function me(y,A){let V=y.colorSpace,Y=y.format,tt=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||V!==Dn&&V!==$e&&(Kt.getTransfer(V)===ne?(Y!==Ie||tt!==je)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function he(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=T,this.setTexture2DArray=I,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=mt,this.setupRenderTarget=S,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ft}function Tm(i,t){function e(n,s=$e){let r,a=Kt.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ml)return i.BYTE;if(n===Al)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===xl)return i.RGB;if(n===Ie)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===ls)return i.RED;if(n===va)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===ya)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ca)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===Na||n===Da||n===La||n===Ua||n===Fa||n===Oa||n===Qa||n===za||n===Va||n===ka||n===Ha||n===Wa||n===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ya||n===Ka||n===Ja||n===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cm=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Rm,fragmentShader:Cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,w=typeof XRWebGLBinding<"u",g=new Wl,f={},b=e.getContextAttributes(),M=null,v=null,C=[],R=[],P=new Dt,U=null,B=new ye;B.viewport=new oe;let _=new ye;_.viewport=new oe;let E=[B,_],D=new la,k=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=C[Z];return $===void 0&&($=new es,C[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=C[Z];return $===void 0&&($=new es,C[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=C[Z];return $===void 0&&($=new es,C[Z]=$),$.getHandSpace()};function T(Z){let $=R.indexOf(Z.inputSource);if($===-1)return;let pt=C[$];pt!==void 0&&(pt.update(Z.inputSource,Z.frame,c||a),pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<C.length;Z++){let $=R[Z];$!==null&&(R[Z]=null,C[Z].disconnect($))}k=null,Q=null,g.reset();for(let Z in f)delete f[Z];t.setRenderTarget(M),p=null,d=null,u=null,s=null,v=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",I),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(P),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Et=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=b.stencil?os:Yi,Et=b.stencil?as:ei);let K={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new rn(d.textureWidth,d.textureHeight,{format:Ie,type:je,depthTexture:new Gs(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new rn(p.framebufferWidth,p.framebufferHeight,{format:Ie,type:je,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Z){for(let $=0;$<Z.removed.length;$++){let pt=Z.removed[$],Et=R.indexOf(pt);Et>=0&&(R[Et]=null,C[Et].disconnect(pt))}for(let $=0;$<Z.added.length;$++){let pt=Z.added[$],Et=R.indexOf(pt);if(Et===-1){for(let K=0;K<C.length;K++)if(K>=R.length){R.push(pt),Et=K;break}else if(R[K]===null){R[K]=pt,Et=K;break}if(Et===-1)break}let _t=C[Et];_t&&_t.connect(pt)}}let N=new F,X=new F;function J(Z,$,pt){N.setFromMatrixPosition($.matrixWorld),X.setFromMatrixPosition(pt.matrixWorld);let Et=N.distanceTo(X),_t=$.projectionMatrix.elements,K=pt.projectionMatrix.elements,mt=_t[14]/(_t[10]-1),S=_t[14]/(_t[10]+1),It=(_t[9]+1)/_t[5],vt=(_t[9]-1)/_t[5],wt=(_t[8]-1)/_t[0],dt=(K[8]+1)/K[0],Vt=mt*wt,ft=mt*dt,Ft=Et/(-wt+dt),me=Ft*-wt;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(me),Z.translateZ(Ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_t[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let he=mt+Ft,y=S+Ft,A=Vt-me,V=ft+(Et-me),Y=It*S/y*he,tt=vt*S/y*he;Z.projectionMatrix.makePerspective(A,V,Y,tt,he,y),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ot(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let $=Z.near,pt=Z.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),D.near=_.near=B.near=$,D.far=_.far=B.far=pt,(k!==D.near||Q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,Q=D.far),D.layers.mask=Z.layers.mask|6,B.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let Et=Z.parent,_t=D.cameras;ot(D,Et);for(let K=0;K<_t.length;K++)ot(_t[K],Et);_t.length===2?J(D,B,_):D.projectionMatrix.copy(B.projectionMatrix),Rt(Z,D,Et)};function Rt(Z,$,pt){pt===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ki*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let Lt=null;function Zt(Z,$){if(h=$.getViewerPose(c||a),m=$,h!==null){let pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Et=!1;pt.length!==D.cameras.length&&(D.cameras.length=0,Et=!0);for(let S=0;S<pt.length;S++){let It=pt[S],vt=null;if(p!==null)vt=p.getViewport(It);else{let dt=u.getViewSubImage(d,It);vt=dt.viewport,S===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let wt=E[S];wt===void 0&&(wt=new ye,wt.layers.enable(S),wt.viewport=new oe,E[S]=wt),wt.matrix.fromArray(It.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(It.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(vt.x,vt.y,vt.width,vt.height),S===0&&(D.matrix.copy(wt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Et===!0&&D.cameras.push(wt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let S=u.getDepthInformation(pt[0]);S&&S.isValid&&S.texture&&g.init(S,s.renderState)}if(_t&&_t.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let S=0;S<pt.length;S++){let It=pt[S].camera;if(It){let vt=f[It];vt||(vt=new Xs,f[It]=vt);let wt=u.getCameraImage(It);vt.sourceTexture=wt}}}}for(let pt=0;pt<C.length;pt++){let Et=R[pt],_t=C[pt];Et!==null&&_t!==void 0&&_t.update(Et,$,c||a)}Lt&&Lt(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let zt=new au;zt.setAnimationLoop(Zt),this.setAnimationLoop=function(Z){Lt=Z},this.dispose=function(){}}},Si=new dn,Pm=new Yt;function Im(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Tl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,b,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),w(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,b,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ue&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ue&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),M=b.envMap,v=b.envMapRotation;M&&(g.envMap.value=M,Si.copy(v),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(Si)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ue&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function w(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let C=M.program;n.updateUBOMapping(b,C);let R=t.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function h(b){let M=u();b.__bindingPointIndex=M;let v=i.createBuffer(),C=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],v=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,P=v.length;R<P;R++){let U=Array.isArray(v[R])?v[R]:[v[R]];for(let B=0,_=U.length;B<_;B++){let E=U[B];if(p(E,R,B,C)===!0){let D=E.__offset,k=Array.isArray(E.value)?E.value:[E.value],Q=0;for(let T=0;T<k.length;T++){let I=k[T],W=w(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,D+Q,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,Q),Q+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,v,C){let R=b.value,P=M+"_"+v;if(C[P]===void 0)return typeof R=="number"||typeof R=="boolean"?C[P]=R:C[P]=R.clone(),!0;{let U=C[P];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return C[P]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function m(b){let M=b.uniforms,v=0,C=16;for(let P=0,U=M.length;P<U;P++){let B=Array.isArray(M[P])?M[P]:[M[P]];for(let _=0,E=B.length;_<E;_++){let D=B[_],k=Array.isArray(D.value)?D.value:[D.value];for(let Q=0,T=k.length;Q<T;Q++){let I=k[Q],W=w(I),N=v%C,X=N%W.boundary,J=N+X;v+=X,J!==0&&C-J<W.storage&&(v+=C-J),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=W.storage}}}let R=v%C;return R>0&&(v+=C-R),b.__size=v,b.__cache={},this}function w(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var io=class{constructor(t={}){let{canvas:e=Nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),w=new Int32Array(4),g=null,f=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=Re;let R=0,P=0,U=null,B=-1,_=null,E=new oe,D=new oe,k=null,Q=new Ot(0),T=0,I=e.width,W=e.height,N=1,X=null,J=null,ot=new oe(0,0,I,W),Rt=new oe(0,0,I,W),Lt=!1,Zt=new Kn,zt=!1,Z=!1,$=new Yt,pt=new F,Et=new oe,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function mt(){return U===null?N:1}let S=n;function It(x,O){return e.getContext(x,O)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",et,!1),S===null){let O="webgl2";if(S=It(O,x),S===null)throw It(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let vt,wt,dt,Vt,ft,Ft,me,he,y,A,V,Y,tt,q,yt,rt,bt,Mt,it,ut,Nt,St,ct,Ht;function L(){vt=new J0(S),vt.init(),St=new Tm(S,vt),wt=new W0(S,vt,t,St),dt=new Sm(S,vt),wt.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),Vt=new tg(S),ft=new fm,Ft=new Em(S,vt,dt,ft,wt,St,Vt),me=new X0(v),he=new K0(v),y=new af(S),ct=new k0(S,y),A=new j0(S,y,Vt,ct),V=new ng(S,A,y,Vt),it=new eg(S,wt,Ft),rt=new G0(ft),Y=new dm(v,me,he,vt,wt,ct,rt),tt=new Im(v,ft),q=new gm,yt=new xm(vt),Mt=new V0(v,me,he,dt,V,p,l),bt=new bm(v,V,wt),Ht=new Nm(S,Vt,wt,dt),ut=new H0(S,vt,Vt),Nt=new $0(S,vt,Vt),Vt.programs=Y.programs,v.capabilities=wt,v.extensions=vt,v.properties=ft,v.renderLists=q,v.shadowMap=bt,v.state=dt,v.info=Vt}L();let st=new Gl(v,S);this.xr=st,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let x=vt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=vt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(x){x!==void 0&&(N=x,this.setSize(I,W,!1))},this.getSize=function(x){return x.set(I,W)},this.setSize=function(x,O,H=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=x,W=O,e.width=Math.floor(x*N),e.height=Math.floor(O*N),H===!0&&(e.style.width=x+"px",e.style.height=O+"px"),this.setViewport(0,0,x,O)},this.getDrawingBufferSize=function(x){return x.set(I*N,W*N).floor()},this.setDrawingBufferSize=function(x,O,H){I=x,W=O,N=H,e.width=Math.floor(x*H),e.height=Math.floor(O*H),this.setViewport(0,0,x,O)},this.getCurrentViewport=function(x){return x.copy(E)},this.getViewport=function(x){return x.copy(ot)},this.setViewport=function(x,O,H,G){x.isVector4?ot.set(x.x,x.y,x.z,x.w):ot.set(x,O,H,G),dt.viewport(E.copy(ot).multiplyScalar(N).round())},this.getScissor=function(x){return x.copy(Rt)},this.setScissor=function(x,O,H,G){x.isVector4?Rt.set(x.x,x.y,x.z,x.w):Rt.set(x,O,H,G),dt.scissor(D.copy(Rt).multiplyScalar(N).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(x){dt.setScissorTest(Lt=x)},this.setOpaqueSort=function(x){X=x},this.setTransparentSort=function(x){J=x},this.getClearColor=function(x){return x.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(x=!0,O=!0,H=!0){let G=0;if(x){let z=!1;if(U!==null){let nt=U.texture.format;z=nt===ba||nt===ya||nt===va}if(z){let nt=U.texture.type,ht=nt===je||nt===ei||nt===rs||nt===as||nt===wa||nt===xa,Bt=Mt.getClearColor(),gt=Mt.getClearAlpha(),Pt=Bt.r,Ut=Bt.g,Tt=Bt.b;ht?(m[0]=Pt,m[1]=Ut,m[2]=Tt,m[3]=gt,S.clearBufferuiv(S.COLOR,0,m)):(w[0]=Pt,w[1]=Ut,w[2]=Tt,w[3]=gt,S.clearBufferiv(S.COLOR,0,w))}else G|=S.COLOR_BUFFER_BIT}O&&(G|=S.DEPTH_BUFFER_BIT),H&&(G|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Mt.dispose(),q.dispose(),yt.dispose(),ft.dispose(),me.dispose(),he.dispose(),V.dispose(),ct.dispose(),Ht.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",An),st.removeEventListener("sessionend",Ac),li.stop()};function at(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let x=Vt.autoReset,O=bt.enabled,H=bt.autoUpdate,G=bt.needsUpdate,z=bt.type;L(),Vt.autoReset=x,bt.enabled=O,bt.autoUpdate=H,bt.needsUpdate=G,bt.type=z}function et(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function j(x){let O=x.target;O.removeEventListener("dispose",j),xt(O)}function xt(x){Qt(x),ft.remove(x)}function Qt(x){let O=ft.get(x).programs;O!==void 0&&(O.forEach(function(H){Y.releaseProgram(H)}),x.isShaderMaterial&&Y.releaseShaderCache(x))}this.renderBufferDirect=function(x,O,H,G,z,nt){O===null&&(O=_t);let ht=z.isMesh&&z.matrixWorld.determinant()<0,Bt=ed(x,O,H,G,z);dt.setMaterial(G,ht);let gt=H.index,Pt=1;if(G.wireframe===!0){if(gt=A.getWireframeAttribute(H),gt===void 0)return;Pt=2}let Ut=H.drawRange,Tt=H.attributes.position,Xt=Ut.start*Pt,ie=(Ut.start+Ut.count)*Pt;nt!==null&&(Xt=Math.max(Xt,nt.start*Pt),ie=Math.min(ie,(nt.start+nt.count)*Pt)),gt!==null?(Xt=Math.max(Xt,0),ie=Math.min(ie,gt.count)):Tt!=null&&(Xt=Math.max(Xt,0),ie=Math.min(ie,Tt.count));let ge=ie-Xt;if(ge<0||ge===1/0)return;ct.setup(z,G,Bt,H,gt);let le,re=ut;if(gt!==null&&(le=y.get(gt),re=Nt,re.setIndex(le)),z.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*mt()),re.setMode(S.LINES)):re.setMode(S.TRIANGLES);else if(z.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),dt.setLineWidth(Ct*mt()),z.isLineSegments?re.setMode(S.LINES):z.isLineLoop?re.setMode(S.LINE_LOOP):re.setMode(S.LINE_STRIP)}else z.isPoints?re.setMode(S.POINTS):z.isSprite&&re.setMode(S.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))re.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,de=z._multiDrawCounts,Jt=z._multiDrawCount,Ge=gt?y.get(gt).bytesPerElement:1,Ni=ft.get(G).currentProgram.getUniforms();for(let Xe=0;Xe<Jt;Xe++)Ni.setValue(S,"_gl_DrawID",Xe),re.render(Ct[Xe]/Ge,de[Xe])}else if(z.isInstancedMesh)re.renderInstances(Xt,ge,z.count);else if(H.isInstancedBufferGeometry){let Ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,de=Math.min(H.instanceCount,Ct);re.renderInstances(Xt,ge,de)}else re.render(Xt,ge)};function ae(x,O,H){x.transparent===!0&&x.side===Je&&x.forceSinglePass===!1?(x.side=Ue,x.needsUpdate=!0,xr(x,O,H),x.side=un,x.needsUpdate=!0,xr(x,O,H),x.side=Je):xr(x,O,H)}this.compile=function(x,O,H=null){H===null&&(H=x),f=yt.get(H),f.init(O),M.push(f),H.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),x!==H&&x.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let G=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let nt=z.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){let Bt=nt[ht];ae(Bt,H,z),G.add(Bt)}else ae(nt,H,z),G.add(nt)}),f=M.pop(),G},this.compileAsync=function(x,O,H=null){let G=this.compile(x,O,H);return new Promise(z=>{function nt(){if(G.forEach(function(ht){ft.get(ht).currentProgram.isReady()&&G.delete(ht)}),G.size===0){z(x);return}setTimeout(nt,10)}vt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let te=null;function Mn(x){te&&te(x)}function An(){li.stop()}function Ac(){li.start()}let li=new au;li.setAnimationLoop(Mn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(x){te=x,st.setAnimationLoop(x),x===null?li.stop():li.start()},st.addEventListener("sessionstart",An),st.addEventListener("sessionend",Ac),this.render=function(x,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),x.isScene===!0&&x.onBeforeRender(v,x,O,U),f=yt.get(x,M.length),f.init(O),M.push(f),$.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Zt.setFromProjectionMatrix($,hn,O.reversedDepth),Z=this.localClippingEnabled,zt=rt.init(this.clippingPlanes,Z),g=q.get(x,b.length),g.init(),b.push(g),st.enabled===!0&&st.isPresenting===!0){let nt=v.xr.getDepthSensingMesh();nt!==null&&Po(nt,O,-1/0,v.sortObjects)}Po(x,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(X,J),K=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,K&&Mt.addToRenderList(g,x),this.info.render.frame++,zt===!0&&rt.beginShadows();let H=f.state.shadowsArray;bt.render(H,x,O),zt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,z=g.transmissive;if(f.setupLights(),O.isArrayCamera){let nt=O.cameras;if(z.length>0)for(let ht=0,Bt=nt.length;ht<Bt;ht++){let gt=nt[ht];_c(G,z,x,gt)}K&&Mt.render(x);for(let ht=0,Bt=nt.length;ht<Bt;ht++){let gt=nt[ht];Bc(g,x,gt,gt.viewport)}}else z.length>0&&_c(G,z,x,O),K&&Mt.render(x),Bc(g,x,O);U!==null&&P===0&&(Ft.updateMultisampleRenderTarget(U),Ft.updateRenderTargetMipmap(U)),x.isScene===!0&&x.onAfterRender(v,x,O),ct.resetDefaultState(),B=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],zt===!0&&rt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Po(x,O,H,G){if(x.visible===!1)return;if(x.layers.test(O.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(O);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Zt.intersectsSprite(x)){G&&Et.setFromMatrixPosition(x.matrixWorld).applyMatrix4($);let ht=V.update(x),Bt=x.material;Bt.visible&&g.push(x,ht,Bt,H,Et.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Zt.intersectsObject(x))){let ht=V.update(x),Bt=x.material;if(G&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Et.copy(x.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Et.copy(ht.boundingSphere.center)),Et.applyMatrix4(x.matrixWorld).applyMatrix4($)),Array.isArray(Bt)){let gt=ht.groups;for(let Pt=0,Ut=gt.length;Pt<Ut;Pt++){let Tt=gt[Pt],Xt=Bt[Tt.materialIndex];Xt&&Xt.visible&&g.push(x,ht,Xt,H,Et.z,Tt)}}else Bt.visible&&g.push(x,ht,Bt,H,Et.z,null)}}let nt=x.children;for(let ht=0,Bt=nt.length;ht<Bt;ht++)Po(nt[ht],O,H,G)}function Bc(x,O,H,G){let z=x.opaque,nt=x.transmissive,ht=x.transparent;f.setupLightsView(H),zt===!0&&rt.setGlobalState(v.clippingPlanes,H),G&&dt.viewport(E.copy(G)),z.length>0&&wr(z,O,H),nt.length>0&&wr(nt,O,H),ht.length>0&&wr(ht,O,H),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function _c(x,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new rn(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?ni:je,minFilter:He,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let nt=f.state.transmissionRenderTarget[G.id],ht=G.viewport||E;nt.setSize(ht.z*v.transmissionResolutionScale,ht.w*v.transmissionResolutionScale);let Bt=v.getRenderTarget(),gt=v.getActiveCubeFace(),Pt=v.getActiveMipmapLevel();v.setRenderTarget(nt),v.getClearColor(Q),T=v.getClearAlpha(),T<1&&v.setClearColor(16777215,.5),v.clear(),K&&Mt.render(H);let Ut=v.toneMapping;v.toneMapping=Un;let Tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),zt===!0&&rt.setGlobalState(v.clippingPlanes,G),wr(x,H,G),Ft.updateMultisampleRenderTarget(nt),Ft.updateRenderTargetMipmap(nt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ie=0,ge=O.length;ie<ge;ie++){let le=O[ie],re=le.object,Ct=le.geometry,de=le.material,Jt=le.group;if(de.side===Je&&re.layers.test(G.layers)){let Ge=de.side;de.side=Ue,de.needsUpdate=!0,wc(re,H,G,Ct,de,Jt),de.side=Ge,de.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ft.updateMultisampleRenderTarget(nt),Ft.updateRenderTargetMipmap(nt))}v.setRenderTarget(Bt,gt,Pt),v.setClearColor(Q,T),Tt!==void 0&&(G.viewport=Tt),v.toneMapping=Ut}function wr(x,O,H){let G=O.isScene===!0?O.overrideMaterial:null;for(let z=0,nt=x.length;z<nt;z++){let ht=x[z],Bt=ht.object,gt=ht.geometry,Pt=ht.group,Ut=ht.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),Bt.layers.test(H.layers)&&wc(Bt,O,H,gt,Ut,Pt)}}function wc(x,O,H,G,z,nt){x.onBeforeRender(v,O,H,G,z,nt),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(v,O,H,G,x,nt),z.transparent===!0&&z.side===Je&&z.forceSinglePass===!1?(z.side=Ue,z.needsUpdate=!0,v.renderBufferDirect(H,O,G,z,x,nt),z.side=un,z.needsUpdate=!0,v.renderBufferDirect(H,O,G,z,x,nt),z.side=Je):v.renderBufferDirect(H,O,G,z,x,nt),x.onAfterRender(v,O,H,G,z,nt)}function xr(x,O,H){O.isScene!==!0&&(O=_t);let G=ft.get(x),z=f.state.lights,nt=f.state.shadowsArray,ht=z.state.version,Bt=Y.getParameters(x,z.state,nt,O,H),gt=Y.getProgramCacheKey(Bt),Pt=G.programs;G.environment=x.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(x.isMeshStandardMaterial?he:me).get(x.envMap||G.environment),G.envMapRotation=G.environment!==null&&x.envMap===null?O.environmentRotation:x.envMapRotation,Pt===void 0&&(x.addEventListener("dispose",j),Pt=new Map,G.programs=Pt);let Ut=Pt.get(gt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===ht)return vc(x,Bt),Ut}else Bt.uniforms=Y.getUniforms(x),x.onBeforeCompile(Bt,v),Ut=Y.acquireProgram(Bt,gt),Pt.set(gt,Ut),G.uniforms=Bt.uniforms;let Tt=G.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Tt.clippingPlanes=rt.uniform),vc(x,Bt),G.needsLights=id(x),G.lightsStateVersion=ht,G.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.directionalShadowMap.value=z.state.directionalShadowMap,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotShadowMap.value=z.state.spotShadowMap,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMap.value=z.state.pointShadowMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function xc(x){if(x.uniformsList===null){let O=x.currentProgram.getUniforms();x.uniformsList=fs.seqWithValue(O.seq,x.uniforms)}return x.uniformsList}function vc(x,O){let H=ft.get(x);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function ed(x,O,H,G,z){O.isScene!==!0&&(O=_t),Ft.resetTextureUnits();let nt=O.fog,ht=G.isMeshStandardMaterial?O.environment:null,Bt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Dn,gt=(G.isMeshStandardMaterial?he:me).get(G.envMap||ht),Pt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ut=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!H.morphAttributes.position,Xt=!!H.morphAttributes.normal,ie=!!H.morphAttributes.color,ge=Un;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ge=v.toneMapping);let le=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=le!==void 0?le.length:0,Ct=ft.get(G),de=f.state.lights;if(zt===!0&&(Z===!0||x!==_)){let De=x===_&&G.id===B;rt.setState(G,x,De)}let Jt=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==de.state.version||Ct.outputColorSpace!==Bt||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==gt||G.fog===!0&&Ct.fog!==nt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Tt||Ct.morphNormals!==Xt||Ct.morphColors!==ie||Ct.toneMapping!==ge||Ct.morphTargetsCount!==re)&&(Jt=!0):(Jt=!0,Ct.__version=G.version);let Ge=Ct.currentProgram;Jt===!0&&(Ge=xr(G,O,z));let Ni=!1,Xe=!1,vs=!1,fe=Ge.getUniforms(),en=Ct.uniforms;if(dt.useProgram(Ge.program)&&(Ni=!0,Xe=!0,vs=!0),G.id!==B&&(B=G.id,Xe=!0),Ni||_!==x){dt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),fe.setValue(S,"projectionMatrix",x.projectionMatrix),fe.setValue(S,"viewMatrix",x.matrixWorldInverse);let Fe=fe.map.cameraPosition;Fe!==void 0&&Fe.setValue(S,pt.setFromMatrixPosition(x.matrixWorld)),wt.logarithmicDepthBuffer&&fe.setValue(S,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&fe.setValue(S,"isOrthographic",x.isOrthographicCamera===!0),_!==x&&(_=x,Xe=!0,vs=!0)}if(z.isSkinnedMesh){fe.setOptional(S,z,"bindMatrix"),fe.setOptional(S,z,"bindMatrixInverse");let De=z.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),fe.setValue(S,"boneTexture",De.boneTexture,Ft))}z.isBatchedMesh&&(fe.setOptional(S,z,"batchingTexture"),fe.setValue(S,"batchingTexture",z._matricesTexture,Ft),fe.setOptional(S,z,"batchingIdTexture"),fe.setValue(S,"batchingIdTexture",z._indirectTexture,Ft),fe.setOptional(S,z,"batchingColorTexture"),z._colorsTexture!==null&&fe.setValue(S,"batchingColorTexture",z._colorsTexture,Ft));let nn=H.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&it.update(z,H,Ge),(Xe||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,fe.setValue(S,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(en.envMap.value=gt,en.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),Xe&&(fe.setValue(S,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&nd(en,vs),nt&&G.fog===!0&&tt.refreshFogUniforms(en,nt),tt.refreshMaterialUniforms(en,G,N,W,f.state.transmissionRenderTarget[x.id]),fs.upload(S,xc(Ct),en,Ft)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fs.upload(S,xc(Ct),en,Ft),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&fe.setValue(S,"center",z.center),fe.setValue(S,"modelViewMatrix",z.modelViewMatrix),fe.setValue(S,"normalMatrix",z.normalMatrix),fe.setValue(S,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let De=G.uniformsGroups;for(let Fe=0,Io=De.length;Fe<Io;Fe++){let ci=De[Fe];Ht.update(ci,Ge),Ht.bind(ci,Ge)}}return Ge}function nd(x,O){x.ambientLightColor.needsUpdate=O,x.lightProbe.needsUpdate=O,x.directionalLights.needsUpdate=O,x.directionalLightShadows.needsUpdate=O,x.pointLights.needsUpdate=O,x.pointLightShadows.needsUpdate=O,x.spotLights.needsUpdate=O,x.spotLightShadows.needsUpdate=O,x.rectAreaLights.needsUpdate=O,x.hemisphereLights.needsUpdate=O}function id(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(x,O,H){let G=ft.get(x);G.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ft.get(x.texture).__webglTexture=O,ft.get(x.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,O){let H=ft.get(x);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};let sd=S.createFramebuffer();this.setRenderTarget=function(x,O=0,H=0){U=x,R=O,P=H;let G=!0,z=null,nt=!1,ht=!1;if(x){let gt=ft.get(x);if(gt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(S.FRAMEBUFFER,null),G=!1;else if(gt.__webglFramebuffer===void 0)Ft.setupRenderTarget(x);else if(gt.__hasExternalTextures)Ft.rebindTextures(x,ft.get(x.texture).__webglTexture,ft.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Tt=x.depthTexture;if(gt.__boundDepthTexture!==Tt){if(Tt!==null&&ft.has(Tt)&&(x.width!==Tt.image.width||x.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(x)}}let Pt=x.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ht=!0);let Ut=ft.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?z=Ut[O][H]:z=Ut[O],nt=!0):x.samples>0&&Ft.useMultisampledRTT(x)===!1?z=ft.get(x).__webglMultisampledFramebuffer:Array.isArray(Ut)?z=Ut[H]:z=Ut,E.copy(x.viewport),D.copy(x.scissor),k=x.scissorTest}else E.copy(ot).multiplyScalar(N).floor(),D.copy(Rt).multiplyScalar(N).floor(),k=Lt;if(H!==0&&(z=sd),dt.bindFramebuffer(S.FRAMEBUFFER,z)&&G&&dt.drawBuffers(x,z),dt.viewport(E),dt.scissor(D),dt.setScissorTest(k),nt){let gt=ft.get(x.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,H)}else if(ht){let gt=O;for(let Pt=0;Pt<x.textures.length;Pt++){let Ut=ft.get(x.textures[Pt]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,H,gt)}}else if(x!==null&&H!==0){let gt=ft.get(x.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,gt.__webglTexture,H)}B=-1},this.readRenderTargetPixels=function(x,O,H,G,z,nt,ht,Bt=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ft.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ht!==void 0&&(gt=gt[ht]),gt){dt.bindFramebuffer(S.FRAMEBUFFER,gt);try{let Pt=x.textures[Bt],Ut=Pt.format,Tt=Pt.type;if(!wt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=x.width-G&&H>=0&&H<=x.height-z&&(x.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Bt),S.readPixels(O,H,G,z,St.convert(Ut),St.convert(Tt),nt))}finally{let Pt=U!==null?ft.get(U).__webglFramebuffer:null;dt.bindFramebuffer(S.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(x,O,H,G,z,nt,ht,Bt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ft.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ht!==void 0&&(gt=gt[ht]),gt)if(O>=0&&O<=x.width-G&&H>=0&&H<=x.height-z){dt.bindFramebuffer(S.FRAMEBUFFER,gt);let Pt=x.textures[Bt],Ut=Pt.format,Tt=Pt.type;if(!wt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Xt),S.bufferData(S.PIXEL_PACK_BUFFER,nt.byteLength,S.STREAM_READ),x.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Bt),S.readPixels(O,H,G,z,St.convert(Ut),St.convert(Tt),0);let ie=U!==null?ft.get(U).__webglFramebuffer:null;dt.bindFramebuffer(S.FRAMEBUFFER,ie);let ge=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Dh(S,ge,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Xt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,nt),S.deleteBuffer(Xt),S.deleteSync(ge),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,O=null,H=0){let G=Math.pow(2,-H),z=Math.floor(x.image.width*G),nt=Math.floor(x.image.height*G),ht=O!==null?O.x:0,Bt=O!==null?O.y:0;Ft.setTexture2D(x,0),S.copyTexSubImage2D(S.TEXTURE_2D,H,0,0,ht,Bt,z,nt),dt.unbindTexture()};let rd=S.createFramebuffer(),ad=S.createFramebuffer();this.copyTextureToTexture=function(x,O,H=null,G=null,z=0,nt=null){nt===null&&(z!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=z,z=0):nt=0);let ht,Bt,gt,Pt,Ut,Tt,Xt,ie,ge,le=x.isCompressedTexture?x.mipmaps[nt]:x.image;if(H!==null)ht=H.max.x-H.min.x,Bt=H.max.y-H.min.y,gt=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,Ut=H.min.y,Tt=H.isBox3?H.min.z:0;else{let nn=Math.pow(2,-z);ht=Math.floor(le.width*nn),Bt=Math.floor(le.height*nn),x.isDataArrayTexture?gt=le.depth:x.isData3DTexture?gt=Math.floor(le.depth*nn):gt=1,Pt=0,Ut=0,Tt=0}G!==null?(Xt=G.x,ie=G.y,ge=G.z):(Xt=0,ie=0,ge=0);let re=St.convert(O.format),Ct=St.convert(O.type),de;O.isData3DTexture?(Ft.setTexture3D(O,0),de=S.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ft.setTexture2DArray(O,0),de=S.TEXTURE_2D_ARRAY):(Ft.setTexture2D(O,0),de=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,O.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,O.unpackAlignment);let Jt=S.getParameter(S.UNPACK_ROW_LENGTH),Ge=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Ni=S.getParameter(S.UNPACK_SKIP_PIXELS),Xe=S.getParameter(S.UNPACK_SKIP_ROWS),vs=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,le.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,le.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Pt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Ut),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Tt);let fe=x.isDataArrayTexture||x.isData3DTexture,en=O.isDataArrayTexture||O.isData3DTexture;if(x.isDepthTexture){let nn=ft.get(x),De=ft.get(O),Fe=ft.get(nn.__renderTarget),Io=ft.get(De.__renderTarget);dt.bindFramebuffer(S.READ_FRAMEBUFFER,Fe.__webglFramebuffer),dt.bindFramebuffer(S.DRAW_FRAMEBUFFER,Io.__webglFramebuffer);for(let ci=0;ci<gt;ci++)fe&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ft.get(x).__webglTexture,z,Tt+ci),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ft.get(O).__webglTexture,nt,ge+ci)),S.blitFramebuffer(Pt,Ut,ht,Bt,Xt,ie,ht,Bt,S.DEPTH_BUFFER_BIT,S.NEAREST);dt.bindFramebuffer(S.READ_FRAMEBUFFER,null),dt.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||ft.has(x)){let nn=ft.get(x),De=ft.get(O);dt.bindFramebuffer(S.READ_FRAMEBUFFER,rd),dt.bindFramebuffer(S.DRAW_FRAMEBUFFER,ad);for(let Fe=0;Fe<gt;Fe++)fe?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,nn.__webglTexture,z,Tt+Fe):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,nn.__webglTexture,z),en?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,De.__webglTexture,nt,ge+Fe):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,De.__webglTexture,nt),z!==0?S.blitFramebuffer(Pt,Ut,ht,Bt,Xt,ie,ht,Bt,S.COLOR_BUFFER_BIT,S.NEAREST):en?S.copyTexSubImage3D(de,nt,Xt,ie,ge+Fe,Pt,Ut,ht,Bt):S.copyTexSubImage2D(de,nt,Xt,ie,Pt,Ut,ht,Bt);dt.bindFramebuffer(S.READ_FRAMEBUFFER,null),dt.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else en?x.isDataTexture||x.isData3DTexture?S.texSubImage3D(de,nt,Xt,ie,ge,ht,Bt,gt,re,Ct,le.data):O.isCompressedArrayTexture?S.compressedTexSubImage3D(de,nt,Xt,ie,ge,ht,Bt,gt,re,le.data):S.texSubImage3D(de,nt,Xt,ie,ge,ht,Bt,gt,re,Ct,le):x.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,nt,Xt,ie,ht,Bt,re,Ct,le.data):x.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,nt,Xt,ie,le.width,le.height,re,le.data):S.texSubImage2D(S.TEXTURE_2D,nt,Xt,ie,ht,Bt,re,Ct,le);S.pixelStorei(S.UNPACK_ROW_LENGTH,Jt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ge),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ni),S.pixelStorei(S.UNPACK_SKIP_ROWS,Xe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,vs),nt===0&&O.generateMipmaps&&S.generateMipmap(de),dt.unbindTexture()},this.initRenderTarget=function(x){ft.get(x).__webglFramebuffer===void 0&&Ft.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ft.setTextureCube(x,0):x.isData3DTexture?Ft.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ft.setTexture2DArray(x,0):Ft.setTexture2D(x,0),dt.unbindTexture()},this.resetState=function(){R=0,P=0,U=null,dt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var tn=Uint8Array,ms=Uint16Array,Dm=Int32Array,uu=new tn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),du=new tn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Lm=new tn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fu=function(i,t){for(var e=new ms(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Dm(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},pu=fu(uu,2),gu=pu.b,Um=pu.r;gu[28]=258,Um[258]=28;var mu=fu(du,0),Fm=mu.b,uw=mu.r,Yl=new ms(32768);for(jt=0;jt<32768;++jt)Fn=(jt&43690)>>1|(jt&21845)<<1,Fn=(Fn&52428)>>2|(Fn&13107)<<2,Fn=(Fn&61680)>>4|(Fn&3855)<<4,Yl[jt]=((Fn&65280)>>8|(Fn&255)<<8)>>1;var Fn,jt,ur=(function(i,t,e){for(var n=i.length,s=0,r=new ms(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new ms(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new ms(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Yl[u]>>l]=c}else for(o=new ms(n),s=0;s<n;++s)i[s]&&(o[s]=Yl[a[i[s]-1]++]>>15-i[s]);return o}),dr=new tn(288);for(jt=0;jt<144;++jt)dr[jt]=8;var jt;for(jt=144;jt<256;++jt)dr[jt]=9;var jt;for(jt=256;jt<280;++jt)dr[jt]=7;var jt;for(jt=280;jt<288;++jt)dr[jt]=8;var jt,Au=new tn(32);for(jt=0;jt<32;++jt)Au[jt]=5;var jt;var Om=ur(dr,9,1);var Qm=ur(Au,5,1),ql=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},pn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Zl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},zm=function(i){return(i+7)/8|0},Vm=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new tn(i.subarray(t,e))};var km=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],gn=function(i,t,e){var n=new Error(t||km[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,gn),!e)throw n;return n},Hm=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new tn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new tn(s*3));var c=function(K){var mt=e.length;if(K>mt){var S=new tn(Math.max(mt*2,K));S.set(e),e=S}},h=t.f||0,u=t.p||0,d=t.b||0,p=t.l,m=t.d,w=t.m,g=t.n,f=s*8;do{if(!p){h=pn(i,u,1);var b=pn(i,u+1,3);if(u+=3,b)if(b==1)p=Om,m=Qm,w=9,g=5;else if(b==2){var R=pn(i,u,31)+257,P=pn(i,u+10,15)+4,U=R+pn(i,u+5,31)+1;u+=14;for(var B=new tn(U),_=new tn(19),E=0;E<P;++E)_[Lm[E]]=pn(i,u+E*3,7);u+=P*3;for(var D=ql(_),k=(1<<D)-1,Q=ur(_,D,1),E=0;E<U;){var T=Q[pn(i,u,k)];u+=T&15;var M=T>>4;if(M<16)B[E++]=M;else{var I=0,W=0;for(M==16?(W=3+pn(i,u,3),u+=2,I=B[E-1]):M==17?(W=3+pn(i,u,7),u+=3):M==18&&(W=11+pn(i,u,127),u+=7);W--;)B[E++]=I}}var N=B.subarray(0,R),X=B.subarray(R);w=ql(N),g=ql(X),p=ur(N,w,1),m=ur(X,g,1)}else gn(1);else{var M=zm(u)+4,v=i[M-4]|i[M-3]<<8,C=M+v;if(C>s){l&&gn(0);break}o&&c(d+v),e.set(i.subarray(M,C),d),t.b=d+=v,t.p=u=C*8,t.f=h;continue}if(u>f){l&&gn(0);break}}o&&c(d+131072);for(var J=(1<<w)-1,ot=(1<<g)-1,Rt=u;;Rt=u){var I=p[Zl(i,u)&J],Lt=I>>4;if(u+=I&15,u>f){l&&gn(0);break}if(I||gn(2),Lt<256)e[d++]=Lt;else if(Lt==256){Rt=u,p=null;break}else{var Zt=Lt-254;if(Lt>264){var E=Lt-257,zt=uu[E];Zt=pn(i,u,(1<<zt)-1)+gu[E],u+=zt}var Z=m[Zl(i,u)&ot],$=Z>>4;Z||gn(3),u+=Z&15;var X=Fm[$];if($>3){var zt=du[$];X+=Zl(i,u)&(1<<zt)-1,u+=zt}if(u>f){l&&gn(0);break}o&&c(d+131072);var pt=d+Zt;if(d<X){var Et=r-X,_t=Math.min(X,pt);for(Et+d<0&&gn(3);d<_t;++d)e[d]=n[Et+d]}for(;d<pt;++d)e[d]=e[d-X]}}t.l=p,t.p=Rt,t.b=d,t.f=h,p&&(h=1,t.m=w,t.d=m,t.n=g)}while(!h);return d!=e.length&&a?Vm(e,0,d):e.subarray(0,d)};var Wm=new tn(0);var Gm=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&gn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Xm=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Kl(i,t){var e=Gm(i);return e+8>i.length&&gn(6,"invalid gzip data"),Hm(i.subarray(e,-8),{i:2},t&&t.out||new tn(Xm(i)),t&&t.dictionary)}var qm=typeof TextDecoder<"u"&&new TextDecoder,Zm=0;try{qm.decode(Wm,{stream:!0}),Zm=1}catch{}var $t=(i,t=document)=>t.querySelector(i),fr=(i,t=document)=>Array.from(t.querySelectorAll(i)),Jl=(i,t=!1)=>"./site/img/"+i+(t?"-sm":"")+".webp",Ym={back:"M20 12H4m7-7-7 7 7 7",next:"M4 12H20m-7-7 7 7-7 7",out:"M5 19 19 5M5 5h14v14",v:"m6 9 6 6 6-6",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",board:"M3 3h8v18H3zM14 3h7v18h-7zM5 7h4m-4 3h4m7 5h3m-3 3h3",cube:"M12 1 2 6.5v11L12 23l10-5.5v-11zM2 6.5 12 12l10-5.5M12 12v11",layers:"m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5",compass:"M12 3 5 21l7-5 7 5ZM12 3v13",map:"M2 5l6-2 8 2 6-2v16l-6 2-8-2-6 2zM8 3v16m8-14v16",menu:"M2 6h20M2 12h20M2 18h12",close:"M5 5l14 14M5 19 19 5",plus:"M4 12h16M12 4v16",minus:"M4 12h16",fit:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",download:"M12 3v12M6 10l6 6 6-6M3 15v5h18v-5",zoom:"M11 7v8m-4-4h8m4 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM17 17l5 5",eye:"M1.5 12Q12 -3 22.5 12 12 27 1.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM5 20 19 4",point:"M12 21Q5 14 5 10a7 7 0 0 1 14 0q0 4-7 11ZM14.4 10a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0Z",stack:"M3 3h14v14H3zM7 21h14V7",pause:"M8 4v16M16 4v16",play:"M6 3v18l14-9Z",rotate:"M20 9a8.5 8.5 0 1 0 0 6M21 3v7h-7",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 0 2-2M4 20l2-2m12 0 2 2",night:"M21 15a9 9 0 1 1-12-12A9 9 0 0 0 21 15Z",walk:"M14.5 3.5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 1 1 3.8 0ZM5 13l1-4 6-2 3 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 4-4 3",orbit:"M5 7C.5 13 14 22 19 17S11 2 5 7ZM5 17C0 11 15 1 19 7S10 22 5 17ZM13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",tune:"M3 6h6m4 0h8M9 4h4v4H9zM3 12h11m4 0h3m-7-2h4v4h-4zM3 18h3m4 0h11M6 16h4v4H6z",route:"M4 19h12a4 4 0 1 0 0-8H8a3 3 0 1 1 0-6h12M16 2l4 3-4 3M4 17v4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9a3 3 0 1 1 4 2.8q-1 .2-1 2.2m0 2v1",fly:"M2 11 21 3l-7 19-3-8zm9 3L21 3"},Se=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ym[i]}"/></svg>`;var pr=(i,t,e="",n="")=>`<button data-go="${i}" class="${e}">${n?Se(n):""}${t}</button>`,jl=(i,t,e="",n=!1)=>`<img class="${e}" src="${Jl(i,n)}" alt="${t}" decoding="async" draggable="false">`;var Bu;function As(i){let t=$t("#toast");t.innerText=i,t.classList.add("up"),clearTimeout(Bu),Bu=setTimeout(()=>t.classList.remove("up"),3300)}function Bs(i){return new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.async=!0,n.onload=()=>{n.remove(),t()},n.onerror=()=>{n.remove(),e(new Error("无法读取 "+i))},document.head.append(n)})}var $l,ro=new Map,ao=new Map,_u=new Map,ii=window.skyCyclesStatus||(window.skyCyclesStatus={configured:!1,loaded:0,vertices:0,errors:[]}),wu=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function xu(){return new URLSearchParams(location.search).get("gi")==="off"?null:($l||($l=Bs("./site/data/cycles-manifest.js?v=hybrid48-final").then(()=>(ii.configured=!0,window.skyCyclesManifest)).catch(i=>(ii.errors.push("manifest: "+i.message),null))),$l)}async function vu(i){let t=await xu();if(!t?.packets?.[i])return _u;if(ao.has(i))return ao.get(i);if(ro.has(i))return ro.get(i);let e=(async()=>{try{await Bs("./site/gi/"+(t.folder?t.folder+"/":"")+i+".js?v="+t.version);let n=window.skyCyclesPackets?.[i];if(!n)throw Error("Missing packet "+i);let s=Kl(wu(n.data));if(s.length!==n.bytes)throw Error("Bad data length "+i);let r=new Map,a=0;for(let o of n.sections){let l=o.v*4;r.set(o.i,{v:o.v,day:s.subarray(a,a+l),night:s.subarray(a+l,a+2*l)}),a+=2*l,ii.vertices+=o.v}if(a!==s.length)throw Error("Section layout mismatch "+i);return delete window.skyCyclesPackets[i],ii.loaded++,ao.set(i,r),r}catch(n){return ii.errors.push(i+": "+n.message),_u}finally{ro.delete(i)}})();return ro.set(i,e),e}function yu(i,t,e){!t||t.v!==e.v||t.day.length!==e.v*4||(i.setAttribute("giDay",new Be(t.day,4,!0)),i.setAttribute("giNight",new Be(t.night,4,!0)))}function bu(i){ao.delete(i)}async function Km(i,t,e){for(let n of["ground","upper"])if(!(!i?.projected?.[n]||n==="upper"&&matchMedia("(max-width:700px),(pointer:coarse)").matches))try{await Bs("./site/gi/"+(i.folder?i.folder+"/":"")+n+".js?v="+i.version);let s=window.skyCyclesProjected?.[n];if(!s)throw Error("Projected lightmap missing "+n);let r=Kl(wu(s.data)),a=s.w*s.h*4;if(r.length!==2*a)throw Error("Projected lightmap byte mismatch "+n);for(let[o,l]of["D","N"].entries()){let c=new ke(r.subarray(o*a,(o+1)*a),s.w,s.h,Ie,je);c.magFilter=be,c.minFilter=He,c.generateMipmaps=!0,c.colorSpace=$e,c.needsUpdate=!0,t["spGI"+(n==="ground"?"Ground":"Upper")+l].value=c}delete window.skyCyclesProjected[n],ii["projection_"+n]=!0,e("light")}catch(s){ii.errors.push(n+": "+s.message)}}function Mu(i,t){i.spGI={value:new URLSearchParams(location.search).get("gi")==="off"?0:1},i.spGIScale={value:new Dt(16,16)},i.spGIDayTotal={value:0},i.spGIProjDayTotal={value:0},i.spGIProjScale={value:new Dt(16,16)};let e=new ke(new Uint8Array(4),1,1);e.needsUpdate=!0;for(let n of["GroundD","GroundN","UpperD","UpperN"])i["spGI"+n]={value:e};xu().then(n=>{n?.scale&&i.spGIScale.value.set(...n.scale),i.spGIDayTotal.value=+!!n?.dayTotal,i.spGIProjDayTotal.value=+!!n?.projectedDayTotal,n?.scale&&i.spGIProjScale.value.set(...n.projectedScale||n.scale),Km(n,i,t),t("light")}),window.skyCyclesCompare={set:n=>{i.spGI.value=+!!n,t("light")},get:()=>i.spGI.value,report:()=>({...ii})}}var oo=class extends Me{constructor(t,e={}){super(t),this.isWater=!0;let n=this,s=e.textureWidth!==void 0?e.textureWidth:512,r=e.textureHeight!==void 0?e.textureHeight:512,a=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,l=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,h=e.sunDirection!==void 0?e.sunDirection:new F(.70707,.70707,0),u=new Ot(e.sunColor!==void 0?e.sunColor:16777215),d=new Ot(e.waterColor!==void 0?e.waterColor:8355711),p=e.eye!==void 0?e.eye:new F(0,0,0),m=e.distortionScale!==void 0?e.distortionScale:20,w=e.side!==void 0?e.side:un,g=e.fog!==void 0?e.fog:!1,f=new Oe,b=new F,M=new F,v=new F,C=new Yt,R=new F(0,0,-1),P=new oe,U=new F,B=new F,_=new oe,E=new Yt,D=new ye,k=new rn(s,r),Q={name:"MirrorShader",uniforms:cr.merge([lt.fog,lt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new Yt},sunColor:{value:new Ot(8355711)},sunDirection:{value:new F(.70707,.70707,0)},eye:{value:new F},waterColor:{value:new Ot(5592405)}}]),vertexShader:`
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
				}`},T=new Ye({name:Q.name,uniforms:cr.clone(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,lights:!0,side:w,fog:g});T.uniforms.mirrorSampler.value=k.texture,T.uniforms.textureMatrix.value=E,T.uniforms.alpha.value=o,T.uniforms.time.value=l,T.uniforms.normalSampler.value=c,T.uniforms.sunColor.value=u,T.uniforms.waterColor.value=d,T.uniforms.sunDirection.value=h,T.uniforms.distortionScale.value=m,T.uniforms.eye.value=p,n.material=T,n.onBeforeRender=function(I,W,N){if(M.setFromMatrixPosition(n.matrixWorld),v.setFromMatrixPosition(N.matrixWorld),C.extractRotation(n.matrixWorld),b.set(0,0,1),b.applyMatrix4(C),U.subVectors(M,v),U.dot(b)>0)return;U.reflect(b).negate(),U.add(M),C.extractRotation(N.matrixWorld),R.set(0,0,-1),R.applyMatrix4(C),R.add(v),B.subVectors(M,R),B.reflect(b).negate(),B.add(M),D.position.copy(U),D.up.set(0,1,0),D.up.applyMatrix4(C),D.up.reflect(b),D.lookAt(B),D.far=N.far,D.updateMatrixWorld(),D.projectionMatrix.copy(N.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(D.projectionMatrix),E.multiply(D.matrixWorldInverse),f.setFromNormalAndCoplanarPoint(b,M),f.applyMatrix4(D.matrixWorldInverse),P.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let X=D.projectionMatrix;_.x=(Math.sign(P.x)+X.elements[8])/X.elements[0],_.y=(Math.sign(P.y)+X.elements[9])/X.elements[5],_.z=-1,_.w=(1+X.elements[10])/X.elements[14],P.multiplyScalar(2/P.dot(_)),X.elements[2]=P.x,X.elements[6]=P.y,X.elements[10]=P.z+1-a,X.elements[14]=P.w,p.setFromMatrixPosition(N.matrixWorld);let J=I.getRenderTarget(),ot=I.xr.enabled,Rt=I.shadowMap.autoUpdate;n.visible=!1,I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(k),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(W,D),n.visible=!0,I.xr.enabled=ot,I.shadowMap.autoUpdate=Rt,I.setRenderTarget(J);let Lt=N.viewport;Lt!==void 0&&I.state.viewport(Lt)}}};var si={chunks:[{id:"p000",r:-1,l:[-2.186,-.169,-1.519],h:[2.289,4.678,3.086],b:425617,g:733386,f:7810,m:["Bark","Canopy","Meadow"]},{id:"p001",r:0,l:[-620,-3.85,-870],h:[845,27.261,680],b:695145,g:2735287,f:40985,m:["Enamel","Finish","Granite","Stone","Backplate","Ballast","Clear","Frost","Glazing","Identity","Lagoon","Mineral","Oak","Paving","Plinth","Teak","Tread","White_Light","Satin"]},{id:"p002",r:0,l:[-7.062,-.232,-148.379],h:[160.126,25.557,7.006],b:572185,g:2624229,f:44317,m:["Finish","Glazing","Mineral","Plinth","Satin","Stone","Ballast"]},{id:"p003",r:0,l:[71.41,-2.451,-168.135],h:[158.005,28.755,-49.502],b:917981,g:2512956,f:31126,m:["Enamel","Finish"]},{id:"p004",r:0,l:[43.502,-2.75,-174.247],h:[158.045,28.853,-66.039],b:279925,g:1330276,f:18180,m:["Glazing","Mineral","Oak"]},{id:"p005",r:0,l:[44.632,-2.51,-164.887],h:[158.581,25.555,-71.785],b:601109,g:2742976,f:33612,m:["Plinth"]},{id:"p006",r:0,l:[53.472,-.185,-156.199],h:[146.305,26.639,-65.934],b:263597,g:1824245,f:32195,m:["Satin"]},{id:"p007",r:0,l:[80.219,-.65,-144.477],h:[160.636,1.111,-71.783],b:1062441,g:3447222,f:39731,m:["Stone"]},{id:"p008",r:0,l:[5.926,-.152,-214.629],h:[155.62,27.153,-71.33],b:513553,g:4510248,f:86465,m:["White_Light","Enamel","Granite","Oak","Satin"]},{id:"p009",r:0,l:[5.11,-.02,-218.141],h:[152.369,.583,-143.514],b:1442573,g:3951260,f:50380,m:["Stone"]},{id:"p010",r:0,l:[124.207,0,-76.799],h:[217.46,22.046,-.71],b:796773,g:1738035,f:23486,m:["Asset_bqBarkPinusponderosaDif","Asset_bqLeafPinusponderosaDif","Ballast"]},{id:"p011",r:0,l:[124.273,-3.85,-76.799],h:[235.169,24.029,.009],b:1174401,g:2447010,f:33230,m:["Enamel"]},{id:"p012",r:0,l:[138.98,-3.747,-76.141],h:[219.399,22.934,4.355],b:866693,g:3119104,f:48488,m:["Finish","Glazing","Oak","Plinth"]},{id:"p013",r:0,l:[143.321,-.055,-75.073],h:[235.139,22.709,-22.399],b:278213,g:1435520,f:21251,m:["Satin"]},{id:"p014",r:0,l:[124.048,-.29,-76.817],h:[216.843,.445,-.591],b:1217593,g:4609579,f:62572,m:["Stone"]},{id:"p015",r:0,l:[144.318,2.744,-72.444],h:[216.552,16.75,-9.239],b:20457,g:96751,f:1240,m:["White_Light"]},{id:"p016",r:0,l:[187.866,2.306,-82.153],h:[200.751,18.993,-71.38],b:1761133,g:3219949,f:34757,m:["Asset_bqBarkPinusponderosaDif"]},{id:"p017",r:0,l:[187.445,3.359,-82.693],h:[201.138,19.698,-71.703],b:3289309,g:8016546,f:96683,m:["Asset_bqLeafPinusponderosaDif"]},{id:"p018",r:0,l:[148.362,-.071,-144.511],h:[216.848,26.494,-64.16],b:225629,g:727483,f:11843,m:["Ballast"]},{id:"p019",r:0,l:[123.629,-2.451,-152.644],h:[216.692,38.673,-69.373],b:1124433,g:3831468,f:51994,m:["Enamel"]},{id:"p020",r:0,l:[123.791,-2.75,-149.362],h:[228.334,38.681,-65.167],b:862521,g:2584367,f:38154,m:["Finish","Lagoon","Mineral","Plinth","Oak"]},{id:"p021",r:0,l:[124.67,-2.51,-152.743],h:[216.372,26.469,-69.814],b:241613,g:937249,f:17292,m:["Plinth"]},{id:"p022",r:0,l:[142.44,-.185,-149.234],h:[228.345,38.681,-65.167],b:825317,g:4350715,f:58571,m:["Satin"]},{id:"p023",r:0,l:[131.103,-.65,-144.499],h:[216.319,1.111,-63.839],b:1165729,g:4125118,f:57244,m:["Stone"]},{id:"p024",r:0,l:[142.215,-2.51,-215.003],h:[248.472,26.082,-71.404],b:608725,g:2168586,f:38174,m:["White_Light","Ballast","Enamel","Finish","Granite","Oak","Plinth"]},{id:"p025",r:0,l:[143.865,-.185,-192.635],h:[212.006,17.834,-136.458],b:321065,g:3765258,f:72184,m:["Satin"]},{id:"p026",r:0,l:[143.744,-.424,-216.745],h:[248.443,.583,-137.576],b:1296961,g:3624348,f:46004,m:["Stone"]},{id:"p027",r:0,l:[-620,-3.35,-870],h:[845,18.406,680],b:797805,g:2587740,f:39198,m:["Backplate","Enamel","Finish","Stone","Ballast","Glazing","Granite","Identity","Mineral","Oak","Paving","Plinth","Satin"]},{id:"p028",r:0,l:[194.512,-.139,-189.169],h:[263.667,17.257,-1.119],b:913449,g:2698438,f:36771,m:["Stone","White_Light","Ballast","Enamel","Finish","Oak","Plinth"]},{id:"p029",r:0,l:[205.647,-.232,-146.555],h:[260.023,15.808,-5.578],b:366157,g:1535690,f:23444,m:["Satin","Stone"]},{id:"p030",r:1,l:[31.129,0,-107.22],h:[107.051,24.588,-31.426],b:11173,g:54805,f:987,m:["Enamel","Interior","Meadow","White_Light"]},{id:"p031",r:1,l:[1.593,0,-206.22],h:[108.933,19.38,-105.728],b:611241,g:1652531,f:29035,m:["Asset_modularstreetseatingarm","Asset_modularstreetseatingcon","Asset_modularstreetseatingsup","Asset_modularstreetseatingtim","Ballast","Enamel","Glazing","Interior","Lagoon","Meadow","Oak","Stone"]},{id:"p032",r:1,l:[143.278,.015,6.854],h:[203.857,4.185,17.115],b:2369,g:18864,f:360,m:["Enamel"]},{id:"p033",r:1,l:[105.462,-.65,-108.414],h:[213.582,27.011,-3.801],b:808973,g:2410707,f:37632,m:["Asset_modularstreetseatingarm","Asset_modularstreetseatingcon","Asset_modularstreetseatingsup","Asset_modularstreetseatingtim","Ballast","Enamel","Finish","Glazing","Interior","Meadow","Oak","Plinth","Stone","White_Light"]},{id:"p034",r:1,l:[104.504,-.169,-212.197],h:[213.257,38.12,-110.63],b:751169,g:2975282,f:52147,m:["Asset_modularstreetseatingcon","Asset_modularstreetseatingsup","Asset_modularstreetseatingtim","Ballast","Enamel","Finish","Frost","Glazing","Granite","Interior","Meadow","Plinth","Oak","Satin","White_Light","Stone"]},{id:"p035",r:1,l:[131.823,-.65,-215.318],h:[177.009,26.291,-105.175],b:392549,g:1774022,f:30690,m:["Stone","Enamel","Plinth"]},{id:"p036",r:1,l:[144.118,.012,-188.497],h:[215.364,15.392,-109.696],b:721101,g:2315284,f:34441,m:["Enamel","Stone","Plinth","Asset_modularstreetseatingarm","Asset_modularstreetseatingcon","Asset_modularstreetseatingsup","Asset_modularstreetseatingtim","Meadow"]},{id:"p037",r:1,l:[212.702,.015,-102.472],h:[259.729,18.345,-28.027],b:73357,g:398287,f:8966,m:["Ballast","Enamel","Glazing","Interior","Meadow","Oak","Plinth"]},{id:"p038",r:1,l:[216.824,.015,-169.128],h:[248.449,14.396,-118.253],b:6329,g:30567,f:663,m:["Ballast","Enamel","Plinth"]},{id:"p039",r:2,l:[13.017,.01,-176.099],h:[77.832,12.605,-131.058],b:258705,g:602911,f:8440,m:["Ballast","Asset_planterbox02diff","Enamel"]},{id:"p040",r:2,l:[16.027,.654,-145.953],h:[77.775,14.945,-90.694],b:48201,g:242683,f:3251,m:["Enamel","Mineral","Satin"]},{id:"p041",r:2,l:[39.928,-.001,-168.102],h:[115.156,24.126,-56.406],b:1067433,g:2383356,f:39066,m:["Ballast","Enamel","Finish","Glazing","Identity","Meadow","Oak","Plinth","Satin","Soft_Light","Stone","Mineral","Asset_PXParkingBollard02albed"]},{id:"p042",r:2,l:[77.673,.008,-130.448],h:[154.594,26.883,-51.713],b:620605,g:3005906,f:50222,m:["Asset_planterbox02diff","Finish","Soft_Light","Meadow","Ballast","Enamel","Identity","Satin","White_Light"]},{id:"p043",r:2,l:[99.684,-.315,-154.416],h:[155.995,25.153,-77.777],b:500033,g:1710482,f:29896,m:["Oak","Plinth","Satin","Soft_Light","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Asset_planterbox02diff","Asset_streetlamp02diff","Enamel","Meadow","Stone"]},{id:"p044",r:2,l:[47.523,0,-181.866],h:[156.031,26.343,-99.632],b:705653,g:2904167,f:46863,m:["Satin","Ballast","Finish","Glazing","Identity","Meadow","Mineral","Oak","White_Light","Asset_planterbox02diff","Enamel","Stone","Asset_streetlamp02diff"]},{id:"p045",r:2,l:[93.077,0,-190.661],h:[152.219,11.53,-155.812],b:295541,g:1474029,f:28279,m:["Enamel","Finish","Glazing","Identity","Meadow","Oak","Satin","Stone","White_Light"]},{id:"p046",r:2,l:[108.186,-3.3,-78.019],h:[207.946,24.722,-.509],b:700525,g:3035693,f:52399,m:["Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Asset_streetlamp02diff","Enamel","Glazing","Meadow","Oak","White_Light","Finish","Soft_Light","Ballast","Identity","Plinth","Satin","Stone"]},{id:"p047",r:2,l:[155.197,-3.405,-75.549],h:[207.815,22.82,-3.008],b:765185,g:2909639,f:49109,m:["Asset_planterbox02diff","Asset_streetlamp02diff","Enamel","Finish","Soft_Light","Stone","Identity"]},{id:"p048",r:2,l:[181.916,.01,-78.062],h:[208.012,19.794,-25.931],b:272853,g:1825970,f:33695,m:["Finish","Satin","Soft_Light","Asset_planterbox02diff"]},{id:"p049",r:2,l:[103.439,0,-78.446],h:[155.032,26.846,-33.649],b:275953,g:1083152,f:19479,m:["Finish","Identity","Satin","Soft_Light","Stone","Enamel","Meadow","Oak"]},{id:"p050",r:2,l:[103.961,-.65,-127.236],h:[168.4,27.304,-51.576],b:737761,g:3290848,f:57540,m:["Clear","Glazing","Plinth","Stone","Enamel","Meadow","Satin","Soft_Light","Finish","Oak","Asset_streetlamp02diff"]},{id:"p051",r:2,l:[129.92,-1.701,-130.696],h:[207.575,27.661,-51.063],b:876281,g:2908948,f:49077,m:["Meadow","Plinth","Satin","Soft_Light","Stone","White_Light","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Asset_streetlamp02diff","Ballast","Finish","Glazing","Oak","Enamel"]},{id:"p052",r:2,l:[155.425,-.032,-149.201],h:[208.121,35,-51.268],b:555485,g:2692183,f:47997,m:["Enamel","Finish","Glazing","Meadow","Oak","Plinth","Soft_Light","White_Light"]},{id:"p053",r:2,l:[181.186,-.093,-104.997],h:[208.538,24.175,-52.138],b:650241,g:3028055,f:56552,m:["Stone","Enamel","Finish","Meadow","Oak","Plinth","Soft_Light"]},{id:"p054",r:2,l:[180.667,-.62,-130.721],h:[206.145,38.299,-77.19],b:259561,g:1289131,f:25068,m:["Stone","White_Light","Enamel","Finish","Plinth","Satin"]},{id:"p055",r:2,l:[112.977,-.65,-177.631],h:[155.78,5.27,-119.541],b:590325,g:2426993,f:54697,m:["Plinth","White_Light","Teak","Asset_streetlamp02diff","Enamel","Stone","Foam","Oak","Satin"]},{id:"p056",r:2,l:[128.821,.017,-190.968],h:[189.356,3.401,-146.992],b:552949,g:3614453,f:56700,m:["Stone","White_Light","Enamel","Identity"]},{id:"p057",r:2,l:[154.285,-.62,-187.087],h:[208.194,38.299,-105.381],b:651261,g:2813318,f:46852,m:["Satin","Stone","Asset_streetlamp02diff","Enamel","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Finish","Glazing","Identity","Meadow","Oak","Plinth","Soft_Light","White_Light"]},{id:"p058",r:2,l:[179.944,-.315,-169.541],h:[208.068,16.314,-129.918],b:338525,g:1322293,f:21578,m:["Asset_streetlamp02diff","Plinth","Satin","White_Light","Finish","Oak","Soft_Light"]},{id:"p059",r:2,l:[181.305,0,-68.615],h:[244.927,18.145,-1.299],b:924673,g:2163817,f:33129,m:["Lagoon","Meadow","Asset_planterbox02diff","Enamel","Asset_streetlamp02diff","Ballast","Finish","Glazing","Identity","Oak","Satin","Stone","White_Light"]},{id:"p060",r:2,l:[204.839,.002,-78.048],h:[240.805,18.395,-11.043],b:702117,g:3088178,f:54112,m:["Finish","Meadow","Oak","Plinth","Soft_Light","Satin","Asset_planterbox02diff","Asset_streetlamp02diff"]},{id:"p061",r:2,l:[184.024,0,-152.827],h:[242.372,20.75,-38.147],b:1009469,g:2375547,f:36233,m:["Ballast","Asset_streetlamp02diff","Asset_planterbox02diff","Enamel","Glazing","Identity","Meadow","Oak","Plinth","Stone","White_Light"]},{id:"p062",r:2,l:[206.862,0,-143.849],h:[237.241,16.615,-77.402],b:526117,g:2380152,f:42320,m:["Finish","Meadow","Satin","Soft_Light","Asset_streetlamp02diff","Enamel","Glazing","Oak"]},{id:"p063",r:2,l:[181.659,0,-156.14],h:[224.136,16.355,-129.457],b:638485,g:2657163,f:47098,m:["Asset_planterbox02diff","Enamel","Finish","Meadow","Oak","Soft_Light","Ballast","Plinth","Stone","White_Light"]},{id:"p064",r:3,l:[9.23,-.015,-120.178],h:[41.964,4.622,-98.765],b:7573,g:36192,f:720,m:["Enamel","White_Light"]},{id:"p065",r:3,l:[1.445,-.015,-165.312],h:[44.9,13.019,-126.034],b:13053,g:45458,f:822,m:["Enamel","Meadow","Satin","White_Light"]},{id:"p066",r:3,l:[19.881,-.015,-189.818],h:[31.452,4.299,-186.43],b:3837,g:18096,f:360,m:["Enamel","White_Light"]},{id:"p067",r:3,l:[52.733,-.015,-79.049],h:[83.976,4.299,-49.32],b:4809,g:36192,f:720,m:["Enamel","White_Light"]},{id:"p068",r:3,l:[76.82,0,-126.39],h:[137.992,25.339,-70.686],b:321473,g:976168,f:17013,m:["Meadow","Plinth","Enamel","Finish","Satin","White_Light"]},{id:"p069",r:3,l:[42.589,-.015,-118.522],h:[70.752,5.018,-87.003],b:8029,g:34831,f:660,m:["Enamel","White_Light"]},{id:"p070",r:3,l:[42.815,4.672,-153.833],h:[74.531,5.018,-149.611],b:5861,g:18132,f:240,m:["Enamel","White_Light"]},{id:"p071",r:3,l:[39.368,.41,-179.083],h:[81.634,12.119,-140.203],b:3813,g:9608,f:168,m:["Satin","Meadow"]},{id:"p072",r:3,l:[83.858,-.015,-208.713],h:[125.933,4.952,-140.543],b:333993,g:1071730,f:18976,m:["Asset_hangingindustriallampdi","Glazing","Enamel","Finish","Meadow"]},{id:"p073",r:3,l:[45.062,-.015,-199.22],h:[72.051,4.299,-192.34],b:4293,g:27144,f:540,m:["Enamel","White_Light"]},{id:"p074",r:3,l:[102.312,-.015,-43.045],h:[168.589,22.29,-1.812],b:69041,g:265781,f:5016,m:["Enamel","White_Light","Finish","Plinth","Meadow"]},{id:"p075",r:3,l:[101.475,0,-93.114],h:[168.303,25.827,-35.219],b:794405,g:2840205,f:44880,m:["Meadow","Plinth","Satin","Finish","White_Light"]},{id:"p076",r:3,l:[81.072,-.015,-86.598],h:[126.04,25.819,-42.168],b:114145,g:416811,f:6519,m:["Enamel","Finish","Plinth","White_Light"]},{id:"p077",r:3,l:[104.163,-.041,-126.445],h:[168.275,27.815,-68.453],b:1043461,g:3053979,f:45181,m:["Asset_hangingindustriallampdi","Glazing","Finish","Plinth","Enamel","Meadow","Satin","White_Light"]},{id:"p078",r:3,l:[86.715,0,-167.802],h:[128.447,17.498,-105.043],b:244813,g:619264,f:8844,m:["Plinth","Meadow"]},{id:"p079",r:3,l:[104.946,-.369,-162.48],h:[169.59,26.015,-104.98],b:890097,g:2953980,f:45641,m:["Glazing","Finish","Satin","Asset_hangingindustriallampdi","Asset_metaltrashcandiff","Asset_metaltrashcanrustdiff","Enamel","Meadow","Oak","Plinth","White_Light"]},{id:"p080",r:3,l:[103.843,0,-179.962],h:[127.871,5.018,-146.436],b:1024361,g:3850529,f:48213,m:["Identity","Satin","Oak","Enamel","Glazing","Plinth","White_Light"]},{id:"p081",r:3,l:[105.34,0,-189.01],h:[162.154,5.018,-146.813],b:909713,g:3072785,f:40416,m:["Enamel","Plinth","Glazing","Identity","Foam","Lagoon","Oak"]},{id:"p082",r:3,l:[123.985,0,-190.701],h:[164.583,5.23,-146.416],b:663109,g:3347652,f:53693,m:["Plinth","Satin","White_Light","Enamel","Foam","Identity","Lagoon","Oak"]},{id:"p083",r:3,l:[85.555,.379,-208.603],h:[123.266,4.915,-171.988],b:5941,g:43535,f:860,m:["White_Light"]},{id:"p084",r:3,l:[143.13,-.015,6.338],h:[164.306,4.299,17.216],b:4437,g:27144,f:540,m:["Enamel","White_Light"]},{id:"p085",r:3,l:[146.668,-.339,-44.301],h:[210.25,19.848,-.433],b:479709,g:1533250,f:25628,m:["Meadow","Enamel","Finish","Satin","Plinth","White_Light","Asset_hangingindustriallampdi"]},{id:"p086",r:3,l:[141.294,-.276,-85.734],h:[207.369,26.145,-36.456],b:1083637,g:3547159,f:82097,m:["Enamel","Foam","Satin","Stone","Plinth","Glazing","Asset_hangingindustriallampdi","Ballast","Finish","Identity"]},{id:"p087",r:3,l:[165.157,-.032,-84.849],h:[210.371,19.305,-38.185],b:445197,g:1261356,f:19291,m:["Meadow","Plinth","Satin","Teak","White_Light","Finish"]},{id:"p088",r:3,l:[143.03,-.062,-132.097],h:[210.544,28.47,-69.014],b:972785,g:2661576,f:40021,m:["Glazing","Oak","Asset_hangingindustriallampdi","Finish","Plinth","Enamel","Meadow","Satin","White_Light"]},{id:"p089",r:3,l:[139.047,0,-189.105],h:[169.59,3.401,-144.944],b:856901,g:3318135,f:41900,m:["Glazing","Meadow","Enamel","Oak","Plinth"]},{id:"p090",r:3,l:[146.724,-.015,-197.204],h:[206.747,15.705,-146.936],b:741257,g:2636130,f:36210,m:["Enamel","Plinth","Finish","Meadow","Satin","White_Light"]},{id:"p091",r:3,l:[127.866,-.015,-215.468],h:[147.28,4.299,-188.228],b:171233,g:629885,f:8145,m:["Enamel","Plinth","White_Light"]},{id:"p092",r:3,l:[146.697,-.053,-170.535],h:[210.01,32.383,-104.87],b:763877,g:3136099,f:52445,m:["Finish","Plinth","Satin","Enamel","Meadow"]},{id:"p093",r:3,l:[146.839,.001,-193.596],h:[159.135,.014,-187.94],b:25753,g:88751,f:1343,m:["Plinth"]},{id:"p094",r:3,l:[179.182,-.015,14.848],h:[204.185,4.299,17.274],b:4457,g:27144,f:540,m:["Enamel","White_Light"]},{id:"p095",r:3,l:[185.838,0,-44.3],h:[245.061,16.394,-2.778],b:185609,g:601651,f:10708,m:["Ballast","Satin","Enamel","Finish","Meadow","Plinth","White_Light"]},{id:"p096",r:3,l:[187.195,-.056,-125.803],h:[240.498,21.254,-64.848],b:806461,g:2265442,f:33731,m:["Stone","Finish","Meadow","Plinth","Satin","Asset_hangingindustriallampdi","Enamel","Glazing","White_Light"]},{id:"p097",r:3,l:[176.951,0,-165.357],h:[232.238,16.087,-102.839],b:603017,g:2035476,f:30016,m:["Plinth","White_Light","Oak","Finish","Satin","Meadow"]},{id:"p098",r:3,l:[181.996,0,-69.541],h:[210.008,16.133,-37.12],b:991965,g:3049873,f:45922,m:["Asset_hangingindustriallampdi","Finish","Enamel","Plinth"]},{id:"p099",r:3,l:[187.296,0,-85.196],h:[242.197,20.381,-36.791],b:748269,g:2259624,f:32903,m:["Satin","Enamel","Finish","Plinth","Glazing","Asset_hangingindustriallampdi"]},{id:"p100",r:3,l:[209.735,0,-88.383],h:[243.079,16.663,-41.346],b:675513,g:2006928,f:29622,m:["Finish","Glazing","Meadow","Plinth","Satin","White_Light"]},{id:"p101",r:3,l:[210.533,-.015,-160.343],h:[248.597,15.679,-126.671],b:7101,g:37867,f:708,m:["Enamel","White_Light"]},{id:"p102",r:3,l:[216.496,-.015,-169.287],h:[217.145,4.299,-168.438],b:2973,g:9048,f:180,m:["Enamel","White_Light"]},{id:"p103",r:3,l:[233.421,-.015,-73.919],h:[259.887,4.299,-44.259],b:62637,g:180872,f:2984,m:["Finish","Enamel","White_Light"]},{id:"p104",r:3,l:[231.171,-.015,-86.986],h:[259.264,4.299,-81.199],b:27809,g:80010,f:1582,m:["Finish","Enamel","White_Light"]},{id:"p105",r:4,l:[32.861,4.729,-128.153],h:[33.05,4.961,-127.945],b:2449,g:4826,f:60,m:["Enamel"]},{id:"p106",r:4,l:[55.239,-.016,-118.439],h:[82.012,14.782,-76.674],b:7461,g:20469,f:300,m:["Enamel","White_Light"]},{id:"p107",r:4,l:[42.931,4.729,-153.675],h:[74.127,4.961,-149.512],b:3553,g:9420,f:120,m:["Enamel"]},{id:"p108",r:4,l:[110.401,-.016,-28.236],h:[110.61,-.002,-28.157],b:1701,g:5904,f:120,m:["Enamel","White_Light"]},{id:"p109",r:4,l:[84.348,-.016,-83.655],h:[125.995,23.811,-42.619],b:21733,g:114588,f:1990,m:["Enamel","Satin","White_Light"]},{id:"p110",r:4,l:[84.849,3.65,-123.575],h:[125.131,23.759,-84.456],b:37985,g:228668,f:3696,m:["Enamel","Satin","White_Light"]},{id:"p111",r:4,l:[105.004,-.401,-167.856],h:[167.341,26.042,-108.582],b:174809,g:859179,f:14170,m:["Finish","Satin","Enamel","Mineral","Oak"]},{id:"p112",r:4,l:[84.396,.039,-166.661],h:[125.741,16.261,-108.234],b:29813,g:134320,f:2408,m:["Satin","Enamel"]},{id:"p113",r:4,l:[91.813,.039,-185.436],h:[125.802,4.961,-150.94],b:178997,g:483906,f:9838,m:["Finish","Glazing","Enamel","Satin"]},{id:"p114",r:4,l:[119.353,-.01,-192.262],h:[164.708,3.85,-146.999],b:720669,g:3839589,f:55647,m:["Mineral","Satin","Stone","Enamel","Finish"]},{id:"p115",r:4,l:[131.862,.09,-180.3],h:[154.183,.108,-168.055],b:13129,g:107304,f:2108,m:["Stone"]},{id:"p116",r:4,l:[105.259,.059,-125.911],h:[166.46,26.993,-84.162],b:64837,g:295281,f:5127,m:["Satin","Enamel","Finish","Oak","White_Light"]},{id:"p117",r:4,l:[126.504,-.016,-41.646],h:[168.126,21.646,-3.593],b:8309,g:39371,f:714,m:["Enamel","White_Light"]},{id:"p118",r:4,l:[125.994,.416,-83.739],h:[156.246,24.531,-35.784],b:48457,g:282750,f:4950,m:["Satin","White_Light"]},{id:"p119",r:4,l:[141.325,.059,-83.173],h:[188.962,19.331,-42.027],b:27389,g:152820,f:2764,m:["Enamel","Satin"]},{id:"p120",r:4,l:[146.999,-.401,-120.446],h:[199.959,21.293,-77.14],b:152329,g:608285,f:11060,m:["Finish","Plinth","Satin","White_Light"]},{id:"p121",r:4,l:[145.956,-.401,-167.687],h:[204.465,28.787,-105.028],b:596693,g:2320058,f:35589,m:["White_Light","Finish","Plinth","Satin"]},{id:"p122",r:4,l:[130.577,-.01,-192.647],h:[146.844,.265,-188.981],b:45129,g:258409,f:3339,m:["Satin"]},{id:"p123",r:4,l:[147.16,.082,-42.028],h:[209.263,19.848,-3.28],b:49457,g:283681,f:4848,m:["Satin","Enamel","Soft_Light"]},{id:"p124",r:4,l:[146.996,-.01,-189.032],h:[184.081,15.731,-147.066],b:400861,g:2242020,f:31252,m:["Mineral","Satin","Enamel","White_Light"]},{id:"p125",r:4,l:[176.324,.071,-83.995],h:[231.168,20.408,-37.824],b:616581,g:2529232,f:41066,m:["Finish","Enamel","Oak","Soft_Light","Asset_croissantdiff","Satin","White_Light"]},{id:"p126",r:4,l:[189.219,.09,-42.031],h:[228.237,16.421,-4.659],b:33385,g:184460,f:3210,m:["White_Light","Satin","Finish"]},{id:"p127",r:4,l:[176.621,.034,-124.649],h:[232.333,21.28,-77.871],b:223705,g:747093,f:11957,m:["Stone","White_Light","Enamel","Soft_Light","Finish","Plinth","Satin"]},{id:"p128",r:4,l:[185.57,.302,-146.98],h:[230.088,15.731,-105.026],b:109585,g:398385,f:6442,m:["Enamel","Plinth","Satin"]},{id:"p129",r:4,l:[215.961,1.302,-33.234],h:[242.234,1.325,-19.961],b:873,g:5520,f:120,m:["White_Light"]},{id:"p130",r:9,l:[-222.558,-.438,-451],h:[329.703,27.948,245],b:509217,g:3200583,f:47257,m:["Backplate","Meadow"]},{id:"p131",r:9,l:[140.7,-.437,-446.352],h:[475,27.948,238.314],b:320857,g:2196847,f:32479,m:["Backplate","Meadow"]}],trees:{"0":[[.087558,0,-.89563,0,0,1.068116,0,0,.89563,0,.087558,0,76.407753,14.745746,-104.488266,1],[.087558,0,-.89563,0,0,1.068116,0,0,.89563,0,.087558,0,101.076309,14.745746,-132.064743,1],[.778597,0,-1.127248,0,0,1.495737,0,0,1.127248,0,.778597,0,9.472344,-.062,-183.762833,1],[.989061,0,.947976,0,0,1.620816,0,0,-.947976,0,.989061,0,17.607409,-.062,-185.654892,1],[-1.072961,0,-.851854,0,0,1.482155,0,0,.851854,0,-1.072961,0,25.742472,-.062,-187.546936,1],[-.266711,0,1.343788,0,0,1.616416,0,0,-1.343788,0,-.266711,0,33.877537,-.062,-189.438995,1],[1.360687,0,-.159466,0,0,1.633947,0,0,.159466,0,1.360687,0,42.0126,-.062,-191.331055,1],[1.34034,0,-.28353,0,0,1.473024,0,0,.28353,0,1.34034,0,50.147663,-.062,-193.223114,1],[1.326575,0,-.342197,0,0,1.595294,0,0,.342197,0,1.326575,0,58.282726,-.062,-195.115158,1],[1.002696,0,-.933542,0,0,1.660061,0,0,.933542,0,1.002696,0,66.417793,-.062,-197.007217,1],[-1.243668,0,.574622,0,0,1.540881,0,0,-.574622,0,-1.243668,0,74.552856,-.062,-198.899277,1],[-1.084988,0,-.836482,0,0,1.723617,0,0,.836482,0,-1.084988,0,82.68792,-.062,-200.791336,1],[-.492667,0,-1.27835,0,0,1.517469,0,0,1.27835,0,-.492667,0,90.822983,-.062,-202.683395,1],[-1.078548,0,.844768,0,0,1.703612,0,0,-.844768,0,-1.078548,0,98.958046,-.062,-204.575439,1],[-.743786,0,1.150514,0,0,1.687017,0,0,-1.150514,0,-.743786,0,107.093109,-.062,-206.467499,1],[-.97654,0,.960869,0,0,1.451068,0,0,-.960869,0,-.97654,0,115.228172,-.062,-208.359558,1],[-.214162,0,-1.353157,0,0,1.506081,0,0,1.353157,0,-.214162,0,123.363235,-.062,-210.251617,1],[-.490245,0,1.279281,0,0,1.538402,0,0,-1.279281,0,-.490245,0,131.498306,-.062,-212.143661,1],[-.607035,0,1.228173,0,0,1.478547,0,0,-1.228173,0,-.607035,0,139.633362,-.062,-214.035721,1],[-.346727,0,-1.325398,0,0,1.742385,0,0,1.325398,0,-.346727,0,147.768433,-.062,-215.92778,1],[.108778,0,-1.365675,0,0,1.688175,0,0,1.365675,0,.108778,0,179.888412,-.062,-205.558731,1],[.533545,0,-1.261836,0,0,1.71088,0,0,1.261836,0,.533545,0,186.729263,-.062,-197.992828,1],[.651419,0,1.205219,0,0,1.663011,0,0,-1.205219,0,.651419,0,196.562012,-.062,-185.670975,1],[-.062322,0,-1.368582,0,0,1.673363,0,0,1.368582,0,-.062322,0,202.84668,-.062,-180.22171,1],[1.059256,0,-.868836,0,0,1.505062,0,0,.868836,0,1.059256,0,209.131348,-.062,-174.77243,1],[-1.368291,0,.068417,0,0,1.522555,0,0,-.068417,0,-1.368291,0,215.416,-.062,-169.323151,1],[-.88417,0,1.046491,0,0,1.501508,0,0,-1.046491,0,-.88417,0,221.700668,-.062,-163.873871,1],[-.126627,0,1.364136,0,0,1.661488,0,0,-1.364136,0,-.126627,0,227.985336,-.062,-158.424606,1],[1.110017,0,.802971,0,0,1.766142,0,0,-.802971,0,1.110017,0,234.270004,-.062,-152.975327,1],[-1.204961,0,.651897,0,0,1.568875,0,0,-.651897,0,-1.204961,0,240.554657,-.062,-147.526047,1],[-.743249,0,1.150861,0,0,1.759417,0,0,-1.150861,0,-.743249,0,246.839325,-.062,-142.076782,1],[-1.044048,0,.887054,0,0,1.598985,0,0,-.887054,0,-1.044048,0,255.938324,-.062,-123.579803,1],[-1.25938,0,.539317,0,0,1.610843,0,0,-.539317,0,-1.25938,0,256.381805,-.062,-115.450607,1],[.70361,0,1.175514,0,0,1.524867,0,0,-1.175514,0,.70361,0,256.825317,-.062,-107.321419,1],[-.848409,0,1.075687,0,0,1.66832,0,0,-1.075687,0,-.848409,0,257.268799,-.062,-99.19223,1],[-1.167153,0,-.717394,0,0,1.743187,0,0,.717394,0,-1.167153,0,257.71228,-.062,-91.063034,1],[-.416315,0,1.305213,0,0,1.493135,0,0,-1.305213,0,-.416315,0,258.155762,-.062,-82.933846,1],[-.326362,0,-1.330559,0,0,1.709895,0,0,1.330559,0,-.326362,0,258.599274,-.062,-74.804657,1],[-.923166,0,-1.012257,0,0,1.466516,0,0,1.012257,0,-.923166,0,259.042755,-.062,-66.675461,1],[-.565996,0,-1.247617,0,0,1.511696,0,0,1.247617,0,-.565996,0,259.486237,-.062,-58.546272,1],[-1.327061,0,.340308,0,0,1.717131,0,0,-.340308,0,-1.327061,0,259.929718,-.062,-50.41708,1],[-449e-6,0,-1.37,0,0,1.599404,0,0,1.37,0,-449e-6,0,260.373199,-.062,-42.287888,1],[-.46924,0,1.287134,0,0,1.485762,0,0,-1.287134,0,-.46924,0,260.816711,-.062,-34.158695,1],[1.369998,0,-.002345,0,0,1.751044,0,0,.002345,0,1.369998,0,261.260193,-.062,-26.029505,1],[1.03554,0,.896971,0,0,1.469777,0,0,-.896971,0,1.03554,0,261.703674,-.062,-17.900314,1],[1.036976,0,.89531,0,0,1.474278,0,0,-.89531,0,1.036976,0,262.147156,-.062,-9.771123,1],[1.313912,0,.38799,0,0,1.741279,0,0,-.38799,0,1.313912,0,242.667999,-.062,12.130547,1],[.304537,0,1.335723,0,0,1.485559,0,0,-1.335723,0,.304537,0,234.487045,-.062,12.653218,1],[.635987,0,1.213434,0,0,1.705715,0,0,-1.213434,0,.635987,0,226.306091,-.062,13.175889,1],[-.911666,0,1.022627,0,0,1.480697,0,0,-1.022627,0,-.911666,0,218.125137,-.062,13.69856,1],[-.009534,0,1.369967,0,0,1.51976,0,0,-1.369967,0,-.009534,0,209.944183,-.062,14.221231,1],[-1.117738,0,-.792188,0,0,1.591034,0,0,.792188,0,-1.117738,0,201.763214,-.062,14.743902,1],[.972764,0,.964692,0,0,1.572704,0,0,-.964692,0,.972764,0,193.58226,-.062,15.266573,1],[-.390499,0,1.313168,0,0,1.706692,0,0,-1.313168,0,-.390499,0,185.401306,-.062,15.789245,1],[.399672,0,1.310405,0,0,1.670784,0,0,-1.310405,0,.399672,0,177.220352,-.062,16.311916,1],[-1.207394,0,.647378,0,0,1.556065,0,0,-.647378,0,-1.207394,0,140.57547,-.062,3.291847,1],[-1.266032,0,-.52351,0,0,1.458139,0,0,.52351,0,-1.266032,0,134.722443,-.062,-2.247285,1],[.328223,0,1.330101,0,0,1.525384,0,0,-1.330101,0,.328223,0,128.869415,-.062,-7.786417,1],[1.344838,0,-.261365,0,0,1.752296,0,0,.261365,0,1.344838,0,123.016388,-.062,-13.325548,1],[.46987,0,-1.286904,0,0,1.672521,0,0,1.286904,0,.46987,0,117.163361,-.062,-18.864679,1],[-1.301932,0,-.426466,0,0,1.69356,0,0,.426466,0,-1.301932,0,111.310333,-.062,-24.403811,1],[1.075484,0,.848667,0,0,1.70518,0,0,-.848667,0,1.075484,0,105.457306,-.062,-29.942944,1],[1.289188,0,.463566,0,0,1.673866,0,0,-.463566,0,1.289188,0,99.604279,-.062,-35.482075,1],[-.07018,0,-1.368201,0,0,1.593579,0,0,1.368201,0,-.07018,0,93.751251,-.062,-41.021206,1],[.816894,0,-1.099811,0,0,1.767169,0,0,1.099811,0,.816894,0,87.898224,-.062,-46.560337,1],[.178233,0,1.358357,0,0,1.524073,0,0,-1.358357,0,.178233,0,82.045197,-.062,-52.099468,1],[-1.313392,0,.389745,0,0,1.691405,0,0,-.389745,0,-1.313392,0,76.192169,-.062,-57.638599,1],[-1.353609,0,.211288,0,0,1.579987,0,0,-.211288,0,-1.353609,0,70.339142,-.062,-63.177731,1],[-1.23037,0,-.602568,0,0,1.589147,0,0,.602568,0,-1.23037,0,64.486115,-.062,-68.716866,1],[-1.361134,0,-.15561,0,0,1.573709,0,0,.15561,0,-1.361134,0,58.633091,-.062,-74.255997,1],[-1.067213,0,-.859043,0,0,1.660223,0,0,.859043,0,-1.067213,0,52.780064,-.062,-79.795128,1],[-.699399,0,1.178024,0,0,1.632982,0,0,-1.178024,0,-.699399,0,46.927036,-.062,-85.334259,1],[1.256477,0,.546046,0,0,1.724641,0,0,-.546046,0,1.256477,0,41.074009,-.062,-90.87339,1],[-.259136,0,1.345269,0,0,1.55849,0,0,-1.345269,0,-.259136,0,35.220982,-.062,-96.412521,1],[-1.252036,0,.556153,0,0,1.515996,0,0,-.556153,0,-1.252036,0,29.367954,-.062,-101.951653,1],[1.181028,0,.694315,0,0,1.570306,0,0,-.694315,0,1.181028,0,23.514927,-.062,-107.490784,1],[1.357719,0,-.183027,0,0,1.687713,0,0,.183027,0,1.357719,0,17.6619,-.062,-113.029915,1],[.36441,0,1.320646,0,0,1.762545,0,0,-1.320646,0,.36441,0,11.808871,-.062,-118.569046,1],[-.448784,0,-1.294408,0,0,1.762556,0,0,1.294408,0,-.448784,0,5.955844,-.062,-124.108177,1],[-1.282843,0,.480848,0,0,1.435522,0,0,-.480848,0,-1.282843,0,.102817,-.062,-129.647308,1],[1.185863,0,-.686024,0,0,1.71296,0,0,.686024,0,1.185863,0,-5.75021,-.062,-135.186447,1],[-.830914,0,-.616035,0,0,1.22772,0,0,.616035,0,-.830914,0,189.91066,-.050407,-75.192177,1],[-.322415,0,-.982835,0,0,1.22772,0,0,.982835,0,-.322415,0,184.362579,-.050407,-70.125137,1],[.905018,0,.500859,0,0,1.22772,0,0,-.500859,0,.905018,0,186.490402,-.050407,-68.20784,1],[-1.031965,0,-.07046,0,0,1.22772,0,0,.07046,0,-1.031965,0,88.48494,.129593,-78.379623,1],[-.635862,0,-.815841,0,0,1.22772,0,0,.815841,0,-.635862,0,159.937927,-.050407,-71.07428,1],[-1.131724,0,-.335208,0,0,1.400959,0,0,.335208,0,-1.131724,0,149.490753,-.046232,-59.64616,1],[.822493,0,-.628348,0,0,1.228521,0,0,.628348,0,.822493,0,153.973022,-.050388,-66.168922,1],[-.41887,0,-1.095954,0,0,1.392589,0,0,1.095954,0,-.41887,0,147.034058,-.046433,-33.403751,1],[-.734387,0,-.787943,0,0,1.278459,0,0,.787943,0,-.734387,0,152.55928,-.049184,-51.097084,1],[.635041,0,.593581,0,0,1.07533,0,0,-.593581,0,.635041,0,181.306198,-.05408,-75.411674,1],[-.790367,0,-.23873,0,0,1.07533,0,0,.23873,0,-.790367,0,93.941277,-.05408,-65.217583,1],[.676424,0,-.516468,0,0,1.07533,0,0,.516468,0,.676424,0,115.496742,-.05408,-44.747547,1],[.435762,0,.736938,0,0,1.07533,0,0,-.736938,0,.435762,0,119.81044,-.05408,-40.659794,1],[-.234796,0,.814841,0,0,1.07533,0,0,-.814841,0,-.234796,0,134.017639,-.05408,-99.357414,1],[-.529571,0,.662307,0,0,1.07533,0,0,-.662307,0,-.529571,0,136.803665,-.05408,-96.626671,1],[.552275,0,-.643497,0,0,1.07533,0,0,.643497,0,.552275,0,152.292236,-.05408,-81.43045,1],[.29324,0,-.991931,0,0,1.22772,0,0,.991931,0,.29324,0,199.990158,-.050407,-84.654457,1],[.99081,0,.073455,0,0,1.179247,0,0,-.073455,0,.99081,0,184.553757,-.051576,-80.725067,1],[.787036,0,.54362,0,0,1.135331,0,0,-.54362,0,.787036,0,203.314743,-.052634,-82.535774,1],[-.709118,0,-.693279,0,0,1.177085,0,0,.693279,0,-.709118,0,200.745483,-.051628,-97.192238,1],[.640379,0,-.740481,0,0,1.161976,0,0,.740481,0,.640379,0,203.924881,-.051992,-85.820992,1],[-.246213,0,1.004637,0,0,1.22772,0,0,-1.004637,0,-.246213,0,204.397797,-.050407,-93.144768,1],[.523163,0,-.662739,0,0,1.07533,0,0,.662739,0,.523163,0,76.847794,-.05408,-81.960381,1],[.987082,0,.309171,0,0,1.22772,0,0,-.309171,0,.987082,0,11.077049,-.050407,-165.349335,1],[-.817481,0,.633752,0,0,1.22772,0,0,-.633752,0,-.817481,0,211.444031,-.050407,-88.221527,1],[.332648,0,.979419,0,0,1.22772,0,0,-.979419,0,.332648,0,212.386978,-.050407,-91.861778,1],[-.807145,0,.646865,0,0,1.22772,0,0,-.646865,0,-.807145,0,216.167953,-.050407,-105.293221,1],[1.031789,0,.07299,0,0,1.22772,0,0,-.07299,0,1.031789,0,225.122009,-.050407,-105.211052,1],[-.885157,0,-.014132,0,0,1.07533,0,0,.014132,0,-.885157,0,171,-.05408,-158.847778,1],[.068541,0,-.882612,0,0,1.07533,0,0,.882612,0,.068541,0,198.391418,-.05408,-105.367668,1],[-.910499,0,-.198394,0,0,1.106054,0,0,.198394,0,-.910499,0,179.304352,-.05334,-113.599022,1],[-.327231,0,1.025878,0,0,1.278088,0,0,-1.025878,0,-.327231,0,204.854889,-.049193,-97.578369,1],[-.781753,0,.5796,0,0,1.155091,0,0,-.5796,0,-.781753,0,175.611786,-.052158,-146.514145,1],[-.556769,0,-.793921,0,0,1.150955,0,0,.793921,0,-.556769,0,186.357071,-.052258,-92.46801,1],[-.575611,0,.730204,0,0,1.103604,0,0,-.730204,0,-.575611,0,201.685577,-.053399,-90.148392,1],[.794159,0,-.131842,0,0,1.07533,0,0,.131842,0,.794159,0,200.415817,-.05408,-112.559326,1],[.972053,0,.683195,0,0,1.410218,0,0,-.683195,0,.972053,0,6.995368,-.046008,-162.003296,1],[1.186047,0,.070242,0,0,1.410218,0,0,-.070242,0,1.186047,0,18.994324,-.046008,-164.737228,1],[.2838,0,-1.153733,0,0,1.410218,0,0,1.153733,0,.2838,0,30.998604,-.046008,-167.46817,1],[.210577,0,-1.169315,0,0,1.410218,0,0,1.169315,0,.210577,0,36.998955,-.046008,-168.836517,1],[.235045,0,1.164644,0,0,1.410218,0,0,-1.164644,0,.235045,0,42.998913,-.046008,-170.21611,1],[.760082,0,.91319,0,0,1.410218,0,0,-.91319,0,.760082,0,11.99639,-.046008,-143.004395,1],[-1.122784,0,.388583,0,0,1.410218,0,0,-.388583,0,-1.122784,0,20.630388,-.046008,-134.814331,1],[1.156005,0,.274396,0,0,1.410218,0,0,-.274396,0,1.156005,0,24.931974,-.046008,-130.720108,1],[-.019328,0,-1.187968,0,0,1.410218,0,0,1.187968,0,-.019328,0,29.250053,-.046008,-126.619308,1],[-.602032,0,.747535,0,0,1.139235,0,0,-.747535,0,-.602032,0,178.202896,-.05254,-85.803566,1],[.048802,0,-.958577,0,0,1.139235,0,0,.958577,0,.048802,0,182.799744,-.05254,-90.015411,1],[.901235,0,.330194,0,0,1.139235,0,0,-.330194,0,.901235,0,192.995697,-.05254,-100.00161,1],[-.841348,0,.461937,0,0,1.139235,0,0,-.461937,0,-.841348,0,189.904037,-.05254,-130.902176,1],[-.180255,0,.942741,0,0,1.139235,0,0,-.942741,0,-.180255,0,186.560898,-.05254,-135.124496,1],[-.45828,0,.779119,0,0,1.07533,0,0,-.779119,0,-.45828,0,106.362221,-.05408,-157.003723,1],[-.811616,0,.397904,0,0,1.07533,0,0,-.397904,0,-.811616,0,115.0839,-.05408,-149.001877,1],[.901085,0,.071363,0,0,1.07533,0,0,-.071363,0,.901085,0,118.17569,-.05408,-145.820374,1],[-.756333,0,.494983,0,0,1.07533,0,0,-.494983,0,-.756333,0,126.003639,-.05408,-138.182343,1],[-.182796,0,-.885231,0,0,1.07533,0,0,.885231,0,-.182796,0,125.820847,-.05408,-132.175751,1],[-.837735,0,.339481,0,0,1.07533,0,0,-.339481,0,-.837735,0,122.184021,-.05408,-127.821602,1],[.834367,0,-.61135,0,0,1.22772,0,0,.61135,0,.834367,0,104.745987,-.050407,-90.697098,1],[-.315885,0,-.570717,0,0,1.07533,0,0,.570717,0,-.315885,0,94.551491,.12592,-85.047256,1],[.773594,0,.159551,0,0,1.07533,0,0,-.159551,0,.773594,0,91.576302,.12592,-82.040787,1],[-.326382,0,-.663628,0,0,1.07533,0,0,.663628,0,-.326382,0,88.193687,-.05408,-91.733582,1],[1.031231,0,-.080491,0,0,1.22772,0,0,.080491,0,1.031231,0,98.165054,.129593,-88.799652,1],[1.023022,0,-.152785,0,0,1.22772,0,0,.152785,0,1.023022,0,239.518265,-.050407,-6.770513,1],[-758e-6,0,-1.034367,0,0,1.22772,0,0,1.034367,0,-758e-6,0,210.736481,-.050407,-59.498013,1],[.179371,0,1.018697,0,0,1.22772,0,0,-1.018697,0,.179371,0,214.626328,-.050407,-53.60651,1],[.293308,0,-.991911,0,0,1.22772,0,0,.991911,0,.293308,0,239.788376,-.050407,-90.022278,1],[.923228,0,-.46644,0,0,1.22772,0,0,.46644,0,.923228,0,242.449402,-.050407,-41.714077,1],[.39775,0,.954836,0,0,1.22772,0,0,-.954836,0,.39775,0,198.115753,-.050407,-3.609107,1],[.111906,0,.847066,0,0,1.07533,0,0,-.847066,0,.111906,0,158.229248,-.05408,-8.915769,1],[1.015829,0,-.194959,0,0,1.22772,0,0,.194959,0,1.015829,0,191.750748,-.050407,-17.125761,1],[-.343121,0,-.976864,0,0,1.228912,0,0,.976864,0,-.343121,0,166.601624,-.050379,-126.095306,1],[.741307,0,.257206,0,0,1.07533,0,0,-.257206,0,.741307,0,108.596458,-.05408,-90.501259,1],[-.939516,0,.648739,0,0,1.355154,0,0,-.648739,0,-.939516,0,232.70163,-.047336,-5.067843,1],[-.664655,0,.635742,0,0,1.091673,0,0,-.635742,0,-.664655,0,154.221649,-.053686,-8.733975,1],[-.21197,0,-1.159029,0,0,1.398501,0,0,1.159029,0,-.21197,0,158.923874,-.046291,-4.585938,1],[-.591826,0,.779182,0,0,1.161361,0,0,-.779182,0,-.591826,0,239.394424,-.052007,-94.704224,1],[-.396157,0,.850286,0,0,1.113391,0,0,-.850286,0,-.396157,0,215.260574,-.053163,-49.738605,1],[-1.053779,0,.021321,0,0,1.251015,0,0,-.021321,0,-1.053779,0,223.228165,-.049846,-21.383667,1],[1.059194,0,-.0185,0,0,1.257379,0,0,.0185,0,1.059194,0,93.205635,-.049692,-168.952377,1],[-.090225,0,-1.019844,0,0,1.215209,0,0,1.019844,0,-.090225,0,182.979965,-.050709,-18.831509,1],[.885461,0,.499009,0,0,1.206383,0,0,-.499009,0,.885461,0,225.52037,-.050921,-12.424431,1],[-.714831,0,-.707652,0,0,1.193883,0,0,.707652,0,-.714831,0,234.260269,-.051223,-51.979256,1],[.391439,0,-1.010795,0,0,1.286561,0,0,1.010795,0,.391439,0,231.832703,-.048989,-98.502274,1],[.834441,0,.534103,0,0,1.175932,0,0,-.534103,0,.834441,0,97.163765,-.051656,-164.960602,1],[.842832,0,.365563,0,0,1.090425,0,0,-.365563,0,.842832,0,111.437523,-.053717,-151.458969,1],[.907189,0,-.305755,0,0,1.136279,0,0,.305755,0,.907189,0,147.235657,-.052611,-104.758568,1],[.95523,0,.018171,0,0,1.133994,0,0,-.018171,0,.95523,0,151.435425,-.052666,-101.230118,1],[-.957427,0,.067718,0,0,1.139235,0,0,-.067718,0,-.957427,0,160.06459,-.05254,-93.980293,1],[.955645,0,-.089414,0,0,1.139235,0,0,.089414,0,.955645,0,163.81543,-.05254,-90.249603,1],[.618175,0,-.734242,0,0,1.139235,0,0,.734242,0,.618175,0,168.197006,-.05254,-86.976509,1],[-.952188,0,-.120786,0,0,1.139235,0,0,.120786,0,-.952188,0,154.884567,-.05254,-137.599396,1],[-.289458,0,-.910244,0,0,1.133705,0,0,.910244,0,-.289458,0,93.803329,-.052673,-97.258553,1],[.671408,0,-.393587,0,0,1.07533,0,0,.393587,0,.671408,0,117.848694,-.05408,-99.647926,1],[.547949,0,-.782357,0,0,1.133705,0,0,.782357,0,.547949,0,135.92514,-.052673,-26.315668,1],[.687797,0,-.662771,0,0,1.133705,0,0,.662771,0,.687797,0,193.293732,-.052673,-69.924232,1],[-.29129,0,-.859076,0,0,1.076683,0,0,.859076,0,-.29129,0,140.502365,-.054048,-47.757175,1],[.864204,0,.406793,0,0,1.133705,0,0,-.406793,0,.864204,0,142.488815,-.052673,-52.588417,1],[.237495,0,.925162,0,0,1.133705,0,0,-.925162,0,.237495,0,130.207809,-.052673,-36.455593,1],[.470857,0,-.68862,0,0,1.07533,0,0,.68862,0,.470857,0,160.655563,-.05408,-41.438633,1],[.935993,0,-.190387,0,0,1.133705,0,0,.190387,0,.935993,0,167.957748,-.052673,-50.743,1],[.03915,0,.954357,0,0,1.133705,0,0,-.954357,0,.03915,0,169.420288,-.052673,-36.757305,1],[.955032,0,-.01559,0,0,1.133705,0,0,.01559,0,.955032,0,165.36998,-.052673,-54.308117,1],[.241636,0,.924089,0,0,1.133705,0,0,-.924089,0,.241636,0,168.184189,-.052673,-47.992638,1],[-.179957,0,-.915309,0,0,1.107204,0,0,.915309,0,-.179957,0,189.876572,-.053312,-40.53503,1],[.751851,0,.58911,0,0,1.133705,0,0,-.58911,0,.751851,0,207.829132,-.052673,-65.862701,1],[-.258739,0,-.862198,0,0,1.07533,0,0,.862198,0,-.258739,0,132.11058,-.05408,-43.72496,1],[.790975,0,.535433,0,0,1.133705,0,0,-.535433,0,.790975,0,173.443954,-.052673,-66.853798,1],[-.459651,0,.599659,0,0,1.07533,0,0,-.599659,0,-.459651,0,160.286621,-.05408,-52.563179,1],[.091802,0,-.82563,0,0,1.07533,0,0,.82563,0,.091802,0,98.249535,-.05408,-61.121048,1],[-.25594,0,.79565,0,0,1.07533,0,0,-.79565,0,-.25594,0,102.563751,-.05408,-57.035053,1],[.300675,0,-.790732,0,0,1.07533,0,0,.790732,0,.300675,0,111.186035,-.05408,-48.839973,1],[-.939387,0,-.172864,0,0,1.133705,0,0,.172864,0,-.939387,0,128.441986,-.052673,-32.467892,1],[-.738135,0,-.724619,0,0,1.22772,0,0,.724619,0,-.738135,0,95.582901,-.050407,-172.679642,1],[-.548669,0,.658044,0,0,1.07533,0,0,-.658044,0,-.548669,0,99.458748,-.05408,-175.942459,1],[.850389,0,-.233734,0,0,1.07533,0,0,.233734,0,.850389,0,105.203606,-.05408,-177.232254,1],[.340813,0,-1.138195,0,0,1.410218,0,0,1.138195,0,.340813,0,54.998333,-.046008,-172.94194,1],[.137991,0,1.180085,0,0,1.410218,0,0,-1.180085,0,.137991,0,60.999378,-.046008,-174.321457,1],[.566767,0,.423737,0,0,1.07533,0,0,-.423737,0,.566767,0,167.854858,-.05408,-174.319,1],[.639653,0,-.812872,0,0,1.22772,0,0,.812872,0,.639653,0,171.805847,-.050407,-179.075317,1],[-.496004,0,-.907687,0,0,1.22772,0,0,.907687,0,-.496004,0,113.769142,-.050407,-175.036346,1],[.770926,0,.68963,0,0,1.22772,0,0,-.68963,0,.770926,0,227.602844,-.050407,-5.309491,1],[-.949314,0,.381207,0,0,1.21422,0,0,-.381207,0,-.949314,0,241.363983,-.050733,-12.958973,1],[.800031,0,-.655642,0,0,1.22772,0,0,.655642,0,.800031,0,240.319107,-.050407,-81.287018,1],[.818294,0,.632702,0,0,1.22772,0,0,-.632702,0,.818294,0,240.959579,-.050407,-73.018295,1],[-.052553,0,1.033032,0,0,1.22772,0,0,-1.033032,0,-.052553,0,241.766525,-.050407,-54.315205,1],[.571747,0,.861987,0,0,1.22772,0,0,-.861987,0,.571747,0,242.849716,-.050407,-34.564625,1],[-1.032818,0,.056607,0,0,1.22772,0,0,-.056607,0,-1.032818,0,171.603912,-.050407,-2.634341,1],[.407179,0,.745025,0,0,1.07533,0,0,-.745025,0,.407179,0,186.395279,-.05408,-3.585741,1],[-.813037,0,.639443,0,0,1.22772,0,0,-.639443,0,-.813037,0,172.661545,-.050407,-15.228485,1],[.875724,0,-.083353,0,0,1.07533,0,0,.083353,0,.875724,0,117.741501,-.05408,-173.965515,1],[.993657,0,-.403164,0,0,1.27278,0,0,.403164,0,.993657,0,223.514664,-.049321,-4.813129,1],[-1.037088,0,-.083452,0,0,1.234927,0,0,.083452,0,-1.037088,0,173.238235,-.050233,-182.88678,1],[-1.057209,0,.536153,0,0,1.406973,0,0,-.536153,0,-1.057209,0,191.749832,-.046087,-3.097272,1],[-.763482,0,.759329,0,0,1.278077,0,0,-.759329,0,-.763482,0,169.188782,-.049193,-17.401674,1],[-.55903,0,-.813707,0,0,1.171776,0,0,.813707,0,-.55903,0,154.417877,-.051756,-22.665684,1],[.192618,0,.969126,0,0,1.172782,0,0,-.969126,0,.192618,0,169.141647,-.051731,-21.686008,1],[1.168771,0,.064633,0,0,1.389366,0,0,-.064633,0,1.168771,0,200.043747,-.046511,-14.032392,1],[-1.089944,0,.347643,0,0,1.357896,0,0,-.347643,0,-1.089944,0,229.651138,-.04727,-21.611956,1],[-.207993,0,.947733,0,0,1.151661,0,0,-.947733,0,-.207993,0,215.797501,-.05224,-19.571404,1],[.911541,0,-.046975,0,0,1.083369,0,0,.046975,0,.911541,0,161.422226,-.053887,-13.154659,1],[.727483,0,-.476759,0,0,1.07533,0,0,.476759,0,.727483,0,243.227005,-.05408,-23.003174,1],[-.031767,0,-.855227,0,0,1.07533,0,0,.855227,0,-.031767,0,210.170258,-.05408,-9.978995,1],[-.959432,0,.205664,0,0,1.164646,0,0,-.205664,0,-.959432,0,232.15831,-.051928,-76.107506,1],[-.782741,0,.499627,0,0,1.10219,0,0,-.499627,0,-.782741,0,236.4021,-.053433,-35.187355,1],[.749405,0,-.768799,0,0,1.274309,0,0,.768799,0,.749405,0,233.292892,-.049284,-64.522438,1]],"1":[[.058808,0,1.053557,0,0,1.642221,0,0,-1.053557,0,.058808,0,158.575104,-.052063,-46.84296,1],[-.821931,0,-.661717,0,0,1.642221,0,0,.661717,0,-.821931,0,209.264481,-.052063,-70.68409,1],[-.739876,0,-.519006,0,0,1.438382,0,0,.519006,0,-.739876,0,145.425232,-.055531,-56.150761,1],[.466337,0,-.766501,0,0,1.438382,0,0,.766501,0,.466337,0,155.138565,-.055531,-40.107014,1],[.21678,0,.936332,0,0,1.495775,0,0,-.936332,0,.21678,0,150.116562,-.054554,-37.125908,1],[.908068,0,-.177132,0,0,1.439878,0,0,.177132,0,.908068,0,124.167679,-.055505,-36.585556,1],[-.281541,0,-.817975,0,0,1.438382,0,0,.817975,0,-.281541,0,155.052628,-.055531,-78.740059,1],[-.118948,0,.835523,0,0,1.438382,0,0,-.835523,0,-.118948,0,186.937729,-.055531,-83.351593,1],[-.094914,0,.829697,0,0,1.438382,0,0,-.829697,0,-.094914,0,198.634155,-.055531,-95.372528,1],[-.782152,0,-.226246,0,0,1.438382,0,0,.226246,0,-.782152,0,200.476151,-.055531,-118.81105,1],[.514553,0,1.097407,0,0,1.886335,0,0,-1.097407,0,.514553,0,25.0429,-.04791,-166.058395,1],[-.960491,0,.739272,0,0,1.886335,0,0,-.739272,0,-.960491,0,16.275982,-.04791,-138.854248,1],[-.532953,0,.821395,0,0,1.523863,0,0,-.821395,0,-.532953,0,171.98616,-.054077,-84.950562,1],[.853065,0,.480633,0,0,1.523863,0,0,-.480633,0,.853065,0,194.950195,-.054077,-126.329269,1],[-.478619,0,-.788168,0,0,1.438382,0,0,.788168,0,-.478619,0,102.503731,-.055531,-159.411972,1],[.778666,0,.493927,0,0,1.438382,0,0,-.493927,0,.778666,0,122.046692,-.055531,-141.987442,1],[.822335,0,-.417194,0,0,1.438382,0,0,.417194,0,.822335,0,118.574638,-.055531,-123.673729,1],[-.94247,0,.474543,0,0,1.642221,0,0,-.474543,0,-.94247,0,188.96936,-.052063,-51.901302,1],[.620564,0,.853429,0,0,1.642221,0,0,-.853429,0,.620564,0,163.908157,-.052063,-4.473898,1],[-.803231,0,-.684295,0,0,1.642221,0,0,.684295,0,-.803231,0,150.722519,-.052063,-12.643147,1],[-.866585,0,-.254192,0,0,1.438382,0,0,.254192,0,-.866585,0,141.048004,-.055531,-123.887848,1],[.159726,0,-.898873,0,0,1.438382,0,0,.898873,0,.159726,0,152.442139,-.055531,-19.102943,1],[.663566,0,.748354,0,0,1.556593,0,0,-.748354,0,.663566,0,141.859238,-.05352,-119.723328,1],[-.047224,0,.978007,0,0,1.523863,0,0,-.978007,0,-.047224,0,155.652924,-.054077,-97.660316,1],[.549613,0,-.804592,0,0,1.516466,0,0,.804592,0,.549613,0,107.940826,-.054202,-92.253487,1],[.661459,0,.715482,0,0,1.516466,0,0,-.715482,0,.661459,0,121.293015,-.054202,-105.301788,1],[-.943647,0,-.242845,0,0,1.516466,0,0,.242845,0,-.943647,0,114.327835,-.054202,-97.453194,1],[-.128938,0,-.905513,0,0,1.438382,0,0,.905513,0,-.128938,0,140.811508,-.055531,-31.116989,1],[.404041,0,-.886676,0,0,1.516466,0,0,.886676,0,.404041,0,201.44986,-.054202,-70.245667,1],[-.92593,0,-.303473,0,0,1.516466,0,0,.303473,0,-.92593,0,133.801102,-.054202,-40.09346,1],[-.36162,0,-.904806,0,0,1.516466,0,0,.904806,0,-.36162,0,208.929764,-.054202,-42.129929,1],[-.858871,0,.436714,0,0,1.499549,0,0,-.436714,0,-.858871,0,165.701233,-.05449,-30.008745,1],[.79432,0,-.323893,0,0,1.438382,0,0,.323893,0,.79432,0,106.909691,-.055531,-52.966122,1],[-.05087,0,-1.05397,0,0,1.642221,0,0,1.05397,0,-.05087,0,109.84523,-.052063,-175.476105,1],[-1.206683,0,.113943,0,0,1.886335,0,0,-.113943,0,-1.206683,0,48.941391,-.04791,-171.554398,1],[-.199841,0,.791273,0,0,1.438382,0,0,-.791273,0,-.199841,0,120.43927,-.055531,-188.025513,1],[-.628844,0,.331077,0,0,1.438382,0,0,-.331077,0,-.628844,0,205.137344,-.055531,-3.499116,1],[.73515,0,-.756964,0,0,1.642221,0,0,.756964,0,.73515,0,241.328369,-.052063,-62.979237,1],[-.765183,0,-.726592,0,0,1.642221,0,0,.726592,0,-.765183,0,209.50798,-.052063,-19.049856,1],[-.75173,0,-.731539,0,0,1.632463,0,0,.731539,0,-.75173,0,116.161476,-.052229,-179.517242,1],[1.016434,0,-.423721,0,0,1.713843,0,0,.423721,0,1.016434,0,182.774231,-.050845,-2.43698,1],[.739588,0,.520948,0,0,1.438382,0,0,-.520948,0,.739588,0,176.181366,-.055531,-1.948874,1],[-.573858,0,.709982,0,0,1.438382,0,0,-.709982,0,-.573858,0,187.154099,-.055531,-8.877187,1],[.995798,0,.242482,0,0,1.595063,0,0,-.242482,0,.995798,0,209.712341,-.052865,-3.630658,1],[-.328886,0,1.006277,0,0,1.647609,0,0,-1.006277,0,-.328886,0,231.589493,-.051971,-87.887138,1],[.376266,0,-1.024664,0,0,1.69882,0,0,1.024664,0,.376266,0,196.057465,-.0511,-19.4041,1],[.745152,0,.556385,0,0,1.447305,0,0,-.556385,0,.745152,0,216.045395,-.055379,-6.87087,1]]},materials:{Plinth:{key:"Plinth",r:.6,m:.035,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Finish:{key:"Finish",r:.428,m:.155,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Satin:{key:"Satin",r:.32,m:.572,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Frost:{key:"Frost",r:.42,m:.064,tex:null,normal:null,orm:null,clip:0,alpha:.42,glow:0,unlit:!1,double:!0},Glazing:{key:"Glazing",r:.19,m:.41,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Clear:{key:"Clear",r:.14,m:.32,tex:null,normal:null,orm:null,clip:0,alpha:.32,glow:0,unlit:!1,double:!0},Lagoon:{key:"Lagoon",r:.2,m:.275,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Foam:{key:"Foam",r:.18,m:.135,tex:null,normal:null,orm:null,clip:0,alpha:.83,glow:.12,unlit:!1,double:!0},White_Light:{key:"White_Light",r:.31,m:.015,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:1.2,unlit:!1,double:!0},Soft_Light:{key:"Soft_Light",r:.414,m:.024,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:.54,unlit:!1,double:!0},Identity:{key:"Identity",r:.41,m:.04,tex:"Identity.png",normal:null,orm:null,clip:.37,alpha:1,glow:.19,unlit:!1,double:!0},Interior:{key:"Interior",r:.267,m:.145,tex:"Room.jpg",normal:null,orm:null,clip:0,alpha:1,glow:.63,unlit:!1,double:!0},Backplate:{key:"Backplate",r:.78,m:.035,tex:null,normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Bark:{key:"Bark",r:.76,m:.01,tex:"Bark.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Canopy:{key:"Canopy",r:.8,m:0,tex:"Canopy.png",normal:null,orm:null,clip:.247,alpha:1,glow:0,unlit:!1,double:!0},Meadow:{key:"Meadow",r:.8,m:0,tex:"Meadow.png",normal:null,orm:null,clip:.326,alpha:1,glow:0,unlit:!1,double:!0},Enamel:{key:"Enamel",r:.545,m:.173,tex:"Enamel.jpg",normal:"Enamel_n.jpg",orm:"Enamel_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Oak:{key:"Oak",r:.57,m:.025,tex:"Oak.jpg",normal:"Oak_n.jpg",orm:"Oak_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Ballast:{key:"Ballast",r:.76,m:.015,tex:"Ballast.jpg",normal:"Ballast_n.jpg",orm:"Ballast_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Tread:{key:"Tread",r:.76,m:.015,tex:"Tread.jpg",normal:"Tread_n.jpg",orm:"Tread_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Stone:{key:"Stone",r:.76,m:.015,tex:"Stone.jpg",normal:"Stone_n.jpg",orm:"Stone_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Mineral:{key:"Mineral",r:.6,m:.101,tex:"Mineral.jpg",normal:"Mineral_n.jpg",orm:"Mineral_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Granite:{key:"Granite",r:.76,m:.015,tex:"Granite.jpg",normal:"Granite_n.jpg",orm:"Granite_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Teak:{key:"Teak",r:.55,m:.036,tex:"Teak.jpg",normal:"Teak_n.jpg",orm:"Teak_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_PXParkingBollard02albed:{key:"Asset_PXParkingBollard02albed",r:.48,m:.075,tex:"Asset_PXParkingBollard02albed.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Paving:{key:"Paving",r:.673,m:0,tex:"Paving.jpg",normal:"Paving_n.jpg",orm:"Paving_orm.jpg",clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_bqBarkPinusponderosaDif:{key:"Asset_bqBarkPinusponderosaDif",r:.48,m:.075,tex:"Asset_bqBarkPinusponderosaDif.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_bqLeafPinusponderosaDif:{key:"Asset_bqLeafPinusponderosaDif",r:.742,m:.075,tex:"Asset_bqLeafPinusponderosaDif.png",normal:null,orm:null,clip:.28,alpha:1,glow:0,unlit:!1,double:!0},Asset_croissantdiff:{key:"Asset_croissantdiff",r:.48,m:.075,tex:"Asset_croissantdiff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_hangingindustriallampdi:{key:"Asset_hangingindustriallampdi",r:.48,m:.075,tex:"Asset_hangingindustriallampdi.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_metaltrashcandiff:{key:"Asset_metaltrashcandiff",r:.48,m:.075,tex:"Asset_metaltrashcandiff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_metaltrashcanrustdiff:{key:"Asset_metaltrashcanrustdiff",r:.48,m:.075,tex:"Asset_metaltrashcanrustdiff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_modularstreetseatingarm:{key:"Asset_modularstreetseatingarm",r:.48,m:.075,tex:"Asset_modularstreetseatingarm.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_modularstreetseatingsup:{key:"Asset_modularstreetseatingsup",r:.48,m:.075,tex:"Asset_modularstreetseatingsup.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_modularstreetseatingtim:{key:"Asset_modularstreetseatingtim",r:.48,m:.075,tex:"Asset_modularstreetseatingtim.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_modularstreetseatingcon:{key:"Asset_modularstreetseatingcon",r:.48,m:.075,tex:"Asset_modularstreetseatingcon.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_planterbox02diff:{key:"Asset_planterbox02diff",r:.48,m:.075,tex:"Asset_planterbox02diff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0},Asset_streetlamp02diff:{key:"Asset_streetlamp02diff",r:.48,m:.075,tex:"Asset_streetlamp02diff.jpg",normal:null,orm:null,clip:0,alpha:1,glow:0,unlit:!1,double:!0}}};var gr={Identity_texL:{width:1024,height:1024,bytes:132718},Identity_texM:{width:2048,height:2048,bytes:367098},Identity_texH:{width:4096,height:4096,bytes:874534},Interior_texL:{width:1024,height:576,bytes:145974},Interior_texM:{width:2048,height:1152,bytes:554622},Interior_texH:{width:4096,height:2304,bytes:7070842},Bark_tex:{width:512,height:512,bytes:55593},Canopy_texL:{width:1024,height:1024,bytes:662644},Canopy_texM:{width:2048,height:2048,bytes:2196784},Canopy_texH:{width:4096,height:4096,bytes:4069456},Meadow_texL:{width:1024,height:1024,bytes:867228},Meadow_texM:{width:2048,height:2048,bytes:2869960},Meadow_texH:{width:4096,height:4096,bytes:6018400},Enamel_tex:{width:1024,height:1024,bytes:336471},Enamel_normal:{width:768,height:768,bytes:134250},Enamel_orm:{width:512,height:512,bytes:12243},Oak_tex:{width:1024,height:1024,bytes:241308},Oak_normal:{width:1024,height:1024,bytes:55943},Oak_orm:{width:512,height:512,bytes:74288},Ballast_tex:{width:1024,height:1024,bytes:416672},Ballast_normal:{width:768,height:768,bytes:296315},Ballast_orm:{width:512,height:512,bytes:32160},Tread_tex:{width:1024,height:1024,bytes:508942},Tread_normal:{width:1024,height:1024,bytes:260385},Tread_orm:{width:512,height:512,bytes:14630},Stone_tex:{width:1024,height:1024,bytes:533462},Stone_normal:{width:1024,height:1024,bytes:768289},Stone_orm:{width:512,height:512,bytes:21198},Mineral_tex:{width:1024,height:1024,bytes:406448},Mineral_normal:{width:768,height:768,bytes:295535},Mineral_orm:{width:512,height:512,bytes:38928},Granite_tex:{width:1024,height:1024,bytes:681304},Granite_normal:{width:1024,height:1024,bytes:233399},Granite_orm:{width:512,height:512,bytes:3428},Teak_tex:{width:1024,height:1024,bytes:377801},Teak_normal:{width:1024,height:1024,bytes:38172},Teak_orm:{width:512,height:512,bytes:16601},Asset_PXParkingBollard02albed_tex:{width:512,height:512,bytes:41174},Paving_tex:{width:1024,height:1024,bytes:577463},Paving_normal:{width:1024,height:1024,bytes:35754},Paving_orm:{width:512,height:512,bytes:7671},Asset_bqBarkPinusponderosaDif_tex:{width:128,height:1024,bytes:59838},Asset_bqLeafPinusponderosaDif_tex:{width:1024,height:1024,bytes:158262},Asset_croissantdiff_tex:{width:512,height:512,bytes:68772},Asset_hangingindustriallampdi_tex:{width:512,height:512,bytes:79022},Asset_metaltrashcandiff_tex:{width:512,height:512,bytes:54264},Asset_metaltrashcanrustdiff_tex:{width:512,height:512,bytes:107516},Asset_modularstreetseatingarm_tex:{width:512,height:512,bytes:71246},Asset_modularstreetseatingsup_tex:{width:512,height:512,bytes:95350},Asset_modularstreetseatingtim_tex:{width:512,height:512,bytes:42826},Asset_modularstreetseatingcon_tex:{width:512,height:512,bytes:6026},Asset_planterbox02diff_tex:{width:512,height:512,bytes:67887},Asset_streetlamp02diff_tex:{width:512,height:512,bytes:29167},summer768:{width:768,height:384,bytes:859122,sky:"kloofendal_48d_partly_cloudy_puresky.hdr"},summer1536:{width:1536,height:768,bytes:2985791,sky:"kloofendal_48d_partly_cloudy_puresky.hdr"},blue768:{width:768,height:384,bytes:437784,sky:"qwantani_dusk_1_puresky_2k.hdr"},blue1536:{width:1536,height:768,bytes:1462121,sky:"qwantani_dusk_1_puresky_2k.hdr"}};var Ri={side:48,border:4,pitch:56,cols:32,rows:20,width:1792,height:1120,active:630,tiles:630,sampleCount:731122,raw:10182656,packet:2588442,radiance:[.0042,.1317,.306,.471,.9,2.5831,8.8747],ambient:[.1439,.6477,.9596,1,1]};var co=[],tA=0,On=new Map,lo=window.__skyPacketListeners||(window.__skyPacketListeners=new Map),eA=new Set(["p001","p019","p020","p022","p034","p052","p057","p092","p121","foot"]),nA=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)>>2)),Ci={packets:0,bytes:0,geometry:0,texture:0,queue:0};function iA(){if(co.length)return;let i=URL.createObjectURL(new Blob([`(()=>{var N=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",b=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(b)?m(e):m(a),h,u=WebAssembly.instantiate(o,{}).then(function(t){h=t.instance,h.exports.__wasm_call_ctors()});function m(t){for(var r=new Uint8Array(t.length),i=0;i<t.length;++i){var f=t.charCodeAt(i);r[i]=f>96?f-97:f>64?f-39:f+4}for(var g=0,i=0;i<t.length;++i)r[g++]=r[i]<60?n[r[i]]:(r[i]-60)*64+r[++i];return r.buffer.slice(0,g)}function l(t,r,i,f,g,k,y){var R=t.exports.sbrk,A=f+3&-4,G=R(A*g),w=R(k.length),T=new Uint8Array(t.exports.memory.buffer);T.set(k,w);var L=r(G,f,g,w,k.length);if(L==0&&y&&y(G,A,g),i.set(T.subarray(G,G+f*g)),R(G-R(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var j={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},c=[],p=0;function F(t){var r={object:new Worker(t),pending:0,requests:{}};return r.object.onmessage=function(i){var f=i.data;r.pending-=f.count,r.requests[f.id][f.action](f.value),delete r.requests[f.id]},r}function P(t){for(var r="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+l.toString()+v.toString(),i=new Blob([r],{type:"text/javascript"}),f=URL.createObjectURL(i),g=c.length;g<t;++g)c[g]=F(f);for(var g=t;g<c.length;++g)c[g].object.postMessage({});c.length=t,URL.revokeObjectURL(f)}function x(t,r,i,f,g){for(var k=c[0],y=1;y<c.length;++y)c[y].pending<k.pending&&(k=c[y]);return new Promise(function(R,A){var G=new Uint8Array(i),w=++p;k.pending+=t,k.requests[w]={resolve:R,reject:A},k.object.postMessage({id:w,count:t,size:r,source:G,mode:f,filter:g},[G.buffer])})}function v(t){var r=t.data;self.ready.then(function(i){if(!r.id)return self.close();try{var f=new Uint8Array(r.count*r.size);l(i,i.exports[r.mode],f,r.count,r.size,r.source,i.exports[r.filter]),self.postMessage({id:r.id,count:r.count,action:"resolve",value:f},[f.buffer])}catch(g){self.postMessage({id:r.id,count:r.count,action:"reject",value:g})}})}return{ready:u,supported:!0,useWorkers:function(t){P(t)},decodeVertexBuffer:function(t,r,i,f,g){l(h,h.exports.meshopt_decodeVertexBuffer,t,r,i,f,h.exports[j[g]])},decodeIndexBuffer:function(t,r,i,f){l(h,h.exports.meshopt_decodeIndexBuffer,t,r,i,f)},decodeIndexSequence:function(t,r,i,f){l(h,h.exports.meshopt_decodeIndexSequence,t,r,i,f)},decodeGltfBuffer:function(t,r,i,f,g,k){l(h,h.exports[d[g]],t,r,i,f,h.exports[j[k]])},decodeGltfBufferAsync:function(t,r,i,f,g){return c.length>0?x(t,r,i,d[f],j[g]):u.then(function(){var k=new Uint8Array(t*r);return l(h,h.exports[d[f]],k,t,r,i,h.exports[j[g]]),k})}}})();/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var q=Uint8Array,S=Uint16Array,ua=Int32Array,ia=new q([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ca=new q([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ma=new q([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),na=function(a,e){for(var b=new S(31),n=0;n<31;++n)b[n]=e+=1<<a[n-1];for(var o=new ua(b[30]),n=1;n<30;++n)for(var h=b[n];h<b[n+1];++h)o[h]=h-b[n]<<5|n;return{b,r:o}},ta=na(ia,2),fa=ta.b,ka=ta.r;fa[28]=258,ka[258]=28;var oa=na(ca,0),wa=oa.b,Ja=oa.r,Y=new S(32768);for(s=0;s<32768;++s)E=(s&43690)>>1|(s&21845)<<1,E=(E&52428)>>2|(E&13107)<<2,E=(E&61680)>>4|(E&3855)<<4,Y[s]=((E&65280)>>8|(E&255)<<8)>>1;var E,s,O=(function(a,e,b){for(var n=a.length,o=0,h=new S(e);o<n;++o)a[o]&&++h[a[o]-1];var u=new S(e);for(o=1;o<e;++o)u[o]=u[o-1]+h[o-1]<<1;var m;if(b){m=new S(1<<e);var l=15-e;for(o=0;o<n;++o)if(a[o])for(var j=o<<4|a[o],d=e-a[o],c=u[a[o]-1]++<<d,p=c|(1<<d)-1;c<=p;++c)m[Y[c]>>l]=j}else for(m=new S(n),o=0;o<n;++o)a[o]&&(m[o]=Y[u[a[o]-1]++]>>15-a[o]);return m}),M=new q(288);for(s=0;s<144;++s)M[s]=8;var s;for(s=144;s<256;++s)M[s]=9;var s;for(s=256;s<280;++s)M[s]=7;var s;for(s=280;s<288;++s)M[s]=8;var s,ha=new q(32);for(s=0;s<32;++s)ha[s]=5;var s;var xa=O(M,9,1);var ja=O(ha,5,1),X=function(a){for(var e=a[0],b=1;b<a.length;++b)a[b]>e&&(e=a[b]);return e},K=function(a,e,b){var n=e/8|0;return(a[n]|a[n+1]<<8)>>(e&7)&b},Q=function(a,e){var b=e/8|0;return(a[b]|a[b+1]<<8|a[b+2]<<16)>>(e&7)},qa=function(a){return(a+7)/8|0},Ga=function(a,e,b){return(e==null||e<0)&&(e=0),(b==null||b>a.length)&&(b=a.length),new q(a.subarray(e,b))};var Ka=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],z=function(a,e,b){var n=new Error(e||Ka[a]);if(n.code=a,Error.captureStackTrace&&Error.captureStackTrace(n,z),!b)throw n;return n},za=function(a,e,b,n){var o=a.length,h=n?n.length:0;if(!o||e.f&&!e.l)return b||new q(0);var u=!b,m=u||e.i!=2,l=e.i;u&&(b=new q(o*3));var j=function(ea){var ba=b.length;if(ea>ba){var ra=new q(Math.max(ba*2,ea));ra.set(b),b=ra}},d=e.f||0,c=e.p||0,p=e.b||0,F=e.l,P=e.d,x=e.m,v=e.n,t=o*8;do{if(!F){d=K(a,c,1);var r=K(a,c+1,3);if(c+=3,r)if(r==1)F=xa,P=ja,x=9,v=5;else if(r==2){var k=K(a,c,31)+257,y=K(a,c+10,15)+4,R=k+K(a,c+5,31)+1;c+=14;for(var A=new q(R),G=new q(19),w=0;w<y;++w)G[ma[w]]=K(a,c+w*3,7);c+=y*3;for(var T=X(G),L=(1<<T)-1,pa=O(G,T,1),w=0;w<R;){var I=pa[K(a,c,L)];c+=I&15;var i=I>>4;if(i<16)A[w++]=i;else{var J=0,H=0;for(i==16?(H=3+K(a,c,3),c+=2,J=A[w-1]):i==17?(H=3+K(a,c,7),c+=3):i==18&&(H=11+K(a,c,127),c+=7);H--;)A[w++]=J}}var Z=A.subarray(0,k),D=A.subarray(k);x=X(Z),v=X(D),F=O(Z,x,1),P=O(D,v,1)}else z(1);else{var i=qa(c)+4,f=a[i-4]|a[i-3]<<8,g=i+f;if(g>o){l&&z(0);break}m&&j(p+f),b.set(a.subarray(i,g),p),e.b=p+=f,e.p=c=g*8,e.f=d;continue}if(c>t){l&&z(0);break}}m&&j(p+131072);for(var ga=(1<<x)-1,da=(1<<v)-1,B=c;;B=c){var J=F[Q(a,c)&ga],W=J>>4;if(c+=J&15,c>t){l&&z(0);break}if(J||z(2),W<256)b[p++]=W;else if(W==256){B=c,F=null;break}else{var $=W-254;if(W>264){var w=W-257,U=ia[w];$=K(a,c,(1<<U)-1)+fa[w],c+=U}var V=P[Q(a,c)&da],C=V>>4;V||z(3),c+=V&15;var D=wa[C];if(C>3){var U=ca[C];D+=Q(a,c)&(1<<U)-1,c+=U}if(c>t){l&&z(0);break}m&&j(p+131072);var _=p+$;if(p<D){var aa=h-D,va=Math.min(D,_);for(aa+p<0&&z(3);p<va;++p)b[p]=n[aa+p]}for(;p<_;++p)b[p]=b[p-D]}}e.l=F,e.p=B,e.b=p,e.f=d,F&&(d=1,e.m=x,e.d=P,e.n=v)}while(!d);return p!=b.length&&u?Ga(b,0,p):b.subarray(0,p)};var Fa=new q(0);var ya=function(a){(a[0]!=31||a[1]!=139||a[2]!=8)&&z(6,"invalid gzip data");var e=a[3],b=10;e&4&&(b+=(a[10]|a[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!a[b++]);return b+(e&2)},Aa=function(a){var e=a.length;return(a[e-4]|a[e-3]<<8|a[e-2]<<16|a[e-1]<<24)>>>0};function sa(a,e){var b=ya(a);return b+8>a.length&&z(6,"invalid gzip data"),za(a.subarray(b,-8),{i:2},e&&e.out||new q(Aa(a)),e&&e.dictionary)}var Ra=typeof TextDecoder<"u"&&new TextDecoder,Ea=0;try{Ra.decode(Fa,{stream:!0}),Ea=1}catch{}function Pa(a,e){let{v:b,f:n,s:o,u:h,a:u,z:m}=a,l=(x,v,t=!1)=>{let r=t?3*n:b,i=new Uint8Array(r*v);return N.decodeGltfBuffer(i,r,v,e[x],t?"TRIANGLES":"ATTRIBUTES"),i.buffer};function j(x,v){let t=new x(v),r=new x(3*b);for(let i=0,f=0;i<t.length;i+=4)r[f++]=t[i],r[f++]=t[i+1],r[f++]=t[i+2];return r}let d=o?j(Int16Array,l(0,8)):new Float32Array(l(0,12)),c=j(Int8Array,l(1,4)),p=new Float32Array(2*b);if(h){let x=new Uint16Array(l(2,4));for(let v=0;v<x.length;v+=2)p[v]=h[0]+x[v]*(h[2]/65535),p[v+1]=h[1]+x[v+1]*(h[3]/65535)}else p=new Float32Array(l(2,8));let P=b<=65535?new Uint16Array(l(m.length-1,2,!0)):new Uint32Array(l(m.length-1,4,!0));return{pos:d,norm:c,uv:p,idx:P,color:new Uint8Array(l(3,4)),light:new Uint8Array(l(4,4)),tan:u?new Int8Array(l(5,4)):null}}var la=a=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(a);let e=atob(a),b=new Uint8Array(e.length);for(let n=0;n<b.length;n++)b[n]=e.charCodeAt(n);return b};self.onmessage=async({data:{key:a,s:e,type:b}})=>{try{let n=b==="image"?la(e):sa(la(e));if(e=null,b!=="mesh"){postMessage({key:a,buf:n},[n.buffer]);return}await N.ready;let o=new DataView(n.buffer,n.byteOffset,4).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(n.subarray(4,o+4))),u=4+o,m=[];for(let l of h){let j=l.z.map(d=>{let c=n.subarray(u,u+d);return u+=d,c});l.data=Pa(l,j);for(let d of Object.values(l.data))d&&m.push(d.buffer)}if(u!==n.length)throw Error("packet length");postMessage({key:a,header:h},m)}catch(n){postMessage({key:a,error:n.message})}};})();
`],{type:"text/javascript"}));for(let t=0;t<nA;t++){let e=new Worker(i);e.onmessage=({data:{key:n,error:s,buf:r,header:a}})=>{let o=On.get(n);o&&(s?o.fail(new Error(n+" · "+s)):o.done(a||r))},e.onerror=n=>{for(let s of On.values())s.worker===e&&s.fail(new Error(n.message||"解码失败"))},co.push(e)}URL.revokeObjectURL(i)}window.spAsset=(i,t)=>{let e=lo.get(i);if(e)for(let n of[...e])n(t)};function Qn(i,t="image"){let e=t==="mesh"?"parts":i==="foot"?"data":"mats";if(On.has(i))return On.get(i).promise;iA();let n={type:t},s=a=>{!On.has(i)||n.worker||(Ci.packets++,Ci.bytes+=a.length,Ci[n.type==="mesh"?"geometry":"texture"]+=a.length,n.worker=co[tA++%co.length],n.worker.postMessage({key:i,s:a,type:n.type}))},r=lo.get(i)||new Set;return r.add(s),lo.set(i,r),n.promise=new Promise((a,o)=>{let l=()=>{On.delete(i),r.delete(s),r.size||lo.delete(i),Ci.queue=On.size};n.done=c=>{l(),a(c)},n.fail=c=>{l(),o(c)}}),On.set(i,n),Ci.queue=On.size,Bs("./site/"+e+"/"+i+".js"+(eA.has(i)?"?v=spatial-explorer":"")).catch(n.fail),n.promise}async function ho(i,t,e){let n=0;await Promise.all(Array.from({length:Math.min(i.length,t)},async()=>{for(;n<i.length;)await e(i[n++])}))}var mr=F;function sA(){let i=new Uint8Array(262144);for(let s=0;s<65536;s++){let r=s%256*Math.PI/128,a=(s>>8)*Math.PI/128;i.set([128+31*Math.sin(9*r+2.1*Math.sin(a*5))+16*Math.sin(23*a+r*9),128+29*Math.cos(13*a+2.8*Math.cos(r*6))+17*Math.sin(9*r+27*a),250,255],4*s)}let t=new ke(i,256,256);t.wrapS=t.wrapT=Ai,t.magFilter=be,t.minFilter=He,t.generateMipmaps=!0,t.needsUpdate=!0;let e=new oo(new wi(63,56),{textureWidth:896,textureHeight:576,waterNormals:t,waterColor:2250587,sunColor:16770501,sunDirection:new mr(-1,1,.6).normalize(),distortionScale:.29,side:Je});e.rotation.x=-Math.PI/2,e.position.set(171,-.329,-118),e.updateMatrixWorld(!0);let n=e.material.uniforms;return{m:e,uniform:{spMirror:n.mirrorSampler,spMirrorMat:n.textureMatrix,spRipples:{value:t},spReflect:{value:0}}}}var rA=new Set(["Paving","Plinth","Stone","Tread","Teak","Granite","Finish","Oak","Ballast","Enamel","Satin","Mineral"]);function aA(i,t,e){let n=rA.has(t),s=t==="Lagoon",r=t==="Foam",a=si.materials[t].glow,o=t==="Canopy"||t==="Meadow"||t.startsWith("Asset_bqLeaf"),l=[n,s,r,!!a,o,t==="Glazing",t==="Frost"].map(Number).join("");i.customProgramCacheKey=()=>l,i.onBeforeCompile=c=>{Object.assign(c.uniforms,e);let h=`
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
    uniform float spNight; uniform float spGI; uniform float spGIDayTotal,spGIProjDayTotal; uniform vec2 spGIScale,spGIProjScale; uniform sampler2D spGIGroundD,spGIGroundN,spGIUpperD,spGIUpperN; varying vec4 spGIDay; varying vec4 spGINight;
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
    vec3 lakeN=normalize(vec3(wave.x*.105,1.,wave.y*.125));
    if(spPosition.y<-.18)normal=normalize(mat3(viewMatrix)*lakeN);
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
      vec2 uv=(page*56.+4.+48.*fract(deck.xy))/vec2(${Ri.width}.,${Ri.height}.);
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
   ${a?"totalEmissiveRadiance*=vColor.rgb;":""}
   ${o?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(.094,.025,spNight);":""}
  `),s&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
   if(spPosition.y<-.18){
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
   #include <opaque_fragment>`))}}async function oA(i,t){let e=await Qn(i),n=await createImageBitmap(new Blob([e]),{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new Ce(n);return s.name=i,s.colorSpace=i.includes("_tex")?Re:$e,s.flipY=!1,s.wrapS=s.wrapT=Ai,s.anisotropy=t,s.needsUpdate=!0,s}async function lA(){let{width:i,height:t,raw:e}=Ri,n=await Qn("Upper","bake");if(e!==n.byteLength)throw new Error("上层光照贴图不完整");let s=4096*18*2,r=i*t,a=new ke(n.subarray(0,s),64,1152,sr),o=new ke(n.subarray(s,s+r),i,t,ls),l=new ke(n.subarray(s+r),i,t);o.magFilter=o.minFilter=l.magFilter=be,l.generateMipmaps=!0,l.minFilter=He;for(let c of[a,o,l])c.needsUpdate=!0;return{page:a,elevation:o,light:l}}async function cA(i){let t=i?"LightHigh":"LightLow",e=await Qn(t,"bake"),n=new ke(e,i?2048:1024,i?1700:850);return n.minFilter=He,n.magFilter=be,n.generateMipmaps=!0,n.name=t,n.needsUpdate=!0,n}async function hA(i){let t=await Qn(i,"sky"),e=gr[i],n=new Uint16Array(t.length),s=Array.from({length:256},(a,o)=>Math.pow(2,o-136));for(let a=0;a<n.length;a+=4){let o=s[t[a+3]],l=i.startsWith("blue"),c=l?1:Math.min(1,3.3/(Math.max(t[a],t[a+1],t[a+2])*o+1e-6));o*=c,n[a]=_i.toHalfFloat(Math.min(63e3,o*t[a]*(l?.66:1))),n[a+1]=_i.toHalfFloat(Math.min(63e3,o*t[a+1]*(l?.85:1))),n[a+2]=_i.toHalfFloat(Math.min(63e3,o*t[a+2]*(l?1.29:1))),n[a+3]=15360}let r=new ke(n,e.width,e.height,Ie,ni);return r.mapping=ss,r.colorSpace=Dn,r.name=i,r.flipY=!0,r.magFilter=r.minFilter=be,r.needsUpdate=!0,r}function Su(i,t,e){let n={},s=sA(),r=new mr(-.75,1.109,.669).normalize(),a={...s.uniform,spTime:{value:0},spGround:{value:null},spDeck:{value:null},spPage:{value:null},spUpper:{value:0},spElevation:{value:null},spNight:{value:0}};Mu(a,e);let o=new js(16772311,3.16),l=new Ks(15529215,14997184,.55);o.position.copy(r).multiplyScalar(315).add(new mr(140,6,-103)),o.target.position.set(140,6,-103),i.add(o,o.target,l),t.outputColorSpace=Re,t.toneMapping=ma,t.transmissionResolutionScale=.8,t.shadowMap.enabled=!0,t.shadowMap.type=er,t.shadowMap.autoUpdate=!1,o.shadow.bias=-18e-5,o.shadow.normalBias=.026,o.shadow.radius=1.55,Object.assign(o.shadow.camera,{left:-164,right:164,top:158,bottom:-158,near:90,far:580}),o.shadow.camera.updateProjectionMatrix(),i.fog=new Vs(14279659,.00145),i.backgroundRotation.y=1.268,i.environmentRotation.y=1.268;let c=1,h=!1,u=0,d=-100,p=new Map,m=null;for(let[B,_]of Object.entries(si.materials)){let E={vertexColors:!0,roughness:_.r,metalness:_.m,alphaTest:_.clip,side:Je,opacity:_.alpha,transparent:_.alpha<1,depthWrite:_.alpha===1,forceSinglePass:!0},D=B==="Frost"?new qs({...E,roughness:.325,metalness:0,opacity:1,transparent:!1,depthWrite:!0,forceSinglePass:!1,transmission:.96,thickness:.024,ior:1.45,attenuationColor:new Ot().setRGB(.99,.985,.965),attenuationDistance:.5,specularIntensity:.45,envMapIntensity:.32}):new ns(E);(B==="Canopy"||B==="Meadow"||B.startsWith("Asset_bqLeaf"))&&_.clip>0&&(D.roughness=Math.max(.82,_.r),D.metalness=0),B==="Glazing"&&(D.metalness=.58,D.roughness=.215),B==="Clear"&&(D.roughness=.128,D.opacity=.245),B==="Lagoon"&&(D.roughness=.228,D.metalness=.28),_.glow&&D.emissive.setRGB(1,1,1),D.name=B,D.defaultAttributeValues={giDay:[0,0,0,0],giNight:[0,0,0,0]},aA(D,B,a),n[B]=D}let w=B=>{B&&(B.dispose(),B.image?.close?.())};function g(){let B=h;a.spNight.value=B?1:0,o.position.set(...B?[-.733763,.640856,.225598]:[-.75,1.109,.669]).normalize().multiplyScalar(315).add(o.target.position),o.intensity=B?.165:3.16,o.color.set(B?12964324:16772311),l.intensity=B?.245:.55,l.color.set(B?13030117:15529215),l.groundColor.set(B?7827556:14997184),t.toneMappingExposure=B?1.24:1.36,i.environmentIntensity=B?.174:.68,i.backgroundIntensity=B?.062:1.36,i.backgroundRotation.y=i.environmentRotation.y=B?3.74:1.268,i.fog.color.set(B?2438735:14279659),i.fog.density=B?.00155:.00145;for(let[_,E]of Object.entries(si.materials)){let D=n[_];E.glow&&(D.emissiveIntensity=E.glow*(B?_==="Interior"?2.57:_==="White_Light"?2.95:1.96:_==="Interior"?.45:.17))}d=-100,e("light")}async function f(B,_=c){let E=++u,D=(B?"blue":"summer")+(_>0?1536:768);p.has(D)||p.set(D,hA(D).catch(Q=>{throw p.delete(D),Q}));let k=await p.get(D);if(E===u){i.background=i.environment=k,m=D,h=B;for(let[Q,T]of p)Q!==D&&Q.endsWith("1536")!==D.endsWith("1536")&&(T.then(w),p.delete(Q));g()}}async function b(B,_,E=()=>{}){c=B;let D=[1536,3072,4096][c];o.castShadow=!0,o.shadow.mapSize.x!==D&&(o.shadow.mapSize.set(D,D),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null));let k=[()=>f(_,B)];if(B>0&&!a.spDeck.value&&k.push(async()=>{let{light:W,elevation:N,page:X}=await lA();a.spDeck.value=W,a.spElevation.value=N,a.spPage.value=X}),!B&&a.spDeck.value)for(let W of["spDeck","spElevation","spPage"])w(a[W].value),a[W].value=null;a.spUpper.value=+!!B;let Q=a.spGround;Q.value?.name!==(B?"LightHigh":"LightLow")&&k.push(async()=>{let W=await cA(B>0);w(Q.value),Q.value=W});let T=Math.min([2,8,16][B],t.capabilities.getMaxAnisotropy());for(let[W,N]of Object.entries(si.materials))for(let[X,J]of Object.entries({tex:"map",normal:"normalMap",orm:"roughnessMap"})){let ot=n[W],Rt=N[X]&&(B>0||X==="tex"||X==="normal"&&["Paving","Enamel","Oak","Stone"].includes(W)),Lt=W+"_"+X;if(gr[Lt]||(Lt+=["L","M","H"][B]),!Rt){ot[J]&&(w(ot[J]),ot[J]=null,X==="orm"&&(ot.roughness=N.r),ot.needsUpdate=!0);continue}if(ot[J]?.name===Lt){ot[J].anisotropy=T;continue}k.push(async()=>{let Zt=await oA(Lt,T);w(ot[J]),ot[J]=Zt,X==="tex"&&N.glow&&(ot.emissiveMap=Zt),X==="orm"&&(ot.roughness=.98),X==="normal"&&ot.normalScale.setScalar({Enamel:.28,Paving:.42,Teak:.4,Oak:.44,Stone:.52,Mineral:.52,Tread:.55}[W]??.63),ot.needsUpdate=!0})}let I=0;await ho(k,5,async W=>{await W(),E(++I/k.length)}),g()}let M=new Kn,v=new Ve(new mr(142,-.42,-145),new mr(201,-.22,-91)),C=new Yt;function R(B,_,E=!1){a.spTime.value=_;let D=c>0&&B.position.y<215&&v.distanceToPoint(B.position)<305&&M.setFromProjectionMatrix(C.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)).intersectsBox(v);if(a.spReflect.value=+D,!D||!E&&_-d<(c===2?.07:.135))return!1;d=_;let k=[];for(let T of i.children)if(T.isGroup)for(let I of T.children)I.visible&&(I.material.name==="Lagoon"||I.userData.level>=(c===2?3:2)&&I.userData.level!==9)&&(I.visible=!1,k.push(I));let Q=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{s.m.onBeforeRender(t,i,B)}finally{for(let T of k)T.visible=!0;t.shadowMap.needsUpdate=Q}return!0}function P(){let B=new Set,_=0;for(let k of Object.values(n))for(let Q of["map","normalMap","roughnessMap"])k[Q]&&B.add(k[Q]);U()&&B.add(U());for(let k of B)_+=k.image.width*k.image.height*4*4/3;let E=a.spDeck.value?Math.round(Ri.raw+Ri.width*Ri.height*4/3):0;_+=E;let D=0;for(let k of p.keys())D+=gr[k].width*gr[k].height*8;return{textureBytes:Math.round(_),upperBytes:E,skySourceBytes:D,shadowSize:o.shadow.mapSize.x}}let U=()=>a.spGround.value;return{uniforms:a,materials:n,configure:b,setSky:f,reflect:R,memory:P,sun:o,hemi:l,get night(){return h},get quality(){return c}}}var Ar=i=>new F().fromArray(i),tc=i=>new Ve(Ar(i.l),Ar(i.h)),uA=[[0,110,48,19,0],[0,175,90,38,16],[0,245,139,70,32]];function dA(i){let t=i.data,e=new xn,n=(r,a,o,l=!1)=>e.setAttribute(r,new Be(a,o,l));n("position",t.pos,3),n("normal",t.norm,3,!0),n("uv",t.uv,2),n("color",t.color,4,!0),n("baked",t.light,4,!0),t.tan&&n("tangent",t.tan,4,!0),e.setIndex(new Be(t.idx,1));let s=i.s||1;return e.boundingBox=tc(i),e.boundingBox.min.sub(Ar(i.o)).divideScalar(s),e.boundingBox.max.sub(Ar(i.o)).divideScalar(s),e.boundingSphere=e.boundingBox.getBoundingSphere(new wn),e}var fA=new Set(["Lagoon","Foam","Frost","Clear","Soft_Light","White_Light","Identity","Interior","Meadow","Backplate","Paving","Tread"]),ec=class{constructor(t){this.type=Object.entries(si.trees).map(([e,n])=>({type:+e,places:n.map(s=>({mat:new Yt().fromArray(s),centre:Ar(s.slice(12,15)),l:-1})),sets:[[],[],[]]})),this.group=t}add(t,e,n){let s=this.type[t.t],r=new Ws(e,n,s.places.length);r.count=0,r.name=n.name+" "+t.t+" · LOD "+t.d,r.frustumCulled=!1,r.castShadow=t.d<2,r.receiveShadow=!0,r.instanceMatrix.setUsage(bl),s.sets[t.d].push(r),this.group.add(r)}update(t,e,n=!1){let s=[0,0,0],r=[13,32,55][e],a=[45,95,174][e];for(let{places:o,sets:l}of this.type){let c=n;for(let h of o){let u=t.distanceTo(h.centre),d=u<r+(h.l===0?2:0)?0:u<a+(h.l===1?4:0)?1:2;d!==h.l&&(c=!0,h.l=d),s[d]++}if(c){for(let h of l)for(let u of h)u.count=0;for(let h of o)for(let u of l[h.l])u.setMatrixAt(u.count++,h.mat);for(let h of l)for(let u of h)u.visible=u.count>0,u.instanceMatrix.needsUpdate=!0}}this.lods=s}};function Eu(i,t,e){let n=new In;n.name="Alloy 11R · 67",i.add(n);let s=new ec(n),r=si.chunks.map(T=>({...T,bounds:tc(T),items:[],live:!1,busy:null,stamp:0,distance:1/0})),a={ready:0,pending:0,batches:0,bytes:0,active:0,tri:0,trees:[]},o=0,l=0,c=0,h=!0,u=!1,d=[],p=1,m=!1,w,g=!1,f=new F(9999,9999,9999);function b(T,I,W){let N=dA(I),X=t.materials[I.k];if(yu(N,W,I),I.t>=0){s.add(I,N,X);return}let J=new Me(N,X);J.name=T.id+" · "+I.k,J.position.fromArray(I.o),J.scale.setScalar(I.s||1),J.matrixAutoUpdate=!1,J.updateMatrix(),J.castShadow=!fA.has(I.k)&&I.d<4,J.receiveShadow=!["White_Light","Soft_Light","Interior","Backplate"].includes(I.k),J.userData={level:I.d,bounds:tc(I),kind:I.k,gpu:I.g},I.k==="Clear"&&(J.renderOrder=2),n.add(J),T.items.push(J)}async function M(T){if(!T.live)return T.busy||(a.pending++,T.busy=(async()=>{try{let[I,W]=await Promise.all([Qn(T.id,"mesh"),vu(T.id)]);for(let N=0;N<I.length;N++)b(T,I[N],W.get(N));T.live=!0,T.stamp=performance.now(),a.ready++,a.batches+=I.length,a.bytes+=T.g,T.r===-1&&s.update(w.position,p,!0),R(T,w.position),e("geometry")}finally{a.pending--,T.busy=null}})()),T.busy}function v(T){if(!(!T.live||T.r<1||T.r===9)){a.batches-=T.items.length,a.bytes-=T.g,a.ready--;for(let I of T.items)n.remove(I),I.geometry.dispose();T.items.length=0,T.live=!1,bu(T.id)}}function C(T){return T===9?h?1e5:0:T<=0?1e5:uA[p][T]}function R(T,I){let W=C(T.r);for(let N of T.items){let X=W>0&&N.userData.bounds.distanceToPoint(I)<W+(N.visible?2:0);X!==N.visible&&(N.visible=X,N.castShadow&&e("shadow"))}}function P(){if(!(!u||!m))for(;l<3&&d.length;){let T=d.shift();T.live||T.busy||(l++,M(T).catch(I=>{console.error(I),T.error=String(I)}).finally(()=>{l--,P()}))}}function U(T=!1){if(!w)return;let I=w.position;if(!T&&f.distanceToSquared(I)<2.25)return;f.copy(I);let W=performance.now();d=[];for(let N of r){let X=N.bounds.distanceToPoint(I),J=C(N.r);N.distance=X,N.live?(J&&X<J+6&&(N.stamp=W),R(N,I),N.r>0&&X>J+22&&(W-N.stamp>5e3||a.bytes>[123,176,238][p]*1048576)&&v(N)):N.r>0&&J>0&&X<J+5&&!N.busy&&!N.error&&d.push(N)}d.sort((N,X)=>(N.r===9?-2:N.distance+N.r*6)-(X.r===9?-2:X.distance+X.r*6)),s.update(I,p,T),a.trees=s.lods,P()}async function B(T,I,W){w=T,p=I,m=!0;let N=r.filter(J=>J.r<=0||J.r===9),X=0;await ho(N,4,async J=>{await M(J),W(++X/N.length)}),u=!0,U(!0)}function _(){a.active=a.tri=0;for(let T of n.children)T.visible&&(a.active++,a.tri+=T.geometry.index.count/3*(T.isInstancedMesh?T.count:1));return{...a,queue:d.length,readyForView:!l&&!d.length&&!a.pending,errors:r.filter(T=>T.error).map(T=>T.id)}}let E=new $s,D=new F,k=[];function Q(T,I){let W=T.distanceTo(I);if(W<1)return!0;E.set(T,D.subVectors(I,T).normalize()),E.near=.18,E.far=W-.5;for(let N of r)if(!(!N.live||N.r<0||N.r>1||!E.ray.intersectsBox(N.bounds))){for(let X of N.items)if(!(!X.visible||!X.castShadow||!E.ray.intersectsBox(X.userData.bounds))&&(k.length=0,X.raycast(E,k),k.length))return!1}return!0}return{root:n,boot:B,refresh:U,status:_,visible:Q,quality(T){p=T,U(!0)},setting(T){h=T,U(!0)},pause(T){m=!T,m&&U(!0)}}}var an={stops:{"01":{p:[158.15,144.45,0],d:[.53953,-.82876,.14854],ref:"W01"},"02":{p:[144.15,179.95,0],d:[-.43456,-.89902,-.05399],ref:"07"},"03":{p:[112.65,158.45,0],d:[-.69402,.70964,-.12145],ref:"W03"},"04":{p:[141.05,89.45,0],d:[.82889,.55366,.08001],ref:"W04"},"05":{p:[203.85,75.25,0],d:[-.99177,.11817,.0492],ref:"09"},"06":{p:[195.65,40.75,0],d:[-.58579,.80424,.10029],ref:"08"},"07":{p:[144.15,135.65,0],d:[.61222,-.78862,-.05707],ref:"W07"},"08":{p:[140.15,108.55,0],d:[.79979,.59576,-.07345],ref:"W08"},"09":{p:[160.95,93.95,0],d:[-.23259,.97046,-.06416],ref:"W09"},"10":{p:[173.85,83.95,0],d:[.15301,.98761,-.03478],ref:"W10"},"11":{p:[205.45,120.95,0],d:[-.73491,-.67794,-.01709],ref:"W11"},"12":{p:[147.85,18.95,0],d:[.54301,.83035,-.12516],ref:"W12"},t01:{p:[178.55,123.25,8.716],d:[.8365,.54752,.02205],ref:"WT01"},v01:{p:[165.75,120.55,11.48],d:[-.41332,.87905,-.23755],ref:"V01_B"},p01:{p:[181.35,119.35,25.583],d:[.20669,-.8141,-.5427],ref:"WP01"},v04:{p:[182.15,122.35,35],d:[.03631,.90315,-.42779],ref:"V04_A"},a:{p:[176.35,173.15,14.76],d:[.39209,-.90741,-.15123],ref:"03"},b:{p:[219.15,32.95,15.45],d:[.89618,.44009,.05641],ref:"04"},c:{p:[116.95,92.15,22.852],d:[.99164,-.109,-.06912],ref:"WC"},west:{p:[102.65,127.45,14.25],d:[-.68268,-.73041,.02106],ref:"12"},bridge:{p:[181.55,104.65,20.339],d:[.98365,-.17304,-.04989],ref:"02"},landing:{p:[168.05,128.45,.11],d:[.57445,-.80657,.13947],ref:null},hall:{p:[171.65,124.95,.12],d:[.43669,-.89952,-.01306],ref:null},pa:{p:[181.35,125.15,9.069],d:[.83062,.55681,-.0056],ref:null},pb:{p:[179.15,112.45,19.981],d:[.55919,-.82902,-.00536],ref:null},pc:{p:[166.85,115.65,27.073],d:[-.84253,-.53862,-.00595],ref:null}},photos:{"01":[52,-42,265,.240487,.477724,-.844953,50,0],LAGOON:[118,147,20.45,.897745,-.439614,-.02818,26,.006],ENTRY:[159.21,143.29,1.62,.51628,-.856351,.010849,34,.053],"06":[137.6,133.6,3.85,.873642,-.321957,.36482,22,.164],V01_B:[165.7636,120.5867,13.13,-.413324,.879052,-.237551,28,0],V04_A:[182.1126,122.3969,36.73,.036312,.903151,-.427786,40,0],"07":[144.129,179.9914,2.03,-.43456,-.899023,-.053994,21,0],"09":[203.85,75.27,1.58,-.992976,.118316,0,19,.026],"08":[195.7,40.76,1.74,-.588755,.808311,0,20,.056],TABLE:[193.3,42.075,1.74,-.648645,.75215,-.116322,36,.046],"13":[148.11,124.87,1.36,.984317,-.176409,0,22,.279],"03":[176.3,173.1,16.41,.392091,-.90741,-.151235,29,0],"04":[219.2,32.95,17.116,.89722,.440598,.02948,24,.018],"05":[108.5,91,37,.596461,-.650685,-.469939,34,0],"02":[181.565,104.6124,21.87,.98365,-.173044,-.049892,25,0],"12":[102.6979,127.4458,15.87,-.682684,-.730411,.021059,26,0],"14":[124,144,24,.894427,-.429325,-.12522,23,0],CITY:[233,189,55.5,-.669472,-.620817,-.407915,34,.028],W03:[112.65,158.45,1.65,-.694019,.709639,-.12145,24,0],W04:[141.05,89.45,1.65,.82889,.55366,.08001,24,0],W07:[144.15,135.65,1.65,.612223,-.788623,-.05707,22,0],W08:[140.15,108.55,1.65,.799794,.595763,-.07345,26,0],W09:[160.95,93.95,1.65,-.232589,.970456,-.06416,24,0],W10:[173.85,83.95,1.65,.15301,.987612,-.03478,23,0],W11:[205.45,120.95,1.65,-.734915,-.677944,-.01709,25,0],W12:[147.85,18.95,1.65,.543008,.830348,-.12516,23,0],WT01:[178.55,123.25,10.366,.836501,.547521,.02205,23,0],WP01:[181.35,119.35,27.233,.20669,-.814099,-.542699,25,0],WC:[116.95,92.15,24.502,.991636,-.109,-.06912,24,0],W01:[158.15,144.45,1.65,.53953,-.82876,.14854,22,0]}};var nc=F;function Tu(i,t,e,n){let s=i.querySelector("#stage3d"),r=new io({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),a=new ks,o=new ye(58,1,.06,1550);o.rotation.order="YXZ",o.matrixAutoUpdate=!0;let l=!0,c=!0,h=t,u=0,d=0,p=0,m=0,w=performance.now(),g={times:[],cpu:[],draws:0,tri:0,quality:t,night:e};r.info.autoReset=!1;function f(Q){l=!0,["geometry","light","shadow"].includes(Q)&&(c=!0)}let b=Su(a,r,f),M=Eu(a,b,f),v={id:"all",mode:"orbit",shot:null,focal:0,shift:0,focus:new nc(148,7,-111)};function C(){let Q=o.aspect,T=v.focal?2*Math.atan(18/v.focal/Math.max(1.07,Q))*180/Math.PI:v.mode==="orbit"?Q>1.21?47:63:Q<1?72:62;o.fov=T,o.updateProjectionMatrix(),v.shift&&(o.projectionMatrix.elements[9]=2*v.shift*Math.max(1.07,Q),o.projectionMatrixInverse.copy(o.projectionMatrix).invert())}function R(){let Q=i.clientWidth,T=i.clientHeight;if(!Q||!T)return;let I=Math.sqrt([1e6,225e4,45e5][h]/(Q*T));r.setPixelRatio(Math.min(Math.max(devicePixelRatio,h===2?1.32:1),[.78,1.12,1.68][h],I)),r.setSize(Q,T,!1),o.aspect=Q/T,C(),f("resize")}function P(Q,T=null){v.id=Q,v.focal=0,v.shift=0,v.shot=T;let I=an.stops[Q];if(T&&an.photos[T]){let[W,N,X,J,ot,Rt,Lt,Zt]=an.photos[T];v.mode="photo",v.focal=Lt,v.shift=Zt,o.position.set(W,X,-N),o.lookAt(W+J,X+Rt,-N-ot)}else if(I){v.mode="walk";let[W,N,X]=I.p,[J,ot,Rt]=I.d;o.position.set(W,X+1.65,-N),o.lookAt(W+J,X+1.65+Rt,-N-ot)}else{v.mode="orbit",v.id="all",v.focus.set(130,6,-89);let W=o.aspect<.64?1.57:o.aspect<.9?1.27:1;o.position.copy(v.focus).add(new nc(76,160,167).multiplyScalar(W)),o.lookAt(v.focus)}C(),o.updateMatrixWorld(!0),M.refresh(!0),f("aim")}async function U(Q){R(),P(Q.id,Q.shot);let T=[0,0],I=(W,N)=>{T[W]=N,n(.04+.94*(T[0]*.66+T[1]*.34))};await Promise.all([M.boot(o,t,W=>I(0,W)),b.configure(t,e,W=>I(1,W))]),g.load=performance.now()-w,M.refresh(!0),n(.99),f("light"),B(performance.now(),!0),g.firstFrame=performance.now()-w}function B(Q,T=!1){m=performance.now(),o.updateMatrixWorld(!0),M.refresh();let I=c&&(T||Q-d>760);I&&(r.shadowMap.needsUpdate=!0,c=!1,d=Q),r.info.reset(),I&&r.info.render.frame===0&&(r.render(a,o),r.info.reset());let W=b.reflect(o,Q*.001,T);r.render(a,o);let N=r.info.render;g.draws=N.calls,g.tri=N.triangles,g.reflect=W,g.frames=++p,g.cpu.push(performance.now()-m),g.times.push(Q),g.times.length>600&&(g.times.shift(),g.cpu.shift()),l=!1}function _(){let{times:Q,cpu:T,...I}=g;return{...I,width:s.width,height:s.height,mode:v.mode,id:v.id,shot:v.shot,pos:o.position.toArray(),look:o.getWorldDirection(new nc).toArray(),cpu:T.at(-1),exposure:r.toneMappingExposure,geometries:r.info.memory.geometries,textures:r.info.memory.textures,programs:r.info.programs.length,lighting:b.memory(),lod:M.status(),transfer:{...Ci}}}async function E(Q){await b.configure(Q,b.night),h=Q,g.quality=Q,M.quality(Q),R()}async function D(Q){await b.setSky(Q),g.night=Q}function k(){v.shot=null,v.focal=v.shift=0,C(),f("aim")}return{stats:g,report:_,canvas:s,container:i,renderer:r,camera:o,scene:a,state:v,world:M,lights:b,init:U,aim:P,resetView:k,draw:B,invalidate:f,resize:R,setQuality:E,setNight:D,get dirty(){return l||c}}}var uo=["湖心塔","流动集市","涟漪水庭","望塔剧场","光影棚架","林荫咖啡","亲水阶庭","西岸弧凳","林下坐阶","南岸小台","东岸树湾","车库入口"],fo=i=>String(i).padStart(2,"0");var po=[["01","街区全景","all"],["LAGOON","湖心塔与连桥","01"],["ENTRY","从北岸看向塔心","01"],["06","折板与塔身","01"],["V01_B","临水停留","v01"],["V04_A","冠部观景","v04"],["07","环形集市","02"],["09","木构廊架","05"],["08","商业外摆","06"],["TABLE","林荫桌席","06"],["13","从岸边仰望塔身","07"],["03","连续休憩花园","a"],["04","空中观景客厅","b"],["05","生态花园","c"],["02","桥上看屋顶","bridge"],["12","西侧露台","west"],["14","三向连桥","01"],["CITY","东侧鸟瞰","all"]],go=[["T01","东桥接驳","8.72","连桥进入塔身，橘红色铺面在室内折转。沿外缘看去，步道与对岸屋顶相接。"],["V01","临水停留","11.48","转角处的平台探向水面。透过栏杆，可以把北侧圆形广场和近处的树冠放在同一视野里。"],["P01","南侧框景","25.58","南侧开口把视线引到下方的桥面。站在折返处，回看橘红步道绕过厂房的路径。"],["V04","冠部观景","35.00","在最高的公共平台回望街区。屋顶花园、连桥和地面巷道在这里显出各自的走向。"]],mo=[["A","连续休憩花园","14.76","沿狭长屋面展开的步道在种植池边放宽。座椅嵌入池沿，为经过的人留出通行带。"],["B","空中观景客厅","15.45","步道在屋角转弯，弧形遮棚向外挑出。靠近栏杆能看街区，退回棚下便有一段遮阴的坐席。"],["C","生态花园","22.84","上层步道围合成环，将起伏的种植面留在中间。沿环路可以从不同方向观察花园和老厂房。"]],gA=[["03","水景庭院","water","深浅水面围绕庭院中央展开。沿水缘走动，圆弧形铺地把人引向一侧的弧形坐凳。"],["04","望塔剧场","theatre","看台从街边向中心一层层落下，留下小型表演的位置。面向湖心，塔身成为舞台背后的景物。"],["05","木结构廊架","shade","梁从中心向外放射，分片的木格栅在铺地上投下扇形阴影。树池和坐凳在廊架外缘围出休息区。"],["06","商业外摆","cafe","从店面往树荫下走，门前桌椅和沿街步道交错展开。桌席之间留有走向水边的空隙。"],["08","沿湖漫步","walk","五处岸边停留点沿湖展开。石阶、木座、平台和树池让人以不同的距离靠近水面。"]],mA=["石阶向湖心逐层降低。木座沿着折线间隔布置，方便从座席之间走向低处。","一排小乔木沿岸排列，长凳在转弯处向内退让，在树荫下留出看水的位置。","三段木座沿着树荫布置，台阶穿过座席之间，通往靠近水面的步行带。","一侧有顶棚的窄台沿水面展开。站在檐下，可以顺着岸线望向湖心的塔与连桥。","树池位于弧形岸线两端。两段弧凳面向湖心，凳后留下连续的绕行通道。"];var Ru={plan:{book:1,no:"01",name:"总平面与节点",en:"SITE PLAN",box:[29,55,1109,941],view:"all"},origin:{book:1,no:"02",name:"工业遗存与街区",en:"INDUSTRIAL FABRIC",box:[30,416,341,873],view:"all"},analysis:{book:1,no:"03",name:"六项场地分析",en:"SITE ANALYSIS",box:[33,946,1514,1226],view:"all"},tower:{book:1,no:"04",name:"湖心塔与空中游线",en:"THE BEACON",box:[34,1238,1532,1927],view:"01"},sections:{book:1,no:"05",name:"穿过湖面与屋顶",en:"SECTIONS",box:[35,1936,1529,2144],view:"01"},roof:{book:2,no:"A",name:"空中走道花园",en:"ROOF GARDENS",box:[12,23,747,1020],view:"a"},market:{book:2,no:"B",name:"流动集市",en:"MOVING MARKET",box:[755,16,1539,1023],view:"02"},street:{book:2,no:"C",name:"街巷公共空间",en:"PUBLIC SPACES",box:[12,1030,1527,1252],view:"03"},shore:{book:2,no:"D",name:"五处滨水节点",en:"LAKEFRONT",box:[21,1269,1534,1801],view:"07"},lighting:{book:2,no:"E",name:"夜间照明",en:"LIGHTING",box:[20,1807,1535,2185],view:"01"},pairs:{book:2,no:"F",name:"日夜对照",en:"MATCHED VIEWS",box:[20,1807,1535,2185],view:"all",extra:!0}};function ic(i){let t=Number(i),e;return t===1?["tower",0]:t===2?["market",0]:t>=3&&t<=6?["street",t-3]:t>=7&&t<=11?["shore",t-7]:t===12?["analysis",3]:(e=go.findIndex(n=>n[0].toLowerCase()===i))>=0?["tower",e+1]:(e=mo.findIndex(n=>n[0].toLowerCase()===i))>=0?["roof",e]:i==="bridge"||i==="west"?["analysis",4]:["plan",0]}var bn=i=>uo[Number(i)-1]||go.find(t=>t[0].toLowerCase()===i)?.[1]||mo.find(t=>t[0].toLowerCase()===i)?.[1]||{all:"街区全景",bridge:"空中连桥",west:"西侧露台"}[i]||"湖心塔",sc=[["tower","一座白色折板塔立在湖心岛上，三条连桥在不同高度接入。沿塔内的橘红色楼梯可以一直走到 35 米的平台。"],["market","轻型单元沿环形轨道分合，在圆形广场内排出市集、展览、演出等六种布置。"],...gA.slice(0,4).map(i=>i.slice(2)),...mA.map((i,t)=>["water"+(t+7),i]),["analysis3","车行从场地东南侧单独接入。沿入口外的步行带可以继续前往林荫咖啡和湖岸。"]],AA={origin:[[25,420,341,872],[1109,63,1534,689],[1109,702,1534,924]],analysis:[44,302,567,791,1033,1263].map(i=>[i-7,952,i+240,1224]),tower:[[33,1237,584,1931],...[601,840,1069,1308].map(i=>[i-5,1270,i+220,1895])],sections:[[778,1938,1530,2141],[32,1938,780,2141]],roof:[[12,414,744,609],[12,617,744,814],[12,817,744,1021]],market:[[755,26,1539,785],[766,550,1527,1026],[1016,332,1348,575]],street:[[14,1068,378,1253],[378,1068,732,1253],[732,1068,1085,1253],[1085,1068,1339,1253],[1339,1068,1529,1253]],shore:[1245,945,645,346,52].map(i=>[i-6,1519,i+278,1805]),lighting:[[20,1809,573,2184],[578,1813,1222,2067],[1222,1809,1532,2186]]};var Ao=[{title:"沿桥入塔",start:"01",end:"hall",count:219,length:26.57,climb:.12,descent:-0,step:.11,low:0,top:.12,data:"LQakBQABLgajBQABLwaiBQABMAahBQABMQagBQABMgafBQABMwaeBQABNAadBQABNQacBQABNgabBQABNwaaBQABOAaZBQABOQaYBQABOgaXBQABOwaWBQABPAaVBQABPQaUBQABPgaTBQABPwaSBQABQAaRBQABQQaQBQABQgaPBQABQwaOBQABRAaNBQABRQaMBQABRgaLBQABRwaKBQABSAaJBQABSQaIBQABSgaHBQABSwaGBQABTAaFBQABTQaEBQABTgaDBQABTwaCBQABUAaBBQABUQaABQABUgZ/BQABUwZ+BQABUwZ9BQABUwZ8BQABUwZ7BQABUwZ6BQABUwZ5BQABUwZ4BQABUwZ3BQABUwZ2BQABUwZ1BQABUwZ0BQABUwZzBQABUwZyBQABUwZxBQABUwZwBQABUwZvBQABUwZuBW4BUwZtBW4BUwZsBW4BUwZrBW4BUwZqBW4BUwZpBW4BUwZoBW4BUwZnBW4BUwZmBW4BUwZlBW4BUwZkBW4BUwZjBW4BUwZiBW4BUwZhBW4BUwZgBW4BVAZfBW4BVQZeBW4BVQZdBW4BVgZcBW4BVwZbBW4BWAZaBW4BWAZZBW4BWQZYBW4BWgZXBW4BWwZWBW4BWwZVBW4BWwZUBW4BWwZTBW4BXAZSBW4BXQZRBW4BXQZQBW4BXgZPBW4BXgZOBW4BXwZNBW4BYAZMBW4BYAZLBW4BYQZKBW4BYQZJBW4BYgZIBW4BYgZHBW4BYwZGBW4BZAZFBW4BZAZEBW4BZQZDBW4BZQZCBW4BZgZBBW4BZwZABW4BZwY/BW4BaAY+BW4BaAY9BW4BaQY8BW4BaQY7BW4BagY6BW4BawY5BW4BawY4BW4BbAY3BW4BbAY2BW4BbQY1BW4BbgY0BW4BbgYzBW4BbwYyBW4BbwYxBW4BcAYwBW4BcAYvBW4BcQYuBW4BcgYtBW4BcgYsBW4BcwYrBW4BcwYqBW4BdAYpBW4BdQYoBW4BdQYnBW4BdgYmBW4BdgYlBW4BdwYkBW4BeAYjBW4BeAYiBW4BeQYhBW4BeQYgBW4BegYfBW4BewYeBW4BewYdBW4BfAYcBW4BfQYbBW4BfgYaBW4BfgYZBW4BfgYYBW4BfwYXBW4BfwYWBW4BfwYVBW4BfwYUBW4BfwYTBW4BfwYSBW4BfwYRBW4BfwYQBW4BfwYPBW4BfwYOBW4BfwYNBW4BfwYMBW4BfwYLBW4BfwYKBW4BfwYJBW4BfwYIBW4BfwYHBW4BfwYGBW4BfwYFBW4BfwYEBW4BfwYDBW4BfwYCBW4BfwYBBW4BfwYABW4BgAb/BG4BgAb+BG4BgQb9BG4Bggb8BG4Bgwb7BHgBhAb6BHgBhQb6BHgBhgb6BHgBhwb6BHgBiAb6BHgBiQb6BHgBigb6BHgBiwb7BHgBjAb7BHgBjQb7BHgBjgb7BHgBjwb7BHgBkAb7BHgBkQb7BHgBkgb7BHgBkwb7BHgBlAb6BHgBlQb6BHgBlgb6BHgBlwb5BHgBmAb4BHgBmQb3BHgBmgb2BHgBmwb1BHgBnAb0BHgBnQbzBHgBngbyBHgBnwbxBHgBoAbwBHgBoQbvBHgBogbuBHgBowbtBHgBpAbsBHgBpQbrBHgBpgbqBHgBpwbpBHgBqAboBHgBqQbnBHgBqgbmBHgBqwblBHgBrAbkBHgBrQbjBHgBrgbiBHgBrwbhBHgBsAbhBHgBsQbhBHgBsgbhBHgBswbhBHgBtAbhBHgB"},{title:"沿梯登顶",start:"hall",end:"v04",count:1169,length:159.12,climb:34.9,descent:.02,step:.166,low:.12,top:35,data:"tAbhBHgBtQbhBHgBtgbhBHgBtwbhBHgBuAbhBHgBuQbgBHgBugbfBHgBuwbeBHgBvAbdBHgBvQbcBHgBvgbcBHgBvwbcBHgBwAbcBHgBwQbcBHgBwgbcBHgBwwbcBHgBxAbcBHgBxQbcBHgBxgbcBHgBxwbcBHgByAbcBHgByQbcBHgBygbcBHgBywbcBHgBzAbcBHgBzQbcBHgBzgbcBHgBzwbcBHgB0AbcBHgB0QbcBHgB0gbcBHgB0wbbBHgB1AbaBHgB1QbZBHgB1gbYBHgB1wbXBHgB2AbWBB0C2QbVBB0C2gbUBB0C2wbTBMMC3AbSBMMC3QbRBGgD3gbQBGgD3wbPBGgD4AbOBA0E4QbNBA0E4gbMBLME4gbLBLME4wbKBLME5AbJBFgF5AbIBFgF5QbHBFgF5gbGBP0F5gbFBP0F5wbEBP0F6AbDBKIG6AbCBKIG6QbBBKIG6gbABEgH6ga/BEgH6wa+BEgH7Aa9BO0H7Aa8BO0H7Qa7BO0H7ga6BJII7ga5BJII7ga4BJII7wa3BDgJ7wa2BDgJ7wa1BDgJ7wa0BDgJ8AazBN0J8AayBN0J8AaxBN0J8AawBN0J8AavBNwJ8AauBNwJ8AatBNwJ8AasBNwJ8AarBNwJ8AaqBNwJ8AapBNwJ8AaoBNwJ8AanBNwJ8AamBNwJ7walBNwJ7gakBIIK7QajBIIK7AaiBCgL6wahBCgL6gagBCgL6QafBM0L6AaeBM0L5wadBHIM5gacBHIM5QabBHIM5AaaBBgN4waZBBgN4gaYBBgN4QaXBL0N4AaWBL0N3waVBGIO3gaVBGIO3QaUBGIO3AaTBAcP2waTBAcP2gaSBAcP2QaRBK0P2AaRBK0P1waQBK0P1gaPBFIQ1QaPBFIQ1AaPBFIQ0waOBPcQ0gaOBPcQ0QaOBPcQ0AaOBPcQzwaNBJ0RzgaNBJ0RzQaNBJ0RzAaMBEISywaMBEISygaMBEISyQaMBEISyAaMBEISxwaMBEESxgaMBEESxQaMBEESxAaMBEESwwaMBEESwgaMBEESwQaMBEESwAaMBEESvwaNBEESvgaOBOcSvQaPBOcSvAaQBOcSuwaRBI0TugaSBI0TuQaTBDIUuQaUBDIUuAaVBDIUuAaWBDIUtwaXBNcUtgaYBNcUtQaZBH0VtQaaBH0VtAabBH0VswacBCIWsgadBCIWsgaeBCIWsQafBMcWsAagBMcWsAahBMcWrwaiBGwXrwajBGwXrgakBGwXrQalBBIYrAamBBIYrAanBBIYqwaoBLcYqwapBLcYqgaqBLcYqQarBFwZqQasBFwZqAatBFwZpwauBAIapgavBAIapgawBAIapQaxBKcapQayBKcapQazBKcapQa0BKcapQa1BKYapQa2BKYapQa3BKYapQa4BKYapQa5BKYapQa6BKYapQa7BKYapQa8BKYapga9BKYapwa+BEwbqAa/BEwbqQbABEwbqgbBBPIbqwbCBPIbrAbDBJccrQbEBJccrgbEBJccrwbFBDwdsAbGBDwdsQbGBDwdsgbHBOIdswbIBOIdtAbIBOIdtQbJBIcetgbKBIcetwbLBIceuAbMBCwfuQbMBCwfugbNBCwfuwbOBNEfvAbOBNEfvQbOBNEfvgbPBHcgvwbPBHcgwAbQBHcgwQbRBBwhwgbSBBwhwwbTBBwhxAbUBMEhxQbVBMEhxgbWBGcixwbWBGciyAbWBGciyQbXBAwjygbXBAwjywbXBAwjzAbXBAwjzQbXBAwjzgbXBAsjzwbXBAsj0AbXBAsj0QbXBAsj0gbXBAsj0wbXBAsj1AbXBAsj1QbXBAsj1gbWBAsj1wbVBAwj2AbUBAwj2QbTBAwj2gbSBAwj2wbRBAwj3AbQBAwj3QbPBAwj3gbOBAwj3wbNBAwj3wbMBAwj4AbLBAwj4QbKBAwj4QbJBAwj4gbIBAwj4wbHBAwj4wbGBAwj5AbFBAwj5QbEBAwj5gbDBAwj5wbCBAwj6AbBBAwj6QbABAwj6Qa/BAwj6ga+BAwj6ga9BAwj6wa8BAwj6wa7BAwj7Aa6BAwj7Aa5BAwj7Aa4BAwj7Qa3BAwj7ga2BAwj7ga1BAwj7ga0BAwj7wazBAwj7wayBAwj7waxBAwj7wawBAwj7wavBAwj7wauBAsj7watBAsj7wasBAsj7warBAsj7waqBAsj7wapBAsj7waoBAsj7wanBAsj7wamBAsj7galBKYj7QakBKYj7AajBKYj6waiBKYj6gahBD8k6QagBD8k6AafBD8k5waeBNkk5gadBNkk5QacBNkk5AabBNkk4waaBHIl4gaZBHIl4QaYBHIl4AaXBHIl3waWBAwm3gaWBAwm3QaVBAwm3AaVBAwm2waUBKYm2gaTBKYm2QaTBKYm2AaSBKYm1waRBD8n1gaRBD8n1QaQBD8n1AaPBD8n0waPBD8n0gaOBNkn0QaOBNkn0AaOBNknzwaOBNknzgaOBNknzQaNBHIozAaNBHIoywaMBHIoygaMBHIoyQaMBHIoyAaMBHIoxwaMBHIoxgaMBHIoxQaMBHIoxAaMBHIowwaMBHIowgaMBHIowQaMBHIowAaMBHIovwaMBHIovgaNBHIovQaOBAwpvAaPBAwpuwaQBAwpugaRBAwpuQaSBKYpuAaTBKYptwaUBKYptgaVBD8qtQaWBD8qtAaXBD8qswaYBD8qsgaZBNkqsQaaBNkqsQabBNkqsAacBNkqrwadBHMrrwaeBHMrrwafBHMrrwagBHMrrwahBHMrrwaiBHMrrgajBAwsrgakBAwsrQalBAwsrQamBAwsrAanBKYsqwaoBKYsqwapBKYsqgaqBKYsqgarBKYsqQasBD8tqAatBD8tpwauBD8tpgavBD8tpQawBNktpQaxBNktpQayBNktpQazBNktpQa0BNktpQa1BNgtpQa2BNgtpQa3BNgtpQa4BNgtpQa5BNgtpQa6BNgtpQa7BNgtpQa8BNgtpga9BNgtpwa+BHMuqAa/BHMuqQbABHMuqgbBBHMuqwbCBAwvrAbDBAwvrQbEBAwvrgbFBKYvrwbFBKYvsAbGBKYvsQbHBKYvsgbHBKYvswbIBD8wtAbJBD8wtQbKBD8wtgbLBD8wtwbMBNkwuAbMBNkwuQbMBNkwugbNBNkwuwbNBNkwvAbOBHMxvQbOBHMxvgbPBHMxvwbPBHMxwAbQBAwywQbRBAwywgbSBAwywwbSBAwyxAbTBKYyxQbUBKYyxgbVBKYyxwbWBKYyyAbXBEAzyQbXBEAzygbXBEAzywbXBEAzzAbXBEAzzQbXBEAzzgbXBD8zzwbXBD8z0AbXBD8z0QbXBD8z0gbXBD8z0wbXBD8z1AbXBD8z1QbXBD8z1gbXBD8z1wbWBNkz2AbVBNkz2QbUBNkz2gbTBNkz2wbSBHM03AbRBHM03QbQBHM03gbPBHM03wbOBAw14AbNBAw14QbMBAw14gbLBAw14wbKBKY15AbJBKY15AbIBKY15QbHBKY15gbGBEA25gbFBEA25wbEBEA25wbDBEA26AbCBNk26QbBBNk26gbABNk26ga/BNk26wa+BHM37Aa9BHM37Aa8BHM37Qa7BHM37ga6BAw47ga5BAw47wa4BAw47wa3BAw47wa2BAw47wa1BAw48Aa0BKY48AazBKY48AayBKY48AaxBKY48AawBKY48AavBKU48AauBKU48AatBKU48AasBKU48AarBKU48AaqBKU48AapBKU48AaoBKU48AanBKU47wamBKU47galBEA57QakBEA57AajBEA56waiBEA56gahBNk56QagBNk56AafBNk55waeBHM65gadBHM65QacBHM65AabBHM64waaBAw74gaZBAw74QaYBAw74AaXBAw73waWBKY73gaWBKY73QaVBKY73AaVBKY72waUBEA82gaTBEA82QaTBEA82AaSBEA81waRBNk81gaRBNk81QaQBNk81AaPBNk80waPBNk80gaOBHM90QaOBHM90AaOBHM9zwaOBHM9zgaOBHM9zQaNBAw+zAaNBAw+ywaMBAw+ygaMBAw+yQaMBAw+yAaMBAw+xwaMBAw+xgaMBAw+xQaMBAw+xAaMBAw+wwaMBAw+wgaMBAw+wQaMBAw+wAaMBAw+vwaMBAw+vgaNBAw+vQaOBKY+vAaPBKY+uwaQBKY+ugaRBKY+uQaSBEA/uAaTBEA/twaUBEA/tgaVBNk/tQaWBNk/tAaXBNk/swaYBNk/sgaZBHNAsgaaBHNAsgabBHNAsQacBHNAsQadBHNAsAaeBA1BsAafBA1BsAagBA1BsAahBA1BsAaiBA1BrwajBKZBrgakBKZBrgalBKZBrQamBKZBrAanBEBCqwaoBEBCqwapBEBCqgaqBEBCqQarBNlCqQasBNlCqAatBNlCqAauBNlCpwavBNlCpgawBHNDpQaxBHNDpQayBHNDpQazBHNDpQa0BHNDpQa1BHJDpQa2BHJDpQa3BHJDpQa4BHJDpQa5BHJDpQa6BHJDpQa7BHJDpQa8BHJDpga9BHJDpwa+BA1EqAa/BA1EqQbABA1EqgbBBA1EqwbCBKZErAbDBKZErQbEBKZErgbFBEBFrwbFBEBFsAbGBEBFsQbGBEBFsgbHBEBFswbIBNlFtAbIBNlFtQbJBNlFtgbKBNlFtwbLBHNGuAbLBHNGuQbMBHNGugbNBHNGuwbOBA1HvAbPBA1HvQbQBA1HvgbQBA1HvwbQBA1HwAbRBKZHwQbRBKZHwgbSBKZHwwbSBKZHxAbTBEBIxQbUBEBIxgbUBEBIxwbVBEBIyAbWBNpIyQbWBNpIygbXBNpIywbXBNpIzAbXBNpIzQbXBNpIzgbXBNlIzwbXBNlI0AbXBNlI0QbXBNlI0gbXBNlI0wbXBNlI1AbXBNlI1QbWBNlI1gbVBHNJ1wbUBHNJ2AbTBHNJ2QbSBHNJ2gbRBA1K2wbQBA1K3AbPBA1K3QbOBA1K3gbNBKZK3gbMBKZK3wbLBKZK3wbKBKZK4AbJBEBL4QbIBEBL4gbHBEBL4wbGBEBL5AbFBNpL5QbEBNpL5QbDBNpL5gbCBNpL5wbBBHNM6AbABHNM6Qa/BHNM6ga+BHNM6wa9BA1N7Aa8BA1N7Qa7BA1N7ga6BKZN7ga5BKZN7wa4BKZN7wa3BKZN7wa2BKZN7wa1BKZN8Aa0BEBO8AazBEBO8AayBEBO8AaxBEBO8AawBEBO8AavBD9O8AauBD9O8AatBD9O8AasBD9O8AarBD9O8AaqBD9O8AapBD9O8AaoBD9O7wanBD9O7gamBEBO7QalBEBO7AakBEBO6wajBEBO6gaiBEBO6QahBEBO6AagBEBO5wafBEBO5gaeBEBO5QadBEBO5AacBEBO4wabBEBO4gabBEBO4QaaBEBO4AaaBEBO3waZBEBO3gaZBEBO3QaYBEBO3AaYBEBO2waXBEBO2gaWBEBO2QaVBEBO2AaUBEBO1waTBEBO1gaSBEBO1QaRBEBO1AaQBEBO0waPBEBO0gaPBEBO0QaPBEBO0AaOBEBOzwaOBEBOzgaOBEBOzQaNBEBOzAaNBEBOywaMBEBOygaMBEBOyQaMBEBOyAaMBEBOxwaMBD9OxgaMBD9OxQaMBD9OxAaMBD9OwwaMBD9OwgaMBD9OwQaMBD9OwAaMBD9OvwaMBD9OvgaNBD9OvQaOBOFOvAaPBOFOuwaQBOFOugaRBINPuQaSBINPuAaTBINPtwaUBCRQtgaVBCRQtQaWBMVQtAaXBMVQswaYBMVQsgaZBGdRsgaaBGdRsgabBGdRsgacBGdRsQadBAhSsQaeBAhSsQafBAhSsAagBAhSrwahBKlSrwaiBKlSrwajBKlSrgakBEtTrgalBEtTrQamBEtTrAanBOxTqwaoBOxTqwapBOxTqgaqBOxTqQarBI1UqQasBI1UqAatBI1UpwauBC9VpwavBC9VpgawBC9VpQaxBNBVpQayBNBVpQazBNBVpQa0BNBVpQa1BM9VpQa2BM9VpQa3BM9VpQa4BM9VpQa5BM9VpQa6BM9VpQa7BM9VpQa8BM9Vpga9BM9Vpwa+BHFWqAa/BHFWqQbABHFWqgbBBBNXqwbCBBNXrAbDBBNXrQbEBLRXrgbEBLRXrwbFBLRXsAbGBFVYsQbHBFVYsgbHBFVYswbIBPdYtAbIBPdYtQbJBPdYtgbKBJhZtwbLBJhZuAbMBJhZuQbNBDlaugbOBDlauwbPBDlavAbQBNtavQbRBNtavgbSBHxbvwbTBHxbwAbUBHxbwQbUBHxbwgbVBB1cwwbVBB1cxAbVBB1cxQbWBL9cxgbWBL9cxwbXBL9cyAbXBL9cyQbYBGBdygbYBGBdywbYBGBdzAbYBGBdzQbYBF9dzgbYBF9dzwbYBF9d0AbYBF9d0QbYBF9d0gbYBF9d0wbYBF9d1AbYBF9d1QbYBF9d1gbXBF9d1wbWBAFe2AbVBAFe2QbUBAFe2gbTBKNe2wbSBKNe3AbRBKNe3QbQBERf3gbPBERf3gbOBERf3wbNBOVf4AbMBOVf4AbLBOVf4QbKBIdg4gbJBIdg4gbIBIdg4gbHBIdg4wbGBChh5AbFBChh5AbEBChh5QbDBMlh5QbCBMlh5gbBBMlh5gbABMlh5wa/BGti6Aa+BGti6Aa9BGti6Qa8BAxj6Qa7BAxj6ga6BAxj6wa5BK1j7Aa4BK1j7Aa3BK1j7Qa2BE9k7ga1BE9k7wa0BE9k8AazBPBk8AayBPBk8AaxBPBk8AawBPBk8AavBO9k8AauBO9k8AatBO9k8AasBO9k8AarBO9k8AaqBO9k8AapBO9k8AaoBO9k7wanBO9k7gamBJFl7QalBJFl7AakBJFl6wajBDNm6gaiBDNm6QahBDNm6AagBNRm5wagBNRm5gafBNRm5QaeBHVn5AadBHVn4wacBHVn4gabBBdo4QaaBBdo4AaZBBdo3waYBLho3gaXBLho3QaWBLho3AaVBFlp2waUBFlp2gaTBPtp2QaTBPtp2AaSBPtp1waRBJxq1gaRBJxq1QaQBJxq1AaQBJxq0waPBD1r0gaPBD1r0QaPBD1r0AaPBD1rzwaOBN9rzgaOBN9rzQaNBN9rzAaNBN9rywaMBIBsygaMBIBsyQaMBIBsyAaMBIBsxwaMBH9sxgaMBH9sxQaMBH9sxAaMBH9swwaMBH9swgaMBH9swQaMBH9swAaMBH9svwaNBH9svgaOBIBsvQaPBIBsvAaQBIBsuwaRBIBsugaSBIBsuQaTBIBsuAaUBIBstwaVBIBstgaWBIBstQaXBIBstQaYBIBstAaZBIBsswaaBIBsswabBIBssgacBIBssgadBIBssQaeBIBssAafBIBssAagBIBsrwahBIBsrwaiBIBsrgajBIBsrQakBIBsrAalBIBsqwamBIBsqwanBIBsqgaoBIBsqgapBIBsqQaqBIBsqQarBIBsqAasBIBsqAatBIBspwauBIBspwavBIBspgawBIBspQaxBIBspQayBIBspQazBIBspQa0BIBspQa1BIBspQa2BIBspQa3BIBspQa4BIBspQa5BIBspQa6BIBspQa7BIBspQa8BIBspga9BIBspwa+BBBtqAa/BBBtqQbABBBtqgbBBKBtqwbCBKBtrAbDBDBurQbEBDBurgbEBDBurwbFBL9usAbGBL9usQbGBL9usgbHBE9vswbIBE9vtAbIBE9vtQbJBN9vtgbKBN9vtwbKBN9vuAbLBG9wuQbLBG9wugbMBG9wuwbNBP9wvAbNBP9wvQbOBP9wvgbPBI9xvwbPBI9xwAbQBI9xwQbRBB5ywgbRBB5ywwbSBB5yxAbTBK5yxQbUBK5yxgbVBK5yxwbWBD5zyAbWBD5zyQbXBM5zygbXBM5zywbXBM5zzAbXBM5zzQbXBM5zzgbXBM5zzwbXBM5z0AbXBM5z0QbXBM5z0gbXBM5z0wbXBM5z1AbXBM5z1QbXBM5z1gbWBM5z1wbVBF502AbUBF502QbTBO502gbSBO502wbRBO503AbQBH513AbPBH513QbOBH513gbNBA123gbMBA123wbLBA124AbKBJ124QbJBJ124QbIBJ124gbHBC134gbGBC134wbFBC135AbEBL135AbDBL135QbCBL135gbBBE145gbABE145wa/BE146Aa+BN146Aa9BN146Aa8BN146Qa7BGx56ga6BGx56wa5BGx57Aa4BPx57Qa3BPx57ga2BIx67wa1BIx68Aa0BIx68QazBBx78gayBBx78waxBBx79AawBBx79QavBBx79gauBBx79wauBBx7+AauBBx7+QauBBx7+gauBBx7+wauBBx7/AauBBx7/QauBBx7/gauBBx7/wavBBx7AAewBBx7AQexBBx7AgeyBBx7AwezBBx7Awe0BBx7Awe1BBx7Awe2BBx7Awe3BBx7Awe4BBx7Awe5BBx7Awe6BBx7Awe7BBx7Awe8BKx7Age9BKx7AQe+BKx7AQe/BDx8AAfABDx8/wbBBDx8/gbCBMx8/gbDBMx8/QbEBMx8/AbFBFt9/AbGBFt9/AbHBFt9+wbIBOt9+gbJBOt9+QbKBOt9+AbLBHt++AbMBHt++AbNBHt+9wbOBAt/9gbPBAt/9QbQBAt/9AbRBJt/9AbSBJt/8wbTBJt/8gbUBCuA8gbVBCuA8QbWBCuA8AbXBLqA8AbYBLqA7wbZBLqA7gbaBEqB7gbbBEqB7QbcBEqB7AbdBNqB7AbeBNqB6wbfBNqB6wbgBGqC6gbhBGqC6QbiBGqC6QbjBGqC6QbkBGqC6QblBGqC6QbmBGqC6QbnBGqC6QboBGqC6QbpBGqC6QbqBGqC6gbrBGqC6wbsBGqC7AbtBGqC7QbuBGqC7gbvBGqC7wbvBGqC8AbvBGqC8QbvBGqC8gbvBGqC8wbvBGqC9AbvBGqC9QbvBGqC9gbvBGqC9wbuBGqC+AbtBGqC+QbsBPqC+gbrBPqC+wbqBPqC/AbpBIqD/QboBIqD/QbnBIqD/gbmBBqE/wblBBqE/wbkBBqEAAfjBKmEAAfiBKmEAQfhBDmFAgfgBDmFAwffBDmFAwfeBMmFBAfdBMmFBQfcBMmFBgfbBFmGBgfaBFmGBwfZBFmGCAfYBOmGCAfXBOmGCAfWBOmGCQfVBHmHCgfUBHmHCwfTBHmHDAfSBAiIDAfRBAiIDAfQBAiIDQfPBJiIDgfOBJiIDwfNBJiIEAfMBCiJEQfLBCiJEgfKBLiJEwfJBLiJFAfIBLiJFQfHBLiJFgfGBLiJFwfGBLiJGAfGBLiJGQfGBLiJGgfGBLiJGwfGBLiJHAfGBLiJHQfHBLiJ"},{title:"从集市到湖边",start:"02",end:"01",count:363,length:41.71,climb:0,descent:-0,step:0,low:0,top:0,data:"oQUHBwABogUHBwABowUHBwABpAUHBwABpQUHBwABpgUHBwABpwUHBwABqAUHBwABqQUGBwABqgUFBwABqwUEBwABrAUDBwABrQUCBwABrgUBBwABrwUABwABsAX/BgABsQX+BgABsgX9BgABswX8BgABtAX7BgABtQX6BgABtgX5BgABtwX4BgABuAX3BgABuQX2BgABugX1BgABuwX0BgABvAXzBgABvQXyBgABvgXxBgABvwXwBgABwAXvBgABwQXuBgABwgXtBgABwwXsBgABxAXrBgABxQXqBgABxgXpBgABxwXoBgAByAXnBgAByQXmBgABygXlBgABywXkBgABzAXjBgABzQXiBgABzgXhBgABzwXgBgAB0AXfBgAB0QXeBgAB0gXdBgAB0wXcBgAB1AXbBgAB1QXaBgAB1gXZBgAB1wXYBgAB2AXXBgAB2QXWBgAB2gXVBgAB2wXUBgAB3AXTBgAB3QXSBgAB3gXRBgAB3wXQBgAB4AXPBgAB4QXOBgAB4gXNBgAB4wXMBgAB5AXLBgAB5QXKBgAB5gXJBgAB5wXIBgAB6AXHBgAB6QXGBgAB6gXFBgAB6wXEBgAB7AXDBgAB7QXCBgAB7QXBBgAB7gXABgAB7gW/BgAB7wW+BgAB7wW9BgAB8AW8BgAB8AW7BgAB8AW6BgAB8QW5BgAB8QW4BgAB8QW3BgAB8QW2BgAB8QW1BgAB8gW0BgAB8gWzBgAB8gWyBgAB8wWxBgAB8wWwBgAB8wWvBgAB8wWuBgAB8wWtBgAB8wWsBgAB8wWrBgAB8wWqBgAB8wWpBgAB8wWoBgAB8wWnBgAB8wWmBgAB8wWlBgAB8wWkBgAB8wWjBgAB8wWiBgAB8wWhBgAB8wWgBgAB8wWfBgAB8wWeBgAB8wWdBgAB8wWcBgAB8wWbBgAB8wWaBgAB8wWZBgAB8wWYBgAB8wWXBgAB8wWWBgAB8wWVBgAB8wWUBgAB8wWTBgAB8wWSBgAB8wWRBgAB8wWQBgAB8wWPBgAB8wWOBgAB8wWNBgAB8wWMBgAB8wWLBgAB8wWKBgAB8wWJBgAB8wWIBgAB8wWHBgAB8wWGBgAB8wWFBgAB8wWEBgAB8wWDBgAB8wWCBgAB8wWBBgAB8wWABgAB8wV/BgAB8wV+BgAB8wV9BgAB8wV8BgAB8wV7BgAB8wV6BgAB8wV5BgAB8wV4BgAB8wV3BgAB8wV2BgAB8wV1BgAB8wV0BgAB8wVzBgAB8wVyBgAB8wVxBgAB8wVwBgAB8wVvBgAB8wVuBgAB8wVtBgAB8wVsBgAB8wVrBgAB8wVqBgAB8wVpBgAB8wVoBgAB8wVnBgAB8wVmBgAB8wVlBgAB8wVkBgAB8wVjBgAB8wViBgAB8wVhBgAB8wVgBgAB8wVfBgAB8wVeBgAB8wVdBgAB8wVcBgAB8wVbBgAB8wVaBgAB9AVZBgAB9QVYBgAB9gVXBgAB9wVWBgAB+AVVBgAB+QVUBgAB+gVTBgAB+wVSBgAB/AVRBgAB/AVQBgAB/QVPBgAB/gVOBgAB/gVNBgAB/wVMBgAB/wVLBgAB/wVKBgABAAZJBgABAAZIBgABAAZHBgABAAZGBgABAAZFBgABAAZEBgABAAZDBgABAAZCBgABAAZBBgABAAZABgABAAY/BgABAAY+BgABAAY9BgABAAY8BgABAAY7BgABAAY6BgABAAY5BgABAAY4BgABAAY3BgABAAY2BgABAAY1BgABAAY0BgABAAYzBgABAAYyBgABAAYxBgABAAYwBgABAAYvBgABAAYuBgABAAYtBgABAAYsBgABAAYrBgABAAYqBgABAAYpBgABAAYoBgABAAYnBgABAAYmBgABAAYlBgABAAYkBgABAAYjBgABAAYiBgABAAYhBgABAAYgBgABAAYfBgABAAYeBgABAAYdBgABAAYcBgABAAYbBgABAAYaBgABAAYZBgABAAYYBgABAAYXBgABAAYWBgABAAYVBgABAAYUBgABAAYTBgABAAYSBgABAAYRBgABAAYQBgABAAYPBgABAAYOBgABAAYNBgABAAYMBgABAAYLBgABAAYKBgABAAYJBgABAAYIBgABAAYHBgABAAYGBgABAQYFBgABAgYEBgABAwYDBgABBAYCBgABBQYBBgABBgYABgABBwb/BQABCAb+BQABCQb9BQABCgb8BQABCwb7BQABDAb6BQABDQb5BQABDgb4BQABDwb3BQABEAb2BQABEQb1BQABEgb0BQABEgbzBQABEwbyBQABFAbxBQABFAbwBQABFQbvBQABFQbuBQABFgbtBQABFgbsBQABFgbrBQABFwbqBQABGAbpBQABGQboBQABGQbnBQABGgbmBQABGwblBQABGwbkBQABHAbjBQABHAbiBQABHQbhBQABHQbgBQABHQbfBQABHgbeBQABHgbdBQABHgbcBQABHgbbBQABHgbaBQABHgbZBQABHgbYBQABHgbXBQABHgbWBQABHgbVBQABHgbUBQABHgbTBQABHgbSBQABHgbRBQABHgbQBQABHgbPBQABHgbOBQABHgbNBQABHgbMBQABHgbLBQABHgbKBQABHgbJBQABHgbIBQABHgbHBQABHgbGBQABHgbFBQABHgbEBQABHgbDBQABHgbCBQABHgbBBQABHgbABQABHga/BQABHga+BQABHga9BQABHga8BQABHga7BQABHga6BQABHga5BQABHga4BQABHga3BQABHga2BQABHga1BQABHga0BQABHgazBQABHwayBQABIAaxBQABIQawBQABIgavBQABIwauBQABJAatBQABJQasBQABJgarBQABJwaqBQABKAapBQABKQaoBQABKganBQABKwamBQABLAalBQABLQakBQAB"},{title:"水庭与广场",start:"03",end:"02",count:335,length:41.52,climb:0,descent:-0,step:0,low:0,top:0,data:"ZgQwBgABZgQxBgABZgQyBgABZgQzBgABZgQ0BgABZgQ1BgABZgQ2BgABZgQ3BgABZgQ4BgABZgQ5BgABZgQ6BgABZgQ7BgABZgQ8BgABZgQ9BgABZgQ+BgABZgQ/BgABZgRABgABZgRBBgABZgRCBgABZgRDBgABZwREBgABaARFBgABaQRGBgABagRHBgABawRIBgABbARJBgABbQRKBgABbgRLBgABbwRMBgABcARNBgABcQROBgABcgRPBgABcwRQBgABdARRBgABdQRSBgABdgRTBgABdwRUBgABeARVBgABeQRWBgABegRXBgABewRYBgABfARZBgABfQRaBgABfgRbBgABfwRcBgABgARdBgABgQReBgABggRfBgABgwRgBgABhARhBgABhQRiBgABhgRjBgABhwRkBgABiARlBgABiQRmBgABigRnBgABiwRoBgABjARpBgABjQRqBgABjgRrBgABjwRsBgABkARtBgABkQRuBgABkgRvBgABkwRwBgABlARxBgABlQRyBgABlgRzBgABlwR0BgABmAR1BgABmQR2BgABmgR3BgABmwR4BgABnAR5BgABnQR6BgABngR7BgABnwR8BgABoAR9BgABoQR+BgABogR/BgABowSABgABpASBBgABpQSCBgABpgSDBgABpwSEBgABqASFBgABqQSGBgABqgSHBgABqwSIBgABrASJBgABrQSKBgABrgSLBgABrwSMBgABsASNBgABsQSOBgABsgSPBgABswSQBgABtASRBgABtQSSBgABtgSTBgABtwSUBgABuASVBgABuQSVBgABugSVBgABuwSVBgABvASVBgABvQSVBgABvgSVBgABvwSVBgABwASVBgABwQSWBgABwgSWBgABwwSXBgABxASXBgABxQSXBgABxgSYBgABxwSYBgAByASYBgAByQSYBgABygSYBgABywSYBgABzASYBgABzQSYBgABzgSYBgABzwSYBgAB0ASYBgAB0QSYBgAB0gSYBgAB0wSYBgAB1ASYBgAB1QSYBgAB1gSYBgAB1wSYBgAB2ASYBgAB2QSYBgAB2gSYBgAB2wSYBgAB3ASYBgAB3QSYBgAB3gSYBgAB3wSYBgAB4ASYBgAB4QSYBgAB4gSYBgAB4wSYBgAB5ASYBgAB5QSYBgAB5gSYBgAB5wSYBgAB6ASYBgAB6QSYBgAB6gSYBgAB6wSYBgAB7ASYBgAB7QSYBgAB7gSYBgAB7wSYBgAB8ASYBgAB8QSYBgAB8gSYBgAB8wSYBgAB9ASYBgAB9QSYBgAB9gSYBgAB9wSYBgAB+ASYBgAB+QSYBgAB+gSYBgAB+wSYBgAB/ASYBgAB/QSYBgAB/gSYBgAB/wSYBgABAAWYBgABAQWYBgABAgWYBgABAwWYBgABBAWYBgABBQWYBgABBgWYBgABBwWYBgABCAWYBgABCQWYBgABCgWYBgABCwWYBgABDAWYBgABDQWYBgABDgWYBgABDwWYBgABEAWZBgABEQWaBgABEgWbBgABEwWcBgABFAWdBgABFQWeBgABFgWfBgABFwWgBgABGAWhBgABGQWiBgABGgWjBgABGwWkBgABHAWlBgABHQWmBgABHgWnBgABHwWoBgABIAWpBgABIQWqBgABIgWrBgABIwWsBgABJAWtBgABJQWuBgABJgWvBgABJwWwBgABKAWxBgABKQWyBgABKgWzBgABKwW0BgABLAW1BgABLQW2BgABLgW3BgABLwW4BgABMAW5BgABMQW6BgABMgW7BgABMwW8BgABNAW9BgABNQW+BgABNgW/BgABNwXABgABOAXBBgABOQXCBgABOgXDBgABOwXEBgABPAXFBgABPQXGBgABPgXHBgABPwXIBgABQAXJBgABQQXKBgABQgXLBgABQwXMBgABRAXNBgABRQXOBgABRgXPBgABRwXQBgABSAXRBgABSQXSBgABSgXTBgABSwXUBgABTAXVBgABTQXWBgABTgXXBgABTwXYBgABUAXZBgABUQXaBgABUgXbBgABUwXcBgABVAXdBgABVQXeBgABVgXfBgABVwXgBgABWAXhBgABWQXiBgABWgXjBgABWwXkBgABXAXlBgABXQXmBgABXgXnBgABXwXoBgABYAXpBgABYQXqBgABYgXrBgABYwXrBgABZAXsBgABZQXtBgABZgXtBgABZwXuBgABaAXuBgABaQXvBgABagXvBgABawXwBgABbAXwBgABbQXxBgABbgXxBgABbwXyBgABcAXyBgABcQXyBgABcgXzBgABcwXzBgABdAXzBgABdQX0BgABdgX0BgABdwX1BgABeAX1BgABeQX2BgABegX2BgABewX2BgABfAX3BgABfQX3BgABfgX3BgABfwX3BgABgAX3BgABgQX3BgABggX3BgABgwX3BgABhAX3BgABhQX4BgABhgX4BgABhwX4BgABiAX5BgABiQX5BgABigX5BgABiwX5BgABjAX5BgABjQX5BgABjgX5BgABjwX5BgABkAX5BgABkQX5BgABkgX5BgABkwX5BgABlAX6BgABlQX7BgABlgX8BgABlwX9BgABmAX+BgABmQX/BgABmgUABwABmwUBBwABnAUCBwABnQUDBwABngUEBwABnwUFBwABoAUGBwABoQUHBwAB"},{title:"沿西岸漫步",start:"07",end:"04",count:463,length:52.7,climb:0,descent:-0,step:0,low:0,top:0,data:"oQVMBQABoAVLBQABnwVKBQABngVJBQABnQVIBQABnAVHBQABmwVGBQABmgVFBQABmQVEBQABmAVDBQABlwVCBQABlgVBBQABlQVABQABlAU/BQABkwU+BQABkgU9BQABkQU8BQABkAU7BQABjwU6BQABjgU5BQABjQU4BQABjAU3BQABiwU2BQABigU1BQABiQU0BQABiAUzBQABhwUyBQABhgUxBQABhQUwBQABhAUvBQABgwUuBQABggUtBQABgQUsBQABgAUrBQABfwUqBQABfgUpBQABfQUoBQABfAUnBQABewUmBQABegUlBQABeQUkBQABeAUjBQABdwUiBQABdgUhBQABdQUgBQABdAUfBQABcwUeBQABcgUdBQABcQUcBQABcAUbBQABbwUaBQABbgUZBQABbQUYBQABbAUXBQABbAUWBQABbAUVBQABbAUUBQABbAUTBQABbAUSBQABbAURBQABbAUQBQABbAUPBQABbAUOBQABawUNBQABagUMBQABaQULBQABaAUKBQABZwUJBQABZgUIBQABZgUHBQABZgUGBQABZgUFBQABZgUEBQABZgUDBQABZgUCBQABZgUBBQABZgUABQABZgX/BAABZgX+BAABZgX9BAABZgX8BAABZgX7BAABZgX6BAABZgX5BAABZgX4BAABZgX3BAABZgX2BAABZgX1BAABZgX0BAABZgXzBAABZgXyBAABZgXxBAABZgXwBAABZgXvBAABZgXuBAABZgXtBAABZgXsBAABZgXrBAABZgXqBAABZgXpBAABZgXoBAABZgXnBAABZgXmBAABZgXlBAABZgXkBAABZgXjBAABZgXiBAABZgXhBAABZgXgBAABZgXfBAABZgXeBAABZgXdBAABZgXcBAABZgXbBAABZgXaBAABZgXZBAABZgXYBAABZgXXBAABZgXWBAABZgXVBAABZgXUBAABZgXTBAABZgXSBAABZgXRBAABZgXQBAABZgXPBAABZgXOBAABZgXNBAABZgXMBAABZgXLBAABZgXKBAABZgXJBAABZgXIBAABZgXHBAABZgXGBAABZgXFBAABZgXEBAABZgXDBAABZgXCBAABZgXBBAABZgXABAABZgW/BAABZgW+BAABZgW9BAABZgW8BAABZgW7BAABZgW6BAABZgW5BAABZgW4BAABZgW3BAABZgW2BAABZgW1BAABZgW0BAABZwWzBAABaAWyBAABaQWxBAABagWwBAABawWvBAABbAWuBAABbQWtBAABbgWsBAABbwWrBAABcAWqBAABcQWpBAABcgWoBAABcwWnBAABdAWmBAABdQWlBAABdgWkBAABdwWjBAABeAWiBAABeQWhBAABegWgBAABewWfBAABfAWeBAABfQWdBAABfgWcBAABfwWbBAABgAWaBAABgQWZBAABggWYBAABgwWXBAABhAWWBAABhQWVBAABhgWUBAABhgWTBAABhgWSBAABhgWRBAABhgWQBAABhgWPBAABhgWOBAABhgWNBAABhgWMBAABhgWLBAABhgWKBAABhgWJBAABhgWIBAABhgWHBAABhgWGBAABhgWFBAABhgWEBAABhgWDBAABhgWCBAABhgWBBAABhgWABAABhgV/BAABhgV+BAABhgV9BAABhgV8BAABhgV7BAABhgV6BAABhgV5BAABhgV4BAABhgV3BAABhgV2BAABhgV1BAABhgV0BAABhgVzBAABhgVyBAABhgVxBAABhgVwBAABhgVvBAABhgVuBAABhgVtBAABhgVsBAABhgVrBAABhgVqBAABhgVpBAABhgVoBAABhgVnBAABhgVmBAABhgVlBAABhgVkBAABhgVjBAABhgViBAABhgVhBAABhgVgBAABhgVfBAABhgVeBAABhgVdBAABhgVcBAABhgVbBAABhgVaBAABhgVZBAABhgVYBAABhgVXBAABhgVWBAABhgVVBAABhgVUBAABhgVTBAABhgVSBAABhgVRBAABhgVQBAABhgVPBAABhgVOBAABhgVNBAABhgVMBAABhgVLBAABhgVKBAABhgVJBAABhgVIBAABhgVHBAABhgVGBAABhgVFBAABhgVEBAABhgVDBAABhgVCBAABhgVBBAABhgVABAABhgU/BAABhgU+BAABhgU9BAABhgU8BAABhgU7BAABhgU6BAABhgU5BAABhgU4BAABhgU3BAABhgU2BAABhgU1BAABhgU0BAABhgUzBAABhgUyBAABhgUxBAABhgUwBAABhgUvBAABhgUuBAABhgUtBAABhgUsBAABhgUrBAABhgUqBAABhgUpBAABhgUoBAABhgUnBAABhgUmBAABhgUlBAABhgUkBAABhgUjBAABhgUiBAABhgUhBAABhgUgBAABhgUfBAABhgUeBAABhgUdBAABhgUcBAABhgUbBAABhgUaBAABhgUZBAABhgUYBAABhgUXBAABhgUWBAABhgUVBAABhgUUBAABhgUTBAABhgUSBAABhgURBAABhgUQBAABhgUPBAABhgUOBAABhgUNBAABhgUMBAABhgULBAABhgUKBAABhgUJBAABhgUIBAABhgUHBAABhgUGBAABhgUFBAABhgUEBAABhgUDBAABhgUCBAABhgUBBAABhgUABAABhgX/AwABhgX+AwABhgX9AwABhgX8AwABhgX7AwABhgX6AwABhgX5AwABhgX4AwABhwX3AwABiAX2AwABiQX1AwABigX0AwABiwXzAwABjAXyAwABjQXxAwABjgXwAwABjwXvAwABkAXuAwABkQXtAwABkgXsAwABkwXrAwABlAXqAwABlQXpAwABlgXoAwABlwXnAwABmAXmAwABmQXlAwABmgXkAwABmwXjAwABnAXiAwABnAXhAwABnAXgAwABnAXfAwABnAXeAwABnAXdAwABnAXcAwABnAXbAwABnAXaAwABnAXZAwABnAXYAwABnAXXAwABnAXWAwABnAXVAwABnAXUAwABnAXTAwABnAXSAwABnAXRAwABnAXQAwABnAXPAwABnAXOAwABnAXNAwABnAXMAwABnAXLAwABnAXKAwABnAXJAwABnAXIAwABnAXHAwABnAXGAwABnAXFAwABnAXEAwABmwXDAwABmgXCAwABmQXBAwABmAXAAwABlwW/AwABlgW+AwABlQW9AwABlAW8AwABkwW7AwABkgW6AwABkQW5AwABkAW4AwABjwW3AwABjgW2AwABjQW1AwABjAW0AwABiwWzAwABigWyAwABiQWxAwABiAWwAwABhwWvAwABhgWuAwABhQWtAwABhAWsAwABgwWrAwABggWqAwABgQWpAwABgAWoAwABfwWnAwABfgWmAwABfQWlAwABfAWkAwABewWjAwABegWiAwABeQWhAwABeQWgAwABeQWfAwABeQWeAwABeQWdAwABeQWcAwABeQWbAwABeQWaAwABeQWZAwABeQWYAwABeQWXAwABeQWWAwABeQWVAwABeQWUAwABeQWTAwABeQWSAwABeQWRAwABeQWQAwABeQWPAwABeQWOAwABegWNAwABewWMAwABfAWLAwABfQWKAwABfQWJAwABfgWIAwABfgWHAwABfgWGAwABfgWFAwABfgWEAwABfwWDAwABgAWCAwABgQWBAwABggWAAwABggV/AwABggV+AwAB"},{title:"从树下到廊架",start:"06",end:"05",count:346,length:38.31,climb:0,descent:-0,step:0,low:0,top:0,data:"pAeXAQABpAeYAQABpAeZAQABpAeaAQABpAebAQABpAecAQABpAedAQABpAeeAQABpAefAQABpAegAQABpQehAQABpgeiAQABpgejAQABpwekAQABpwelAQABqAemAQABqAenAQABqAeoAQABqQepAQABqQeqAQABqQerAQABqQesAQABqQetAQABqQeuAQABqQevAQABqQewAQABqQexAQABqQeyAQABqQezAQABqQe0AQABqQe1AQABqQe2AQABqQe3AQABqQe4AQABqQe5AQABqQe6AQABqQe7AQABqQe8AQABqQe9AQABqQe+AQABqQe/AQABqQfAAQABqQfBAQABqQfCAQABqQfDAQABqQfEAQABqQfFAQABqQfGAQABqQfHAQABqQfIAQABqQfJAQABqQfKAQABqQfLAQABqQfMAQABqQfNAQABqQfOAQABqQfPAQABqQfQAQABqQfRAQABqQfSAQABqQfTAQABqQfUAQABqQfVAQABqQfWAQABqQfXAQABqQfYAQABqQfZAQABqQfaAQABqQfbAQABqQfcAQABqgfdAQABqwfeAQABqwffAQABrAfgAQABrAfhAQABrQfiAQABrgfjAQABrgfkAQABrwflAQABrwfmAQABsAfnAQABsAfoAQABsQfpAQABsQfqAQABsgfrAQABswfsAQABswftAQABswfuAQABswfvAQABswfwAQABswfxAQABswfyAQABswfzAQABswf0AQABswf1AQABswf2AQABswf3AQABswf4AQABswf5AQABswf6AQABswf7AQABswf8AQABswf9AQABswf+AQABtAf/AQABtQcAAgABtgcBAgABtwcCAgABuAcDAgABuQcEAgABugcFAgABuwcGAgABvAcHAgABvQcIAgABvgcJAgABvwcKAgABwAcLAgABwQcMAgABwgcNAgABwwcOAgABxAcPAgABxQcQAgABxgcRAgABxwcSAgAByAcTAgAByQcUAgABygcVAgABywcWAgABzAcXAgABzQcYAgABzgcZAgABzwcaAgAB0AcbAgAB0QccAgAB0gcdAgAB0gceAgAB0wcfAgAB1AcgAgAB1AchAgAB1QciAgAB1QcjAgAB1gckAgAB1gclAgAB1gcmAgAB1wcnAgAB1wcoAgAB1wcpAgAB1wcqAgAB2AcrAgAB2QcsAgAB2QctAgAB2gcuAgAB2wcvAgAB2wcwAgAB3AcxAgAB3AcyAgAB3AczAgAB3Qc0AgAB3Qc1AgAB3Qc2AgAB3Qc3AgAB3Qc4AgAB3Qc5AgAB3Qc6AgAB3Qc7AgAB3Qc8AgAB3Qc9AgAB3Qc+AgAB3Qc/AgAB3QdAAgAB3QdBAgAB3QdCAgAB3QdDAgAB3QdEAgAB3gdFAgAB3wdGAgAB4AdHAgAB4QdIAgAB4gdJAgAB4wdKAgAB5AdLAgAB5QdMAgAB5gdNAgAB5wdOAgAB6AdPAgAB6QdQAgAB6gdRAgAB6wdSAgAB7AdTAgAB7QdUAgAB7gdVAgAB7gdWAgAB7wdXAgAB8AdYAgAB8AdZAgAB8QdaAgAB8QdbAgAB8QdcAgAB8gddAgAB8gdeAgAB8gdfAgAB8gdgAgAB8gdhAgAB8gdiAgAB8gdjAgAB8gdkAgAB8gdlAgAB8gdmAgAB8gdnAgAB8gdoAgAB8gdpAgAB8gdqAgAB8gdrAgAB8gdsAgAB8gdtAgAB8gduAgAB8gdvAgAB8gdwAgAB8gdxAgAB8wdyAgAB9AdzAgAB9Qd0AgAB9gd1AgAB9wd2AgAB+Ad3AgAB+Qd4AgAB+gd5AgAB+gd6AgAB+wd7AgAB+wd8AgAB+wd9AgAB+wd+AgAB+wd/AgAB+weAAgAB+weBAgAB+weCAgAB+weDAgAB+weEAgAB+weFAgAB+weGAgAB+weHAgAB+weIAgAB+weJAgAB+weKAgAB+weLAgAB+weMAgAB+weNAgAB+weOAgAB+wePAgAB+weQAgAB+weRAgAB+weSAgAB+weTAgAB+weUAgAB+weVAgAB+weWAgAB+weXAgAB+weYAgAB+weZAgAB+weaAgAB+webAgAB+wecAgAB+wedAgAB+weeAgAB+wefAgAB+wegAgAB+wehAgAB+weiAgAB+wejAgAB+wekAgAB+welAgAB+wemAgAB+wenAgAB+weoAgAB+wepAgAB+weqAgAB+werAgAB+wesAgAB+wetAgAB+weuAgAB+wevAgAB+wewAgAB+wexAgAB+weyAgAB+wezAgAB+we0AgAB+we1AgAB+we2AgAB+we3AgAB+we4AgAB+we5AgAB+we6AgAB+we7AgAB+we8AgAB+we9AgAB+we+AgAB+we/AgAB+wfAAgAB+wfBAgAB+wfCAgAB+wfDAgAB+wfEAgAB+wfFAgAB+wfGAgAB+wfHAgAB+wfIAgAB+wfJAgAB+wfKAgAB+wfLAgAB+wfMAgAB+wfNAgAB+wfOAgAB+wfPAgAB+wfQAgAB+wfRAgAB+wfSAgAB+wfTAgAB+wfUAgAB+wfVAgAB+wfWAgAB+wfXAgAB+wfYAgAB+wfZAgAB+wfaAgAB+wfbAgAB+wfcAgAB+wfdAgAB+wfeAgAB+wffAgAB+wfgAgAB+wfhAgAB+wfiAgAB+wfjAgAB+wfkAgAB+wflAgAB+wfmAgAB+wfnAgAB+wfoAgAB+gfpAgAB+QfqAgAB+AfrAgAB9wfsAgAB9gftAgAB9gfuAgAB9gfvAgAB9gfwAgAB"},{title:"东桥与休憩花园",start:"t01",end:"a",count:521,length:68.57,climb:6.05,descent:0,step:.089,low:8.716,top:14.76,data:"+QbQBAwj+gbRBAwj+wbSBAwj/AbTBAwj/QbUBAwj/gbVBAwj/wbWBAwjAAfXBAwjAQfYBA0jAgfZBA0jAwfaBA4jBAfbBBAjBQfcBBQjBgfdBBsjBwfeBCUjCAffBDUjCQfgBFIjCgfhBHUjCwfiBKwjDAfjBPgjDQfkBD8kDgflBF0kDgfmBHIkDgfnBIckDwfoBKkkDwfpBMEkEAfqBOMkEAfrBP4kEQfsBCMlEQftBD4lEQfuBFslEgfvBIMlEgfwBKElEwfxBMolEwfyBOklFAfzBBUmFAf0BDQmFAf1BFQmFAf2BHUmFAf3BJUmFQf4BMMmFQf5BOUmFQf6BAYnFgf7BDUnFgf8BFcnFgf9BHonFwf+BKonFwf/BMwnFwcABe8nGAcBBSAoGAcCBUMoGAcDBWYoGQcEBZcoGQcFBbooGQcGBd4oGgcHBQ8pGgcIBTMpGgcJBVYpGwcKBYgpGwcLBawpHAcMBd0pHAcNBQEqHAcOBSUqHQcPBVYqHQcQBXoqHgcRBawqHgcSBdAqHgcTBfMqHgcUBRcrHwcVBUkrHwcWBW0rIAcXBZ4rIAcYBcIrIAcZBeYrIQcaBRcsIQcbBTwsIgccBW0sIgcdBZAsIgceBbUsIgcfBdksIwcgBQotIwchBS4tJAciBV8tJAcjBYMtJAckBactJQclBdktJQcmBf0tJQcnBSAuJgcoBVIuJgcpBXYuJgcqBZouJwcrBcwuJwcsBfEuKActBSIvKAcuBUYvKAcvBWsvKQcwBZwvKQcxBcAvKQcyBeUvKgczBRYwKgc0BTowKwc1BWwwKwc2BY8wKwc3BbMwKwc4BdYwLAc5BQcxLAc6BSkxLQc7BVgxLQc8BXoxLQc9BZwxLgc+BckxLgc/BeoxLwdABRYyLwdBBTQyLwdCBVMyMAdDBX0yMAdEBZkyMAdFBbUyMQdGBdwyMQdHBfYyMQdIBQ8zMgdJBTEzMgdKBUkzMgdLBV8zMgdMBXUzMwdNBaszNAdOBQQ0NAdPBTk0NQdQBX40NgdRBas0NwdSBd40OAdTBQc1OQdUBSw1OgdVBVI1OwdWBXQ1PAdXBZA1PQdYBbo1PgdZBck1PwdaBdU1QAdbBeM1QQdcBfE1QgddBf81QwdeBQ42RAdfBR42RQdgBS42RgdhBT42RwdiBU82SAdjBWA2SQdkBXI2SgdlBYM2SwdmBZU2TAdnBac2TQdoBbk2TgdpBcw2TwdqBd42UAdrBfA2UQdsBQM3UgdtBRU3UwduBSg3VAdvBTs3VQdwBU03VgdxBWA3VwdyBXM3WAdzBYU3WQd0BZg3Wgd1Bas3Wwd2Bb43XAd3BdE3XQd4BeM3Xgd5BfY3Xwd6BQk4YAd7BRs4YQd8BS44Ygd9BUA4Ywd+BVM4ZAd/BWY4ZQeABXg4ZgeBBYs4ZweCBZ04aAeDBbA4aQeEBcI4ageFBdU4aweGBec4bAeHBfo4bQeIBQw5bgeJBR85bweKBTE5cAeLBUQ5cQeMBVY5cgeNBWk5cweOBXs5dAePBY05dQeQBaA5dgeRBbI5dweSBcQ5eAeTBdY5eQeUBek5egeVBfs5eweWBQ06fAeXBR86fQeYBTE6fgeZBUQ6fweaBVc6gAebBWw6gQecBYI6ggedBZI6gweeBZ86hAefBZ86hQegBaA6hgehBaE6hweiBaI6iAejBaM6iQekBaU6igelBaY6iwemBac6jAenBag6jQeoBag6jgepBag6jweqBag6kAerBag6kQesBag6kgetBag6kweuBag6lAevBag6lAewBag6lQexBag6lgeyBag6lwezBag6mAe0Bag6mQe1Bag6mge2Bag6mwe3Bag6nAe4Bag6nQe5Bag6nge6Bag6nwe7Bag6oAe8Bag6oQe9Bag6oge+Bag6owe/Bag6pAfABag6pQfBBag6pgfCBag6pwfDBag6qAfEBag6qQfFBag6qgfGBag6qwfHBag6rAfIBag6rQfJBag6rgfKBag6rwfLBag6sAfMBag6sQfNBag6sgfOBag6swfPBag6tAfQBag6tQfRBag6tgfSBag6tgfTBag6tgfUBag6tgfVBag6tgfWBag6tgfXBag6tgfYBag6tgfZBag6tgfaBag6tgfbBag6tgfcBag6tgfdBag6tgfeBag6tgffBag6tgfgBag6tgfhBag6tgfiBag6tgfjBag6tgfkBag6tgflBag6tgfmBag6tgfnBag6tgfoBag6tgfpBag6tgfqBag6tgfrBag6tgfsBag6tgftBag6tgfuBag6tgfvBag6tgfwBag6tgfxBag6tgfyBag6tgfzBag6tgf0Bag6tQf1Bag6tQf2Bag6tAf3Bag6swf4Bag6sgf5Bag6sQf6Bag6sAf7Bag6rwf8Bag6rgf9Bag6rQf+Bag6rAf/Bag6qwcABqg6qgcBBqg6qQcCBqg6qAcDBqg6pwcEBqg6pgcFBqg6pQcGBqg6pAcHBqg6owcIBqg6ogcJBqg6oQcKBqg6oAcLBqg6nwcMBqg6ngcNBqg6nQcOBqg6nAcPBqg6mwcQBqg6mgcRBqg6mQcSBqg6mAcTBqg6lwcUBqg6lgcVBqg6lQcWBqg6lAcXBqg6kwcYBqg6kgcZBqg6kQcaBqg6kAcbBqg6jwccBqg6jgcdBqg6jQceBqc6jAcfBqc6iwcgBqc6igchBqc6iQciBqc6iAcjBqc6hwckBqc6hgclBqg6hQcmBqg6hAcnBqg6gwcoBqg6ggcpBqg6gQcqBqg6gAcrBqg6fwcsBqg6fgctBqg6fQcuBqg6fAcvBqg6ewcwBqg6egcxBqg6eQcyBqg6eAczBqg6dwc0Bqg6dgc0Bqg6dQc1Bqg6dAc1Bqg6cwc2Bqg6cgc3Bqg6cQc3Bqg6cAc4Bqg6bwc4Bqg6bgc4Bqg6bQc4Bqg6bAc4Bqg6awc5Bqg6agc5Bqg6aQc5Bqg6aAc6Bqg6Zwc6Bqg6Zgc7Bqg6ZQc7Bqg6ZAc7Bqg6Ywc8Bqg6Ygc8Bqg6YQc9Bqg6YAc9Bqg6Xwc9Bqg6Xgc+Bqg6XQc+Bqg6XAc+Bqg6Wwc/Bqg6Wgc/Bqg6WQc/Bqg6WAdABqg6VwdABqg6VgdABqg6VQdBBqg6VAdCBqg6UwdDBqg6UgdEBqg6UQdFBqg6UAdGBqg6TwdHBqg6TgdIBqg6TQdJBqg6TAdKBqg6SwdLBqg6SgdMBqg6SQdNBqg6SAdOBqg6RwdPBqg6RgdQBqg6RQdRBqg6RAdSBqg6QwdTBqg6QgdUBqg6QQdVBqg6QAdWBqg6PwdXBqg6PgdYBqg6PQdZBqg6PAdaBqg6OwdbBqg6OgdcBqg6OQddBqg6OAdeBqg6NwdfBqg6NgdgBqg6NQdhBqg6NAdiBqg6MwdjBqg6MgdkBqg6MQdlBqg6MAdmBqg6LwdnBqg6LgdoBqg6LQdpBqg6LAdqBqg6KwdrBqg6KgdsBqg6KQdtBqg6KAduBqg6JwdvBqg6JgdwBqg6JgdxBqg6JgdyBqg6JQdzBqg6JQd0Bqg6JAd1Bqg6Iwd2Bqg6Igd3Bqg6IQd4Bqg6IAd5Bqg6Hwd6Bqg6Hgd7Bqg6HQd8Bqg6HAd9Bqg6Gwd+Bqg6Ggd/Bqg6GQeABqg6GAeBBqg6FweCBqg6FgeDBqg6FgeEBqg6FQeFBqg6FAeGBqg6EweHBqg6EgeIBqg6EQeJBqg6EAeKBqg6DweLBqg6DgeMBqg6DQeNBqg6DAeOBqg6CwePBqg6CgeQBqg6CQeRBqg6CAeSBqg6BweTBqg6BgeUBqg6BQeVBqg6BAeWBqg6AweXBqg6AgeYBqg6AQeZBqg6AAeaBqg6/wabBqg6/gacBqg6/QadBqg6/AaeBqg6+wafBqg6+gagBqg6+QahBqg6+AaiBqg69wajBqg69gakBqg69QalBqg69AamBqg68wanBqg68gaoBqg68QapBqg68AaqBqg67warBqg67gasBqg67QatBqg67AauBqg66wavBqg66gawBqg66QaxBqg66AayBqg65wazBqg65ga0Bqg65Qa1Bqg65Aa2Bqg64wa3Bqg64wa4Bqg64wa5Bqg64wa6Bqg64wa7Bqg64wa8Bqg64wa9Bqg64wa+Bqg64wa/Bqg64wbABqg64wbBBqg64wbCBqg64wbDBqg6"},{title:"南桥与观景客厅",start:"pb",end:"b",count:981,length:116.38,climb:2.27,descent:6.8,step:.109,low:13.556,top:20.343,data:"/wZkBA1P/gZjBA9P/QZiBBBP/QZhBBRP/QZgBBlP/QZfBB1P/QZeBCFP/QZdBCVP/QZcBClP/QZbBC1P/QZaBDJP/QZZBDZP/QZYBDpP/QZXBD5P/QZWBEJP/QZVBEdP/QZUBEtP/QZTBE9P/QZSBFNP/QZRBFdP/QZQBFtP/QZPBGBP/QZOBGRP/QZNBGhP/QZMBGxP/QZLBHBP/QZKBHRP/QZJBHhP/QZIBH1P/QZHBIFP/QZGBIVP/QZFBIlP/QZEBI1P/gZDBJRP/gZCBJhP/wZBBJ9PAAdABKZPAAc/BKpPAQc+BLBPAQc9BLVPAgc8BLtPAwc7BMJPAwc6BMZPBAc5BM1PBQc4BNRPBQc3BNhPBgc2BN5PBgc1BOJPBwc0BOlPBwczBO1PCAcyBPNPCAcxBPdPCQcwBP5PCQcvBAJQCgcuBAhQCwctBA5QDAcsBBRQDQcrBBpQDgcqBCBQDwcpBCVQEAcoBCtQEQcnBDBQEgcmBDVQEwclBDpQFAckBD9QFQcjBENQFgciBEhQFwchBExQGAcgBFBQGQcfBFNQGgceBFZQGwcdBFpQHAccBGVQHQcbBHJQHgcaBHZQHwcZBHdQIAcYBHZQIQcXBHVQIgcWBHRQIwcVBHNQJAcUBHNQJQcTBHNQJgcSBHNQJwcRBHNQKAcQBHJQKQcPBHJQKgcOBHJQKwcNBHFQLAcMBHFQLQcLBHFQLgcKBHBQLwcJBHBQMAcIBHBQMQcHBG9QMgcGBG9QMwcFBG9QNAcEBG5QNQcDBG5QNgcCBG5QNwcBBG1QOAcABG1QOQf/A2xQOgf+A2xQOwf9A2xQPAf8A2tQPQf7A2tQPgf6A2pQPwf5A2pQQAf4A2pQQQf3A2lQQgf2A2lQQwf1A2hQRAf0A2hQRQfzA2hQRgfyA2dQRwfxA2dQSAfwA2ZQSQfvA2ZQSgfuA2ZQSwftA2VQTAfsA2VQTQfrA2RQTgfqA2RQTwfpA2RQUAfoA2NQUQfnA2NQUgfmA2JQUwflA2JQVAfkA2FQVQfjA2FQVgfiA2FQVwfhA2BQWAfgA2BQWQffA19QWgfeA19QWwfdA19QXAfcA15QXQfbA15QXgfaA11QXwfZA11QYAfYA11QYQfXA1xQYgfWA1xQYwfVA1tQZAfUA1tQZQfTA1tQZgfSA1pQZwfSA1pQaAfRA1lQaQfQA1lQagfPA1lQawfOA1hQbAfOA1hQbQfNA1hQbgfMA1dQbwfLA1dQcAfKA1ZQcQfJA1ZQcgfJA1ZQcwfIA1VQdAfHA1VQdQfGA1VQdgfFA1RQdwfEA1RQeAfEA1RQeQfDA1NQegfCA1NQewfBA1JQfAfAA1JQfQe/A1FQfge+A1FQfwe9A1FQgAe8A1BQgQe7A1BQgge6A09Qgwe5A09QhAe4A09QhQe3A05Qhge2A05Qhwe1A01QiAe0A01QiQezA01QigeyA0xQiwexA0xQjAewA0tQjQevA0tQjgeuA0tQjwetA0pQkAesA0pQkQerA0lQkgeqA0lQkwepA0lQlAeoA0hQlQenA0hQlgemA0dQlwelA0dQmAekA0dQmQejA0ZQmgeiA0ZQmwehA0VQnAegA0VQnQefA0RQngeeA0RQnwedA0RQoAecA0NQoQebA0NQogeaA0JQoweZA0JQpAeYA0FQpQeXA0FQpgeWA0BQpweVA0BQqAeUAz9QqQeTAz5QqgeSAz1QqweRAz1QrAeQAzpQrQePAzlQrgeOAzRQrweNAzJQsAeMAyxQsQeLAyhQsgeKAx9QsgeJAx1QsgeIAxJQsgeHAw9QsgeGAwxQsgeFA/1PsgeEA/lPsgeDA+9PsgeCA+NPsgeBA91PsgeAA8hPsgd/A8JPsgd+A6xPsgd9A6NPsgd8A5NPsgd7A4NPsgd6A3hPsgd5A2NPsgd4A1xPsgd3A0JPsgd2AztPsgd1AyJPsgd0AxtPsgdzAwdPsgdyA/xOsgdxA/NOsgdwA9xOsgdvA9ZOsgduA8BOsgdtA7ZOsgdsA7BOsgdrA5dOsgdqA5FOsgdpA4pOsgdoA3JOsgdnA2xOsgdmA2ZOsgdlA19OsgdkA1dOsQdjA0hOsAdiAzlOrwdhAypOrgdgAxtOrQdfAwxOrAdeA/1NrAddA/RNqwdcA+VNqgdbA9VNqQdaA8ZNqQdZA71NqAdYA65NpwdXA55NpgdWA49NpQdVA39NpAdUA3BNowdTA2BNogdSA1FNoQdRA0JNoAdQAzJNoAdPAypNnwdOAxpNngdNAwtNnQdMA/xMnQdLA/NMnAdKA+NMmwdJA9RMmgdIA8RMmQdHA7VMmAdGA6ZMlwdFA5ZMlgdEA4ZMlQdDA3dMlQdCA25MlAdBA15MkwdAA09Mkgc/Az9MkQc+AzBMkAc9AyBMjwc8AxFMjwc7AwhMjgc6A/lLjQc5A+lLjAc4A9lLiwc3A8pLigc2A7pLiQc1A6tLiAc0A5xLiAczA5NLhwcyA4NLhgcxA3RLhgcwA2tLhQcvA1xLhAcuA0xLgwctAz1LggcsAy1LgQcrAx5LgAcqAw5LfwcpA/5KfgcoA+9KfQcnA99KfQcmA9ZKfAclA8dKewckA7dKegcjA6hKeQciA5lKeAchA4lKdwcgA3pKdgcfA2pKdgceA2FKdQcdA1JKdAccA0NKcwcbAzNKcwcaAypKcgcZAxtKcQcYAwxKcAcXA/1JbwcWA+1JbgcVA95JbQcUA89JbQcTA8dJbAcSA7hJawcRA6lJagcQA5tJaQcPA4xJaAcOA39JZwcNA3FJZgcMA2NJZQcLA1ZJZAcKA0lJZAcJA0JJYwcIAzZJYwcHAy9JYwcGAyhJYwcFAyFJYwcEAxtJYwcDAwxJYwcCAwBJYwcBA/pIYwcAA+ZIYwf/AuBIYwf+AsxIYwf9AsZIYwf8ArJIYwf7AqtIYwf6ApZIYwf5Ao9IYwf4AnlIYwf3AmxIYwf2AllIYwf1AkNIYwf0AjhIYwfzAh5IYwfyAhZIYwfxAvxHYwfwAutHYwfvAttHYwfuAsNHYwftArxHYwfsAqRHYwfrAp1HYwfqAoVHYwfpAn1HYwfoAmRHYwfnAltHYwfmAj1HYwflAjJHYwfkAg9HYwfjAgNHYwfiAt9GYwfhAtBGYwfgAshGYwffAr9GYwfeArZGYwfdAq5GYwfcAqVGYwfbApxGZAfaAo1GZAfZAoNGZAfYAnlGZQfXAmhGZQfWAl1GZgfVAkxGZwfUAjpGZwfTAi5GaAfSAhtGaAfRAg9GaQfQAvtFagfPAudFawfOAtJFawfNAsVFawfMArhFbAfLAqJFbQfKAoxFbgfJAnZFbgfIAmhFbgfHAlpFbwfGAkJFcAfFAipFcQfEAhJFcgfDAvpEcgfCAutEcgfBAtxEcgfAAs1Ecwe/ArREdAe+AptEdQe9AoFEdge8AmdEdwe7Ak1Edwe6Aj1EeAe5AiNEeQe4AglEeQe3AvlDeQe2AulDeQe1AtlDeQe0AslDegezAq5DeweyApNDfAexAnhDfAewAmhDfQevAk1DfgeuAjJDfgetAiFDfgesAhFDfwerAvZCfweqAuVCgAepAspCgAeoArlCgQenAp5CgQemAo1CggelAnJCggekAmFCggejAlFCggeiAkBCgwehAiRChAegAglChAefAvhBhQeeAtxBhgedAsBBhgecArBBhwebApRBiAeaAnhBiAeZAmdBiQeYAktBigeXAi9BigeWAh5BiweVAgJBjAeUAuZAjAeTAtVAjQeSArlAjgeRAp1AjweQAoFAjwePAnBAkAeOAlRAkQeNAjhAkgeMAhxAkgeLAgtAkweKAu8/kweJAt4/lAeIAsI/lQeHAqY/lQeGApU/lgeFAnk/lweEAl0/lweDAkw/mAeCAjA/mAeBAh8/mQeAAgM/mgd/Auc+mgd+AtY+mwd9Aro+mwd8Aqk+nAd7Ao0+nQd6AnE+nQd5AmA+ngd4AkQ+ngd3AjM+nwd2Ahc+oAd1Avs9oAd0Auo9oQdzAs49oQdyAr09ogdxAqE9ogdwApA9owdvAnQ9pAduAlg9pAdtAkc9pQdsAis9pQdrAho9pgdqAv48pwdpAuI8pwdoAtE8qAdnArU8qQdmApk8qQdlAog8qgdkAmw8qwdjAlA8qwdiAj88qwdhAi88rAdgAhM8rAdfAgI8rQdeAuY7rgddAso7rgdcArk7rwdbAp07sAdaAoE7sQdZAmU7sgdYAkk7swdXAi07swdWAhw7tAdVAgA7tQdUAuU6tQdTAtQ6tgdSArk6tgdRAqg6tgdQApg6tgdPAog6twdOAmw6twdNAlw6uAdMAkE6uAdLAjE6uQdKAhU6ugdJAvo5ugdIAuo5uwdHAs85vAdGArQ5vQdFApk5vgdEAn45vwdDAmQ5wAdCAko5wQdBAjE5wQdAAiE5wQc/AhI5wQc+AgM5wgc9Auo4wwc8AtI4wwc7AsM4xAc6Aqs4xAc5Apw4xQc4AoQ4xgc3Am04xgc2AmA4xwc1Akk4xwc0Ajw4xwczAi44yAcyAhg4yQcxAgM4yQcwAvc3ygcvAuM3ygcuAtc3ywctAsI3zAcsAq83zAcrAqQ3zQcqApI3zgcpAoA3zwcoAm430AcnAjQ30QcmAt820QclArA20gckAnY20wcjAlc20wciAkU20wchAjY20wcgAik21AcfAhc21AceAg421AcdAgc21AccAgA21AcbAvw11QcaAvg11QcZAvY11QcYAvU11QcXAvU11gcWAvU11gcVAvU11gcUAvU11gcTAvQ11gcSAvQ11gcRAvQ11gcQAvQ11gcPAvQ11gcOAvQ11gcNAvQ11gcMAvQ11gcLAvQ11gcKAvQ11gcJAvQ11gcIAvQ11gcHAvQ11gcGAvQ11gcFAvQ11gcEAvQ11gcDAvQ11gcCAvQ11gcBAvQ11gcAAvQ11wf/AfQ11wf+AfQ11wf9AfQ11wf8AfQ11wf7AfQ11wf6AfQ12Af5AfQ12Af4AfQ12Af3AfQ12Af2AfQ12Af1AfQ12Af0AfQ12AfzAfQ12AfyAfQ12AfxAfQ12AfwAfQ12AfvAfQ12AfuAfQ12AftAfQ12AfsAfQ12AfrAfQ12AfqAfQ12AfpAfQ12AfoAfQ12AfnAfQ12AfmAfQ12AflAfQ12AfkAfQ12AfjAfQ12AfiAfQ12QfhAfQ12QfgAfQ12QffAfQ12QfeAfQ12QfdAfQ12QfcAfQ12QfbAfQ12QfaAfQ12QfZAfQ12QfYAfQ12QfXAfQ12gfWAfQ12gfVAfQ12gfUAfQ12gfTAfQ12gfSAfQ12gfRAfQ12gfQAfQ12gfPAfQ12gfOAfQ12gfNAfQ12gfMAfQ12gfLAfQ12gfKAfQ12gfJARY22gfIATo22gfHAWc22gfGAZo22gfFAdM22gfEAR432gfDAYc32gfCAc032gfBAQM42gfAATk42ge/AW842ge+AaQ42ge9AaU42ge8AaU42ge7Aec42ge6ASc52ge5AVE52ge4AVE52ge3AZE52we2Af453Ae1AWs63Qe0AcE63QezAfc63QeyASw73gexAWM73gewAZk73gevAc873geuAQU83getATo83gesAXA83gerAaY83geqAdw83gepARI93geoAUg93genAWY93gemAWY93gelAWY93gekAWY93gejAWY93geiAWY93gehAWY93gegAWY93QefAWY93QeeAWY93QedAWY93QecAWY93QebAWY93QeaAWY93QeZAWY93QeYAWY93AeXAWY93AeWAWY92weVAWY92weUAWY92weTAWY92geSAWY92geRAWY92geQAVo92gePAVo92geOAVo92geNAVo92geMAVo92geLAVo92geKAVo92geJAVo92geIAVo92geHAVo92geGAVo92geFAVo92geEAVo92geDAVo92geCAVo92geBAVo92geAAVo92gd/AVo92gd+AVo92gd9AVo92gd8AVo92gd7AVo92gd6AVo92gd5AVo92gd4AVo92gd3AVo92gd2AVo92gd1AVo92gd0AVo92gdzAVo92gdyAVo92gdxAVo92gdwAVo92gdvAVo92gduAVo92gdtAVo92gdsAVo92gdrAVo92gdqAVo92gdpAVo92gdoAVo92gdnAVo92gdmAVo92gdlAVo92gdkAVo92gdjAVo92gdiAVo92gdhAVo92gdgAVo92gdfAVo92gdeAVo92gddAVo92gdcAVo92gdbAVo92gdaAVo92gdZAVo92gdYAVo92gdXAVo92gdWAVo92gdVAVo92gdUAVo92gdTAVo92gdSAVo92gdRAVo92gdQAVo92gdPAVo92gdOAVo92gdNAVo92gdMAVo92gdLAVo92gdKAVo92gdJAVo92wdIAVo93AdHAVo93QdGAVo93gdFAVo93wdEAVo94AdDAVo94QdCAVo94gdBAVo94wdAAVo95Ac/AVo95Qc+AVo95gc9AVo95wc9AVo96Ac9AVo96Qc9AVo96gc9AVo96wc9AVo97Ac9AVo97Qc9AVo97gc9AVo97wc9AVo98Ac9AVo98Qc9AVo98gc9AVo98wc9AVo99Ac9AVo99Qc9AVo99gc9AVo99wc9AVo9+Ac9AVo9+Qc9AVo9+gc+AVo9+wc+AVo9/Ac+AVo9/Qc/AVo9/gdAAVo9/wdAAVo9AAhBAVo9AQhCAVo9AghDAVo9AwhDAVo9BAhEAVo9BQhEAVo9BghFAVo9BwhGAVo9CAhGAVo9CQhHAVo9CghHAVo9CwhIAVo9DAhIAVo9DQhIAVo9DghIAVo9DwhJAVo9EAhJAVo9EQhJAVo9EghJAVo9EwhJAVo9FAhJAVo9FQhJAVo9FghJAVo9FwhJAVo9GAhJAVo9GQhJAVo9GghJAVo9GwhJAVo9HAhJAVo9HQhJAVo9HghJAVo9HwhKAVo9IAhKAVo9IQhKAVo9IghKAVo9IwhKAVo9JAhKAVo9JQhKAVo9JghKAVo9JwhKAVo9KAhKAVo9KQhKAVo9KghKAVo9KwhKAVo9LAhKAVo9LQhKAVo9LghKAVo9LwhKAVo9MAhKAVo9MQhKAVo9MghKAVo9MwhKAVo9NAhKAVo9NQhKAVo9NghKAVo9NwhKAVo9OAhKAVo9OQhKAVo9OghLAVo9OwhLAVo9PAhLAVo9PQhLAVo9PghLAVo9PwhLAVo9QAhLAVo9QQhLAVo9QghLAVo9QwhLAVo9RAhMAVo9RQhMAVo9RghMAVo9RwhMAVo9SAhMAVo9SQhMAVo9SghMAVo9SwhNAVo9TAhNAVo9TQhNAVo9TghNAVo9TwhNAVo9UAhNAVo9UQhNAVo9UghNAVo9UwhNAVo9VAhNAVo9VQhNAVo9VghNAVo9VwhNAVo9WAhNAVo9WQhNAVo9WghNAVo9WwhNAVo9XAhNAVo9XQhNAVo9XghNAVo9XwhNAVo9YAhNAVo9YQhNAVo9YghNAVo9YwhNAVo9ZAhNAVo9ZQhNAVo9ZghNAVo9ZwhNAVo9aAhNAVo9aQhNAVo9aghNAVo9awhNAVo9bAhNAVo9bQhNAVo9bghNAVo9bwhNAVo9cAhNAVo9cQhNAVo9cghNAVo9cwhNAVo9dAhNAVo9dQhNAVo9dghNAVo9dwhNAVo9eAhNAVo9eQhNAVo9eghNAVo9ewhNAVo9fAhNAVo9fQhNAVo9fghNAVo9fwhNAVo9gAhNAVo9gQhNAVo9gghNAVo9gwhNAVo9hAhNAVo9hQhNAVo9hghNAVo9hwhNAVo9iAhNAVo9iQhNAVo9ighNAVo9iwhNAVo9jAhMAVo9jQhLAVo9jghKAVo9jwhJAVo9"},{title:"西桥与生态花园",start:"pc",end:"c",count:1260,length:164.41,climb:10.6,descent:14.82,step:.167,low:14.25,top:27.073,data:"hAaEBMFqgwaDBLRqggaCBKdqgQaBBJtqgAaABI5qfwZ/BIFqfgZ+BHVqfQZ9BGhqfAZ8BFxqewZ7BE9qegZ6BENqeQZ5BDZqeAZ4BCpqdwZ4BCJqdgZ3BBZqdQZ2BAlqdAZ2BAFqcwZ1BPVpcgZ0BOhpcQZ0BOBpcAZzBNNpbwZyBMZpbgZxBLlpbQZxBLFpbAZwBKRpawZwBJxpagZvBI9paQZuBIJpaAZtBHVpZwZtBG1pZgZsBGBpZQZsBFhpZAZsBFBpYwZsBEhpYgZsBEBpYQZsBDhpYAZsBDBpXwZsBClpXgZsBCNpXQZsBBZpXAZsBAtpWwZsBANpWgZsBPJoWQZsBO1oWAZsBNpoVwZsBNVoVgZsBMNoVQZsBLtoVAZsBKtoUwZsBKFoUgZsBJRoUQZsBIVoUAZsBHxoTwZsBGpoTgZsBGVoTQZsBFJoTAZsBExoSwZsBDpoSgZsBDBoSQZsBCJoSAZsBBdoRwZsBAtoRgZsBABoRQZsBPZnRAZsBO1nQwZsBOFnQgZsBNxnQQZsBM5nQAZsBMlnPwZsBLxnPgZsBLdnPQZsBLNnPAZsBKZnOwZsBKJnOgZsBJ5nOQZsBJJnOAZtBIxnNwZuBIVnNgZvBH5nNQZwBHhnNAZxBHFnMwZyBGpnMgZzBGNnMQZ0BFxnMAZ1BFZnLwZ2BE9nLgZ3BEhnLQZ4BEFnLAZ5BDpnKwZ6BDNnKgZ7BCxnKQZ8BCVnKAZ9BB5nJwZ+BBhnJgZ/BBFnJQaABApnJAaBBANnIwaCBPxmIgaDBPVmIQaEBO9mIAaFBOhmHwaGBOFmHgaHBNpmHQaIBNRmHAaJBM1mGwaKBMZmGgaLBMBmGQaMBLlmGAaMBLVmFwaNBK9mFgaOBKhmFQaPBKJmFAaQBJtmEwaRBJVmEgaRBJJmEQaSBItmEAaTBIVmDwaUBH9mDgaUBHtmDQaVBHVmDAaWBG9mCwaXBGlmCgaYBGNmCQaZBF1mCAaZBFlmBwaaBFNmBgabBE1mBQacBEdmBAadBEJmAwaeBDxmAgafBDZmAQafBDNmAAagBC1m/wWhBCdm/gWiBCFm/QWjBBtm/AWkBBVm+wWlBA9m+gWmBApm+QWmBAZm+AWnBABm9wWoBPpl9gWpBPVl9QWqBO5l9AWrBOhl8wWsBOJl8gWtBNxl8QWuBNZl8AWvBNBl7wWvBM1l7gWwBMdl7QWxBMBl7AWyBLpl6wWzBLRl6gW0BK5l6QW0BKpl6AW1BKRl5wW2BJ5l5gW3BJhl5QW3BJRl5AW4BI5l4wW4BItl4gW4BIhl4QW5BIJl4AW5BH5l3wW6BHhl3gW7BHJl3QW7BG9l3AW8BGll2wW9BGNl2gW+BF5l2QW+BFtl2AW/BFVl1wXABFBl1gXBBEpl1QXCBEVl1AXCBEJl0wXDBD1l0gXEBDll0QXEBDZl0AXFBDFlzwXGBCRlzgXGBBplzQXGBBJlzAXHBAdlywXHBAFlygXIBPlkyQXJBPJkyAXJBO5kxwXKBOhkxgXLBOJkxQXLBN5kxAXMBNdkwwXMBM9kwgXMBMVkwQXNBLVkwAXNBKRkvwXNBI5kvgXNBHNkvQXNBGVkvAXNBF5kuwXNBFdkugXNBFBkuQXNBElkuAXNBEJktwXNBDpktgXNBDJktQXNBCpktAXNBCJkswXOBBlksgXOBBBksQXOBAdksAXOBP5jrwXOBPVjrgXOBOxjrQXOBONjrAXOBNljqwXOBM9jqgXOBMZjqQXPBLtjqAXPBLFjpwXPBKdjpgXPBJ1jpQXPBJNjpAXPBIljowXPBH9jogXPBHRjoQXPBGpjoAXQBF5jnwXQBFRjngXQBEljnQXQBD9jnAXQBDRjmwXQBCljmgXQBB9jmQXQBBRjmAXQBAljlwXRBP1ilgXRBPNilQXRBOhilAXRBN1ikwXRBNNikgXRBMhikQXSBLxikAXSBLFijwXSBKZijgXSBJtijQXSBJFijAXSBIZiiwXSBHtiigXSBHBiiQXSBGViiAXSBFtihwXSBFBihgXSBEVihQXSBDpihAXSBC9igwXSBCRiggXSBBligQXTBA1igAXTBAJifwXTBPhhfgXTBO1hfQXTBOJhfAXTBNdhewXTBMxhegXTBMFheQXUBLVheAXUBKphdwXUBJ9hdgXUBJRhdQXUBIlhdAXUBH5hcwXUBHNhcgXUBGhhcQXVBFxhcAXVBFFhbwXVBEZhbgXVBDthbQXVBDBhbAXVBCVhawXVBBphagXWBA5haQXWBANhaAXWBPhgZwXWBO1gZgXWBOJgZQXWBNdgZAXWBMxgYwXWBMFgYgXWBLZgYQXXBKpgYAXXBJ9gXwXXBJRgXgXXBIlgXQXXBH5gXAXXBHNgWwXXBGhgWgXXBF1gWQXXBFJgWAXXBEdgVwXXBDxgVgXXBDFgVQXXBCZgVAXXBBtgUwXXBBBgUgXXBAVgUQXXBPpfUAXXBO9fTwXXBORfTgXXBNlfTQXXBM5fTAXXBMNfSwXXBLhfSgXXBK5fSQXXBKNfSAXXBJhfRwXXBI1fRgXXBINfRQXXBHhfRAXXBG1fQwXXBGNfQgXXBFhfQQXXBE5fQAXXBENfPwXXBDlfPgXXBC5fPQXXBCRfPAXXBBpfOwXXBBBfOgXXBAZfOQXXBPxeOAXXBPJeNwXXBOheNgXXBN5eNQXXBNVeNAXXBMteMwXXBMJeMgXXBLleMQXXBLBeMAXXBKdeLwXXBJ5eLgXXBJZeLQXXBI1eLAXXBIVeKwXXBH1eKgXXBHReKQXXBGxeKAXXBGVeJwXXBF1eJgXXBFZeJQXXBE5eJAXXBEdeIwXXBEBeIgXXBDleIQXXBDJeIAXXBCxeHwXXBCVeHgXXBB9eHQXXBBheHAXXBBJeGwXXBAxeGgXXBPpdGQXXBOxdGAXXBNNdFwXXBLpdFgXXBK9dFQXXBJddFAXXBHtdEwXXBGZdEgXXBFJdEQXXBDNdEAXXBBddDwXXBARdDgXXBOBcDQXXBMlcDAXXBK5cCwXXBIlcCgXXBHtcCQXXBFhcCAXWBC5cBwXVBAZcBgXUBORbBQXTBL5bBAXSBIpbAwXRBE5bAgXQBAdbAQXPBOpaAAXOBNBa/wTNBLZa/gTMBJta/QTLBHxa/ATKBF5a+wTJBEBa+gTIBB5a+QTHBPpZ+ATGBNhZ9wTFBLRZ9gTEBI1Z9QTDBGZZ9ATCBD9Z8wTBBBdZ8gTABO1Y8QS/BMNY8AS+BJlY7wS9BG1Y7gS8BEFY7QS7BBZY7AS6BOlX6wS5BLxX6gS4BJBX6QS3BGNX6AS2BDVX5wS1BAhX5gS0BNtW5QSzBK1W5ASyBH9W4wSxBFJW4gSwBCRW4QSvBPZV4ASuBMlV3wStBJtV3gSsBG1V3QSrBEBV3ASqBBJV2wSpBOVU2gSoBLdU2QSnBIpU2ASmBF1U1wSlBC9U1gSkBAJU1QSjBNVT1ASiBKhT0wShBHpT0gSgBE1T0QSfBCBT0ASeBPNSzwSdBMZSzgScBJlSzQSbBGxSzASaBD9SywSZBBJSygSYBOVRyQSXBLhRyASWBIpRxwSVBF1RxgSUBDBRxQSTBANRxASSBNVQwwSRBKhQwgSQBHtQwQSPBE5QwASOBCFQvwSNBPRPvgSMBMZPvQSLBJlPvASKBG1PuwSJBEBPugSIBBNPuQSHBOZOuASGBLpOtwSFBI1OtgSEBGBOtQSDBDROtASCBAhOswSBBNtNsgSABK9NsQR/BINNsAR+BFdNrwR9BCpNrgR8BP5MrQR7BNJMrAR6BKZMqwR5BHpMqgR4BE5MqQR3BCFMqAR2BPVLpwR1BMlLpgR0BJ1LpQRzBHBLpARyBEVLowRxBBlLogRwBO1KoQRvBMJKoARuBJdKnwRtBGxKngRsBEFKnQRrBBdKnARqBO1JmwRpBMVJmgRoBJxJmQRnBHRJmARmBExJlwRlBCZJlgRkBABJlQRjBNpIlARiBLZIkwRhBJJIkgRgBG9IkQRfBExIkAReBClIjwRdBNNHjgRcBKhHjQRbBGNHjARaBCtHiwRZBPpGigRYBLtGiQRYBJ9GiARYBI1GhwRYBFRGhgRYBDhGhQRYBCNGhARYBNtFgwRYBMRFggRYBJ1FgQRYBFtFgARYBEFFfwRYBOZEfgRYBMhEfQRYBIVEfARYBEREewRYBCREegRYBLZDeQRYBJRDeARYBCJDdwRYBP1CdgRYBMBCdQRYBGRCdARYBEFCcwRYBMxBcgRYBKlBcQRYBHlBcARYBBRBbwRYBPNAbgRYBKlAbQRYBGVAbARYBEVAawRYBARAagRZBK8/aQRaBFU/aARbBAc/ZwRcBJo+ZgRcBGA+ZQRcBC0+ZARdBM89YwReBHI9YgRfBE09YQRgBEA9YARhBDM9XwRiBCY9XgRjBBk9XQRkBAw9XARlBP88WwRmBPI8WgRnBOY8WQRoBNk8WARpBMw8VwRqBL88VgRrBLI8VQRsBKU8VARtBJg8UwRuBIs8UgRvBH48UQRwBHE8UARxBGQ8TwRyBFg8TgRzBEs8TQR0BD48TAR1BDE8SwR2BCQ8SgR3BBc8SQR4BAo8SAR5BP07RwR6BPA7RgR7BOM7RQR8BNc7RAR9BMo7QwR+BL07QgR/BLA7QQSABKM7QASBBJY7PwSCBIk7PgSDBHw7PQSEBG87PASFBGI7OwSGBFY7OgSHBEk7OQSIBDw7OASJBC47NwSKBCA7NgSLBBI7NQSMBAQ7NASNBPY6MwSOBOc6MgSPBNk6MQSQBMs6MASRBL06LwSSBK86LgSTBKE6LQSUBJM6LASVBIU6LASWBH86KwSXBHE6KgSYBGM6KQSZBFU6KQSaBE46KASbBEA6JwScBDI6JgSdBCQ6JQSeBBY6JASfBAg6JASgBAE6IwShBPM5IgSiBOU5IQSjBNc5IASkBMk5IASlBMI5HwSmBLU5HgSnBKY5HQSoBJg5HQSpBJI5HASqBIQ5GwSrBHY5GgSsBGg5GQStBFo5GASuBEw5FwSvBD45FgSwBDA5FgSxBCk5FQSyBBs5FASzBA05FAS0BAY5EwS1BPg4EgS2BOo4EgS3BOM4EQS4BNM4EQS5BMs4EAS6BLs4DwS7BLA4DgS8BKo4DQS9BKo4DAS+BKo4CwS/BKo4CgTABKo4CQTBBKo4CATCBKo4BwTDBKo4BgTEBKo4BQTFBKo4BATGBKo4AwTHBKo4AgTIBKo4AQTJBKo4AATKBKo4/wPLBKo4/gPMBKo4/QPNBKo4/APOBKo4+wPPBKo4+gPQBKo4+QPRBKo4+APSBKo49wPTBKo49gPUBKo49QPVBKo49APWBKo48wPXBKo48gPYBKo48QPZBKo48APaBKo47wPaBKo47gPaBKo47QPaBKo47APaBKo46wPaBKo46gPaBKo46QPaBKo46APaBKo45wPaBKo45gPaBKo45QPaBKo45APaBKo44wPaBKo44gPaBKo44QPaBKo44APaBKo43wPaBKo43gPZBKo43QPYBKo43APXBFE52wPWBFE52gPVBFE52QPUBPc52APTBPc51wPSBJ461gPRBJ461QPQBEU71APPBEU70wPOBEU70gPNBOs70QPMBOs70APLBJI8zwPKBJI8zgPJBDk9zQPIBDk9zAPHBDk9ywPGBN89ygPFBN89yQPEBIY+yAPDBIY+xwPCBC0/xgPBBC0/xgPABC0/xQO/BNM/xAO+BNM/wwO9BNM/wgO8BHpAwQO7BHpAwQO6BHpAwQO5BHpAwQO4BHpAwQO3BHpAwQO2BHpAwQO1BHpAwQO0BHpAwQOzBHpAwQOyBHpAwQOxBHpAwAOwBHpAwAOvBHpAvwOuBHpAvgOtBHpAvQOsBHpAvAOrBHpAuwOqBHpAugOpBHpAuQOoBHpAuAOnBHpAtwOnBHpAtgOmBHpAtQOmBHpAtAOmBHpAswOlBHpAsgOkBHpAsQOjBHpAsAOiBHpArwOhBHpArgOgBHpArQOfBHpArAOeBHpAqwOdBHpAqgOcBHpAqQObBHpAqAOaBHpApwOZBHpApgOYBHpApgOXBHpApgOWBHpApQOVBHpApQOUBHpApAOTBHpApAOSBHpAowORBHpAogOQBHpAoQOPBHpAoAOOBHpAnwONBHpAngOMBHpAnQOLBHpAnAOKBHpAmwOJBHpAmgOIBHpAmQOHBHpAmAOGBHpAlwOFBHpAlgOEBHpAlQODBHpAlAOCBHpAkwOBBHpAkgOABHpAkQN/BHpAkAN+BHpAjwN9BHpAjgN8BHpAjQN7BHpAjAN6BHpAiwN5BHpAigN4BHpAiQN3BHpAiAN2BHpAhwN1BHpAhgN0BHpAhQNzBHpAhANyBHpAhANxBHpAhANwBHpAgwNvBHpAgwNuBHpAgwNtBHpAggNsBHpAggNrBHpAggNqBHpAgQNpBHpAgQNoBHpAgANnBHpAfwNmBHpAfgNlBHpAfQNkBHpAfANjBHpAewNjBHpAegNiBHpAeQNiBHpAeANhBHpAdwNhBHpAdgNhBHpAdQNgBHpAdANgBHpAcwNgBHpAcgNgBHpAcQNgBHpAcANfBHpAbwNeBHpAbgNdBNM/bQNcBNM/bANbBC0/awNaBC0/agNZBIY+aQNYBIY+aANXBIY+ZwNWBN89ZgNVBN89ZQNUBDk9ZANTBDk9YwNSBJI8YgNRBJI8YQNQBJI8YANPBOs7YANOBOs7XwNNBOs7XgNMBEU7XQNLBEU7XANKBJ46WwNJBJ46WgNIBPc5WQNHBPc5WANGBPc5VwNFBFE5VwNEBFE5VgNDBKo4VQNCBKo4VANBBKo4UwNABKo4UwM/BKo4UgM+BKo4UQM9BKo4UAM8BKo4TwM7BKo4TgM6BKo4TQM5BKo4TAM4BKo4SwM3BKo4SwM2BKo4SwM1BKo4SwM0BKo4SwMzBKo4SwMyBKo4SwMxBKo4SwMwBKo4SwMvBKo4SwMuBKo4SwMtBKo4SgMsBKo4SgMrBKo4SQMqBKo4SAMpBKo4RwMoBKo4RgMnBKo4RQMmBKo4RQMlBKo4RQMkBKo4RQMjBKo4RQMiBKo4RQMhBKo4RQMgBKo4RQMfBKo4RQMeBKo4RQMdBKo4RQMcBKo4RQMbBKo4RQMaBKo4RQMZBKo4RQMYBKo4RQMXBKo4RQMWBKo4RQMVBKo4RQMUBKo4RQMTBKo4RQMSBKo4RQMRBKo4RQMQBKo4RQMPBKo4RQMOBKo4RQMNBKo4RQMMBKo4RgMLBKo4RwMKBKo4SAMJBKo4SQMIBKo4SgMHBKo4SwMGBKo4TAMFBKo4TQMEBKo4TgMDBKo4TwMCBKo4UAMBBKo4UQMABKo4UgP/A6o4UwP+A6o4VAP9A6o4VQP8A6o4VgP7A6o4VwP6A6o4WAP5A6o4WQP4A6o4WgP3A6o4WwP3A6o4XAP2A6o4XQP1A6o4XgP0A6o4XwPzA6o4YAPyA6o4YQPxA6o4YgPwA6o4YwPvA6o4ZAPuA6o4ZQPtA6o4ZgPsA6o4ZwPrA6o4aAPrA6o4aQPqA6o4agPpA6o4awPoA6o4bAPnA6o4bQPmA6o4bgPlA6o4bwPkA6o4cAPjA6o4cQPiA6o4cgPhA6o4cwPgA744dAPgA9c4dQPfAxA5dgPeA1k5dwPdA6M5eAPcA+k5eQPcAws6egPbA0s6ewPaA4s6fAPZA8w6fQPYAww7fgPXA0w7fwPWA407gAPVA807gQPUAw08ggPTA008gwPTA288hAPSA7A8hQPRA/A8hgPQAzA9hwPPA3A9iAPOA7E9iQPNA/E9igPMAzE+iwPLA3E+jAPKA7I+jQPKA9Q+jgPJAxQ/jwPIA1Q/kAPHA5Q/kQPGA9U/kgPFAxVAkwPEA1VAlAPDA5VAlQPCA9ZAlgPBAxZBlwPAA1ZBmAPAA3hBmQO/A7lBmgO+A/lBmwO9AzlCnAO8A3lCnQO7A7lCngO6A/pCnwO5AzpDoAO4A3pDoQO4A5xDogO3A91DowO2Ax1EpAO1A11EpQO0A51EpgOzA91EpwOyAx5FqAOxA15FqQOwA55FqgOwA8FFqwOvAwFGrAOuA0FGrQOtA4FGrgOsA8FGrwOrAwFHsAOqAzxHsQOpA3NHsgOpA4xHswOoA7pHtAOnA+BHtQOmAwBItgOlAxxItwOkAy9IuAOjAz5IuQOiA0dIugOhA0lIuwOgA0pIvAOgA0pIvQOfA0pIvgOeA0pIvwOdA0pIwAOcA0pIwQObA0pIwgOaA0pIwwOZA0pIxAOZA0pIxQOYA0pIxgOXA0pIxwOWA0tIyAOVA01IyQOUA1lIygOTA2lIywOSA35IzAORA5xIzQORA61IzgOQA9VIzwOPAwFJ0AOOAzRJ0QONA25J0gOMA61J0wOLA/BJ1AOKAzRK1QOJA3dK1gOIA7tK1wOHA/9K2AOGA0JL2QOFA4ZL2gOEA8lL2wODAw1M2wOCAyxM3AOBA3BM3AOAA49M3QN/A9JM3gN+AxZN3wN9A1lN4AN8A51N4QN7A+FN4gN6AyRO4wN5A2hO5AN4A6xO5QN3A+9O5gN2AzNP5wN1A3ZP6AN0A7pP6QNzA/5P6gNyA0FQ6wNxA4VQ7ANwA8hQ7QNwA+1Q7gNvAzFR7wNvA1VR8ANvA3pR8QNvA59R8gNvA8NR8wNvA+hR9ANuAyxS9QNtA29S9gNsA7NS9wNrA/ZS+ANqAzpT+QNpA35T+gNoA8FT+wNoA+ZT/ANnAypU/QNmA21U/gNlA7FU/wNkA/RUAARjAzhVAQRiA3xVAgRhA79VAwRgAwNWBARgAyhWBQRfA2tWBgReA69WBwRdA/JWCARcAzZXCQRbA3pXCgRaA71XCwRZAwFYDARYA0RYDQRYA2lYDgRXA61YDwRWA/BYEARVAzRZEQRUA3hZEgRTA7dZEwRSA/BZFARRA/ZZFQRRA/ZZFgRQA/ZZFwRPA/ZZGAROA/ZZGQRNA/ZZGgRMA/ZZGwRMA/ZZHARLA/ZZHQRKA/ZZHgRJA/pZHwRIAwNaIARHAw1aIQRGAxZaIgRFAx9aIwREAyhaJARDAzJaJQRCAzhaJgRBAzhaJwRAAzhaKAQ/AzhaKQQ+AzhaKgQ9AzhaKwQ9AzhaLAQ9AzhaLQQ9AzhaLgQ9AzhaLwQ9AzhaMAQ9AzhaMQQ9AzhaMgQ9AzhaMwQ9AzhaNAQ9AzhaNQQ9AzhaNgQ9AzhaNwQ9AzhaOAQ9AzhaOQQ9AzhaOgQ9AzhaOwQ9AzhaPAQ9AzhaPQQ9AzhaPgQ9AzhaPwQ9AzhaQAQ9AzhaQQQ9AzhaQgQ9AzhaQwQ9AzhaRAQ9AzhaRQQ9AzhaRgQ9AzhaRwQ9AzhaSAQ9AzhaSQQ9AzhaSgQ9AzhaSwQ9AzhaTAQ+AzhaTQQ/AzhaTgRAAzhaTwRBAzhaUARCAzhaUQRDAzhaUgREAzhaUwRFAzhaVARGAzhaVQRHAzhaVgRIAzhaVwRJAzhaWARKAzhaWQRLAzhaWgRMAzhaWwRNAzhaXAROAzhaXQRPAzhaXgRQAzhaXwRRAzhaYARSAzhaYQRTAzhaYgRUAzhaYwRVAzhaZARWAzhaZQRXAzhaZgRYAzhaZwRZAzhaaARaAzhaaQRbAzhaagRcAzhaawRdAzhabAReAzhabARfAzhabQRgAzhabQRhAzhabgRiAzhabgRjAzhabgRkAzhabgRlAzhabgRmAzhabgRnAzhabgRoAzhabgRpAzhabwRqAzhacARrAzhacARsAzhacQRtAzhacgRuAzhacwRvAzhadARwAzhadQRxAzhadgRyAzhadwRzAzhaeAR0AzhaeQR1AzhaegR2AzhaewR3AzhafAR4AzhafQR5AzhafgR6AzhafwR7AzhagAR8AzhagQR9AzhaggR+AzhagwR/AzhahASAAzhahASBAzhahQSCAzhahgSDAzhahwSEAzhaiASFAzhaiQSGAzhaigSHAzhaiwSIAzhajASJAzhajQSKAzhajQSLAzhajgSMAzhajwSNAzhakASOAzhakQSPAzhakQSQAzhakQSRAzhakQSSAzhakQSTAzhakQSUA0RakQSVA0RakQSWA0RakQSXA0RakQSYA0RakQSZA0Ra"},{title:"林荫下的湖湾",start:"10",end:"11",count:435,length:53.84,climb:0,descent:-0,step:0,low:0,top:0,data:"ygZHAwABywZIAwABzAZJAwABzQZKAwABzgZLAwABzwZMAwAB0AZNAwAB0QZOAwAB0gZPAwAB0wZQAwAB1AZRAwAB1QZSAwAB1gZTAwAB1wZUAwAB2AZVAwAB2QZWAwAB2gZXAwAB2wZYAwAB3AZZAwAB3QZaAwAB3gZbAwAB3wZcAwAB4AZdAwAB4QZeAwAB4gZfAwAB4wZgAwAB5AZhAwAB5QZiAwAB5gZjAwAB5wZkAwAB6AZlAwAB6QZmAwAB6gZnAwAB6wZoAwAB7AZpAwAB7QZqAwAB7gZrAwAB7wZsAwAB8AZsAwAB8QZsAwAB8gZsAwAB8wZsAwAB9AZsAwAB9QZsAwAB9gZsAwAB9wZsAwAB+AZsAwAB+QZsAwAB+gZsAwAB+wZsAwAB/AZsAwAB/QZsAwAB/gZsAwAB/wZsAwABAAdsAwABAQdsAwABAgdsAwABAwdsAwABBAdsAwABBQdsAwABBgdsAwABBwdsAwABCAdsAwABCQdsAwABCgdsAwABCwdsAwABDAdsAwABDQdsAwABDgdsAwABDwdsAwABEAdsAwABEQdsAwABEgdsAwABEwdsAwABFAdsAwABFQdsAwABFgdsAwABFwdsAwABGAdsAwABGQdsAwABGgdsAwABGwdsAwABHAdsAwABHQdsAwABHgdsAwABHwdsAwABIAdsAwABIQdsAwABIgdsAwABIwdsAwABJAdsAwABJQdsAwABJgdsAwABJwdsAwABKAdsAwABKQdsAwABKgdsAwABKwdsAwABLAdsAwABLQdsAwABLgdsAwABLwdsAwABMAdtAwABMQduAwABMgdvAwABMwdwAwABNAdxAwABNQdyAwABNgdzAwABNwd0AwABOAd1AwABOQd2AwABOgd3AwABOwd4AwABPAd5AwABPQd6AwABPgd7AwABPwd8AwABQAd9AwABQQd+AwABQgd/AwABQweAAwABRAeBAwABRQeCAwABRgeDAwABRweEAwABSAeFAwABSQeGAwABSgeHAwABSweIAwABTAeJAwABTQeKAwABTgeLAwABTweMAwABUAeNAwABUQeOAwABUgePAwABUweQAwABVAeRAwABVQeSAwABVgeTAwABVweUAwABWAeVAwABWQeWAwABWgeXAwABWweYAwABXAeZAwABXQeaAwABXgebAwABXwecAwABYAedAwABYQeeAwABYgefAwABYwegAwABZAehAwABZQeiAwABZgejAwABZwekAwABaAelAwABaQemAwABagenAwABaweoAwABbAepAwABbQeqAwABbgerAwABbwesAwABcAetAwABcQeuAwABcgevAwABcwewAwABdAexAwABdQeyAwABdgezAwABdwe0AwABeAe1AwABeQe2AwABege3AwABewe4AwABfAe5AwABfQe6AwABfge7AwABfwe8AwABgAe9AwABgQe+AwABgge/AwABgwfAAwABhAfBAwABhQfCAwABhgfDAwABhwfEAwABiAfFAwABiQfGAwABigfHAwABiwfIAwABjAfJAwABjQfKAwABjgfLAwABjwfMAwABkAfNAwABkQfOAwABkgfPAwABkwfQAwABlAfRAwABlQfSAwABlgfTAwABlwfUAwABmAfVAwABmQfWAwABmgfXAwABmwfYAwABnAfZAwABnQfaAwABngfbAwABnwfcAwABoAfdAwABoQfeAwABogffAwABowfgAwABpAfhAwABpQfiAwABpgfjAwABpwfkAwABqAflAwABqQfmAwABqgfnAwABqwfoAwABrAfpAwABrQfqAwABrgfrAwABrwfsAwABsAftAwABsQfuAwABsgfvAwABswfwAwABtAfxAwABtQfyAwABtgfzAwABtwf0AwABuAf1AwABuQf2AwABugf3AwABuwf4AwABvAf5AwABvQf6AwABvgf7AwABvwf8AwABwAf9AwABwQf+AwABwgf/AwABwwcABAABxAcBBAABxQcCBAABxgcDBAABxwcEBAAByAcFBAAByQcGBAABygcHBAABywcIBAABzAcJBAABzQcKBAABzgcLBAABzwcMBAAB0AcNBAAB0QcOBAAB0gcPBAAB0wcQBAAB1AcRBAAB1QcSBAAB1gcTBAAB1gcUBAAB1gcVBAAB1wcWBAAB1wcXBAAB1wcYBAAB1wcZBAAB1wcaBAAB1wcbBAAB1wccBAAB1wcdBAAB1wceBAAB1wcfBAAB1wcgBAAB1wchBAAB1wciBAAB1wcjBAAB1wckBAAB1wclBAAB1wcmBAAB1wcnBAAB1wcoBAAB1wcpBAAB1wcqBAAB1wcrBAAB1wcsBAAB1wctBAAB1wcuBAAB1wcvBAAB1wcwBAAB1wcxBAAB1wcyBAAB1wczBAAB1wc0BAAB1wc1BAAB1wc2BAAB1wc3BAAB1wc4BAAB2Ac5BAAB2Qc6BAAB2gc7BAAB2wc8BAAB3Ac9BAAB3Qc+BAAB3gc/BAAB3wdABAAB4AdBBAAB4AdCBAAB4QdDBAAB4gdEBAAB4gdFBAAB4wdGBAAB4wdHBAAB4wdIBAAB5AdJBAAB5AdKBAAB5AdLBAAB5AdMBAAB5AdNBAAB5AdOBAAB5AdPBAAB5QdQBAAB5gdRBAAB5wdSBAAB6AdTBAAB6QdUBAAB6gdVBAAB6wdWBAAB7AdXBAAB7QdYBAAB7gdZBAAB7wdaBAAB8AdbBAAB8AdcBAAB8QddBAAB8gdeBAAB8gdfBAAB8wdgBAAB9AdhBAAB9AdiBAAB9QdjBAAB9QdkBAAB9gdlBAAB9wdmBAAB9wdnBAAB9wdoBAAB9wdpBAAB9wdqBAAB9wdrBAAB9wdsBAAB9wdtBAAB+AduBAAB+AdvBAAB+AdwBAAB+AdxBAAB+QdyBAAB+QdzBAAB+Qd0BAAB+gd1BAAB+gd2BAAB+gd3BAAB+wd4BAAB+wd5BAAB/Ad6BAAB/Ad7BAAB/Ad8BAAB/Ad9BAAB/Ad+BAAB/Ad/BAAB/AeABAAB/AeBBAAB/AeCBAAB/AeDBAAB/AeEBAAB/AeFBAAB/AeGBAAB/AeHBAAB/AeIBAAB/AeJBAAB/AeKBAAB/AeLBAAB/AeMBAAB/AeNBAAB/AeOBAAB/AePBAAB/AeQBAAB/AeRBAAB/AeSBAAB/AeTBAAB/AeUBAAB/AeVBAAB/AeWBAAB/AeXBAAB/AeYBAAB/AeZBAAB/AeaBAAB/AebBAAB/AecBAAB/AedBAAB/AeeBAAB/AefBAAB/AegBAAB/AehBAAB/AeiBAAB/AejBAAB/AekBAAB/AelBAAB/AemBAAB/AenBAAB/AeoBAAB/AepBAAB/AeqBAAB/AerBAAB/AesBAAB/AetBAAB/AeuBAAB/AevBAAB/QewBAAB/gexBAAB/weyBAABAAizBAABAQi0BAABAgi1BAABAwi2BAABBAi3BAABBQi4BAABBgi5BAAB"}];var _A=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Bo=2560,rc=2140,ac=.2181;async function Cu(){let i=await Qn("foot","nav"),t=new Uint16Array(i.buffer,i.byteOffset,Bo*rc),e=new Uint32Array(i.buffer,i.byteOffset+2*Bo*rc),n=new Uint32Array((Bo*rc>>>6)+1);for(let o=0,l=0;o<n.length;o++){for(;l<e.length&&e[l]<o*64;)l+=2;n[o]=l}function s(o,l,c=ac){let h=t[o],u=h?(h-256)*.001:1/0,d=Math.abs(u-l),p=o>>>6,m=n[p],w=n[p+1];for(;m<w;){let g=(m+w>>>2)*2;e[g]<o?m=g+2:w=g}for(let g=m;e[g]===o;g+=2){let f=(e[g+1]-256)*.001,b=Math.abs(f-l);b<d&&(u=f,d=b)}return d<=c?u:null}function r(o,l,c,h){return o<0||o>=256||l<0||l>=214?null:s(Math.floor(o*10)+Bo*Math.floor(l*10),c,h)}function a(o,l,c,h,u){let d=r(c,h,u);if(d==null)return null;if(Math.floor(o*10)!==Math.floor(c*10)&&Math.floor(l*10)!==Math.floor(h*10)){let p=r(o,h,u),m=r(c,l,u);if(p==null||m==null||Math.abs(p-d)>ac||Math.abs(m-d)>ac)return null}return d}return{at:s,floorAt:r,permit:a,bytes:i.byteLength+n.byteLength}}function Pu(i,t=!1){let e=Ao[i],n=atob(e.data),s=new Uint8Array(n.length);for(let h=0;h<n.length;h++)s[h]=n.charCodeAt(h);let r=new Uint16Array(s.buffer),a=[];for(let h=0;h<r.length;h+=3)a.push([(r[h]+.5)*.1,(r[h+1]+.5)*.1,(r[h+2]-256)*.001]);t&&a.reverse();let o=[0];for(let h=1;h<a.length;h++)o.push(o[h-1]+_A(a[h-1],a[h]));let l=o.at(-1);function c(h){if(h<=0)return a[0];if(h>=l)return a.at(-1);let u=0,d=o.length-1;for(;u+1<d;){let g=u+d>>1;o[g]<h?u=g:d=g}let p=a[u],m=a[d],w=(h-o[u])/(o[d]-o[u]);return[p[0]+(m[0]-p[0])*w,p[1]+(m[1]-p[1])*w,p[2]+(m[2]-p[2])*w]}return{points:a,lengths:o,total:l,sample:c,route:e,rev:t,index:i,from:t?e.end:e.start,to:t?e.start:e.end}}var Iu={type:"change"},lc={type:"start"},Du={type:"end"},_o=new Bi,Nu=new Oe,wA=Math.cos(70*hs.DEG2RAD),xe=new F,We=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oc=1e-6,wo=class extends tr{constructor(t,e=null){super(t,e),this.state=se.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:ti.ROTATE,TWO:ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ze,this._lastTargetPosition=new F,this._quat=new ze().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new is,this._sphericalDelta=new is,this._scale=1,this._panOffset=new F,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new F,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vA.bind(this),this._onPointerDown=xA.bind(this),this._onPointerUp=yA.bind(this),this._onContextMenu=CA.bind(this),this._onMouseWheel=SA.bind(this),this._onKeyDown=EA.bind(this),this._onTouchStart=TA.bind(this),this._onTouchMove=RA.bind(this),this._onMouseDown=bA.bind(this),this._onMouseMove=MA.bind(this),this._interceptControlDown=PA.bind(this),this._interceptControlUp=IA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Iu),this.update(),this.state=se.NONE}update(t=null){let e=this.object.position;xe.copy(e).sub(this.target),xe.applyQuaternion(this._quat),this._spherical.setFromVector3(xe),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xe.setFromSpherical(this._spherical),xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=xe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_o.origin.copy(this.object.position),_o.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_o.direction))<wA?this.object.lookAt(this.target):(Nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),_o.intersectPlane(Nu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oc||this._lastTargetPosition.distanceToSquared(this.target)>oc?(this.dispatchEvent(Iu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xe.setFromMatrixColumn(e,0),xe.multiplyScalar(-t),this._panOffset.add(xe)}_panUp(t,e){this.screenSpacePanning===!0?xe.setFromMatrixColumn(e,1):(xe.setFromMatrixColumn(e,0),xe.crossVectors(this.object.up,xe)),xe.multiplyScalar(t),this._panOffset.add(xe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xe.copy(s).sub(this.target);let r=xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function xA(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function vA(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function yA(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Du),this.state=se.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bA(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $n.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=se.DOLLY;break;case $n.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=se.ROTATE}break;case $n.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(lc)}function MA(i){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function SA(i){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(i.preventDefault(),this.dispatchEvent(lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Du))}function EA(i){this.enabled!==!1&&this._handleKeyDown(i)}function TA(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ti.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=se.TOUCH_ROTATE;break;case ti.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=se.TOUCH_DOLLY_PAN;break;case ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(lc)}function RA(i){switch(this._trackPointer(i),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=se.NONE}}function CA(i){this.enabled!==!1&&i.preventDefault()}function PA(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function IA(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pi=F,mn=hs.clamp,NA=([i,t,e])=>new Pi(i,e,-t),DA=new Set(["KeyA","KeyD","KeyS","KeyW","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Lu(i,t,e){let{camera:n,state:s,canvas:r,container:a}=i,o=new Set,l=new wo(n,r);l.enableDamping=!0,l.dampingFactor=.11,l.autoRotateSpeed=.67,l.minPolarAngle=.025,l.maxPolarAngle=1.42,l.screenSpacePanning=!1,l.rotateSpeed=.55,l.zoomSpeed=.8,l.maxDistance=628,l.minDistance=52,l.enabled=!1;let c=()=>new Pi(135,6,-105),h=1.65,u=!1,d=!1,p=0,m=null,w=null,g=[0,0],f=!0,b=!1,M=1,v=null,C=$t(".joystick",a),R=$t(".joystick i",a),P=new AbortController,U=(K,mt,S,It={})=>K.addEventListener(mt,S,{...It,signal:P.signal});function B(){u=s.mode==="walk",d=s.mode==="fly",l.enabled=s.mode==="orbit",a.dataset.view=s.mode,o.clear(),pt(),l.enabled&&(l.target.copy(s.focus),l.update()),u&&(p=t.floorAt(n.position.x,-n.position.z,n.position.y-h)??n.position.y-h),e.change()}function _(){m&&(m=null,e.change())}function E(K,mt=null){m=null,l.autoRotate=!1,i.aim(K,mt),B()}function D(){E("all")}function k(){s.mode!=="orbit"&&D(),l.autoRotate=!l.autoRotate,e.change()}function Q(K){if(K==="orbit"){D();return}if(K==="fly"){if(d)return;_(),l.autoRotate=!1;let mt=n.position;if(s.mode!=="orbit"){let S=n.getWorldDirection(new Pi);S.y=0,S.normalize();let It=mt.clone();mt.addScaledVector(S,-34),mt.y=Math.max(48,mt.y+23),n.lookAt(It)}s.mode="fly",i.resetView(),B(),i.world.refresh(!0)}else if(K==="walk"){if(u){_();return}let mt=an.stops[s.id]?s.id:"01";E(mt)}}function T(K,mt){let S=n.position,It=!1,vt=Math.max(1,Math.ceil(Math.hypot(K,mt)/.042));K/=vt,mt/=vt;for(let wt=0;wt<vt;wt++){let dt=!1;for(let[Vt,ft]of[[K,mt],[K,0],[0,mt]]){if(!Vt&&!ft)continue;let Ft=t.permit(S.x,-S.z,S.x+Vt,-S.z-ft,p);if(Ft!=null){S.x+=Vt,S.z+=ft,p=Ft,dt=It=!0;break}}if(!dt)break}return It}function I(K,mt=!1,S=0){let It=Pu(K,mt);s.mode="walk",s.id=It.from,l.autoRotate=!1,i.resetView(),m={...It,pos:It.total*S,paused:!1};let[vt,wt,dt]=It.sample(m.pos);p=dt,n.position.set(vt,dt+h,-wt),B(),Lt(0,!0),i.world.refresh(!0)}function W(K){m&&(m.pos=mn(K,0,1)*m.total,Lt(0,!0),i.world.refresh(!0),i.invalidate("guide"))}let N=n.up.clone(),X=new ze,J=new Pi,ot=new Pi,Rt=new Yt;function Lt(K,mt=!1){if(!m||m.paused&&!mt)return!1;let S=n.position,{sample:It,total:vt,index:wt}=m,dt=(wt===1?1.43:wt===0?1.95:2.46)*M;m.pos=Math.min(m.pos+K*dt,vt);let Vt=m.pos,[ft,Ft,me]=It(Vt),he=wt===1?1.19:2.36,y=It(Vt-he*.29),A=It(Vt+he*.76),V=t.floorAt(ft,Ft,me);if(V==null)return m.paused=!0,e.change(),As("此处踏面中断，导览已暂停"),!1;p=V,S.x=ft,S.z=-Ft,S.y=mt?p+h:hs.lerp(S.y,h+(It(Vt-.14)[2]+It(Vt+.14)[2]+2*me)*.25,1-Math.exp(-K*16));let Y=Math.max(.095,Math.hypot(A[0]-y[0],A[1]-y[1]));if(J.set((A[0]-y[0])/Y,mn((A[2]-y[2])/Y*.67-.026,-.49,.39),-(A[1]-y[1])/Y),X.setFromRotationMatrix(Rt.lookAt(ot,J.normalize(),N)),n.quaternion.slerp(X,mt?1:1-Math.exp(-K*6.8)),e.progress(Vt/vt),Vt>=vt&&!mt){let tt=m.to,q=wt===0&&!m.rev;if(m=null,q)return I(1),!0;if(an.stops[tt]){s.id=tt;let yt=NA(an.stops[tt].d);n.lookAt(S.clone().add(yt))}e.change(),As("已走完这段路线")}return!0}function Zt(){m&&(m.paused=!m.paused,e.change())}let zt=new Pi,Z=new Pi;function $(K){if(!f)return!1;let mt=n.position;if(m)return Lt(K);if(l.enabled)return l.update(K)||mt.y<42.49?(l.target.x=mn(l.target.x,33,237),l.target.z=mn(l.target.z,-188,-15),l.target.y=6,mt.y<42.5&&(mt.y=42.5,n.lookAt(l.target)),!0):!1;if(!u&&!d)return!1;let S=+o.has("KeyW")-o.has("KeyS")-g[1],It=+o.has("KeyD")-o.has("KeyA")+g[0],vt=+o.has("ArrowLeft")-o.has("ArrowRight"),wt=+o.has("KeyE")-o.has("KeyQ"),dt=+o.has("ArrowUp")-o.has("ArrowDown"),Vt=!1;if((vt||dt)&&(n.rotation.y+=vt*K*1.55,n.rotation.x=mn(n.rotation.x+K*dt*.96,-1.49,1.46),Vt=!0),S||It||d&&wt){n.getWorldDirection(zt),zt.y=0,zt.normalize();let ft=o.has("ShiftLeft")||o.has("ShiftRight");Z.crossVectors(zt,N).multiplyScalar(It).addScaledVector(zt,S),d&&(Z.y=wt),Z.clampLength(0,1).multiplyScalar(K*(d?ft?60:22:ft?4.6:2.55)),u?T(Z.x,Z.z)&&(Vt=!0):(mt.add(Z),mt.x=mn(mt.x,-112,394),mt.z=mn(mt.z,-320,119),mt.y=mn(mt.y,42.5,345),Vt=!0)}return u&&Math.abs(p+h-mt.y)>2e-4&&(mt.y+=(p+h-mt.y)*(1-Math.exp(-K*16)),Vt=!0),Vt}function pt(){g=[0,0],R.style.transform=""}function Et(){o.clear(),pt(),w=null}function _t(K){if(!C.hasPointerCapture(K.pointerId))return;let mt=C.getBoundingClientRect(),S=(K.clientX-mt.x)/mt.width*2-1,It=(K.clientY-mt.y)/mt.height*2-1,vt=Math.max(Math.hypot(S,It),1);g=[S/vt,It/vt],R.style.transform=`translate(${g[0]*78}%,${g[1]*78}%)`}return U(C,"pointerdown",K=>{_(),C.setPointerCapture(K.pointerId),_t(K)}),U(C,"pointermove",_t),U(C,"lostpointercapture",pt),U(r,"pointerdown",K=>{!f||l.enabled||K.button!==0||!a.classList.contains("clean")&&e.dismiss()||(_(),r.setPointerCapture(K.pointerId),w=[K.pointerId,K.clientX,K.clientY])}),U(r,"pointermove",K=>{if(!f||!w||w[0]!==K.pointerId||l.enabled)return;let mt=K.pointerType==="touch"?.0052:.0033;n.rotation.y-=(K.clientX-w[1])*mt,n.rotation.x=mn(n.rotation.x-(K.clientY-w[2])*mt,-1.49,1.46),w[1]=K.clientX,w[2]=K.clientY,i.invalidate("turn")}),U(r,"lostpointercapture",()=>w=null),U(r,"wheel",K=>{!f||l.enabled||(K.preventDefault(),d&&(n.position.y=mn(n.position.y+K.deltaY*.105,42.5,345),i.invalidate("alt")),s.mode==="photo"&&(s.focal=mn(s.focal*Math.exp(-.0015*K.deltaY),12,94),i.resize()))},{passive:!1}),U(window,"keydown",K=>{if(!(!f||K.ctrlKey||K.metaKey||K.altKey||/INPUT|SELECT|TEXTAREA/.test(K.target.tagName))){if(K.code==="Escape"){e.dismiss()||(m?_():e.exit());return}if(K.code==="Space"&&m&&K.target.tagName!=="BUTTON"){K.preventDefault(),Zt();return}DA.has(K.code)&&(l.enabled&&!["KeyW","KeyS","KeyA","KeyD"].includes(K.code)||((s.mode==="photo"||l.enabled)&&Q("walk"),K.preventDefault(),_(),o.add(K.code)))}}),U(window,"keyup",K=>o.delete(K.code)),U(window,"blur",Et),U(document,"visibilitychange",Et),{sync:B,move:$,motion:T,launch:I,pause:Zt,seek:W,jump:E,spin:k,mode:Q,overview:D,cancelGuide:_,reset:Et,speed(K){M=K},get guide(){return m},get foot(){return p},get spinOn(){return l.autoRotate},get working(){return!!(w||m&&!m.paused||o.size||g.some(K=>K))},enabled(K){f=K,l.enabled=K&&s.mode==="orbit",K||Et()},destroy(){P.abort(),l.dispose()}}}var xo={paths:["M31.376,76.272 33.027,75.586 34.743,75.086 360.145,-0.596 361.971,-0.912 363.820,-1.018 371.533,-1.018 373.020,-0.949 374.494,-0.745 375.944,-0.406 377.357,0.064 378.720,0.661 389.811,6.142 391.147,6.883 392.407,7.745 393.580,8.723 394.657,9.806 425.060,43.432 426.070,44.665 426.954,45.992 427.703,47.398 428.310,48.872 428.770,50.398 429.079,51.961 429.232,53.548 429.231,53.872 559.830,167.111 561.004,168.236 562.058,169.473 562.984,170.809 563.771,172.231 564.412,173.725 564.901,175.275 565.231,176.867 565.401,178.484 580.184,449.457 580.193,451.039 580.048,452.615 579.750,454.169 579.302,455.687 578.708,457.154 577.974,458.556 577.107,459.880 576.115,461.113 575.008,462.244 573.795,463.261 572.490,464.155 571.103,464.918 569.649,465.542 568.141,466.022 566.593,466.352 565.020,466.530 401.401,476.983 400.367,477.016 389.060,477.016 387.489,476.940 385.933,476.712 384.407,476.335 368.130,471.461 366.640,470.935 365.209,470.266 363.849,469.461 362.574,468.528 352.194,460.123 351.252,459.298 13.077,139.259 12.017,138.157 11.065,136.959 10.231,135.678 9.520,134.323 4.970,124.547 4.313,122.908 3.838,121.207 3.550,119.465 3.454,117.701 3.454,106.601 3.535,104.980 3.778,103.375 4.180,101.803 4.737,100.279 5.443,98.818 6.292,97.435 13.125,87.458 14.152,86.115 15.313,84.886 16.595,83.784 17.985,82.822 19.468,82.010 31.376,76.272Z","M33.643,80.977 34.762,80.512 35.926,80.173 361.328,4.491 362.566,4.276 363.820,4.205 371.533,4.205 372.541,4.251 373.541,4.389 374.524,4.619 375.482,4.938 376.406,5.343 387.497,10.824 388.403,11.326 389.257,11.911 390.053,12.574 390.783,13.308 421.187,46.934 421.871,47.771 422.471,48.670 422.979,49.624 423.391,50.623 423.703,51.658 423.911,52.718 424.015,53.794 424.013,54.874 423.905,55.950 423.868,56.133 556.409,171.056 557.205,171.819 557.920,172.658 558.548,173.564 559.082,174.528 559.516,175.541 559.847,176.593 560.072,177.672 560.187,178.768 574.970,449.741 574.976,450.814 574.877,451.883 574.675,452.937 574.371,453.966 573.969,454.961 573.471,455.911 572.883,456.809 572.210,457.645 571.460,458.412 570.637,459.102 569.752,459.708 568.812,460.225 567.826,460.648 566.803,460.974 565.754,461.197 564.687,461.318 401.068,471.771 400.367,471.794 389.060,471.794 387.995,471.742 386.940,471.588 385.905,471.332 369.628,466.458 368.618,466.102 367.647,465.648 366.725,465.102 365.861,464.470 355.480,456.064 354.841,455.505 16.666,135.466 15.947,134.719 15.302,133.907 14.736,133.038 14.255,132.119 9.704,122.343 9.259,121.232 8.936,120.078 8.742,118.897 8.676,117.701 8.676,106.601 8.732,105.502 8.896,104.414 9.169,103.348 9.546,102.314 10.025,101.323 10.601,100.385 17.434,90.409 18.130,89.498 18.917,88.665 19.787,87.918 20.729,87.265 21.735,86.714 33.643,80.977Z","M35.765,85.381 36.387,85.123 37.033,84.935 362.436,9.252 363.123,9.133 363.820,9.093 371.533,9.093 372.093,9.119 372.649,9.196 373.195,9.324 373.727,9.501 374.240,9.726 385.331,15.207 385.834,15.486 386.309,15.811 386.751,16.179 387.157,16.587 417.560,50.213 417.941,50.678 418.274,51.178 418.556,51.707 418.785,52.262 418.958,52.837 419.074,53.426 419.132,54.024 419.131,54.624 419.071,55.222 418.952,55.810 418.776,56.384 418.545,56.939 418.261,57.467 418.195,57.565 418.692,58.116 553.206,174.750 553.648,175.174 554.046,175.640 554.395,176.143 554.691,176.679 554.933,177.242 555.117,177.826 555.241,178.425 555.305,179.034 570.088,450.008 570.091,450.604 570.037,451.197 569.924,451.783 569.756,452.355 569.532,452.907 569.255,453.435 568.929,453.934 568.555,454.399 568.138,454.825 567.681,455.208 567.189,455.545 566.667,455.832 566.119,456.067 565.551,456.248 564.968,456.372 564.376,456.439 400.757,466.893 400.367,466.905 389.060,466.905 388.468,466.876 387.882,466.790 387.307,466.648 371.030,461.775 370.469,461.577 369.930,461.325 369.417,461.022 368.937,460.670 358.556,452.265 358.202,451.954 20.027,131.915 19.627,131.500 19.269,131.049 18.954,130.566 18.687,130.056 14.136,120.280 13.889,119.663 13.710,119.022 13.602,118.365 13.565,117.701 13.565,106.601 13.596,105.990 13.687,105.386 13.839,104.794 14.049,104.219 14.315,103.669 14.634,103.148 21.467,93.171 21.854,92.665 22.291,92.202 22.774,91.787 23.298,91.425 23.857,91.119 35.765,85.381Z","M37.742,89.485 37.901,89.420 38.065,89.372 363.468,13.689 363.643,13.659 363.820,13.649 371.533,13.649 371.675,13.656 371.817,13.675 371.956,13.708 372.091,13.753 372.222,13.810 383.313,19.291 383.441,19.362 383.562,19.445 383.674,19.538 383.778,19.642 414.181,53.269 414.278,53.387 414.363,53.514 414.435,53.649 414.493,53.790 414.537,53.937 414.567,54.086 414.581,54.239 414.581,54.391 414.566,54.543 414.536,54.693 414.491,54.839 414.432,54.980 414.360,55.115 414.274,55.242 414.177,55.360 414.069,55.468 411.919,57.405 415.495,61.374 550.222,178.192 550.335,178.300 550.436,178.419 550.525,178.547 550.600,178.683 550.661,178.826 550.708,178.975 550.740,179.128 550.756,179.283 565.539,450.256 565.540,450.407 565.526,450.559 565.498,450.708 565.455,450.853 565.398,450.994 565.327,451.128 565.244,451.255 565.149,451.373 565.043,451.482 564.927,451.579 564.801,451.665 564.668,451.738 564.529,451.798 564.384,451.844 564.236,451.876 564.085,451.893 400.466,462.346 400.367,462.349 389.060,462.349 388.909,462.342 388.760,462.320 388.614,462.284 372.337,457.411 372.194,457.360 372.056,457.296 371.926,457.219 371.804,457.130 361.423,448.724 361.333,448.645 23.158,128.607 23.056,128.501 22.965,128.386 22.885,128.263 22.817,128.133 18.266,118.358 18.203,118.200 18.158,118.037 18.130,117.870 18.121,117.701 18.121,106.601 18.129,106.446 18.152,106.292 18.191,106.141 18.244,105.995 18.312,105.855 18.393,105.722 25.226,95.745 25.324,95.616 25.436,95.499 25.559,95.393 25.692,95.301 25.834,95.223 37.742,89.485Z","M37.752,89.505 37.908,89.441 38.070,89.393 363.473,13.711 363.645,13.681 363.820,13.671 371.533,13.671 371.673,13.678 371.813,13.697 371.950,13.729 372.083,13.773 372.212,13.830 383.303,19.311 383.429,19.381 383.548,19.462 383.659,19.555 383.761,19.657 414.165,53.284 414.260,53.400 414.344,53.525 414.415,53.658 414.472,53.798 414.516,53.942 414.545,54.090 414.559,54.240 414.559,54.390 414.544,54.540 414.514,54.688 414.470,54.832 414.412,54.971 414.341,55.104 414.257,55.229 414.161,55.345 414.054,55.451 411.887,57.403 415.479,61.390 550.208,178.209 550.318,178.315 550.418,178.432 550.506,178.558 550.580,178.693 550.641,178.834 550.687,178.981 550.718,179.131 550.734,179.284 565.517,450.257 565.518,450.406 565.504,450.555 565.476,450.702 565.434,450.846 565.378,450.984 565.308,451.117 565.226,451.242 565.132,451.359 565.028,451.466 564.913,451.562 564.790,451.646 564.659,451.718 564.521,451.777 564.379,451.823 564.232,451.854 564.084,451.871 400.465,462.324 400.367,462.327 389.060,462.327 388.911,462.320 388.764,462.298 388.620,462.263 372.343,457.390 372.202,457.340 372.067,457.277 371.938,457.201 371.818,457.112 361.437,448.707 361.348,448.629 23.173,128.590 23.073,128.486 22.983,128.373 22.904,128.252 22.837,128.124 18.286,118.348 18.224,118.193 18.179,118.032 18.152,117.868 18.143,117.701 18.143,106.601 18.151,106.448 18.174,106.296 18.212,106.147 18.264,106.003 18.331,105.865 18.411,105.735 25.244,95.758 25.341,95.631 25.451,95.515 25.572,95.411 25.703,95.320 25.844,95.243 37.752,89.505Z"],nodes:[{origin:[404.4,193.822],label:[424.844,172.489],xyz:[173.98,120.71],board:[812.53,396.69]},{origin:[335.778,85.444],label:[364.667,67.667],xyz:[143.1,169.48],board:[706.39,211.78]},{origin:[250.444,91.667],label:[265.111,78.778],xyz:[104.7,166.68],board:[530.8,231.38]},{origin:[344.667,257.222],label:[324.667,246.111],xyz:[147.1,92.18],board:[635.84,526.57]},{origin:[455.778,289.444],label:[473.556,276.111],xyz:[197.1,77.68],board:[898.44,579.49]},{origin:[488.489,344.778],label:[504.933,329.889],xyz:[211.82,52.78],board:[953.78,674.36]},{origin:[342.778,171.489],label:[355.667,186.156],xyz:[146.25,130.76],board:[690.52,420.8]},{origin:[338.667,211.667],label:[321.778,202.778],xyz:[144.4,112.68],board:[630.75,450.13]},{origin:[366.889,233.444],label:[371.667,216.222],xyz:[157.1,102.88],board:[718.74,473.84]},{origin:[406.889,261.267],label:[397.111,247.267],xyz:[175.1,90.36],board:[763.61,528.61]},{origin:[466.222,204.111],label:[451.244,215.222],xyz:[201.8,116.08],board:[859.09,472.08]},{origin:[355.333,396.556],label:[375.778,387.444],xyz:[151.9,29.48],board:[725.99,775.9]}]};function cc(i="plan"){let[t,e,n,s,r]=xo.paths;return`<svg class="site-plan" viewBox="0 -4 583 484" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <defs><clipPath id="${i}clip"><path d="${s}"/></clipPath></defs>
 <path d="${t}" fill="#eae8e2" stroke="#191915" stroke-width="1.25"/>
 <path d="${e}" stroke="#c6c4be" stroke-width=".6" stroke-dasharray="3 2" fill="none"/>
 <path d="${n}" fill="#fffcf7"/>
 <image href="${Jl("plan")}" x="-6.4444" y="-10.1111" width="595.5556" height="497.7778" preserveAspectRatio="none" clip-path="url(#${i}clip)"/>
 <path d="${r}" stroke="#6a6660" stroke-width=".42" fill="none"/>
 </svg>`}var hc=(i,t)=>[((i+10.9)/.45-6.4444)*100/583,((212.476-t)/.45-10.1111+4)*100/484];var h2={1:[[1300,818,"origin",2],[248,491,"origin",0],[1422,109,"origin",1],...[161,416,673,907,1148,1383].map((i,t)=>[i,1090,"analysis",t]),[420,1310,"tower",0],...[706,940,1171,1413].map((i,t)=>[i,1670,"tower",t+1]),[574,1986,"sections",1],[1117,1986,"sections",0]],2:[[489,54,"roof",0],[419,357,"roof",1],[135,117,"roof",2],[1227,231,"market",0],[851,634,"market",1],[1191,419,"market",2],...[151,465,890,1208,1417].map((i,t)=>[i,1137,"street",t]),...[1382,1074,786,480,181].map((i,t)=>[i,1590,"shore",t]),[342,2017,"lighting",0],[950,1887,"lighting",1],[1390,1991,"lighting",2]]},Uu=(i,t)=>"paper/"+Ru[i].book+"/"+i+(t!=null?"/"+t:"");var Br=["01","02","03","04","05","06","07","08","09","10","11","12","t01","v01","p01","v04","a","b","c","bridge","west"],dc=i=>({hall:"01",landing:"01",pa:"t01",pb:"bridge",pc:"bridge"})[i]||i,ri=(i,t,e,n="")=>`<button data-op="${i}" class="${n}" title="${e}" aria-label="${e}">${Se(t)}<span>${e}</span></button>`,ai=(i,t,e,n="")=>`<button data-op="${i}" class="ib ${n}" title="${e}" aria-label="${e}">${Se(t)}</button>`,uc=(i,t)=>`<button data-${i}="${t}" class="dropRow"><small>${+t?t:{bridge:"↗",west:"W"}[t]||t.toUpperCase()}</small><span>${bn(t)}</span>${Se("right")}</button>`,_s=i=>`<div class="panelTitle"><b>${i}</b>${ai("dismiss","close","关闭面板")}</div>`,UA=["流畅","标准","精细"];function Ou(){return`<canvas id="stage3d" tabindex="0" aria-label="天空渡口实时三维场景"></canvas>
 <div id="marks"></div>
 <div class="worldBar"><div class="viewTitle">${ri("exit","back","返回展板","exitBtn")}<i></i><div class="worldName"><strong></strong><small></small></div></div>
 <div class="actions">
 ${ri("nodes","point","空间节点")}${ri("lines","route","导览")}${ri("light","night","夜景")}${ai("options","tune","画质与显示")}${ai("help","help","操作帮助")}
 </div></div>
 <div class="worldFooter">
 <div class="miniWrap"><button class="mini" data-op="bigmap" title="展开总平面" aria-label="展开总平面">${cc("mini")}<span class="bearing"></span><b>N</b>${Se("out")}</button>
 <button data-op="read" class="readNode">${Se("board")}<span>设计说明</span>${Se("out")}</button></div>
 <div class="modes">${ri("walk","walk","步行")}${ri("orbit","orbit","环视")}${ri("fly","fly","航拍")}</div>
 <div class="utilities">${ai("spin","rotate","旋转总览")}${ai("pin","point","节点标记")}${ai("clear","fit","隐藏界面")}</div>
 </div>
 <div class="restore">${ai("clear","fit","显示界面")}</div>
 <div class="how"></div><div class="joystick" aria-label="拖动行走"><i></i></div>
 <div class="climb" hidden>
 <button class="pause" data-op="pause" title="暂停或继续"></button>
 <div><div class="climbtitle"></div><input aria-label="导览进度" type="range" min="0" max="1000" value="0"></div>
 <button data-op="speed" class="speed">1×</button>${ai("cancel","close","退出导览")}</div>
 <aside class="panel" hidden></aside>
 <div class="liveStats" hidden></div>
 <div class="loading"><div class="loadName"><img src="./site/mark.svg" alt="">SKYPORT</div><strong>正在打开三维场景</strong><div class="loadMeter"><i></i></div><output>0%</output>${ri("exit","back","返回展板")}</div>`}function FA(i){let[t,e]=ic(i),n=po.findIndex(o=>o[2]===i),[s,r]=sc[+i-1]||{bridge:["d-02","三条空中连桥从湖心塔连接到不同高度的屋面，途中可以走上露台或在花园里停留。"],west:["d-12","阶梯将西侧露台分成不同标高，穿过廊架，可以继续走向屋顶花园。"],all:["d-01","从厂房间的长巷穿过湖面，沿三条空中连桥进入三座屋顶花园。"]}[i]||[i,(t==="tower"?go[e-1]:mo[e])?.[3]],a=i==="01"?1:n;return _s(bn(i))+`<div class="spotStory">
 ${jl(s,bn(i))}
 <p>${r}</p>
 <button data-stop="${i}" class="solid dark">${Se("walk")}${i==="all"?"返回总览":"在此步行"}</button>
 ${pr(t+"/"+e,"设计说明"+Se("out"),"dropRow","layers")}
 ${pr(Uu(t,e),"原展板定位"+Se("out"),"dropRow","board")}
 ${a>=0?pr("pairs/"+a,"日夜渲染对照"+Se("out"),"dropRow","stack"):""}
 </div>`}function Qu(){return _s("空间节点")+`<div class="panelScroll">
 <h3>湖心塔</h3>${["01","t01","v01","p01","v04"].map(i=>uc("stop",i)).join("")}
 <h3>屋顶与步道</h3>${Br.slice(16).map(i=>uc("stop",i)).join("")}
 <h3>地面与湖岸</h3>${Br.slice(1,12).map(i=>uc("stop",i)).join("")}</div>`}function zu(){return _s("步行导览")+`<div class="panelScroll">
 <p>选择起点自动行走。可拖动进度，或用方向键接手。</p>
 ${Ao.map(({title:i,length:t},e)=>`${[0,2,6,9].includes(e)?"<h3>"+{0:"塔内",2:"街区",6:"屋顶",9:"东岸"}[e]+"</h3>":""}
 <div class="routeRow"><button data-line="${e}" class="dropRow">${Se("play")}<span>${i}</span><small>${Math.round(t)} m</small></button>
 <button data-rev="${e}" aria-label="反向走 · ${i}" class="ib" title="反向走">${Se("back")}</button></div>`).join("")}</div>`}function Vu(){return _s("总平面")+`<div class="locator">${cc("loc")}
 ${xo.nodes.map((i,t)=>{let[e,n]=hc(...i.xyz);return`<button data-stop="${fo(t+1)}" style="left:${e}%;top:${n}%" title="${uo[t]}">${fo(t+1)}</button>`}).join("")}
 <span class="bearing"></span></div><p>选择编号前往对应空间。</p>`}function ku(i){return _s("画质与显示")+`<div class="panelScroll"><h3>实时画质</h3>
 <div class="qualityRow">${UA.map((t,e)=>`<button class="${i.q===e?"active":""}" data-quality="${e}">${t}</button>`).join("")}</div>
 <p>${["较低分辨率、简化阴影与静态环境反射。","按距离载入细部，水面使用间歇更新的倒影。","提高材质、环境贴图和阴影分辨率，延长细节显示距离。"][i.q]}</p>
 ${[["pins","空间标记"],["town","周边示意建筑"],["meter","帧率与绘制统计"],["map","小地图"]].map(([t,e])=>`<button class="dropRow" data-option="${t}"><span>${e}</span><em>${i[t]?"开启":"关闭"}</em></button>`).join("")}
 <p>周边建筑为场景衬景。模型内的店面陈设按橱窗尺度制作。</p></div>`}var Hu=()=>_s("操作帮助")+`<div class="panelScroll">
 <h3>步行</h3><p>按住鼠标拖动视线。W A S D 移动，Shift 加快，方向键转头。触屏拖动左侧摇杆行走，右侧看向四周。</p>
 <h3>环视与航拍</h3><p>环视时左键旋转，右键平移，滚轮缩放。航拍时拖动视线，W A S D 移动，Q、E 或滚轮升降。</p>
 <h3>与展板联动</h3><p>点选场景编号或“设计说明”，可回到相应专题和展板原图。设计图标高与当前步行高度分开显示。</p>
 <h3>自动导览</h3><p>导览列表内的箭头可反向行走。按 Esc 关闭面板或退出导览，再按返回展板。</p>
 </div>`,Wu=FA,Fu=([i,t,e])=>new F(i,e,-t),OA=[[173.9,120.2,28],[143.1,169.48,4.45],[104.7,166.68,1.8],[147.1,92.18,2.1],[197.1,77.68,5],[211.8,52.78,2.6],[146.2,130.7,2.2],[144.4,112.7,2.2],[157.1,102.9,2.3],[175.1,90.3,3.2],[201.8,116.1,2.8],[151.9,29.48,3]];function Gu(i){let{container:t,camera:e,state:n}=i,s=$t("#marks",t),r=new F,a=Br.map((c,h)=>{let u=h<12?Fu(OA[h]):Fu(an.stops[c].p).add(new F(0,1.42,0)),d=document.createElement("button"),p=c==="bridge"?"↗":c==="west"?"W":c.toUpperCase();return d.innerHTML=`<b>${p}</b><span>${bn(c)}</span>`,d.dataset.story=c,d.className="tag3d",d.title=bn(c),d.hidden=!0,d.setAttribute("aria-label",bn(c)+" · 阅读设计"),s.append(d),{k:c,i:h,p:u,el:d,ok:!1,last:0,d:0}}),o=0;function l(c,h=!1){let u=t.clientWidth,d=t.clientHeight,p=e.position;for(let b of fr(".bearing",t)){let[M,v]=hc(p.x,-p.z);b.style.left=M+"%",b.style.top=v+"%",b.style.transform=`translate(-50%,-50%) rotate(${-e.rotation.y}rad)`,b.hidden=M<0||M>100||v<0||v>100}if(s.hidden)return;let m=n.mode==="orbit"||n.mode==="fly",w=[],g=[];for(let b of a){let{k:M,i:v,el:C}=b;if(b.el.hidden=!0,m&&v>=12&&v<16||!m&&v>=12&&v<16&&Math.abs(p.y-b.p.y)>4.6||!m&&v<12&&v!==0&&p.y>13)continue;let R=p.distanceTo(b.p);R<2.9||!m&&R>67||(r.copy(b.p).project(e),!(Math.abs(r.x)>.93||r.y>.81||r.y<-.71||r.z>=1||r.z<=-1)&&(b.x=(r.x+1)*.5*u,b.y=(1-r.y)*.5*d,b.d=R,!(u<=700&&(b.y<112||b.y>d-159))&&(b.y>d-231&&b.x<210||w.push(b))))}let f=w.sort((b,M)=>b.d-M.d);for(let b of f){if(g.length>=(m?u<650?6:10:4))break;if(g.some(v=>Math.abs(b.x-v.x)<48&&Math.abs(b.y-v.y)<37)||!m&&((h||c-b.last>800)&&c>=o&&(b.ok=i.world.visible(p,b.p),b.last=c,o=c+135),!b.ok))continue;let M=b.el;M.style.transform="translate("+Math.round(b.x)+"px,"+Math.round(b.y)+"px) translate(-50%,-50%)",M.hidden=!1,g.push(b)}}return{run:l}}var bo=matchMedia("(max-width:700px), (pointer:coarse)").matches,ue={q:bo?0:1,pins:!0,town:!0,meter:!1,map:!0},ee=null,pe=null,fc=null,Ii=!1,gc=null,Ro=0,qt=null,mc=null,vo=null,ws=!1,oi="",Mo=0,_r=1,So=0;var pc=0,Eo=0,Xu=0,To=0,qu=null,QA="",Zu=!1,Ju=!1;function zA(i){let t=$t(".loadMeter i",qt);t&&(t.style.width=(i*100).toFixed(2)+"%",$t(".loading output",qt).textContent=Math.floor(i*100)+"%")}function xs(){let i=$t(".panel",qt);return i.hidden?qt.classList.contains("clean")?(qt.classList.remove("clean"),!0):!1:(i.hidden=!0,oi="",i.replaceChildren(),!0)}function yo(i){let t=$t(".panel",qt);if(!t.hidden&&oi===i){xs();return}oi=i;let e=i.split(":");t.hidden=!1,t.dataset.kind=e[0],t.innerHTML={options:()=>ku(ue),nodes:Qu,lines:zu,help:Hu,bigmap:Vu,read:()=>Wu(e[1]||ju())}[e[0]](),t.scrollTop=0,i==="bigmap"&&gc.run(performance.now())}function ju(){let{id:i,mode:t}=ee.state;if(t==="orbit")return"all";if(t!=="walk"||pe.guide)return dc(i);let e=ee.camera.position,n=dc(i),s=1/0;for(let r of Br){let[a,o,l]=an.stops[r].p,c=Math.abs(pe.foot-l);if(c>3.3)continue;let h=Math.hypot(a-e.x,o+e.z,c*3);h<s&&h<19&&(n=r,s=h)}return Math.hypot(e.x-173.936,e.z+120.18)<10&&s>6&&(n="01"),n}function $u(){if(!Ii||!pe)return;let i=ee.state,t=ju(),e=pe.guide,n=e?e.route.title:i.shot?po.find(l=>l[0]===i.shot)?.[1]||bn(t):bn(t),s=i.mode==="walk"?pe.foot:ee.camera.position.y,r=(e?"步行导览":{walk:"步行",orbit:"环视",fly:"自由航拍",photo:"实时机位"}[i.mode])+"　 /　"+(s>=0?"+":"")+s.toFixed(2)+" m",a=$t(".worldName strong",qt),o=$t(".worldName small",qt);a.textContent!==n&&(a.textContent=n),o.textContent!==r&&(o.textContent=r),QA=t}function Yu(i){clearTimeout(qu);let t=$t(".how",qt);t.textContent=i,t.hidden=!i,i&&(qu=setTimeout(()=>t.hidden=!0,4800))}function Co(){if(!pe)return;let i=ee.state,t=pe.guide;for(let s of fr(".modes button",qt))s.classList.toggle("on",s.dataset.op===i.mode);let e=$t("[data-op=light]",qt);e.innerHTML=Se(ue.night?"sun":"night")+"<span>"+(ue.night?"日景":"夜景")+"</span>",e.title=ue.night?"切到日景":"切到夜景",e.setAttribute("aria-label",e.title);let n=$t(".climb",qt);n.hidden=!t,qt.classList.toggle("following",!!t),t&&($t(".climbtitle",n).textContent=t.route.title+"　·　"+(t.rev?"反向 ":"")+Math.round(t.route.length)+" m",$t(".pause",n).innerHTML=Se(t.paused?"play":"pause"),$t(".speed",n).innerText=_r+"×"),$t("[data-op=spin]",qt).classList.toggle("on",pe.spinOn),$t("[data-op=pin]",qt).classList.toggle("on",ue.pins),$t("#marks",qt).hidden=!ue.pins||i.mode==="photo"||!!t,$t(".liveStats",qt).hidden=!ue.meter,$t(".mini",qt).hidden=!ue.map,qt.classList.toggle("evening",!!ue.night),$u(),Yu(t?"":{walk:bo?"左侧摇杆行走　·　拖动画面转向":"W A S D 行走　·　拖动看向四周　·　Shift 加速",fly:bo?"拖动转向，摇杆平移":"W A S D 平移　·　滚轮升降",orbit:bo?"单指旋转　·　双指缩放":"拖动旋转　·　滚轮缩放　·　右键平移",photo:"实时三维机位　·　拖动转向　·　选择步行落地"}[i.mode]),Eo=0,ee.invalidate("sync")}function VA(i){$t(".climb input",qt).value=String(Math.round(i*1e3))}function td(i){if(!Ii||(Ro=requestAnimationFrame(td),document.hidden||ws))return;let t=Math.min(.06,Math.max(0,(i-pc)*.001));pc=i;let e=pe.move(t),n=i-Xu,s=ee.state.mode!=="photo"&&ee.camera.position.y<57;if((ee.dirty||e||Zu||s&&n>=(ue.q===0?145:88))&&(ee.draw(i),Xu=i,To++,Zu=!1),(i-Eo>125||e&&i-Eo>42)&&($u(),(!$t("#marks",qt).hidden||ue.map||oi==="bigmap")&&gc.run(i),Eo=i),i-So>1e3){if(ue.meter){let r=ee.report(),a=Math.round(To*1e3/(i-So));$t(".liveStats",qt).textContent=a+" FPS　"+r.draws+" 次绘制　"+(r.tri/1e4).toFixed(1)+" 万三角形　"+(r.lod.bytes/1048576).toFixed(0)+" MiB 几何"}So=i,To=0}}async function Ku(i){if(!ws){ws=!0,qt.classList.add("working");try{await i(),Co(),ee.draw(performance.now(),!0)}catch(t){console.error(t),As(t.message)}finally{qt.classList.remove("working"),ws=!1}}}function kA(){let i=[1,1.5,2,3,.65];qt.onclick=async t=>{let e=t.target.closest("button");if(!e||e.dataset.go)return;let{op:n,stop:s,line:r,rev:a,quality:o,story:l,option:c}=e.dataset;if(n==="exit"){mc.back();return}if(!(!Ii||!pe||ws)){if(l){yo("read:"+l);return}if(n==="dismiss"){xs();return}if(n==="clear"){oi&&xs(),qt.classList.toggle("clean");return}if(["options","help","nodes","lines","bigmap","read"].includes(n)){yo(n);return}if(n==="light"){await Ku(async()=>{await ee.setNight(!ue.night),ue.night=ee.lights.night});return}if(o!=null){if(ue.q===+o)return;await Ku(async()=>{await ee.setQuality(+o),ue.q=+o}),oi==="options"&&(oi="",yo("options"));return}if(c){ue[c]=!ue[c],c==="town"&&ee.world.setting(ue.town),Co(),oi="",yo("options");return}if(xs(),s){pe.jump(s);return}if(n==="pin"){ue.pins=!ue.pins,Co();return}if(["walk","orbit","fly"].includes(n)){pe.mode(n);return}if(n==="spin"){pe.spin();return}if(r!=null||a!=null){pe.launch(Number(r??a),a!=null);return}if(n==="pause"){pe.pause();return}if(n==="cancel"){pe.cancelGuide();return}n==="speed"&&(_r=i[(i.indexOf(_r)+1)%i.length],pe.speed(_r),$t(".speed",qt).innerText=_r+"×")}},$t(".climb input",qt).oninput=t=>pe?.seek(+t.target.value/1e3)}async function HA(i){qt=i.container,qt.innerHTML=Ou(),kA(),ee=Tu(qt,ue.q,i.night,zA),ue.night=i.night;let t=Cu();await ee.init(i),fc=await t,pe=Lu(ee,fc,{dismiss:xs,change:Co,progress:VA,exit:()=>mc.back()}),gc=Gu(ee),qt.querySelector("canvas").addEventListener("webglcontextlost",e=>{e.preventDefault(),As("图形设备已重置，请刷新页面重新进入。")}),window.addEventListener("resize",()=>{Ii&&ee.resize()}),Ju=!0}async function WA(i){mc=i;let t=++Mo;vo||(vo=HA(i));try{await vo}catch(e){throw vo=null,e}t===Mo&&(ee.lights.night!==i.night&&await ee.setNight(i.night),t===Mo&&(ue.night=ee.lights.night,qt.classList.remove("clean"),Ii=!0,ee.resize(),ee.world.pause(!1),pe.enabled(!0),pe.jump(i.id,i.shot),ee.draw(performance.now(),!0),$t(".loading",qt).hidden=!0,qt.dataset.ready="true",cancelAnimationFrame(Ro),So=pc=performance.now(),To=0,Ro=requestAnimationFrame(td)))}function GA(){Mo++,Ii=!1,cancelAnimationFrame(Ro),Ju&&(xs(),pe.enabled(!1),ee.world.pause(!0),qt.dataset.ready="false")}window.skyVisit={open:WA,close:GA,report:()=>ee?.report(),get rt(){return ee},get control(){return pe},get nav(){return fc},get ready(){return Ii&&!ws}};})();
